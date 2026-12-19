// YouTube renvoie de tres gros en-tetes : Node doit accepter des en-tetes plus grands que d'habitude,
// sinon la recherche de videos echoue ("Header overflow"). Si le serveur a ete lance sans ce reglage,
// il se relance tout seul avec.
if (!process.execArgv.some((a) => a.startsWith('--max-http-header-size'))) {
  const { spawn } = require('child_process');
  const child = spawn(process.execPath, ['--max-http-header-size=81920', ...process.execArgv, __filename, ...process.argv.slice(2)], { stdio: 'inherit' });
  for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => child.kill(signal));
  child.on('exit', (code) => process.exit(code === null ? 1 : code));
  return;
}
require('dotenv').config();
function coupeMot(s, max) { s = String(s || '').replace(/\s+/g, ' ').trim(); if (s.length <= max) return s; const c = s.slice(0, max); const i = c.lastIndexOf(' '); return (i > max / 2 ? c.slice(0, i) : c).replace(/[,;:]$/, '') + '…'; }
const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.ANTHROPIC_API_KEY;
// Claude Haiku 5.5 : modele rapide et beaucoup moins cher, suffisant pour des reponses courtes
// ============ Reglages du site, choisis dans l'Espace admin ============
// Versions de Claude au choix (prix en dollars pour 1 million de "tokens" lus / ecrits)
const CLAUDE_MODELS = {
  'claude-haiku-5-5': 'Claude Haiku 5.5 : rapide et le moins cher (0,10 $ / 0,50 $)',
  'claude-sonnet-5-5': 'Claude Sonnet 5.5 : plus fort (2 $ / 10 $)',
  'claude-opus-5-5': 'Claude Opus 5.5 : le plus fort et le plus cher (4 $ / 20 $)',
};
const AI_MODES = {
  'toto+claude': 'Le prof + Claude : le prof répond, et demande à Claude quand il ne sait pas',
  claude: 'Claude seul : Claude répond à tout',
  toto: 'Le prof seul : Claude ne répond jamais aux élèves',
};
const SETTINGS_KEY = '_reglages';
const settings = {
  mode: /^(non|no|0|false)$/i.test(String(process.env.MON_IA_PARTOUT || '').trim()) ? 'claude' : 'toto+claude',
  model: 'claude-haiku-5-5',
};
// reglages-site.json : des reglages que Claude (l'assistant qui code le site) peut changer en envoyant
// le fichier sur GitHub. Quand son numero de version augmente, il remplace les reglages de l'Espace admin.
let settingsVersion = 0;
async function loadSettings() {
  const saved = await readAccount(SETTINGS_KEY);
  if (saved && AI_MODES[saved.mode]) settings.mode = saved.mode;
  if (saved && CLAUDE_MODELS[saved.model]) settings.model = saved.model;
  settingsVersion = (saved && Number(saved.version)) || 0;
  let file = null;
  try { file = JSON.parse(fs.readFileSync(path.join(__dirname, 'reglages-site.json'), 'utf8')); } catch { /* pas de fichier */ }
  if (file && Number(file.version) > settingsVersion) {
    if (AI_MODES[file.mode]) settings.mode = file.mode;
    if (CLAUDE_MODELS[file.model]) settings.model = file.model;
    settingsVersion = Number(file.version);
    await writeAccount({ key: SETTINGS_KEY, mode: settings.mode, model: settings.model, version: settingsVersion });
  }
}
// Toto fait le prof (explications, quiz, fiches) sauf en mode "Claude seul"
function totoEverywhere() { return settings.mode !== 'claude'; }

// Chaque version de Claude a ses propres reglages de reflexion
function claudeRequestOptions(maxTokens) {
  const model = settings.model;
  // Opus 5.5 reflechit toujours : on le garde rapide (effort bas) et on lui laisse plus de place
  if (model === 'claude-opus-5-5') return { model, max_tokens: maxTokens * 3, output_config: { effort: 'low' }, fallbacks: 'default' };
  if (model === 'claude-sonnet-5-5') return { model, max_tokens: maxTokens, thinking: { type: 'between_tools' }, output_config: { effort: 'low' }, fallbacks: 'default' };
  // Haiku : reponses courtes en JSON, pas besoin de reflexion (ca evite aussi qu'elle mange les tokens)
  return { model, max_tokens: maxTokens, thinking: { type: 'disabled' } };
}
function claudeWebOptions(maxTokens) {
  const model = settings.model;
  if (model === 'claude-haiku-5-5') return { model, max_tokens: maxTokens };
  return { model, max_tokens: maxTokens * 2, output_config: { effort: 'low' }, fallbacks: 'default' };
}
// Si Sonnet ou Opus refusent de repondre, Anthropic essaie automatiquement un autre modele
function claudeBetaHeaders() {
  return settings.model === 'claude-haiku-5-5' ? {} : { 'anthropic-beta': 'server-side-fallback-2026-07-01' };
}
function webSearchToolType() {
  return settings.model === 'claude-haiku-5-5' ? 'web_search_20250305' : 'web_search_20260209';
}
const ACCOUNTS_DIR = path.join(__dirname, 'accounts');

// Les regles de Toto (le meme fichier sert au site et au serveur)
const REGLES_TOTO = require('./public/regles-toto.js');

if (!fs.existsSync(ACCOUNTS_DIR)) fs.mkdirSync(ACCOUNTS_DIR, { recursive: true });

// Une photo d'exercice pese plus lourd que du texte : cette route accepte jusqu'a 4 Mo
app.use('/api/photo', express.json({ limit: '4mb' }));
app.use('/api/admin/ia', express.json({ limit: '6mb' })); // outils IA admin : dessins en image
app.use(express.json({ limit: '200kb' }));
// Certains navigateurs demandent toujours /favicon.ico : on leur donne l'icone du site
app.get('/favicon.ico', (req, res) => res.redirect(301, '/icone-prof-aide-ia.png'));
app.use(express.static(path.join(__dirname, 'public')));

// Protege la cle et le credit : nombre limite de requetes IA par minute et par visiteur
const AI_LIMIT_PER_MIN = 30;
const AI_LIMIT_PER_DAY = Number(process.env.AI_LIMIT_PER_DAY) || 1500; // plafond global : le credit ne peut pas exploser
const aiHits = new Map();
let aiDayCount = 0;
let aiDayStart = Date.now();
app.set('trust proxy', 1); // derriere l'hebergeur, req.ip doit etre l'IP du visiteur et pas celle du proxy
// ============ Mon IA apprend de Claude ============
// Quand Mon IA ne connait pas la reponse, elle demande a Claude ("fais-le, je n'y arrive pas"),
// puis garde sa reponse dans savoir-appris.json : la prochaine fois, elle repond toute seule.
const APPRIS_FILE = path.join(__dirname, 'savoir-appris.json');
const APPRIS_MAX = 3000;
// Sur Render, les fichiers sont effaces a chaque redemarrage : le savoir appris est donc garde dans la
// meme base que les comptes (Supabase). Le fichier savoir-appris.json sert seulement de point de depart.
const APPRIS_KEY = '_savoir_appris';
let apprisCache = null;
async function readAppris() {
  if (apprisCache) return apprisCache;
  const stored = await readAccount(APPRIS_KEY);
  if (stored && Array.isArray(stored.list)) apprisCache = stored.list;
  else {
    try { apprisCache = JSON.parse(fs.readFileSync(APPRIS_FILE, 'utf8')); } catch { apprisCache = []; }
  }
  return apprisCache;
}
async function writeAppris(list) {
  apprisCache = list.slice(-APPRIS_MAX);
  await writeAccount({ key: APPRIS_KEY, list: apprisCache });
}
const stripAcc = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
const GENERIC_WORDS = new Set(['cours', 'question', 'eleve', 'prof', 'reponse', 'exemple', 'faire', 'comment', 'pourquoi', 'quoi', 'chose', 'truc', 'etre', 'avoir', 'aide']);

// Le savoir appris, servi comme un fichier de savoir de plus (charge par index.html)
app.get('/savoir/appris.js', async (req, res) => {
  res.type('application/javascript');
  res.set('Cache-Control', 'no-store');
  res.send(`// Ce que Mon IA a appris du prof Claude (fichier savoir-appris.json)
(function (root) {
  const S = root.MON_IA_SAVOIR = root.MON_IA_SAVOIR || { notions: [], banks: {}, matieres: {} };
  S.notions.push(...${JSON.stringify(await readAppris()).replace(/</g, '\\u003c')});
})(typeof window !== 'undefined' ? window : globalThis);
`);
});

// Le site demande au demarrage qui fait le prof : Claude ou Mon IA
app.get('/api/config', (req, res) => {
  res.json({ monIAPartout: totoEverywhere(), claudeHelp: settings.mode !== 'toto' });
});

// Quand Mon IA remplace Claude, on n'appelle plus jamais Claude (le credit ne bouge plus)
app.use(['/api/chat', '/api/quiz', '/api/fiche'], (req, res, next) => {
  if (totoEverywhere() && !(req.body && req.body.devoirs && settings.mode !== 'toto')) return res.status(403).json({ error: 'Mon IA remplace Claude sur ce site.' });
  next();
});

app.use(['/api/chat', '/api/quiz', '/api/fiche', '/api/video-search', '/api/demande-claude', '/api/revue-toto', '/api/photo'], (req, res, next) => {
  const now = Date.now();
  if (now - aiDayStart > 86400000) { aiDayStart = now; aiDayCount = 0; }
  if (aiDayCount >= AI_LIMIT_PER_DAY) {
    return res.status(429).json({ error: "Le site a atteint sa limite d'utilisation pour aujourd'hui, reviens demain !" });
  }
  aiDayCount++;
  const hits = (aiHits.get(req.ip) || []).filter((t) => now - t < 60000);
  if (hits.length >= AI_LIMIT_PER_MIN) {
    return res.status(429).json({ error: 'Trop de demandes, attends une minute.' });
  }
  hits.push(now);
  aiHits.set(req.ip, hits);
  next();
});
setInterval(() => {
  const now = Date.now();
  for (const [ip, hits] of aiHits) {
    if (!hits.some((t) => now - t < 60000)) aiHits.delete(ip);
  }
}, 300000).unref();

async function callClaude(system, messages, maxTokens) {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': API_KEY,
      'anthropic-version': '2023-06-01',
      ...claudeBetaHeaders(),
    },
    body: JSON.stringify({
      ...claudeRequestOptions(maxTokens),
      system,
      messages,
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    console.error('Erreur API Anthropic:', response.status, errText);
    throw new Error('claude_error');
  }

  const data = await response.json();
  const textBlock = data.content?.find(block => block.type === 'text');
  let rawText = textBlock?.text ?? '';
  rawText = rawText.replace(/^```json\s*|```\s*$/g, '').trim();
  return rawText;
}

// ============ Recherche internet sur des sites FIABLES seulement ============
// Seuls ces sites peuvent etre utilises (ecrits par des profs, des scientifiques ou des organismes
// officiels). Wikipedia, Vikidia, les forums (Reddit, Quora, Brainly...) ne sont PAS dans la liste,
// donc ils sont impossibles a utiliser : tout le monde peut y ecrire n'importe quoi.
// (63 sites max : c'est la limite de l'outil de recherche ; les sous-domaines sont inclus.)
const TRUSTED_SITES = [
  // Ecole et cours
  'education.gouv.fr', 'eduscol.education.fr', 'reseau-canope.fr', 'onisep.fr', 'alloprof.qc.ca',
  'schoolmouv.fr', 'kartable.fr', 'maxicours.com', 'assistancescolaire.com', 'lesbonsprofs.com', 'khanacademy.org',
  // Dictionnaires et encyclopedies redigees par des experts
  'larousse.fr', 'universalis.fr', 'britannica.com', 'cnrtl.fr', 'lerobert.com', 'academie-francaise.fr', 'bescherelle.com',
  'dictionary.cambridge.org', 'merriam-webster.com', 'rae.es', 'duden.de',
  // Sciences
  'cnrs.fr', 'cea.fr', 'inserm.fr', 'pasteur.fr', 'inrae.fr', 'ifremer.fr', 'mnhn.fr', 'cite-sciences.fr',
  'cnes.fr', 'esa.int', 'nasa.gov', 'meteofrance.com', 'ign.fr', 'futura-sciences.com', 
  'nationalgeographic.com',
  // Sante
  'ameli.fr', 'santepubliquefrance.fr', 'who.int',
  // Histoire, societe, institutions
  'vie-publique.fr', 'service-public.fr', 'insee.fr', 'assemblee-nationale.fr', 'senat.fr', 'elysee.fr',
  'conseil-constitutionnel.fr', 'europa.eu', 'un.org', 'unesco.org', 'bnf.fr', 'histoire-image.org', 'louvre.fr',
  'chateauversailles.fr',
];

// Comme callClaude, mais Claude peut chercher sur internet (uniquement les sites fiables ci-dessus).
// Renvoie { text, sources } ; sources = les pages fiables que Claude a lues.
async function callClaudeWeb(system, messages, maxTokens) {
  const convo = [...messages];
  const sources = [];
  let text = '';
  // "pause_turn" : la recherche a pris du temps, on relance pour que Claude termine (2 fois max)
  for (let i = 0; i < 3; i++) {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': API_KEY, 'anthropic-version': '2023-06-01', ...claudeBetaHeaders() },
      body: JSON.stringify({
        ...claudeWebOptions(maxTokens),
        system,
        messages: convo,
        tools: [{ type: webSearchToolType(), name: 'web_search', max_uses: 2, allowed_domains: TRUSTED_SITES }],
      }),
    });
    if (!response.ok) {
      console.error('Erreur API Anthropic (recherche web):', response.status, await response.text());
      throw new Error('claude_error');
    }
    const data = await response.json();
    for (const block of data.content || []) {
      if (block.type === 'text') text += block.text;
      // Une erreur de recherche arrive comme un objet (pas une liste) : on l'ignore simplement
      if (block.type === 'web_search_tool_result' && Array.isArray(block.content)) {
        for (const r of block.content) if (r.url && !sources.some((s) => s.url === r.url)) sources.push({ url: r.url, title: r.title || '' });
      }
    }
    if (data.stop_reason !== 'pause_turn') break;
    convo.push({ role: 'assistant', content: data.content });
  }
  // Le JSON est parfois entoure de phrases : on garde ce qu'il y a entre la premiere { et la derniere }
  const start = text.indexOf('{'), end = text.lastIndexOf('}');
  return { text: start >= 0 && end > start ? text.slice(start, end + 1) : text.trim(), sources };
}

// Garde-fou : une source n'est acceptee que si elle vient vraiment d'un site de la liste
function isTrustedUrl(url) {
  try {
    const host = new URL(url).hostname.replace(/^www\./, '');
    return TRUSTED_SITES.some((d) => host === d || host.endsWith('.' + d));
  } catch { return false; }
}

function languageInstruction(language) {
  if (!language || language.toLowerCase() === 'français' || language.toLowerCase() === 'francais') return '';
  return `\n\nIMPORTANT : ecris absolument tout ton texte (les champs de reponse) en ${language}, pas en francais. Traduis aussi les notions/exemples dans cette langue.`;
}

// Ce que la mini-IA de progression (public/brain.js) a appris de l'eleve : Claude s'en sert
// pour adapter sa lecon a lui (simplifier, aller plus loin, passer par des videos ou des exercices)
function profileInstruction(profile) {
  if (!profile || typeof profile !== 'object') return '';
  const parts = [];
  if (Number.isInteger(profile.level) && profile.level >= 0 && profile.level <= 100) {
    const conseil = profile.level < 40
      ? 'explique tres simplement, en petites etapes, avec des exemples concrets'
      : profile.level > 75
        ? 'il est a l\'aise : tu peux aller plus loin et lui proposer des defis'
        : 'garde un niveau normal pour sa classe';
    parts.push(`son niveau estime dans cette matiere est de ${profile.level} % : ${conseil}`);
  }
  const styles = {
    video: 'il apprend surtout en regardant des videos : utilise des images mentales et propose la video quand c\'est utile',
    questions: 'il apprend surtout en posant des questions : avance avec lui pas a pas, par le dialogue',
    quiz: 'il apprend surtout en s\'entrainant : propose vite de petits exercices',
  };
  if (styles[profile.style]) parts.push(styles[profile.style]);
  if (typeof profile.weak === 'string' && profile.weak.trim()) {
    parts.push(`sa matiere la plus difficile en ce moment est « ${profile.weak.trim().slice(0, 60).replace(/["\r\n]/g, ' ')} »`);
  }
  return parts.length ? `\n\nProfil de l'eleve, appris par la mini-IA du site : ${parts.join(' ; ')}.` : '';
}

function buildSystemPrompt(grade, subject, language) {
  const niveauInconnu = !grade;
  const contexteNiveau = niveauInconnu
    ? `L'eleve n'a pas precise son niveau scolaire. Tu dois le deviner toi-meme en observant comment il ecrit : ses fautes d'orthographe/grammaire, son vocabulaire, la complexite de ses phrases. S'il fait beaucoup de fautes ou utilise des mots simples, suppose un niveau plus jeune (primaire/college) et simplifie beaucoup. S'il ecrit avec aisance et un vocabulaire riche, suppose un niveau plus avance (lycee/superieur). Ajuste ton estimation au fil de la conversation si besoin, sans jamais demander explicitement "quel est ton niveau ?".`
    : `L'eleve est en ${grade}.`;

  return `Tu es un professeur virtuel patient et bienveillant qui aide un eleve a faire ses devoirs.

Contexte : ${contexteNiveau} Il travaille en ${subject || 'une matiere non precisee'}.

REGLE ABSOLUE : tu ne donnes JAMAIS la reponse finale ou la solution directement, meme si l'eleve insiste ou dit qu'il abandonne. A la place, tu guides avec la methode socratique : tu poses des questions, tu rappelles une notion, tu proposes un exemple plus simple, tu decoupes le probleme en petites etapes.

Style : phrases courtes, ton chaleureux et encourageant, vocabulaire et complexite adaptes au niveau de l'eleve (estime comme indique ci-dessus si besoin).

Si l'eleve veut parler de divertissement (jeux video, youtubeurs, streamers, series, celebrites...), ne joue pas le jeu : ramene-le gentiment vers ce qu'il doit apprendre.

Apres chaque reponse, juge si l'eleve beneficierait de l'un de ces outils, en plus de ta reponse :
- "video" : s'il a besoin de voir une explication filmee sur la notion precise en cours (utile quand une explication visuelle/animee aiderait plus que du texte).
- "fiche" : s'il a besoin d'une fiche de cours ecrite et structuree sur la notion pour la reviser ou s'y referer.
- "quiz" : s'il semble avoir compris la notion et serait pret a s'entrainer avec des questions dessus.
Ne propose un outil que quand c'est vraiment pertinent pour ce qui vient d'etre dit, pas a chaque message. Si aucun n'est pertinent, mets null.

Tu dois repondre UNIQUEMENT avec un objet JSON valide, sans texte autour, sans balises markdown, au format exact :
{"reponse": "ce que tu dis a voix haute a l'eleve", "tableau": "texte court a ecrire au tableau (une notion, une formule, une etape - 80 caracteres max), ou null si rien a ecrire", "suggestion": "video" | "fiche" | "quiz" | null}${languageInstruction(language)}`;
}

// Rester dans le programme de la classe : jamais une notion d'une classe plus haute
function niveauStrict(grade) {
  if (!grade || grade === 'Autre' || grade === 'Université') return '';
  return `\n\nTRES IMPORTANT : reste STRICTEMENT dans le programme officiel francais de la classe de ${grade}. N'utilise AUCUNE notion qui n'est vue que dans une classe plus haute (par exemple : pas de theoreme de Pythagore ni d'hypotenuse avant la 4eme, pas d'equations ni de lettres a la place des nombres avant la 5eme, pas de nombres negatifs avant la 5eme, pas de puissances avant la 4eme, pas de trigonometrie avant la 3eme). Les mots et les nombres doivent etre ceux qu'un eleve de ${grade} connait.`;
}

function buildQuizPrompt(grade, subject, difficulty, language, mode, hasHistory) {
  const difficultyText = {
    facile: "L'eleve a eu du mal la derniere fois (0 ou 1 bonne reponse sur 5) : genere des questions plus simples et plus accessibles que d'habitude, pour le remettre en confiance.",
    difficile: "L'eleve a tout reussi la derniere fois (5/5) : genere des questions nettement plus difficiles et exigeantes que d'habitude pour le challenger.",
    normal: "Genere des questions de difficulte normale pour ce niveau.",
  }[difficulty] || "Genere des questions de difficulte normale pour ce niveau.";
  const historyText = hasHistory
    ? " Tiens compte de la conversation precedente avec l'eleve (les notions precises abordees, ses questions, ses difficultes) pour que les questions portent vraiment sur ce qu'il a travaille avec son professeur, adaptees a son niveau reel tel qu'il ressort de la conversation."
    : '';

  if (mode === 'ecrit') {
    return `Tu es un generateur de quiz pedagogique pour un eleve de ${grade || 'niveau non precise'} qui travaille sur le theme "${subject || 'general'}".

Genere exactement 5 questions a REPONSE ECRITE (pas de choix multiples) adaptees a ce niveau et ce theme, du plus facile au plus difficile. Les questions doivent etre plus elaborees et reflechies que de simples questions de calcul ou de vocabulaire brutes : demande d'expliquer un raisonnement, d'appliquer une notion a un exemple concret, de completer une phrase avec la bonne notion, etc., pour que l'eleve reflechisse vraiment avant de repondre. Malgre cela, la reponse attendue doit rester courte et precise a corriger (un mot, un nombre, ou une courte expression cle), jamais une phrase longue a rediger. ${difficultyText}${historyText}

Tu dois repondre UNIQUEMENT avec un tableau JSON valide, sans texte autour, sans balises markdown, au format exact :
[{"question": "...", "answer": "la reponse courte attendue", "explanation": "courte explication de la bonne reponse (1 phrase)"}, ...]

Le tableau doit contenir exactement 5 elements.${languageInstruction(language)}`;
  }

  if (mode === 'evaluation') {
    return `Tu es un professeur qui redige une VRAIE evaluation de classe, comme celles que les enseignants francais preparent reellement (dans le style des evaluations qu'on trouve sur des sites d'enseignants comme Bout de Gomme), pour un eleve de ${grade || 'niveau non precise'} qui travaille sur le theme "${subject || 'general'}".

Structure-la comme une vraie feuille d'evaluation :
- Un titre precis pour l'evaluation (ex: "Evaluation : Les fractions").
- Les questions sont regroupees en "exercices" (Exercice 1, Exercice 2, ...), chaque exercice portant sur une sous-partie precise de la notion, avec une consigne claire au-dessus (ex: "Calcule les operations suivantes.", "Complete les phrases avec le bon mot.", "Entoure la bonne reponse."), comme sur une vraie copie d'evaluation.
- Genere exactement 8 questions au total, reparties dans 2 a 4 exercices, du plus facile au plus difficile, couvrant bien l'ensemble de ce que l'eleve travaille sur ce theme. ${difficultyText}${historyText}
- Melange les deux formats : environ la moitie en questions a choix multiples (4 options), l'autre moitie en questions a reponse courte ecrite (l'eleve tape sa reponse : un mot, un nombre, ou une courte expression cle).

Tu dois repondre UNIQUEMENT avec un objet JSON valide, sans texte autour, sans balises markdown, au format exact :
{"titre": "titre de l'evaluation", "questions": [
  {"type": "qcm", "exercice": "Exercice 1 : ...", "consigne": "consigne de l'exercice", "question": "...", "options": ["...", "...", "...", "..."], "correctIndex": 0, "explanation": "..."},
  {"type": "ecrit", "exercice": "Exercice 2 : ...", "consigne": "consigne de l'exercice", "question": "...", "answer": "la reponse courte attendue", "explanation": "..."}, ...
]}

Le tableau "questions" doit contenir exactement 8 elements, avec un melange des deux "type". Pour "qcm", correctIndex est l'index (0 a 3) de la bonne reponse dans options. Les questions d'un meme exercice partagent le meme texte "exercice" et "consigne".${languageInstruction(language)}`;
  }

  return `Tu es un generateur de quiz pedagogique pour un eleve de ${grade || 'niveau non precise'} qui travaille sur le theme "${subject || 'general'}".

Genere exactement 10 questions a choix multiples (4 options chacune) adaptees a ce niveau et ce theme, du plus facile au plus difficile. ${difficultyText}${historyText}

Tu dois repondre UNIQUEMENT avec un tableau JSON valide, sans texte autour, sans balises markdown, au format exact :
[{"question": "...", "options": ["...", "...", "...", "..."], "correctIndex": 0, "explanation": "courte explication de la bonne reponse (1 phrase)"}, ...]

Le tableau doit contenir exactement 10 elements. correctIndex est l'index (0 a 3) de la bonne reponse dans le tableau options.${languageInstruction(language)}`;
}

function buildFichePrompt(grade, subject, hasHistory, language) {
  return `Tu es un professeur qui redige une fiche de cours personnalisee pour UN SEUL eleve de ${grade || 'niveau non precise'}, sur le theme "${subject || 'general'}".

${hasHistory ? "Tiens compte de la conversation precedente avec l'eleve (ses questions, ses difficultes) pour adapter le contenu a ce qu'il a du mal a comprendre." : ''}

Redige une fiche claire et pedagogique avec :
- un titre precis
- 3 a 5 sections, chacune avec un titre court et un contenu de 2 a 4 phrases (explications, exemples concrets adaptes au niveau)
- un resume final "a retenir" en 1 a 2 phrases

Tu dois repondre UNIQUEMENT avec un objet JSON valide, sans texte autour, sans balises markdown, au format exact :
{"titre": "...", "sections": [{"titre": "...", "contenu": "..."}, ...], "resume": "..."}${languageInstruction(language)}`;
}

// Mode "Le prof m'interroge" : c'est le prof qui pose les questions, l'eleve repond
const INTERRO_INSTRUCTION = `

MODE INTERROGATION ACTIVE : c'est TOI qui interroges l'eleve, comme une interrogation orale en classe.
- Pose UNE seule question a la fois sur la matiere, adaptee a son niveau, puis attends sa reponse.
- Commence par une question facile, puis augmente doucement la difficulte quand il reussit.
- Quand il repond : dis-lui d'abord si c'est juste ou pas.
  - Si c'est juste : felicite sa methode en une phrase, puis pose la question suivante dans le meme message.
  - Si c'est faux ou incomplet : ne donne pas la reponse, donne un indice ou une question plus simple pour l'aider a trouver, et laisse-le reessayer.
- S'il dit qu'il ne sait pas, donne un indice. S'il demande d'arreter, felicite-le et fais un petit bilan (ce qu'il sait bien, ce qu'il doit revoir).
- Ecris la question en cours au tableau (champ "tableau").
- Mets "suggestion" a null pendant l'interrogation.
- Choisis des exemples surprenants et varies dans tes questions.`;

app.post('/api/chat', async (req, res) => {
  if (!API_KEY) {
    return res.status(500).json({ error: "Cle API manquante. Configure ANTHROPIC_API_KEY dans le fichier .env du serveur." });
  }

  const { messages, grade, subject, language, profile, interro, devoirs } = req.body;
  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'messages manquant ou invalide' });
  }

  try {
    const system = buildSystemPrompt(grade, subject, language) + profileInstruction(profile) + (interro ? INTERRO_INSTRUCTION : '') + (devoirs ? HOMEWORK_INSTRUCTION : '');
    const rawText = await callClaude(system, messages, 700);

    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      parsed = { reponse: rawText, tableau: null };
    }

    res.json(parsed);
  } catch (err) {
    console.error(err);
    res.status(502).json({ error: "L'IA n'a pas pu repondre pour le moment." });
  }
});

// Mon IA ne sait pas : Claude repond, sous forme de "notion" que Mon IA garde en memoire.
// (Autorise quand Toto fait le prof : c'est son aide de secours. Interdit en mode "Toto seul".)
// ============ Claude relit les reponses de Toto ============
// Toto repond tout seul ; Claude verifie sa reponse. Si elle peut etre meilleure, l'eleve recoit la version
// amelioree et Toto la garde a la place de l'ancienne. Claude lui laisse aussi un conseil.
const CONSEILS_KEY = '_conseils_toto';
// Pour economiser la cle Claude : une reponse de Toto deja jugee bonne n'est plus reverifiee.
// (meme notion + meme question = deja vu ; une notion jugee bonne 3 fois = Toto la connait bien)
const REVUES_OK_KEY = '_revues_ok';
let revuesOk = null;
const cleNotion = (n) => n.mots.map((m) => stripAcc(String(m))).slice(0, 3).join('|').slice(0, 80);
const cleQuestion = (q) => stripAcc(q).replace(/[^a-z0-9 ]/g, ' ').split(/s+/).filter((w) => w.length > 2).sort().join(' ').slice(0, 120);
async function lireRevuesOk() { if (!revuesOk) revuesOk = ((await readAccount(REVUES_OK_KEY)) || {}).notions || {}; return revuesOk; }
app.post('/api/revue-toto', async (req, res) => {
  if (settings.mode === 'toto' || !API_KEY) return res.json({ skip: true });
  const { question, reponse, notion, grade, subject, history } = req.body || {};
  if (typeof question !== 'string' || typeof reponse !== 'string' || !notion || !Array.isArray(notion.mots) || !notion.mots.length) {
    return res.json({ skip: true });
  }
  const q = question.trim().slice(0, 300);
  if (!q || REGLES_TOTO.verifier(q)) return res.json({ skip: true });
  const ok = await lireRevuesOk();
  const kn = cleNotion(notion), kq = cleQuestion(q);
  const deja = ok[kn];
  if (deja && (deja.n >= 3 || (deja.qs || []).includes(kq))) return res.json({ bonne: true, dejaVerifie: true });
  const system = `Tu es un professeur expérimenté qui relit les réponses de "Toto", la petite IA de prof d'un site d'aide aux devoirs pour enfants. Un élève${grade ? ` de ${grade}` : ''} (matière : ${subject || 'non précisée'}) a posé une question et Toto a répondu.
Vérifie que la réponse de Toto est juste, qu'elle répond vraiment à la question de l'élève, et qu'elle est adaptée à son âge.
Règles : tutoiement, phrases courtes, un exemple de la vie de tous les jours (pas toujours la pizza). Si la question est un exercice précis, ne donne jamais le résultat final : explique seulement la méthode.
Réponds UNIQUEMENT avec un objet JSON valide, sans texte autour :
REPONSE COURTE pour économiser : pas de blabla.
- si la réponse de Toto est déjà bonne : {"bonne": true, "conseil": "10 mots maximum"}
- sinon : {"bonne": false, "meme_sujet": true si Toto parlait bien du sujet de la question mais s'est trompé ou a mal expliqué / false s'il a répondu à côté (sur un autre sujet), "mots": ["3 à 6 mots-clés en minuscules sans accents qui décrivent le sujet de la QUESTION"], "conseil": "la faute de Toto en UNE phrase courte (15 mots maximum), par exemple : Faux, car la lave c'est le magma une fois sorti.", "texte": "la bonne explication en 1 ou 2 phrases courtes", "exemple": "un exemple très court (facultatif)", "tableau": "résumé de 60 caractères maximum"}`;
  try {
    const raw = await callClaude(system, [{ role: 'user', content: `${conversationContext(history)}Question de l'élève : ${q}\n\nRéponse de Toto : ${reponse.slice(0, 1200)}` }], 350);
    const r = JSON.parse(raw.match(/\{[\s\S]*\}/)[0]);
    const clean = (s, max) => (typeof s === 'string' && s.trim() ? s.trim().slice(0, max) : undefined);
    const today = new Date().toISOString().slice(0, 10);
    const conseil = clean(r.conseil, 300);
    {
      const saved = (await readAccount(CONSEILS_KEY)) || {};
      const entry = { date: today, question: q, reponse: reponse.slice(0, 600), bonne: r.bonne !== false, conseil, correction: r.bonne === false ? clean(r.texte, 600) : undefined };
      const list = [...(Array.isArray(saved.list) ? saved.list : []), entry].slice(-200);
      await writeAccount({ key: CONSEILS_KEY, list });
    }
    if (r.bonne !== false || !clean(r.texte, 600)) {
      const e = ok[kn] || { n: 0, qs: [] };
      if (!e.qs.includes(kq)) { e.n++; e.qs = [...e.qs, kq].slice(-10); }
      ok[kn] = e;
      const cles = Object.keys(ok); if (cles.length > 3000) delete ok[cles[0]];
      writeAccount({ key: REVUES_OK_KEY, notions: ok }).catch(() => {});
      return res.json({ bonne: true, conseil });
    }
    // Toto a repondu a cote : on ne touche pas a sa notion, on en cree une nouvelle avec les mots de la question
    const sameTopic = r.meme_sujet !== false;
    const ownWords = (Array.isArray(r.mots) ? r.mots : []).map(stripAcc).filter((m) => m.length >= 3 && m.length <= 40 && !GENERIC_WORDS.has(m)).slice(0, 6);
    if (!sameTopic && !ownWords.length) return res.json({ bonne: true, conseil });
    const improved = {
      mots: sameTopic ? notion.mots.map(stripAcc).filter((m) => m.length >= 2 && m.length <= 40).slice(0, 8) : ownWords,
      titre: sameTopic ? clean(notion.titre, 60) : undefined, texte: clean(r.texte, 600), exemple: clean(r.exemple, 400),
      astuce: clean(r.astuce, 300), tableau: coupeMot(r.tableau, 90),
      quiz: sameTopic && Array.isArray(notion.quiz) ? notion.quiz.filter((x) => typeof x === 'string').slice(0, 6) : [],
      remplace: sameTopic ? stripAcc(notion.mots[0]).slice(0, 40) : undefined, appris: today, question: q, sujet: clean(subject, 60),
    };
    if (!improved.mots.length || REGLES_TOTO.reponseInterdite([improved.texte, improved.exemple, improved.astuce, improved.tableau].join(' '))) {
      return res.json({ bonne: true, conseil });
    }
    const list = (await readAppris()).filter((x) => !improved.remplace || x.remplace !== improved.remplace);
    list.push(improved);
    await writeAppris(list);
    res.json({ bonne: false, conseil, notion: improved });
  } catch (err) {
    console.error('Erreur revue de Toto:', err);
    res.json({ skip: true });
  }
});

// Les messages juste avant la question, en texte court, pour que Claude comprenne "et pourquoi ?" ou "et ca ?"
function conversationContext(history) {
  if (!Array.isArray(history)) return '';
  const lines = [];
  for (const m of history.slice(-6)) {
    if (!m || typeof m.content !== 'string') continue;
    let text = m.content;
    if (m.role === 'assistant') { try { text = JSON.parse(text).reponse || text; } catch { /* texte simple */ } }
    lines.push(`${m.role === 'user' ? 'Élève' : 'Prof'} : ${String(text).replace(/\s+/g, ' ').slice(0, 300)}`);
  }
  return lines.length ? `Conversation juste avant (pour bien comprendre la question) :\n${lines.join('\n')}\n\n` : '';
}

// ============ Photo d'exercice ============
// L'eleve envoie la photo de son exercice : Claude la lit et l'aide etape par etape, sans donner la reponse.
const PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const PHOTO_INSTRUCTION = `

L'ELEVE A ENVOYE UNE PHOTO DE SON EXERCICE.
- Lis l'exercice sur la photo et dis en une phrase ce que tu as compris de la consigne.
- Si la photo est floue, coupee ou illisible, dis-le gentiment et demande-lui de la reprendre de plus pres, bien a plat et avec de la lumiere.
- Si la photo ne montre pas un exercice d'ecole, dis-le gentiment et ramene-le vers ses devoirs.
- Aide-le a faire l'exercice LUI-MEME, une etape a la fois, avec une question ou un indice. Ne donne jamais la reponse finale.
- Au tableau, ecris la consigne en tres court.`;

app.post('/api/photo', async (req, res) => {
  if (!API_KEY) return res.status(500).json({ error: 'Le prof Claude n\'est pas disponible (pas de cle API).' });
  if (settings.mode === 'toto') return res.status(403).json({ error: 'photoNeedsClaude' });
  const { image, mediaType, grade, subject, language, history } = req.body || {};
  if (typeof image !== 'string' || image.length < 100 || image.length > 5500000 || !PHOTO_TYPES.includes(mediaType)) {
    return res.status(400).json({ error: 'Photo invalide.' });
  }
  try {
    const system = buildSystemPrompt(grade, subject, language) + PHOTO_INSTRUCTION;
    const rawText = await callClaude(system, [{
      role: 'user',
      content: [
        { type: 'image', source: { type: 'base64', media_type: mediaType, data: image } },
        { type: 'text', text: `${conversationContext(history)}Voici la photo de mon exercice. Aide-moi à le faire.` },
      ],
    }], 800);
    let parsed;
    try { parsed = JSON.parse(rawText); } catch { parsed = { reponse: rawText, tableau: null }; }
    res.json(parsed);
  } catch (err) {
    console.error(err);
    res.status(502).json({ error: "L'IA n'a pas pu lire la photo pour le moment." });
  }
});

// Matiere "Mes devoirs" : l'eleve donne la consigne de son devoir
const HOMEWORK_INSTRUCTION = `

MODE "MES DEVOIRS" : l'eleve va te donner la consigne d'un devoir (n'importe quelle matiere).
- Si tu n'as pas encore la consigne, demande-lui de l'ecrire ou de la recopier.
- Reformule la consigne en mots simples pour verifier que vous etes d'accord sur ce qu'il faut faire.
- Aide-le a faire le devoir LUI-MEME, etape par etape : une seule etape a la fois, avec des questions et des indices.
- Ne fais JAMAIS le devoir a sa place et ne donne jamais la reponse finale, meme s'il insiste.
- Quand il a fini une etape, felicite son effort et passe a la suivante.`;

app.post('/api/demande-claude', async (req, res) => {
  if (settings.mode === 'toto') {
    return res.json({ notion: { mots: [], texte: "Je ne connais pas encore la réponse à ça. Pose-moi une autre question sur tes cours, ou demande à ton professeur à l'école !" }, appris: false });
  }
  if (!API_KEY) return res.status(500).json({ error: 'Le prof Claude n\'est pas disponible (pas de cle API).' });
  const { question, grade, subject, again, history } = req.body;
  const contexte = conversationContext(history);
  if (typeof question !== 'string' || !question.trim()) return res.status(400).json({ error: 'question manquante' });
  const q = question.trim().slice(0, 300);
  // Les regles de Toto s'appliquent aussi ici : une question interdite n'est jamais envoyee a Claude
  // (et les infos personnelles d'un eleve ne quittent jamais le site)
  const regle = REGLES_TOTO.verifier(q);
  if (regle) return res.json({ notion: { mots: [], texte: regle.reponse }, appris: false });

  const system = `Tu aides "le prof", la petite IA d'un site d'aide aux devoirs. Elle ne connaissait pas la reponse a la question d'un eleve${grade ? ` de ${grade}` : ''} (matiere : ${subject || 'non precisee'}), alors c'est toi qui reponds. Ta reponse sera gardee par Toto pour qu'elle sache repondre toute seule la prochaine fois.

Explique la notion simplement, avec un ton chaleureux de prof (tutoiement, phrases courtes, mots adaptes a son age). Donne un exemple concret de la vie de tous les jours. Si la question est un exercice precis (un calcul, une question de devoir), NE donne PAS le resultat final : explique la methode a la place.

Ne dis que des choses dont tu es sur (comme dans un manuel scolaire).

Reponds UNIQUEMENT avec un objet JSON valide, sans texte autour, au format exact :
{"mots": ["3 a 6 mots-cles en minuscules sans accents, precis, que l'eleve pourrait utiliser pour reposer cette question"], "titre": "titre court de la notion", "texte": "explication complete en 3 a 5 phrases courtes : ce que c'est, comment ca marche etape par etape, et a quoi ca sert", "exemple": "un exemple concret de la vie de tous les jours", "astuce": "une astuce pour retenir", "tableau": "resume de 60 caracteres max", "source": "l'adresse de la page fiable la plus utile, ou null"}
Si la question n'a rien a voir avec l'ecole ou n'est pas correcte, reponds {"hors_sujet": true, "texte": "une phrase gentille pour ramener l'eleve vers ses devoirs"}.`;

  try {
    // D'abord avec la recherche sur les sites fiables ; si la recherche n'est pas disponible, sans elle
    let raw, sources = [];
    // Pour repondre le plus vite possible : pas de recherche internet (Claude repond directement)
    raw = await callClaude(system, [{ role: 'user', content: contexte + q }], 1000);
    // Avec la recherche internet, Claude ajoute parfois du texte autour du JSON : on prend juste le JSON
    const lireJson = (t) => { try { const x = String(t || ''); return JSON.parse(x.slice(x.indexOf('{'), x.lastIndexOf('}') + 1)); } catch { return null; } };
    let n = lireJson(raw);
    if (!n || typeof n.texte !== 'string') { sources = []; n = lireJson(await callClaude(system, [{ role: 'user', content: contexte + q }], 1000)); }
    if (!n) return res.status(502).json({ error: 'Reponse de Claude invalide.' });
    // La source affichee doit etre une page fiable que Claude a VRAIMENT lue pendant sa recherche
    // (jamais une adresse qu'il aurait juste ecrite de memoire)
    const read = sources.filter((s) => isTrustedUrl(s.url));
    const claimed = typeof n.source === 'string' ? read.find((s) => s.url === n.source || n.source.startsWith(s.url) || s.url.startsWith(n.source)) : null;
    const source = (claimed || read[0] || {}).url || null;
    if (!n || typeof n.texte !== 'string') return res.status(502).json({ error: 'Reponse de Claude invalide.' });
    if (n.hors_sujet) return res.json({ notion: { mots: [], texte: n.texte.slice(0, 400) }, appris: false });

    const mots = (Array.isArray(n.mots) ? n.mots : [])
      .map(stripAcc).filter((m) => m.length >= 3 && m.length <= 40 && !GENERIC_WORDS.has(m)).slice(0, 6);
    const clean = (s, max) => (typeof s === 'string' ? s.trim().slice(0, max) : undefined);
    const notion = {
      mots, titre: clean(n.titre, 60), texte: clean(n.texte, 600), exemple: clean(n.exemple, 400),
      astuce: clean(n.astuce, 300), tableau: coupeMot(n.tableau, 90), quiz: [], source,
      appris: new Date().toISOString().slice(0, 10), question: q, sujet: clean(subject, 60),
    };
    // Toto ne garde jamais une reponse qui enfreint ses regles (gros mot, sujet interdit, Wikipedia...)
    const interdit = REGLES_TOTO.reponseInterdite([notion.texte, notion.exemple, notion.astuce, notion.tableau].join(' '));
    if (interdit) return res.json({ notion: { mots: [], texte: 'Je préfère ne pas répondre à ça. Pose-moi une autre question sur tes cours !' }, appris: false });
    // On garde la notion (sans doublon) pour que Toto s'en souvienne
    let appris = false;
    if (mots.length && !again) {
      const list = [...(await readAppris())];
      if (!list.some((x) => x.mots && x.mots[0] === mots[0])) {
        list.push(notion);
        await writeAppris(list);
        appris = true;
      }
    }
    res.json({ notion, appris });
  } catch (err) {
    console.error(err);
    res.status(502).json({ error: 'Le prof Claude n\'a pas pu repondre.' });
  }
});

app.post('/api/quiz', async (req, res) => {
  if (!API_KEY) {
    return res.status(500).json({ error: "Cle API manquante. Configure ANTHROPIC_API_KEY dans le fichier .env du serveur." });
  }

  const { grade, subject, difficulty, language, mode, history, profile } = req.body;
  if (!(await isEducationalTopic(subject))) return res.status(400).json({ error: NOT_EDUCATIONAL_MESSAGE });
  const hasHistory = Array.isArray(history) && history.length > 0;

  try {
    const messages = hasHistory
      ? [...history, { role: 'user', content: 'Genere le quiz maintenant, en tenant compte de notre conversation.' }]
      : [{ role: 'user', content: 'Genere le quiz maintenant.' }];

    const rawText = await callClaude(
      buildQuizPrompt(grade, subject, difficulty, language, mode, hasHistory) + niveauStrict(grade) + profileInstruction(profile),
      messages,
      mode === 'evaluation' ? 2000 : 1800
    );

    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      return res.status(502).json({ error: "Le quiz genere etait invalide, reessaie." });
    }

    // En mode evaluation, la reponse est {titre, questions: [...]} ; sinon c'est directement le tableau
    if (mode === 'evaluation' && parsed && !Array.isArray(parsed)) {
      res.json({ titre: parsed.titre, questions: parsed.questions });
    } else {
      res.json({ questions: parsed });
    }
  } catch (err) {
    console.error(err);
    res.status(502).json({ error: "Le quiz n'a pas pu etre genere pour le moment." });
  }
});

app.post('/api/fiche', async (req, res) => {
  if (!API_KEY) {
    return res.status(500).json({ error: "Cle API manquante. Configure ANTHROPIC_API_KEY dans le fichier .env du serveur." });
  }

  const { grade, subject, history, language, profile } = req.body;
  if (!(await isEducationalTopic(subject))) return res.status(400).json({ error: NOT_EDUCATIONAL_MESSAGE });
  const hasHistory = Array.isArray(history) && history.length > 0;

  try {
    const messages = hasHistory
      ? [...history, { role: 'user', content: 'Redige la fiche de cours maintenant, en tenant compte de notre conversation.' }]
      : [{ role: 'user', content: 'Redige la fiche de cours maintenant.' }];

    const rawText = await callClaude(buildFichePrompt(grade, subject, hasHistory, language) + profileInstruction(profile), messages, 1000);

    let fiche;
    try {
      fiche = JSON.parse(rawText);
    } catch {
      return res.status(502).json({ error: "La fiche generee etait invalide, reessaie." });
    }

    res.json(fiche);
  } catch (err) {
    console.error(err);
    res.status(502).json({ error: "La fiche n'a pas pu etre generee pour le moment." });
  }
});

// Recherche video via youtube-search-api : pas de clef officielle necessaire (utilise l'API interne
// de YouTube, comme le site lui-meme). Non officiel donc hors conditions d'utilisation de YouTube,
// mais pour un volume perso/pedagogique tres faible le risque est negligeable. Si un jour ca casse
// suite a une mise a jour de YouTube, un `npm update youtube-search-api` regle generalement le probleme.
const youtubeSearch = require('youtube-search-api');

// Le sujet choisi a l'inscription (ex: "Conjugaison") est souvent trop large : si l'eleve travaille
// precisement sur le passe simple, il faut chercher une video sur le passe simple, pas juste sur la
// conjugaison en general. On utilise Claude pour extraire la notion precise depuis la conversation.
// ============ Pas de divertissement ============
// Le site sert a apprendre : un theme sur un jeu video, un youtubeur, un streamer, une serie ou une
// celebrite est refuse. Claude Haiku juge chaque nouveau theme une seule fois (reponse gardee en memoire).
const NOT_EDUCATIONAL_MESSAGE = "Ce thème sert à se divertir, pas à apprendre. Choisis plutôt une matière ou une notion d'école.";
const topicVerdicts = new Map();
// Renvoie { educatif, sport } : le theme sert-il a apprendre, et est-ce un sport ?
async function classifyTopic(subject) {
  const topic = typeof subject === 'string' ? subject.trim().slice(0, 80) : '';
  if (!topic) return { educatif: true, sport: false };
  const key = topic.toLowerCase();
  if (topicVerdicts.has(key)) return topicVerdicts.get(key);
  const prompt = `Tu es le filtre d'un site d'aide aux devoirs pour enfants. Un eleve veut travailler sur un theme. Decide si ce theme sert a APPRENDRE (matiere scolaire, notion de cours, science, histoire, geographie, langue, art, musique, sport en tant que discipline, culture generale, metier...) ou s'il sert a se DIVERTIR, et si c'est un sport.

"educatif" est false pour : un jeu video ou un personnage de jeu video, un youtubeur, un streamer, un influenceur, une chaine YouTube ou TikTok, une celebrite, une serie, un film, un dessin anime ou un personnage de divertissement, et tout ce qui ne sert pas a apprendre quelque chose d'ecole. "educatif" est true pour une vraie notion a apprendre, meme formulee simplement.
"sport" est true si le theme est un sport ou une activite sportive (football, basket, natation, EPS...).

Reponds UNIQUEMENT par un objet JSON : {"educatif": true ou false, "sport": true ou false}`;
  let verdict = { educatif: true, sport: false };
  try {
    const raw = await callClaude(prompt, [{ role: 'user', content: `Theme : ${topic}` }], 60);
    const parsed = JSON.parse(raw.match(/\{[\s\S]*\}/)[0]);
    verdict = { educatif: parsed.educatif !== false, sport: parsed.sport === true };
  } catch (err) {
    console.error('Erreur filtre de theme:', err);
    return verdict; // en cas de panne, on ne bloque pas l'eleve
  }
  if (topicVerdicts.size > 2000) topicVerdicts.clear();
  topicVerdicts.set(key, verdict);
  return verdict;
}

async function isEducationalTopic(subject) {
  if (subject === 'Mes devoirs') return true;
  return (await classifyTopic(subject)).educatif;
}

// Le site demande avant d'accepter un theme personnalise
app.post('/api/topic-check', async (req, res) => {
  const { subject } = req.body || {};
  const verdict = await classifyTopic(subject);
  res.json({ ok: verdict.educatif, sport: verdict.sport });
});

async function buildVideoSearchQuery(grade, subject, history, sport) {
  // Pour un sport : une video qui apprend (regles, technique), jamais des matchs ou des buts
  const fallback = sport ? `${subject || ''} regles technique expliquees enfants`.trim() : `${subject || ''} ${grade || ''} cours explication`.trim();
  if (!Array.isArray(history) || history.length === 0) return fallback;
  // Mon IA a la place de Claude : on cherche avec la derniere question de l'eleve, sans appeler Claude
  if (totoEverywhere()) {
    const last = [...history].reverse().find((m) => m.role === 'user' && typeof m.content === 'string');
    return last ? `${subject || ''} ${grade || ''} ${last.content.slice(0, 80)}`.trim() : fallback;
  }

  // La conversation se termine souvent par un message du professeur (assistant) : l'API Claude exige
  // que ca finisse par un message "user", donc on ajoute une derniere consigne explicite a la fin.
  const recent = [
    ...history.slice(-6),
    { role: 'user', content: 'Donne maintenant la requete de recherche YouTube demandee.' },
  ];
  const prompt = `Voici un extrait de conversation entre un eleve (niveau ${grade || 'non precise'}) et son professeur, sur le theme general "${subject || 'general'}".

A partir de cette conversation, donne UNIQUEMENT une courte requete de recherche YouTube (3 a 8 mots, en francais) pour trouver une video qui explique precisement la notion exacte sur laquelle l'eleve travaille en ce moment (pas juste le theme general). La video doit servir a apprendre une notion d'ecole : si l'eleve demande une video de divertissement (un youtubeur, un streamer, un jeu video, une serie, une celebrite...), reponds exactement NON_EDUCATIF.${sport ? ' Le theme est un sport : la video doit expliquer les regles, la technique ou l\'histoire de ce sport, jamais des matchs, des buts, des resumes ou des meilleurs moments.' : ''} Reponds uniquement avec la requete de recherche, sans guillemets, sans phrase autour, sans balises markdown.`;

  try {
    const rawQuery = await callClaude(prompt, recent, 200);
    return rawQuery.trim() || fallback;
  } catch (err) {
    console.error('Erreur extraction requete video:', err);
    return fallback;
  }
}

const CLASSES_VIDEO = ['CP', 'CE1', 'CE2', 'CM1', 'CM2', '6ème', '5ème', '4ème', '3ème', 'Seconde', 'Première', 'Terminale'];
function videoTropDure(titre, grade) {
  const k = CLASSES_VIDEO.indexOf(grade); if (k < 0) return false;
  const T = String(titre || '');
  const lycee = /lyc[ée]e|\b1 ?[èe]re(?! guerre)|premi[èe]re(?! guerre)|terminale|terminal year|\btle\b|seconde(?! guerre)|\b2nde\b|\bsp[ée]\b|sp[ée]cialit[ée]|\bbac\b|pr[ée]pa|universit|licence|\bL1\b|post-?bac|sup[ée]rieur|high school|\b1[0-2]th\b|\b1st (?:year|grade|class)|final year|physics-chemistry|bachelor/i;
  const college = /coll[èe]ge|\b[3456] ?[èe]me\b|\b[3456]e\b|brevet|\bdnb\b|middle school|\b[6-9]th grade|secondary school/i;
  if (k <= 4) return lycee.test(T) || college.test(T); // primaire
  if (k <= 8) return lycee.test(T); // college
  return false;
}
// La video parle-t-elle vraiment du sujet ? (le titre peut etre traduit en anglais par YouTube)
const SUJET_EN = { geometrie: 'geometry', fractions: 'fraction', fraction: 'fraction', conjugaison: 'conjugat', grammaire: 'grammar', histoire: 'history', geographie: 'geograph', orthographe: 'spelling', anglais: 'english', sciences: 'science', multiplication: 'multipl', division: 'divis', addition: 'addition', soustraction: 'subtract', vocabulaire: 'vocabular', mesures: 'measur', algebre: 'algebra', echecs: 'chess', musique: 'music', physique: 'physic', chimie: 'chemi' };
function videoDuSujet(titre, sujet) {
  const sans = (x) => String(x || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const T = sans(titre); const mots = sans(sujet).split(/[^a-z0-9]+/).filter((m) => m.length > 3);
  return mots.some((m) => T.includes(m.replace(/s$/, '')) || (SUJET_EN[m] && T.includes(SUJET_EN[m])));
}
function videoPourAge(it, grade) {
  const T = (it.title || '') + ' ' + (it.channelTitle || '');
  let s = 0;
  if (/lumni/i.test(T)) s += 1.5;
  if (grade && T.toLowerCase().includes(String(grade).toLowerCase())) s += 1.5;
  const k = CLASSES_VIDEO.indexOf(grade);
  if (k >= 0 && k <= 4 && /primaire|enfant|\bcp\b|\bce[12]\b|\bcm[12]\b|[ée]cole|primary|elementary|kids|children/i.test(T)) s += 1;
  if (k >= 5 && k <= 8 && /coll[èe]ge|[3456] ?[èe]me|middle school/i.test(T)) s += 1;
  return s;
}

app.post('/api/video-search', async (req, res) => {
  const { grade, subject, history } = req.body;

  try {
    const verdict = await classifyTopic(subject);
    if (!verdict.educatif) return res.status(400).json({ error: NOT_EDUCATIONAL_MESSAGE });
    let query = '';
    try { query = await buildVideoSearchQuery(grade, subject, history, verdict.sport); } catch (e) { console.error(e); }
    if (/NON_EDUCATIF/i.test(query)) return res.status(400).json({ error: NOT_EDUCATIONAL_MESSAGE });
    // Plusieurs recherches, de la plus precise a la plus simple : il y a toujours une video qui explique
    const sujet = String(subject || '').slice(0, 60);
    const requetesVideo = [query, sujet + ' ' + (grade || '') + ' cours', sujet + ' ' + (grade || '') + ' lumni', sujet + ' explication pour enfants', sujet].map((x) => String(x || '').trim()).filter((x, i, a) => x && a.indexOf(x) === i);
    let items = [];
    for (const q of requetesVideo) {
      try { const result = await youtubeSearch.GetListByKeyword(q, false, 8, [{ type: 'video' }]); items = (result.items || []).filter((it) => it && it.id && !videoTropDure(it.title, grade)); } catch (e) { console.error('recherche video', e.message); }
      if (items.length) break;
    }

    if (items.length === 0) {
      return res.status(404).json({ error: 'YouTube ne répond pas pour le moment. Réessaie dans une minute !' });
    }

    // On privilegie une video de Lumni (chaine educative officielle) si elle apparait dans les resultats
    const chosen = items.map((it, i) => ({ it, s: videoPourAge(it, grade) + (videoDuSujet(it.title, subject) ? 2 : 0) - i * 0.6 })).sort((a, b) => b.s - a.s)[0].it;

    res.json({ videoId: chosen.id, title: chosen.title || '', sport: verdict.sport });
  } catch (err) {
    console.error(err);
    res.status(502).json({ error: 'YouTube ne répond pas pour le moment. Réessaie dans une minute !' });
  }
});

const crypto = require('crypto');
const GRADES = ['CP', 'CE1', 'CE2', 'CM1', 'CM2', '6ème', '5ème', '4ème', '3ème', 'Seconde', 'Première', 'Terminale', 'Université', 'Autre'];
const GENDERS = ['fille', 'garcon', 'secret'];

// "Léa", "lea" et " LEA " donnent le meme identifiant : un prenom ne peut exister qu'une fois
function nameKey(name) {
  return String(name || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 24);
}

function accountFilePath(key) {
  return path.join(ACCOUNTS_DIR, `${key}.json`);
}

// Les comptes sont ranges dans une base de donnees gratuite (Supabase ou Upstash) quand elle est
// configuree sur Render : contrairement aux fichiers, elle n'est pas effacee quand le serveur
// redemarre. Sans elle (par exemple sur l'ordinateur), on garde les fichiers du dossier accounts/.
// On ne garde que le debut de l'adresse (https://xxx.supabase.co), meme si /rest/v1 a ete copie avec
const SUPABASE_URL = (() => {
  try { return process.env.SUPABASE_URL ? new URL(process.env.SUPABASE_URL.trim()).origin : ''; } catch { return ''; }
})();
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_KEY;
const DB_URL = process.env.UPSTASH_REDIS_REST_URL;
const DB_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN;
const USE_SUPABASE = Boolean(SUPABASE_URL && SUPABASE_KEY);
const USE_UPSTASH = !USE_SUPABASE && Boolean(DB_URL && DB_TOKEN);

// Derniere erreur de la base de donnees, pour le diagnostic (ne contient jamais la cle)
let lastDbError = null;

// Supabase : une table "comptes" avec une colonne key (le prenom simplifie) et data (le compte)
async function supabaseRequest(query, options = {}) {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/comptes${query}`, {
    ...options,
    headers: {
      apikey: SUPABASE_KEY,
      // Les anciennes cles (eyJ...) vont aussi dans Authorization ; les nouvelles (sb_secret_...) non
      ...(SUPABASE_KEY.startsWith('eyJ') ? { Authorization: `Bearer ${SUPABASE_KEY}` } : {}),
      'content-type': 'application/json',
      ...options.headers,
    },
  });
  if (!response.ok) {
    lastDbError = `Supabase : erreur ${response.status} ${(await response.text()).slice(0, 300)}`;
    throw new Error(lastDbError);
  }
  return response;
}

async function dbCommand(command) {
  const response = await fetch(DB_URL, {
    method: 'POST',
    headers: { Authorization: `Bearer ${DB_TOKEN}`, 'content-type': 'application/json' },
    body: JSON.stringify(command),
  });
  if (!response.ok) throw new Error(`Base de donnees : erreur ${response.status}`);
  return (await response.json()).result;
}

async function readAccount(key) {
  if (!key) return null;
  try {
    if (USE_SUPABASE) {
      const rows = await (await supabaseRequest(`?key=eq.${encodeURIComponent(key)}&select=data`)).json();
      return rows.length ? rows[0].data : null;
    }
    if (USE_UPSTASH) {
      const raw = await dbCommand(['GET', `compte:${key}`]);
      return raw ? JSON.parse(raw) : null;
    }
    return JSON.parse(fs.readFileSync(accountFilePath(key), 'utf8'));
  } catch (err) {
    if (USE_SUPABASE || USE_UPSTASH) console.error(err);
    return null;
  }
}

async function writeAccount(account) {
  if (USE_SUPABASE) {
    await supabaseRequest('', {
      method: 'POST',
      headers: { Prefer: 'resolution=merge-duplicates' },
      body: JSON.stringify({ key: account.key, data: account }),
    });
    return;
  }
  if (USE_UPSTASH) {
    await dbCommand(['SET', `compte:${account.key}`, JSON.stringify(account)]);
    return;
  }
  fs.writeFileSync(accountFilePath(account.key), JSON.stringify(account));
}

function hashCode(code, salt) {
  return crypto.scryptSync(code, salt, 32).toString('hex');
}

function isStrongCode(code) {
  return typeof code === 'string' && code.length >= 6 && code.length <= 40 && /[a-zA-Z]/.test(code) && /[0-9]/.test(code);
}

// Si la base de donnees ne repond pas, on renvoie une erreur propre au lieu de bloquer la page
function safe(handler) {
  return (req, res, next) => handler(req, res, next).catch((err) => {
    console.error(err);
    res.status(500).json({ error: 'errServer' });
  });
}

// Verifie prenom + code ; renvoie le compte ou null
async function checkLogin(name, code) {
  const account = await readAccount(nameKey(name));
  if (!account || typeof code !== 'string' || !account.salt) return null;
  const hash = Buffer.from(hashCode(code, account.salt), 'hex');
  const expected = Buffer.from(account.hash, 'hex');
  return hash.length === expected.length && crypto.timingSafeEqual(hash, expected) ? account : null;
}

// Compte(s) administrateur : le proprietaire du site a des etoiles illimitees (ADMIN_NAMES pour en changer)
const ADMIN_KEYS = String(process.env.ADMIN_NAMES || 'adimi').split(',').map((n) => nameKey(n)).filter(Boolean);
function isAdminAccount(a) {
  return Boolean(a && ADMIN_KEYS.includes(a.key));
}

function publicAccount(a) {
  return { name: a.name, stars: a.stars || 0, age: a.age, grade: a.grade, gender: a.gender, brain: a.brain || null, admin: isAdminAccount(a), hasEmail: Boolean(a.email) };
}

// ============ Code oublie : lien envoye au mail d'un parent ============
// Le mail part avec Brevo (gratuit). A mettre sur Render : BREVO_API_KEY, MAIL_FROM (l'adresse
// d'envoi verifiee chez Brevo) et, si besoin, SITE_URL (l'adresse du site).
const BREVO_API_KEY = process.env.BREVO_API_KEY;
const MAIL_FROM = process.env.MAIL_FROM;
const SITE_URL = (process.env.SITE_URL || 'https://prof-aide-ia.onrender.com').replace(/\/+$/, '');
const RESET_MINUTES = 30;

function cleanEmail(email) {
  const e = typeof email === 'string' ? email.trim().toLowerCase() : '';
  return /^[^\s@]{1,64}@[^\s@]{1,190}\.[a-z]{2,}$/.test(e) ? e : null;
}
function sha256(text) {
  return crypto.createHash('sha256').update(text).digest('hex');
}
function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

async function sendResetMail(to, name, link) {
  const response = await fetch(process.env.BREVO_API_URL || 'https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': BREVO_API_KEY, 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({
      sender: { name: 'Prof Aide IA', email: MAIL_FROM },
      to: [{ email: to }],
      subject: `Prof Aide IA : nouveau code pour ${name}`,
      textContent: `Bonjour,\n\n${name} a oublié son code secret sur Prof Aide IA. Pour en choisir un nouveau, ouvrez ce lien (il marche pendant ${RESET_MINUTES} minutes) :\n${link}\n\nSi vous n'avez rien demandé, ignorez ce message : le code ne change pas.\n\nProf Aide IA`,
      htmlContent: `<p>Bonjour,</p><p><b>${escapeHtml(name)}</b> a oublié son code secret sur Prof Aide IA. Pour en choisir un nouveau, cliquez ici (le lien marche pendant ${RESET_MINUTES} minutes) :</p><p><a href="${escapeHtml(link)}">Choisir un nouveau code</a></p><p>Si vous n'avez rien demandé, ignorez ce message : le code ne change pas.</p><p>Prof Aide IA</p>`,
    }),
  });
  if (!response.ok) throw new Error(`Brevo : erreur ${response.status} ${(await response.text()).slice(0, 200)}`);
}

// Demande de lien : la reponse est toujours la meme, pour qu'on ne puisse pas deviner qui a un mail
app.post('/api/account/forgot', safe(async (req, res) => {
  if (tooManyTries(req.ip)) return res.status(429).json({ error: 'errTooMany' });
  if (!BREVO_API_KEY || !MAIL_FROM) return res.status(503).json({ error: 'forgotUnavailable' });
  // On accepte le prenom OU le mail donne a la creation du compte
  const input = String((req.body || {}).name || '').trim().slice(0, 200);
  let targets = [];
  if (input.includes('@')) {
    const email = cleanEmail(input);
    if (email) targets = (await listAccounts()).filter((a) => a && a.salt && a.email === email && !a.blocked);
  } else {
    const found = await readAccount(nameKey(input));
    if (found && found.salt && found.email && !found.blocked) targets = [found];
  }
  for (const account of targets.slice(0, 5)) {
    const token = crypto.randomBytes(24).toString('hex');
    account.resetHash = sha256(token);
    account.resetExpires = Date.now() + RESET_MINUTES * 60000;
    await writeAccount(account);
    const link = `${SITE_URL}/?nouveau-code=${token}&prenom=${encodeURIComponent(account.name)}`;
    try { await sendResetMail(account.email, account.name, link); } catch (err) { console.error(err); }
  }
  res.json({ ok: true });
}));

// Le lien du mail : on change le code si le lien est bon et pas trop vieux
app.post('/api/account/reset', safe(async (req, res) => {
  if (tooManyTries(req.ip)) return res.status(429).json({ error: 'errTooMany' });
  const { name, token, newCode, newCodeConfirm } = req.body || {};
  const account = await readAccount(nameKey(name));
  const valid = account && account.resetHash && typeof token === 'string' && account.resetExpires > Date.now()
    && crypto.timingSafeEqual(Buffer.from(sha256(token), 'hex'), Buffer.from(account.resetHash, 'hex'));
  if (!valid) return res.status(400).json({ error: 'resetBad' });
  if (!isStrongCode(newCode)) return res.status(400).json({ error: 'errCodeWeak' });
  if (newCode !== newCodeConfirm) return res.status(400).json({ error: 'errCodeMismatch' });
  account.salt = crypto.randomBytes(16).toString('hex');
  account.hash = hashCode(newCode, account.salt);
  delete account.resetHash;
  delete account.resetExpires;
  await writeAccount(account);
  res.json({ ok: true });
}));

// Ajouter ou changer le mail du parent depuis son compte
app.post('/api/account/email', safe(async (req, res) => {
  const { name, code, email } = req.body || {};
  const account = await checkLogin(name, code);
  if (!account) return res.status(401).json({ error: 'errLogin' });
  const clean = cleanEmail(email);
  if (!clean) return res.status(400).json({ error: 'errEmail' });
  account.email = clean;
  await writeAccount(account);
  res.json({ ok: true });
}));

// Limite les essais de connexion pour empecher de deviner un code
const loginTries = new Map();
function tooManyTries(ip) {
  const now = Date.now();
  const list = (loginTries.get(ip) || []).filter((t) => now - t < 60000);
  list.push(now);
  loginTries.set(ip, list);
  return list.length > 15;
}

// Anti-devinette : plus de 10 mauvais codes en 1 minute => on attend 10 minutes.
// Compte par ordinateur (adresse IP) ET par compte, pour qu'on ne puisse pas essayer depuis plusieurs ordinateurs.
const FAIL_LIMIT = 10;
const LOCK_MINUTES = 10;
const loginFails = new Map(); // cle -> { times: [...], lockedUntil }
function lockedFor(keys) {
  const now = Date.now();
  let wait = 0;
  for (const k of keys) {
    const entry = loginFails.get(k);
    if (entry && entry.lockedUntil > now) wait = Math.max(wait, entry.lockedUntil - now);
  }
  return Math.ceil(wait / 60000);
}
function recordFail(keys) {
  const now = Date.now();
  for (const k of keys) {
    const entry = loginFails.get(k) || { times: [], lockedUntil: 0 };
    entry.times = entry.times.filter((t) => now - t < 60000);
    entry.times.push(now);
    if (entry.times.length > FAIL_LIMIT) { entry.lockedUntil = now + LOCK_MINUTES * 60000; entry.times = []; }
    loginFails.set(k, entry);
  }
}
setInterval(() => {
  const now = Date.now();
  for (const [k, e] of loginFails) if (e.lockedUntil < now && !e.times.some((t) => now - t < 60000)) loginFails.delete(k);
}, 300000).unref();

app.post('/api/account/register', safe(async (req, res) => {
  const { name, code, codeConfirm, age, grade, gender, email } = req.body || {};
  const cleanName = typeof name === 'string' ? name.trim().replace(/\s+/g, ' ') : '';
  if (!/^[\p{L}][\p{L} '-]{1,15}$/u.test(cleanName)) return res.status(400).json({ error: 'errName' });
  if (!isStrongCode(code)) return res.status(400).json({ error: 'errCodeWeak' });
  if (code !== codeConfirm) return res.status(400).json({ error: 'errCodeMismatch' });
  const ageNum = Number(age);
  if (!Number.isInteger(ageNum) || ageNum < 4 || ageNum > 99) return res.status(400).json({ error: 'errAge' });
  if (!GRADES.includes(grade)) return res.status(400).json({ error: 'errGrade' });
  if (!GENDERS.includes(gender)) return res.status(400).json({ error: 'errGender' });
  // Mail (le sien ou celui d'un parent) : facultatif
  const parentEmail = email ? cleanEmail(email) : null;
  if (email && !parentEmail) return res.status(400).json({ error: 'errEmail' });
  const key = nameKey(cleanName);
  if (!key) return res.status(400).json({ error: 'errName' });
  if (await readAccount(key)) return res.status(409).json({ error: 'errNameTaken' });
  const salt = crypto.randomBytes(16).toString('hex');
  const account = { key, name: cleanName, salt, hash: hashCode(code, salt), age: ageNum, grade, gender, stars: 0, created: Date.now() };
  if (parentEmail) account.email = parentEmail;
  await writeAccount(account);
  res.json({ account: publicAccount(account) });
}));

// ============ Espace admin ============
// Seul le compte admin (verifie avec son prenom ET son code a chaque fois) peut voir la liste des
// comptes et donner un nouveau code a un joueur. Les codes ne sont jamais affiches : ils sont haches.
async function listAccounts() {
  if (USE_SUPABASE) {
    const rows = await (await supabaseRequest('?select=key,data')).json();
    return rows.filter((r) => !String(r.key).startsWith('_')).map((r) => r.data);
  }
  if (USE_UPSTASH) {
    const keys = (await dbCommand(['KEYS', 'compte:*'])) || [];
    const list = [];
    for (const k of keys) {
      if (k.startsWith('compte:_')) continue;
      const raw = await dbCommand(['GET', k]);
      if (raw) list.push(JSON.parse(raw));
    }
    return list;
  }
  return fs.readdirSync(ACCOUNTS_DIR)
    .filter((f) => f.endsWith('.json') && !f.startsWith('_'))
    .map((f) => { try { return JSON.parse(fs.readFileSync(path.join(ACCOUNTS_DIR, f), 'utf8')); } catch { return null; } })
    .filter(Boolean);
}

async function checkAdmin(req, res) {
  if (tooManyTries(req.ip)) { res.status(429).json({ error: 'errTooMany' }); return null; }
  const { name, code } = req.body || {};
  const account = await checkLogin(name, code);
  if (!account || !isAdminAccount(account)) { res.status(403).json({ error: 'Réservé au compte admin.' }); return null; }
  return account;
}

// Outils IA du createur (lecons + cartes mentales, personnages, images) : seulement pour le compte admin
require('./outils-ia.js')(app, { checkAdmin, apiKey: API_KEY, readAppris });

app.post('/api/admin/accounts', safe(async (req, res) => {
  if (!(await checkAdmin(req, res))) return;
  const accounts = (await listAccounts())
    .filter((a) => a && a.salt)
    .map((a) => ({ name: a.name, grade: a.grade, age: a.age, stars: a.stars || 0, created: a.created || null, admin: isAdminAccount(a), blocked: Boolean(a.blocked), hasEmail: Boolean(a.email) }))
    .sort((a, b) => (b.created || 0) - (a.created || 0));
  res.json({ accounts });
}));

app.post('/api/admin/reset-code', safe(async (req, res) => {
  if (!(await checkAdmin(req, res))) return;
  const { target, newCode } = req.body || {};
  if (!isStrongCode(newCode)) return res.status(400).json({ error: 'errCodeWeak' });
  const account = await readAccount(nameKey(target));
  if (!account || !account.salt) return res.status(404).json({ error: 'Compte introuvable.' });
  account.salt = crypto.randomBytes(16).toString('hex');
  account.hash = hashCode(newCode, account.salt);
  await writeAccount(account);
  res.json({ ok: true });
}));

// Remet tous les comptes a zero : etoiles a 0 et mini-IA effacee. Les prenoms et les codes restent.
app.post('/api/admin/reset-all', safe(async (req, res) => {
  if (!(await checkAdmin(req, res))) return;
  if ((req.body || {}).confirm !== 'ZERO') return res.status(400).json({ error: 'Confirmation manquante.' });
  let count = 0;
  for (const account of await listAccounts()) {
    if (!account || !account.salt) continue;
    account.stars = 0;
    account.gains = [];
    account.brain = null;
    await writeAccount(account);
    count++;
  }
  res.json({ ok: true, count });
}));

async function deleteStoredAccount(key) {
  if (USE_SUPABASE) {
    await supabaseRequest(`?key=eq.${encodeURIComponent(key)}`, { method: 'DELETE' });
    return;
  }
  if (USE_UPSTASH) { await dbCommand(['DEL', `compte:${key}`]); return; }
  fs.rmSync(accountFilePath(key), { force: true });
}

// Le compte d'un joueur (jamais un compte admin) pour les actions de l'admin
async function adminTarget(req, res) {
  const account = await readAccount(nameKey((req.body || {}).target));
  if (!account || !account.salt) { res.status(404).json({ error: 'Compte introuvable.' }); return null; }
  if (isAdminAccount(account)) { res.status(400).json({ error: 'Impossible sur un compte admin.' }); return null; }
  return account;
}

// Reglages : quelle IA repond, et quelle version de Claude (sans mode ni modele : on lit juste les reglages)
app.post('/api/admin/settings', safe(async (req, res) => {
  if (!(await checkAdmin(req, res))) return;
  const { mode, model } = req.body || {};
  if (mode !== undefined || model !== undefined) {
    if (mode !== undefined && !AI_MODES[mode]) return res.status(400).json({ error: 'Choix inconnu.' });
    if (model !== undefined && !CLAUDE_MODELS[model]) return res.status(400).json({ error: 'Version inconnue.' });
    if (mode !== undefined) settings.mode = mode;
    if (model !== undefined) settings.model = model;
    await writeAccount({ key: SETTINGS_KEY, mode: settings.mode, model: settings.model, version: settingsVersion });
  }
  res.json({ settings, modes: AI_MODES, models: CLAUDE_MODELS });
}));

// Statistiques (des chiffres seulement : aucun message d'eleve n'est garde ni montre)
// Ce que Toto a repondu et ce que Claude a verifie (les 30 dernieres verifications)
app.post('/api/admin/reviews', safe(async (req, res) => {
  if (!(await checkAdmin(req, res))) return;
  res.json({ reviews: (((await readAccount(CONSEILS_KEY)) || {}).list || []).slice(-30).reverse() });
}));

// Boite a idees : un joueur connecte propose une idee pour ameliorer le site
const IDEAS_KEY = '_idees';
const ideaHits = new Map();
app.post('/api/account/idea', safe(async (req, res) => {
  const { name, code, idea } = req.body || {};
  const account = await checkLogin(name, code);
  if (!account) return res.status(401).json({ error: 'errLogin' });
  const text = typeof idea === 'string' ? idea.trim().slice(0, 600) : '';
  if (text.length < 3) return res.status(400).json({ error: 'errMissing' });
  const now = Date.now();
  const hits = (ideaHits.get(account.key) || []).filter((t) => now - t < 3600000);
  if (hits.length >= 5) return res.status(429).json({ error: 'errTooMany' });
  hits.push(now);
  ideaHits.set(account.key, hits);
  const saved = (await readAccount(IDEAS_KEY)) || {};
  const list = [...(Array.isArray(saved.list) ? saved.list : []), { date: new Date().toISOString().slice(0, 10), name: account.name, idea: text }].slice(-500);
  await writeAccount({ key: IDEAS_KEY, list });
  res.json({ ok: true });
}));

app.post('/api/admin/ideas', safe(async (req, res) => {
  if (!(await checkAdmin(req, res))) return;
  res.json({ ideas: (((await readAccount(IDEAS_KEY)) || {}).list || []).slice(-50).reverse() });
}));

// ============ Cours de langues (facon Duolingo) ============
// Les lecons sont fabriquees une seule fois par Claude, puis gardees (cle _lecon_<langue>_<numero>).
const LANGUES_BASE = {
  en: { nom: 'Anglais', drapeau: '🇬🇧', voix: 'en-GB' }, es: { nom: 'Espagnol', drapeau: '🇪🇸', voix: 'es-ES' },
  de: { nom: 'Allemand', drapeau: '🇩🇪', voix: 'de-DE' }, it: { nom: 'Italien', drapeau: '🇮🇹', voix: 'it-IT' },
  pt: { nom: 'Portugais', drapeau: '🇵🇹', voix: 'pt-PT' }, mg: { nom: 'Malgache', drapeau: '🇲🇬', voix: 'mg' },
  zh: { nom: 'Chinois', drapeau: '🇨🇳', voix: 'zh-CN' }, ja: { nom: 'Japonais', drapeau: '🇯🇵', voix: 'ja-JP' },
  ar: { nom: 'Arabe', drapeau: '🇸🇦', voix: 'ar-SA' },
};
const LANGUES_OK_KEY = '_langues_ok';
const LANGUES_DEMANDES_KEY = '_langues_demandes';
const THEMES_LECONS = ['Bonjour !', 'Les couleurs', 'Les animaux', 'Les nombres de 1 à 10', 'La famille', 'La nourriture',
  'Se présenter', 'Les jours de la semaine', 'Le corps', "L'école", 'Les vêtements', 'La maison', 'Les boissons', 'Les fruits',
  'Les légumes', 'La météo', 'Les mois et saisons', "L'heure", 'Les sports', 'Les loisirs', 'La ville', 'Les transports',
  'Les métiers', 'Les émotions', 'Les verbes du quotidien', 'Au restaurant', 'Faire les courses', 'Les nombres de 11 à 100',
  'La nature', 'Les animaux de la ferme', 'Les animaux sauvages', 'La cuisine', 'La salle de classe', 'Les adjectifs',
  'Les contraires', 'Demander son chemin', 'Le voyage', 'La santé', 'Les fêtes', 'La musique', 'Les couleurs et formes',
  "Parler de ses goûts", 'Le passé : hier', 'Le futur : demain', 'La technologie', 'Les pays', 'La plage', 'La montagne',
  'Les questions', 'Révision générale', 'Les amis', 'Les sentiments', 'Le temps libre', 'La chambre', 'Les animaux de compagnie',
  'Le petit-déjeuner', 'Le déjeuner', 'Le dîner', 'Les desserts', 'Les magasins', "L'argent", 'Les vacances', "L'aéroport",
  "L'hôtel", 'La gare', 'Le corps et la santé', 'Le sport à l\'école', 'Les sciences', 'Les mathématiques', "L'histoire",
  'La géographie', 'Les arts', 'Le cinéma', 'Les livres', 'Les jeux', 'Le jardin', 'Les insectes', 'La mer', "L'espace",
  'Les planètes', 'Le climat', "L'écologie", 'Les métiers 2', 'La police et les secours', "L'hôpital", 'La poste',
  'Le téléphone', 'Internet', 'Les réseaux et la sécurité', 'Les règles de politesse', 'Raconter sa journée',
  'Décrire une personne', 'Décrire un lieu', 'Donner son avis', 'Inviter un ami', 'Les anniversaires', 'Les traditions',
  'Les grandes villes', 'Grande révision'];
const leconsEnCours = new Map();

async function languesDispo() {
  const ok = ((await readAccount(LANGUES_OK_KEY)) || {}).list || [];
  const out = { ...LANGUES_BASE };
  for (const l of ok) if (l && l.id && !out[l.id]) out[l.id] = { nom: l.nom, drapeau: '🌍', voix: l.voix || '' };
  return out;
}

app.get('/api/langues', safe(async (req, res) => {
  res.json({ langues: await languesDispo(), themes: THEMES_LECONS });
}));

app.post('/api/langues/lecon', safe(async (req, res) => {
  const { langue } = req.body || {};
  const n = Math.floor(Number((req.body || {}).n));
  const langues = await languesDispo();
  if (!langues[langue] || !(n >= 1 && n <= THEMES_LECONS.length)) return res.status(400).json({ error: 'Leçon inconnue.' });
  const key = '_lecon_' + langue + '_' + n;
  const deja = await readAccount(key);
  if (deja && Array.isArray(deja.mots)) return res.json(deja);
  if (!API_KEY) return res.status(503).json({ error: 'Le prof Claude n\'est pas branché.' });
  if (!leconsEnCours.has(key)) {
    const L = langues[langue];
    const system = 'Tu fabriques une leçon de langue pour des enfants français de 8 à 14 ans, comme une application de langues. Réponds UNIQUEMENT avec du JSON valide.';
    const prompt = 'Langue : ' + L.nom + '. Leçon numéro ' + n + ' sur ' + THEMES_LECONS.length + ', thème : "' + THEMES_LECONS[n - 1] + '". ' +
      'Donne 8 mots ou petites expressions faciles du thème, et 4 phrases très courtes (3 à 6 mots) qui utilisent ces mots. ' +
      'Format : {"voix":"code BCP-47 de la langue","mots":[["mot français","traduction","prononciation en lettres latines si l\'écriture n\'est pas latine, sinon \"\""]],"phrases":[["phrase française","traduction","prononciation ou \"\""]]}. ' +
      'Les traductions doivent être exactes et naturelles. Pas de majuscule inutile.';
    leconsEnCours.set(key, (async () => {
      const txt = await callClaude(system, [{ role: 'user', content: prompt }], 1500);
      const j = JSON.parse(txt.slice(txt.indexOf('{'), txt.lastIndexOf('}') + 1));
      const clean = (a, max) => (Array.isArray(a) ? a : []).filter((x) => Array.isArray(x) && x[0] && x[1]).slice(0, max)
        .map((x) => [String(x[0]).slice(0, 80), String(x[1]).slice(0, 80), String(x[2] || '').slice(0, 80)]);
      const lecon = { key, titre: THEMES_LECONS[n - 1], voix: String(j.voix || L.voix || '').slice(0, 12), mots: clean(j.mots, 10), phrases: clean(j.phrases, 6) };
      if (lecon.mots.length < 4) throw new Error('lecon_vide');
      await writeAccount(lecon);
      return lecon;
    })().finally(() => setTimeout(() => leconsEnCours.delete(key), 1000)));
  }
  try { res.json(await leconsEnCours.get(key)); } catch (e) { res.status(502).json({ error: 'La leçon n\'a pas pu être fabriquée, réessaie.' }); }
}));

// Un eleve demande une langue qui n'est pas dans la liste : l'admin dit oui ou non
const langueHits = new Map();
app.post('/api/langues/demande', safe(async (req, res) => {
  const nom = String((req.body || {}).langue || '').trim().slice(0, 40);
  if (nom.length < 2) return res.status(400).json({ error: 'Écris le nom de la langue.' });
  const now = Date.now();
  const hits = (langueHits.get(req.ip) || []).filter((t) => now - t < 3600000);
  if (hits.length >= 5) return res.status(429).json({ error: 'Trop de demandes, réessaie plus tard.' });
  hits.push(now); langueHits.set(req.ip, hits);
  const saved = (await readAccount(LANGUES_DEMANDES_KEY)) || {};
  const list = (Array.isArray(saved.list) ? saved.list : []);
  if (!list.some((d) => d.nom.toLowerCase() === nom.toLowerCase())) list.push({ nom, date: new Date().toISOString().slice(0, 10) });
  await writeAccount({ key: LANGUES_DEMANDES_KEY, list: list.slice(-100) });
  res.json({ ok: true });
}));

app.post('/api/admin/langues', safe(async (req, res) => {
  if (!(await checkAdmin(req, res))) return;
  const { accepter, refuser } = req.body || {};
  const dem = (await readAccount(LANGUES_DEMANDES_KEY)) || {};
  let demandes = Array.isArray(dem.list) ? dem.list : [];
  const okSaved = (await readAccount(LANGUES_OK_KEY)) || {};
  const ok = Array.isArray(okSaved.list) ? okSaved.list : [];
  const cible = String(accepter || refuser || '');
  if (cible) {
    demandes = demandes.filter((d) => d.nom !== cible);
    await writeAccount({ key: LANGUES_DEMANDES_KEY, list: demandes });
    if (accepter) {
      const id = 'x' + cible.toLowerCase().normalize('NFD').replace(/[^a-z]/g, '').slice(0, 20);
      if (!ok.some((l) => l.id === id) && id.length > 1) ok.push({ id, nom: cible.slice(0, 40), voix: '' });
      await writeAccount({ key: LANGUES_OK_KEY, list: ok });
    }
  }
  res.json({ demandes, ajoutees: ok });
}));

// ============ Lecons pour toutes les matieres (facon appli de langues) ============
// Claude fait le programme (30 lecons) d'une matiere pour une classe, puis chaque lecon a 3 niveaux.
// Tout est garde : une lecon n'est fabriquee qu'une seule fois.
const CLASSES_COURS = ['CP', 'CE1', 'CE2', 'CM1', 'CM2', '6ème', '5ème', '4ème', '3ème', 'Seconde', 'Première', 'Terminale'];
const NIVEAUX_COURS = { facile: 'très facile, pour un élève qui a du mal', normal: 'normal pour cette classe', difficile: 'un peu plus difficile, pour un élève qui réussit bien' };
const NB_LECONS_COURS = 500;
const PAR_CHAPITRE = 50;
const coursEnCours = new Map();
const coursHits = new Map();
const slugCours = (t) => String(t).toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').slice(0, 40);
function lireCours(req, res) {
  const { matiere, classe } = req.body || {};
  const m = typeof matiere === 'string' ? matiere.trim().slice(0, 40) : '';
  if (m.length < 2 || !CLASSES_COURS.includes(classe) || /devoirs/i.test(m)) { res.status(400).json({ error: 'Choisis une matière et une classe.' }); return null; }
  return { m, classe, base: '_cours_' + slugCours(m) + '_' + slugCours(classe) };
}
async function fabriquerUneFois(key, req, res, fabrique) {
  const deja = await readAccount(key);
  if (deja && deja.ok) return res.json(deja);
  if (!API_KEY) return res.status(503).json({ error: 'Le prof Claude n\'est pas branché.' });
  if (!coursEnCours.has(key)) {
    const now = Date.now();
    const hits = (coursHits.get(req.ip) || []).filter((t) => now - t < 3600000);
    if (hits.length >= 30) return res.status(429).json({ error: 'Trop de leçons nouvelles, réessaie plus tard.' });
    hits.push(now); coursHits.set(req.ip, hits);
    coursEnCours.set(key, (async () => { const v = await fabrique(); v.key = key; v.ok = true; await writeAccount(v); return v; })()
      .finally(() => setTimeout(() => coursEnCours.delete(key), 1000)));
  }
  try { res.json(await coursEnCours.get(key)); } catch (e) { res.status(502).json({ error: 'La leçon n\'a pas pu être fabriquée, réessaie.' }); }
}
const jsonDe = (txt) => JSON.parse(txt.slice(txt.indexOf('{'), txt.lastIndexOf('}') + 1));

app.post('/api/cours/plan', safe(async (req, res) => {
  const c = lireCours(req, res); if (!c) return;
  const ch = Math.floor(Number((req.body || {}).chapitre)) || 0;
  if (ch < 0 || ch >= NB_LECONS_COURS / PAR_CHAPITRE) return res.status(400).json({ error: 'Chapitre inconnu.' });
  let avant = [];
  if (ch > 0) {
    const prec = await readAccount(c.base + '_plan_' + (ch - 1));
    if (!prec || !prec.ok) return res.status(400).json({ error: 'Fais d\'abord le chapitre précédent.' });
    avant = prec.titres.slice(-12).map((t) => t.titre);
  }
  await fabriquerUneFois(c.base + '_plan_' + ch, req, res, async () => {
    const txt = await callClaude('Tu es un professeur français. Réponds UNIQUEMENT en JSON valide.', [{ role: 'user', content:
      'Le cours complet de "' + c.m + '" pour un élève de ' + c.classe + ' en France a ' + NB_LECONS_COURS + ' petites leçons, du plus simple au plus dur : le programme officiel, puis des révisions, exercices et défis pour aller plus loin. ' +
      'Donne les titres des leçons ' + (ch * PAR_CHAPITRE + 1) + ' à ' + ((ch + 1) * PAR_CHAPITRE) + ' (donc ' + PAR_CHAPITRE + ' titres, sans répéter les précédents). ' +
      (avant.length ? 'Les dernières leçons avant étaient : ' + avant.join(' ; ') + '. ' : '') +
      'Même si cette matière n\'est pas au programme de cette classe, fais quand même un vrai cours adapté à l\'âge de l\'élève (des découvertes simples pour les petits). Réponds {"titres":[]} seulement si ce n\'est pas du tout une matière (un mot au hasard). Format : {"titres":[{"titre":"titre court","emoji":"un emoji"}]}' }], 4000);
    const j = jsonDe(txt);
    const titres = (Array.isArray(j.titres) ? j.titres : []).filter((t) => t && t.titre).slice(0, PAR_CHAPITRE)
      .map((t) => ({ titre: String(t.titre).slice(0, 70), emoji: String(t.emoji || '📘').slice(0, 4) }));
    if (titres.length < 5) throw new Error('plan_vide');
    return { chapitre: ch, titres };
  });
}));

app.post('/api/cours/lecon', safe(async (req, res) => {
  const c = lireCours(req, res); if (!c) return;
  const n = Math.floor(Number((req.body || {}).n));
  const niveau = NIVEAUX_COURS[(req.body || {}).niveau] ? req.body.niveau : 'normal';
  if (!(n >= 1 && n <= NB_LECONS_COURS)) return res.status(400).json({ error: 'Leçon inconnue.' });
  const plan = await readAccount(c.base + '_plan_' + Math.floor((n - 1) / PAR_CHAPITRE));
  const pt = plan && plan.ok && plan.titres[(n - 1) % PAR_CHAPITRE];
  if (!pt) return res.status(400).json({ error: 'Leçon inconnue.' });
  const t = pt.titre;
  // les lecons voisines, pour ne pas repeter la meme chose
  const voisines = plan.titres.filter((x, k) => Math.abs(k - (n - 1) % PAR_CHAPITRE) <= 3 && k !== (n - 1) % PAR_CHAPITRE).map((x) => x.titre);
  await fabriquerUneFois(c.base + '_' + n + '_' + niveau + '_v2', req, res, async () => {
    const txt = await callClaude('Tu es un professeur français bienveillant pour enfants. Tes réponses sont exactes, vivantes et jamais répétitives. Réponds UNIQUEMENT en JSON valide.', [{ role: 'user', content:
      'Leçon "' + t + '" de ' + c.m + ', classe de ' + c.classe + ', niveau ' + NIVEAUX_COURS[niveau] + '. ' +
      (voisines.length ? 'Les leçons juste avant et après sont : ' + voisines.join(' ; ') + '. Ne répète PAS ce qu\'elles disent : parle seulement de ce qui est propre à « ' + t + ' », avec des exemples nouveaux. ' : '') +
      'Écris une vraie leçon complète et claire, avec des phrases simples adaptées à l\'âge : une phrase d\'accroche qui donne envie, puis 3 ou 4 parties (chacune avec un petit titre et 2 à 4 phrases qui expliquent vraiment, étape par étape), un exemple concret détaillé, l\'erreur que les élèves font souvent, une astuce pour retenir, un résumé en 3 points. ' +
      'Fais aussi une carte mentale de la leçon : l\'idée au centre, et 4 ou 5 branches avec chacune 2 ou 3 idées très courtes (3 à 6 mots). ' +
      'Puis 8 questions à choix multiples (4 choix, une seule bonne) sur CETTE leçon, variées (définition, exemple, piège, application), de plus en plus dures, avec une explication courte de la bonne réponse. ' +
      'Format : {"accroche":"...","parties":[{"titre":"...","texte":"..."}],"exemple":"...","erreur":"...","astuce":"...","resume":["...","...","..."],"carte":{"centre":"...","branches":[{"titre":"...","idees":["...","..."]}]},"questions":[{"q":"...","choix":["...","...","...","..."],"bonne":0,"pourquoi":"..."}]}' }], 5000);
    const j = jsonDe(txt);
    const questions = (Array.isArray(j.questions) ? j.questions : []).filter((q) => q && q.q && Array.isArray(q.choix) && q.choix.length >= 2 && Number.isInteger(q.bonne) && q.bonne >= 0 && q.bonne < Math.min(4, q.choix.length))
      .slice(0, 8).map((q) => ({ q: String(q.q).slice(0, 300), choix: q.choix.slice(0, 4).map((x) => String(x).slice(0, 150)), bonne: q.bonne, pourquoi: String(q.pourquoi || '').slice(0, 300) }));
    const s = (x, max) => String(x || '').trim().slice(0, max);
    const parties = (Array.isArray(j.parties) ? j.parties : []).filter((p) => p && p.texte).slice(0, 5).map((p) => ({ titre: s(p.titre, 80), texte: s(p.texte, 900) }));
    const resume = (Array.isArray(j.resume) ? j.resume : []).map((x) => s(x, 200)).filter(Boolean).slice(0, 4);
    const carte = j.carte && Array.isArray(j.carte.branches) ? { centre: s(j.carte.centre || t, 60), branches: j.carte.branches.filter((b) => b && b.titre).slice(0, 6).map((b) => ({ titre: s(b.titre, 50), idees: (Array.isArray(b.idees) ? b.idees : []).map((x) => s(x, 70)).filter(Boolean).slice(0, 4) })) } : null;
    const cours = s([j.accroche, ...parties.map((p) => p.texte)].filter(Boolean).join(' ') || j.cours, 3000);
    if (questions.length < 3 || !cours) throw new Error('lecon_vide');
    return { titre: t, niveau, accroche: s(j.accroche, 400), parties, cours, exemple: s(j.exemple, 700), erreur: s(j.erreur, 400), astuce: s(j.astuce, 300), resume, carte, questions };
  });
}));

app.post('/api/admin/stats', safe(async (req, res) => {
  if (!(await checkAdmin(req, res))) return;
  const accounts = (await listAccounts()).filter((a) => a && a.salt);
  let answers = 0, videos = 0, questions = 0;
  const bySubject = {};
  for (const a of accounts) {
    for (const [name, s] of Object.entries((a.brain && a.brain.subjects) || {})) {
      answers += s.n || 0; videos += s.videos || 0; questions += s.questions || 0;
      bySubject[name] = (bySubject[name] || 0) + (s.n || 0) + (s.videos || 0) + (s.questions || 0);
    }
  }
  res.json({
    accounts: accounts.length,
    blocked: accounts.filter((a) => a.blocked).length,
    answers, videos, questions,
    topSubjects: Object.entries(bySubject).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([name, count]) => ({ name, count })),
    totoLearned: (await readAppris()).length,
    conseils: (((await readAccount(CONSEILS_KEY)) || {}).list || []).filter((c) => c.conseil).slice(-3).reverse(),
  });
}));

app.post('/api/admin/give-stars', safe(async (req, res) => {
  if (!(await checkAdmin(req, res))) return;
  const amount = Number((req.body || {}).amount);
  if (!Number.isInteger(amount) || amount < 1 || amount > 100000) return res.status(400).json({ error: 'Choisis un nombre entre 1 et 100 000.' });
  const account = await adminTarget(req, res);
  if (!account) return;
  account.stars = (account.stars || 0) + amount;
  await writeAccount(account);
  res.json({ ok: true, stars: account.stars });
}));

app.post('/api/admin/block', safe(async (req, res) => {
  if (!(await checkAdmin(req, res))) return;
  const account = await adminTarget(req, res);
  if (!account) return;
  account.blocked = Boolean((req.body || {}).blocked);
  await writeAccount(account);
  res.json({ ok: true, blocked: account.blocked });
}));

app.post('/api/admin/delete', safe(async (req, res) => {
  if (!(await checkAdmin(req, res))) return;
  const account = await adminTarget(req, res);
  if (!account) return;
  await deleteStoredAccount(account.key);
  res.json({ ok: true });
}));

app.post('/api/account/login', safe(async (req, res) => {
  const { name, code } = req.body || {};
  if (typeof name !== 'string' || !name.trim() || typeof code !== 'string' || !code) {
    return res.status(400).json({ error: 'errMissing' });
  }
  const lockKeys = [`ip:${req.ip}`, `compte:${nameKey(name)}`];
  const wait = lockedFor(lockKeys);
  if (wait) return res.status(429).json({ error: 'errLocked', minutes: wait });
  const account = await checkLogin(name, code);
  if (!account) {
    recordFail(lockKeys);
    return res.status(401).json({ error: 'errLogin' });
  }
  if (account.blocked) return res.status(403).json({ error: 'errBlocked' });
  res.json({ account: publicAccount(account) });
}));

app.post('/api/account/stars', safe(async (req, res) => {
  const { name, code, stars } = req.body || {};
  if (!Number.isFinite(stars)) return res.status(400).json({ error: 'Donnees invalides' });
  const account = await checkLogin(name, code);
  if (!account) return res.status(401).json({ error: 'Compte introuvable' });
  if (account.blocked) return res.status(403).json({ error: 'errBlocked' });
  const newStars = Math.max(0, Math.round(stars));
  const gain = newStars - (account.stars || 0);
  if (gain > 0) {
    // Anti-triche : une recompense legitime est limitee, et le gain total par minute aussi
    const now = Date.now();
    const recent = (account.gains || []).filter((g) => now - g.t < 60000);
    const recentTotal = recent.reduce((sum, g) => sum + g.v, 0);
    if (gain > 1000 || recentTotal + gain > 2500) {
      return res.status(429).json({ error: 'Gain refuse', stars: account.stars });
    }
    recent.push({ t: now, v: gain });
    account.gains = recent;
    // Classement de la semaine : les etoiles gagnees cette semaine
    const sem = semaineActuelle();
    account.xp = { semaine: sem, v: (account.xp && account.xp.semaine === sem ? account.xp.v : 0) + gain };
    // Niveaux : si l'eleve a travaille les 7 jours de la semaine d'avant, il monte d'un niveau
    account.niveau = niveauDe(account);
    if (!account.semaineJours || account.semaineJours.semaine !== sem) account.semaineJours = { semaine: sem, jours: [] };
    const auj = new Date().toISOString().slice(0, 10);
    if (!account.semaineJours.jours.includes(auj)) account.semaineJours.jours.push(auj);
  }
  account.stars = newStars;
  await writeAccount(account);
  res.json({ ok: true });
}));

// ============ Classement de la semaine (comme une ligue) ============
// Lundi = nouvelle semaine, tout le monde repart a 0. On ne montre que le prenom, la classe et les etoiles.
function semaineActuelle() {
  const d = new Date(); const lundi = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - ((d.getUTCDay() + 6) % 7)));
  return lundi.toISOString().slice(0, 10);
}
const NIVEAUX_NOMS = ['Apprenti', 'Élève', 'Bon élève', 'Très bon élève', 'Excellent', 'Expert', 'Champion', 'Maître', 'Grand maître', 'Savant', 'Génie', 'Super génie', 'Prodige', 'Légende', 'Prof Aide IA'];
const nomNiveau = (n) => NIVEAUX_NOMS[Math.min(n, NIVEAUX_NOMS.length) - 1]; // 15 niveaux, le dernier est le plus haut
// Le niveau a jour : +1 si la semaine precedente a ete faite 7 jours sur 7
function niveauDe(a) {
  let n = Number.isInteger(a.niveau) && a.niveau > 0 ? a.niveau : 1;
  const sj = a.semaineJours;
  // (la semaine finie n'est comptee qu'une fois : au prochain gain d'etoiles, on repart sur une semaine neuve)
  if (sj && sj.semaine !== semaineActuelle() && Array.isArray(sj.jours) && sj.jours.length >= 7) n += 1;
  n = Math.min(n, 15);
  return n;
}
app.post('/api/niveau', safe(async (req, res) => {
  const a = await readAccount(nameKey(String((req.body || {}).nom || '')));
  if (!a || !a.salt) return res.json({ niveau: 1, nom: nomNiveau(1), jours: 0 });
  const n = niveauDe(a);
  const jours = a.semaineJours && a.semaineJours.semaine === semaineActuelle() ? a.semaineJours.jours.length : 0;
  res.json({ niveau: n, nom: nomNiveau(n), jours });
}));
// Boutique : les skins achetes avec les etoiles (liste fermee : on n'accepte que ces noms)
const SKINS_OK = {
  avatar: { 'av-chat': '🐱', 'av-chien': '🐶', 'av-renard': '🦊', 'av-panda': '🐼', 'av-grenouille': '🐸', 'av-lion': '🦁', 'av-licorne': '🦄', 'av-robot': '🤖', 'av-magicien': '🧙', 'av-heros': '🦸', 'av-dragon': '🐲', 'av-couronne': '👑' },
  space: { 'sp-ovni': 1, 'sp-helico': 1, 'sp-avion': 1, 'sp-dragon': 1 },
  snake: { 'sn-vert': 1, 'sn-rouge': 1, 'sn-violet': 1, 'sn-or': 1 },
  stars: { 'pa-rose': 1, 'pa-bleu': 1, 'pa-vert': 1, 'pa-or': 1 },
  balloons: { 'ba-crayon': 1, 'ba-arc': 1, 'ba-baguette': 1 },
};
const SkinsPool = require('./public/skins-pool.js');
const skinExiste = (id) => (Boolean(SkinsPool.emoji(id)) && !/^ad-/.test(id)) || Object.values(SKINS_OK).some((c) => Object.prototype.hasOwnProperty.call(c, id));
const avatarDe = (a) => { const id = a.skins && a.skins.choix && a.skins.choix.avatar; return (id && (SKINS_OK.avatar[id] || SkinsPool.emoji(id))) || ''; };
app.post('/api/account/skins', safe(async (req, res) => {
  const { name, code, achetes, choix } = req.body || {};
  const account = await checkLogin(name, code);
  if (!account) return res.status(401).json({ error: 'Compte introuvable' });
  const sk = account.skins || { achetes: [], choix: {} };
  if (Array.isArray(achetes) || (choix && typeof choix === 'object')) {
    if (Array.isArray(achetes)) sk.achetes = [...new Set([...(sk.achetes || []), ...achetes.filter((x) => typeof x === 'string' && skinExiste(x))])].slice(0, 100);
    if (choix && typeof choix === 'object') {
      const c = {};
      for (const [cat, id] of Object.entries(choix)) if (cat === 'avatar' && /^ad-/.test(id) && SkinsPool.emoji(id) && isAdminAccount(account)) c[cat] = id;
      else if (SKINS_OK[cat] && (SKINS_OK[cat][id] || (cat === 'avatar' && SkinsPool.emoji(id))) && sk.achetes.includes(id)) c[cat] = id;
      sk.choix = c;
    }
    account.skins = sk;
    await writeAccount(account);
    classementCache.t = 0;
  }
  res.json({ achetes: sk.achetes || [], choix: sk.choix || {} });
}));
// Mon visage : seulement des petits nombres (choix dans des listes), rien d'autre n'est garde
const VISAGE_LIM = { peau: 6, cheveux: 7, chevC: 10, yeux: 5, bouche: 5, acc: 7, fond: 8, dessin: 341 };
function visagePropre(v) {
  if (!v || typeof v !== 'object') return null;
  const o = {};
  for (const [k, max] of Object.entries(VISAGE_LIM)) { const n = Number(v[k] === undefined && k === 'dessin' ? 0 : v[k]); if (!Number.isInteger(n) || n < 0 || n >= max) return null; o[k] = n; }
  return o;
}
app.post('/api/account/visage', safe(async (req, res) => {
  const { name, code, visage } = req.body || {};
  const account = await checkLogin(name, code);
  if (!account) return res.status(401).json({ error: 'Compte introuvable' });
  if (visage !== undefined) {
    const v = visagePropre(visage);
    if (!v) return res.status(400).json({ error: 'Visage invalide' });
    account.visage = v; await writeAccount(account); classementCache.t = 0;
  }
  res.json({ visage: account.visage || null });
}));
// Mes amis. On garde seulement des cles de comptes : mes amis, les demandes recues, les demandes envoyees.
// On ne montre des autres que ce qui est deja public sur le tableau d'honneur.
let nomsCache = { t: 0, liste: [] };
async function tousLesNoms() {
  if (Date.now() - nomsCache.t > 120000) {
    const comptes = await listAccounts();
    nomsCache = { t: Date.now(), liste: comptes.filter((a) => a && a.salt && !a.blocked && a.name).map((a) => ({ k: nameKey(a.name), name: a.name })) };
  }
  return nomsCache.liste;
}
function distance(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
const listeCles = (l) => (Array.isArray(l) ? l.filter((k) => typeof k === 'string') : []);
async function infoPublique(k, sem) {
  const a = await readAccount(k);
  if (!a || !a.salt || a.blocked) return null;
  return { name: a.name, niveau: niveauDe(a), xp: a.xp && a.xp.semaine === sem ? a.xp.v : 0, avatar: avatarDe(a), visage: visagePropre(a.visage) };
}
app.post('/api/amis', safe(async (req, res) => {
  const { name, code, ajouter, retirer, accepter, refuser, chercher } = req.body || {};
  const account = await checkLogin(name, code);
  if (!account) return res.status(401).json({ error: 'Compte introuvable' });
  const moi = nameKey(account.name);
  // Chercher un compte pendant qu'on tape
  if (typeof chercher === 'string') {
    const q = nameKey(chercher);
    if (q.length < 2) return res.json({ existe: false, suggestions: [] });
    const noms = (await tousLesNoms()).filter((x) => x.k !== moi);
    const exact = noms.find((x) => x.k === q);
    const proches = noms.filter((x) => x.k !== q && (x.k.startsWith(q) || distance(x.k, q) <= (q.length <= 4 ? 1 : 2)))
      .sort((x, y) => distance(x.k, q) - distance(y.k, q)).slice(0, 4).map((x) => x.name);
    return res.json({ existe: Boolean(exact), nom: exact ? exact.name : null, suggestions: proches });
  }
  let amis = listeCles(account.amis), recues = listeCles(account.demandesAmis), envoyees = listeCles(account.demandesEnvoyees);
  let message = '';
  if (typeof ajouter === 'string' && ajouter.trim()) {
    const k = nameKey(ajouter);
    const autre = k && await readAccount(k);
    if (!autre || !autre.salt || autre.blocked) return res.status(404).json({ error: 'Ce compte n\'existe pas. Vérifie le prénom.' });
    if (k === moi) return res.status(400).json({ error: 'Tu ne peux pas être ton propre ami 😄' });
    if (amis.includes(k)) return res.status(400).json({ error: autre.name + ' est déjà ton ami.' });
    if (amis.length >= 30) return res.status(400).json({ error: 'Tu as déjà 30 amis !' });
    if (recues.includes(k)) {
      // il m'avait deja demande : on devient amis tout de suite
      amis.push(k); recues = recues.filter((x) => x !== k);
      autre.amis = [...new Set([...listeCles(autre.amis), moi])].slice(0, 30);
      autre.demandesEnvoyees = listeCles(autre.demandesEnvoyees).filter((x) => x !== moi);
      await writeAccount(autre);
      message = '🎉 ' + autre.name + ' et toi êtes maintenant amis !';
    } else {
      const sesDemandes = listeCles(autre.demandesAmis);
      if (sesDemandes.length >= 50 && !sesDemandes.includes(moi)) return res.status(400).json({ error: 'Cette personne a trop de demandes en attente.' });
      autre.demandesAmis = [...new Set([...sesDemandes, moi])];
      await writeAccount(autre);
      envoyees = [...new Set([...envoyees, k])].slice(-30);
      message = '📨 Demande envoyée à ' + autre.name + ' ! Il faut qu\'il ou elle accepte.';
    }
  }
  if (typeof accepter === 'string' && accepter.trim()) {
    const k = nameKey(accepter);
    const autre = recues.includes(k) && await readAccount(k);
    recues = recues.filter((x) => x !== k);
    if (autre && autre.salt && !autre.blocked) {
      if (!amis.includes(k) && amis.length < 30) amis.push(k);
      autre.amis = [...new Set([...listeCles(autre.amis), moi])].slice(0, 30);
      autre.demandesEnvoyees = listeCles(autre.demandesEnvoyees).filter((x) => x !== moi);
      await writeAccount(autre);
      message = '🎉 ' + autre.name + ' et toi êtes maintenant amis !';
    }
  }
  if (typeof refuser === 'string' && refuser.trim()) {
    const k = nameKey(refuser);
    recues = recues.filter((x) => x !== k);
    const autre = await readAccount(k);
    if (autre && autre.salt) { autre.demandesEnvoyees = listeCles(autre.demandesEnvoyees).filter((x) => x !== moi); await writeAccount(autre); }
  }
  if (typeof retirer === 'string' && retirer.trim()) {
    const k = nameKey(retirer);
    amis = amis.filter((x) => x !== k); envoyees = envoyees.filter((x) => x !== k);
    const autre = await readAccount(k);
    if (autre && autre.salt) {
      autre.amis = listeCles(autre.amis).filter((x) => x !== moi);
      autre.demandesAmis = listeCles(autre.demandesAmis).filter((x) => x !== moi);
      await writeAccount(autre);
    }
  }
  envoyees = envoyees.filter((x) => !amis.includes(x));
  const change = JSON.stringify([account.amis, account.demandesAmis, account.demandesEnvoyees]) !== JSON.stringify([amis, recues, envoyees]);
  if (change) { account.amis = amis; account.demandesAmis = recues; account.demandesEnvoyees = envoyees; await writeAccount(account); }
  const sem = semaineActuelle();
  const lire = async (l) => (await Promise.all(l.map((k) => infoPublique(k, sem)))).filter(Boolean);
  res.json({ amis: await lire(amis), demandes: await lire(recues), enAttente: (await lire(envoyees)).map((a) => a.name), message });
}));
// Mon zoo : seulement la liste des numeros d'animaux achetes
const ZOO_NB = 43;
app.post('/api/account/zoo', safe(async (req, res) => {
  const { name, code, zoo } = req.body || {};
  const account = await checkLogin(name, code);
  if (!account) return res.status(401).json({ error: 'Compte introuvable' });
  if (Array.isArray(zoo)) {
    const ok = zoo.map(Number).filter((n) => Number.isInteger(n) && n >= 0 && n < ZOO_NB);
    account.zoo = [...new Set([...(account.zoo || []), ...ok])].sort((a, b) => a - b);
    await writeAccount(account);
  }
  res.json({ zoo: account.zoo || [] });
}));
// L'admin donne un skin a un joueur
app.post('/api/admin/donner-skin', safe(async (req, res) => {
  if (!(await checkAdmin(req, res))) return;
  const skin = String((req.body || {}).skin || '');
  if (!skinExiste(skin)) return res.status(400).json({ error: 'Skin inconnu.' });
  const account = await adminTarget(req, res);
  if (!account) return;
  const sk = account.skins || { achetes: [], choix: {} };
  if (!(sk.achetes || []).includes(skin)) sk.achetes = [...(sk.achetes || []), skin].slice(-200);
  account.skins = sk; await writeAccount(account);
  res.json({ ok: true });
}));
let classementCache = { t: 0, data: null };
app.get('/api/classement', safe(async (req, res) => {
  if (!classementCache.data || Date.now() - classementCache.t > 60000) {
    const sem = semaineActuelle();
    const comptes = await listAccounts();
    const list = comptes
      .filter((a) => a && a.salt && !a.blocked && !isAdminAccount(a) && a.xp && a.xp.semaine === sem && a.xp.v > 0)
      .map((a) => ({ name: a.name, grade: a.grade || '', xp: a.xp.v, niveau: niveauDe(a), nomNiveau: nomNiveau(niveauDe(a)), avatar: avatarDe(a), visage: visagePropre(a.visage), admin: isAdminAccount(a) }))
      .sort((x, y) => y.xp - x.xp).slice(0, 50);
    const admins = comptes.filter((a) => a && a.salt && isAdminAccount(a)).map((a) => ({ name: a.name, avatar: avatarDe(a), visage: visagePropre(a.visage) }));
    classementCache = { t: Date.now(), data: { semaine: sem, joueurs: list, admins: comptes ? admins : [] } };
  }
  res.json(classementCache.data);
}));

// Ce que la mini-IA de progression a appris sur l'eleve (niveau estime par matiere)
function cleanBrain(brain) {
  if (!brain || typeof brain !== 'object' || !brain.subjects || typeof brain.subjects !== 'object') return null;
  const subjects = {};
  for (const [name, s] of Object.entries(brain.subjects).slice(0, 80)) {
    if (typeof name !== 'string' || name.length > 60 || !s) continue;
    if (!Number.isFinite(s.theta) || !Number.isFinite(s.n)) continue;
    const count = (v) => (Number.isFinite(v) ? Math.max(0, Math.min(100000, Math.round(v))) : 0);
    const recent = Array.isArray(s.recent) ? s.recent.filter((r) => Number.isFinite(r) && r >= 0 && r <= 1).slice(-3) : [];
    subjects[name] = { theta: Math.max(-4, Math.min(4, s.theta)), n: count(s.n), videos: count(s.videos), questions: count(s.questions), recent };
  }
  const badges = Array.isArray(brain.badges) ? brain.badges.filter((b) => typeof b === 'string' && b.length <= 30).slice(0, 30) : [];
  return { subjects, badges, perfect: brain.perfect === true };
}

app.post('/api/account/brain', safe(async (req, res) => {
  const { name, code, brain } = req.body || {};
  const account = await checkLogin(name, code);
  if (!account) return res.status(401).json({ error: 'Compte introuvable' });
  if (account.blocked) return res.status(403).json({ error: 'errBlocked' });
  const clean = cleanBrain(brain);
  if (!clean) return res.status(400).json({ error: 'Donnees invalides' });
  account.brain = clean;
  await writeAccount(account);
  res.json({ ok: true });
}));

// Diagnostic : quelle base garde les comptes, et sa derniere erreur (aucun secret affiche)
app.get('/api/account/storage', (req, res) => {
  let host = null;
  try { host = SUPABASE_URL ? new URL(SUPABASE_URL).host : null; } catch { host = 'adresse invalide'; }
  res.json({
    storage: USE_SUPABASE ? 'supabase' : USE_UPSTASH ? 'upstash' : 'fichiers (effaces au redemarrage)',
    supabaseHost: host,
    keyType: SUPABASE_KEY ? (SUPABASE_KEY.startsWith('sb_secret_') ? 'secret' : SUPABASE_KEY.startsWith('sb_publishable_') ? 'publishable (mauvaise cle)' : SUPABASE_KEY.startsWith('eyJ') ? 'ancienne cle (eyJ)' : 'inconnue') : null,
    lastError: lastDbError,
  });
});

// ============ Memoire commune de la mini-IA ============
// Chaque mini-IA apprend sur son eleve ; ici, elles mettent en commun ce qu'elles savent, sans aucun
// nom : pour chaque classe et chaque matiere, le niveau moyen des eleves. Gardee dans la meme base
// que les comptes (un prenom simplifie ne peut jamais commencer par "_", donc pas de melange).
const COLLECTIVE_KEY = '_memoire_commune';
let collectiveCache = null;
async function getCollective() {
  if (!collectiveCache) collectiveCache = ((await readAccount(COLLECTIVE_KEY)) || {}).stats || {};
  return collectiveCache;
}
function collectiveGroup(grade, subject) {
  if (typeof subject !== 'string' || !subject.trim() || subject.length > 60) return null;
  return `${GRADES.includes(grade) ? grade : 'Autre'}|${subject.trim()}`;
}
const collectiveHits = new Map();

app.get('/api/brain/collective', safe(async (req, res) => {
  const group = collectiveGroup(req.query.grade, req.query.subject);
  if (!group) return res.status(400).json({ error: 'Donnees invalides' });
  const g = (await getCollective())[group];
  res.json(g ? { count: g.count, mean: g.mean } : { count: 0 });
}));

app.post('/api/brain/collective', safe(async (req, res) => {
  const { grade, subject, theta } = req.body || {};
  const group = collectiveGroup(grade, subject);
  if (!group || !Number.isFinite(theta)) return res.status(400).json({ error: 'Donnees invalides' });
  // Pas plus de 20 envois par minute et par ordinateur, pour qu'on ne puisse pas fausser la moyenne
  const now = Date.now();
  const hits = (collectiveHits.get(req.ip) || []).filter((t) => now - t < 60000);
  if (hits.length >= 20) return res.status(429).json({ error: 'Trop de requetes' });
  hits.push(now);
  collectiveHits.set(req.ip, hits);
  const stats = await getCollective();
  const g = stats[group] || (stats[group] = { count: 0, mean: 0 });
  // Moyenne qui suit les derniers eleves (au-dela de 500, les nouveaux comptent toujours un peu)
  g.count = Math.min(g.count + 1, 500);
  g.mean += (Math.max(-4, Math.min(4, theta)) - g.mean) / g.count;
  await writeAccount({ key: COLLECTIVE_KEY, stats });
  res.json({ ok: true, count: g.count });
}));

app.listen(PORT, () => {
  loadSettings().catch((err) => console.error(err));
  console.log(`Maitresse virtuelle disponible sur http://localhost:${PORT}`);
});
