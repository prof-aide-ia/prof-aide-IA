// Outils IA du createur du site (SEULEMENT pour le compte admin) :
//  - Lecon + carte mentale : le prof maison (Toto) choisit le contenu, Claude met en page
//  - Createur de personnages avec Claude (dessins SVG kawaii)
//  - Vraie IA d'images gratuite (Pollinations)
// Toutes les routes demandent le nom + code du compte admin (checkAdmin).
const fs = require('fs');
const path = require('path');

const MODELE = process.env.MODELE_OUTILS || 'claude-opus-5-5';
const PUBLIC = path.join(__dirname, 'public');

// ---------- Le prof maison (Toto) ----------
let MonIA = null;
let Regles = null;
let totoPret = null;
function chargerToto(readAppris) {
  if (totoPret) return totoPret;
  totoPret = (async () => {
    for (const f of fs.readdirSync(path.join(PUBLIC, 'savoir')).filter((f) => f.endsWith('.js'))) require(path.join(PUBLIC, 'savoir', f));
    Regles = require(path.join(PUBLIC, 'regles-toto.js'));
    MonIA = require(path.join(PUBLIC, 'mon-ia.js'));
    try { for (const n of (await readAppris()) || []) MonIA.learn(n); } catch (e) { console.error('Outils IA : savoir appris', e.message); }
  })();
  return totoPret;
}

const simple = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const propre = (n) => n && ({ titre: n.titre || (n.mots || [])[0] || '', texte: n.texte || '', exemple: n.exemple || '', astuce: n.astuce || '', a_retenir: n.tableau || '' });

async function demanderAToto(sujet, readAppris) {
  await chargerToto(readAppris);
  const regle = Regles.verifier(sujet);
  if (regle) return { refus: regle.reponse };
  const principale = MonIA.findNotion(sujet);
  if (!principale) return { connait: false, notions: [] };
  const toutes = [...MonIA.NOTIONS, ...((MonIA.savoir && MonIA.savoir().notions) || [])];
  const motPrincipal = simple((principale.mots || [])[0]);
  const textePrincipal = simple(principale.texte + ' ' + principale.exemple);
  const voisines = toutes.filter((n) => {
    if (n === principale || n.secours) return false;
    const mot = simple((n.mots || [])[0]);
    if (!mot || mot === motPrincipal || mot.length < 4) return false;
    return simple(n.texte).includes(motPrincipal) || new RegExp(`\\b${mot.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`).test(textePrincipal);
  });
  const vues = new Set();
  const notions = [principale, ...voisines].map(propre)
    .filter((n) => { const k = simple(n.titre); if (vues.has(k)) return false; vues.add(k); return true; })
    .slice(0, 5);
  return { connait: true, notions };
}

// ---------- Claude (sortie JSON garantie par un schema) ----------
const obj = (props) => ({ type: 'object', properties: props, required: Object.keys(props), additionalProperties: false });
const S = { type: 'string' };
const SCHEMA_LECON = obj({
  titre: S, introduction: S,
  parties: { type: 'array', items: obj({ emoji: S, titre: S, texte: S, exemple: S, de_toto: { type: 'boolean' } }) },
  a_retenir: { type: 'array', items: S },
  carte: obj({ centre: S, emoji: S, branches: { type: 'array', items: obj({ emoji: S, nom: S, idees: { type: 'array', items: S } }) } }),
});
const SCHEMA_PERSO = obj({ nom: S, description: S, svg: S });
const SCHEMA_MIEUX = obj({ defauts: { type: 'array', items: S }, svg: S });

class ErreurOutil extends Error { constructor(msg, code) { super(msg); this.code = code || 500; } }

async function claudeJson(apiKey, { system, content, schema, effort }) {
  if (!apiKey) throw new ErreurOutil('Clé API introuvable.', 500);
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-api-key': apiKey, 'anthropic-version': '2023-06-01', 'anthropic-beta': 'server-side-fallback-2026-07-01' },
    body: JSON.stringify({
      model: MODELE, max_tokens: 16000, fallbacks: 'default',
      output_config: { effort, format: { type: 'json_schema', schema } },
      system, messages: [{ role: 'user', content }],
    }),
    signal: AbortSignal.timeout(300000),
  });
  if (r.status === 429) throw new ErreurOutil('Trop de demandes, attends un peu.', 429);
  if (!r.ok) { console.error('Outils IA : Claude', r.status, (await r.text()).slice(0, 300)); throw new ErreurOutil("L'IA ne répond pas. Réessaie.", 502); }
  const data = await r.json();
  if (data.stop_reason === 'refusal') throw new ErreurOutil("L'IA ne veut pas faire ça. Essaie autre chose.", 400);
  const texte = (data.content || []).filter((b) => b.type === 'text').map((b) => b.text).join('');
  try { return JSON.parse(texte); } catch { throw new ErreurOutil("L'IA a mal répondu. Réessaie.", 502); }
}

// ---------- Lecon + carte mentale ----------
const CONSIGNES = `Tu es le metteur en page d'un site d'aide aux devoirs pour élèves.
Le contenu de la leçon est choisi par le prof maison du site : il te donne ses notions.
Ton travail : en faire une leçon JOLIE et BIEN PRÉSENTÉE, et une carte mentale.

Règles :
- Pars d'abord de ce que dit le prof maison. Garde ses idées, ses exemples et ses astuces, en les écrivant mieux.
  Mets "de_toto": true sur une partie qui vient de lui, false sur une partie que tu ajoutes toi-même.
- S'il ne dit rien ou pas assez, complète pour avoir une vraie leçon. S'il se trompe, corrige-le.
- Écris en français simple, adapté à la classe. Phrases courtes. Pas de blabla.
- "parties" : 3 à 5 parties, chacune avec un "emoji" qui va bien. "texte" = 2 à 4 phrases. "exemple" = concret, tiré de la vie d'un élève.
- "a_retenir" : 3 à 5 phrases très courtes, l'essentiel à apprendre par cœur.
- "carte" : "centre" = le sujet en 1 à 4 mots, avec un "emoji".
  4 à 6 branches, chacune avec un "emoji". "nom" = 1 à 3 mots. 2 ou 3 "idees" par branche, de 2 à 5 mots chacune (pas de phrase).
- Les informations doivent être exactes.
- Si le sujet n'est pas scolaire (jeux vidéo, youtubeurs…), fais une leçon scolaire proche (ex. : l'histoire de l'informatique).`;

function messageLecon(sujet, classe, toto) {
  let m = `Classe : ${classe}\nSujet de la leçon : ${sujet}\n\n`;
  if (toto.connait) {
    m += 'Ce que le prof maison veut mettre dans la leçon :\n';
    for (const n of toto.notions) {
      m += `\n• ${n.titre}\n  Explication : ${n.texte}\n`;
      if (n.exemple) m += `  Exemple : ${n.exemple}\n`;
      if (n.astuce) m += `  Astuce : ${n.astuce}\n`;
      if (n.a_retenir) m += `  À retenir : ${n.a_retenir}\n`;
    }
  } else m += 'Le prof maison ne connaît pas encore ce sujet : fais la leçon toi-même (toutes les parties avec "de_toto": false).';
  return m;
}

// ---------- Createur de personnages ----------
const MODELES = ['skins/amis-1.webp', 'skins/amis-5.webp', 'skins/amis-12.webp', 'boutique/bo-1.webp']
  .map((f) => { try { return fs.readFileSync(path.join(PUBLIC, f)).toString('base64'); } catch { return null; } })
  .filter(Boolean);
const imagesModeles = () => MODELES.map((data) => ({ type: 'image', source: { type: 'base64', media_type: 'image/webp', data } }));
const TEXTE_MODELES = MODELES.length
  ? `Voici ${MODELES.length} personnages du site. Ton dessin doit avoir EXACTEMENT ce style : formes très rondes, contours foncés épais, gros contour blanc d'autocollant, couleurs brillantes avec ombres et reflets, grands yeux qui brillent.`
  : '';
const STYLE = `Tu es un illustrateur. Tu dessines des personnages pour un site éducatif pour enfants, en écrivant du code SVG.

Style à respecter (comme les autres personnages du site) :
- Autocollant « kawaii » mignon : grosse tête, petit corps, grands yeux brillants (pupille sombre + 1 ou 2 reflets blancs), joues roses, petite bouche souriante.
- Contours foncés et arrondis (stroke #3b2a20, épaisseur 5 à 7, stroke-linejoin="round", stroke-linecap="round").
- Couleurs vives et douces, avec un peu d'ombre (une teinte plus foncée) et de lumière (une teinte plus claire) sur les formes.
- Un épais contour BLANC autour de tout le personnage, comme un autocollant découpé (dessine d'abord la silhouette en blanc avec un gros stroke blanc, puis le personnage par-dessus).
- Fond transparent : pas de rectangle de fond.
- Personnage entier, centré, qui remplit bien l'image.

Règles techniques :
- Le SVG commence par <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"> et finit par </svg>.
- Seulement des formes SVG (path, circle, ellipse, rect, polygon, g, defs, linearGradient, radialGradient). Pas de texte, pas d'image, pas de script, pas de lien externe.
- Soigne le dessin : formes propres et symétriques, rien qui dépasse bizarrement.

Interdit : les vraies personnes (célébrités, youtubeurs…) et les personnages qui appartiennent à quelqu'un (films, dessins animés, jeux vidéo, mangas). Si on te demande ça, invente un personnage original qui va dans le même thème, et dis-le dans "description".
"nom" : un joli nom court en français. "description" : 1 phrase en français qui présente le personnage.`;

function nettoyerSvg(svg) {
  let s = String(svg || '').trim();
  const debut = s.indexOf('<svg'), fin = s.lastIndexOf('</svg>');
  if (debut < 0 || fin < 0) return null;
  s = s.slice(debut, fin + 6);
  return s.replace(/<(script|foreignObject|image|a|iframe|style)\b[\s\S]*?<\/\1>/gi, '')
    .replace(/<(script|foreignObject|image|a|iframe|style)\b[^>]*\/?>/gi, '')
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*')/gi, '')
    .replace(/(href|xlink:href)\s*=\s*("(?!#)[^"]*"|'(?!#)[^']*')/gi, '');
}

// ---------- Pollinations (gratuit, sans compte) ----------
const STYLE_IMAGE = 'cute kawaii chibi character, sticker style, thick dark outline, white sticker border, soft shading, bright colors, plain white background, for kids';
let prochainTour = 0;
const attendre = (ms) => new Promise((r) => setTimeout(r, ms));
async function imagePollinations(texte) {
  const maintenant = Date.now();
  const depart = Math.max(maintenant, prochainTour);
  prochainTour = depart + 16000;
  if (depart > maintenant) await attendre(depart - maintenant);
  const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(`${texte}, ${STYLE_IMAGE}`)}?width=512&height=512&seed=${Math.floor(Math.random() * 1e9)}&nologo=true&safe=true`;
  let r, type = '';
  for (let essai = 0; essai < 3; essai++) {
    r = await fetch(url, { signal: AbortSignal.timeout(120000) });
    type = r.headers.get('content-type') || '';
    if (r.ok && type.startsWith('image/')) break;
    // Sans compte, Pollinations dit parfois « attends X secondes » : on attend (on ne paie jamais)
    if (![402, 429, 503].includes(r.status) || essai === 2) break;
    const pause = Math.min(45, Number(r.headers.get('retry-after')) || 20);
    prochainTour = Date.now() + pause * 1000 + 16000;
    await attendre(pause * 1000 + 1000);
  }
  if (!r.ok || !type.startsWith('image/')) throw new ErreurOutil('Pollinations ne répond pas (trop de monde ?). Réessaie dans un moment.', 502);
  return { type, image: Buffer.from(await r.arrayBuffer()) };
}

// ---------- Les routes ----------
module.exports = function brancherOutilsIA(app, { checkAdmin, apiKey, readAppris }) {
  const route = (url, fn) => app.post(url, async (req, res) => {
    try {
      if (!(await checkAdmin(req, res))) return;
      await fn(req.body || {}, res);
    } catch (e) {
      if (!(e instanceof ErreurOutil)) console.error('Outils IA :', e);
      if (!res.headersSent) res.status(e.code || 500).json({ erreur: e instanceof ErreurOutil ? e.message : 'Erreur.' });
    }
  });

  route('/api/admin/ia/lecon', async (b, res) => {
    const sujet = String(b.sujet || '').trim().slice(0, 120);
    if (!sujet) throw new ErreurOutil('Écris un sujet.', 400);
    const toto = await demanderAToto(sujet, readAppris);
    if (toto.refus) throw new ErreurOutil(toto.refus, 400);
    const lecon = await claudeJson(apiKey, { system: CONSIGNES, effort: 'medium', schema: SCHEMA_LECON, content: messageLecon(sujet, String(b.classe || '6e').slice(0, 30), toto) });
    lecon.toto = { connait: toto.connait, notions: toto.notions.map((n) => n.titre) };
    res.json(lecon);
  });

  route('/api/admin/ia/personnage', async (b, res) => {
    const idee = String(b.idee || '').trim().slice(0, 300), changement = String(b.changement || '').trim().slice(0, 300);
    const avant = String(b.avant || '').slice(0, 300000);
    if (!idee && !changement) throw new ErreurOutil('Décris ton personnage.', 400);
    const demande = avant && changement
      ? `Voici un personnage déjà dessiné :\n${avant}\n\nModifie-le comme ceci : ${changement}\nGarde le même style et tout ce qui n'est pas demandé.`
      : `Dessine ce personnage : ${idee}`;
    const p = await claudeJson(apiKey, { system: STYLE, effort: 'high', schema: SCHEMA_PERSO, content: [...imagesModeles(), { type: 'text', text: `${TEXTE_MODELES}\n\n${demande}` }] });
    const svg = nettoyerSvg(p.svg);
    if (!svg) throw new ErreurOutil("L'IA a raté son dessin. Réessaie.", 502);
    res.json({ nom: p.nom, description: p.description, svg });
  });

  route('/api/admin/ia/personnage/ameliorer', async (b, res) => {
    const m = /^data:image\/png;base64,([A-Za-z0-9+/=]+)$/.exec(String(b.png || ''));
    const svg = String(b.svg || '').slice(0, 300000), idee = String(b.idee || '').slice(0, 300);
    if (!m || !svg) throw new ErreurOutil('Dessin manquant.', 400);
    const p = await claudeJson(apiKey, { system: STYLE, effort: 'high', schema: SCHEMA_MIEUX, content: [
      ...imagesModeles(),
      { type: 'text', text: `${TEXTE_MODELES}\n\nVoici ton dessin de « ${idee} » tel qu'il s'affiche :` },
      { type: 'image', source: { type: 'base64', media_type: 'image/png', data: m[1] } },
      { type: 'text', text: `Et voici son code :\n${svg}\n\nRegarde-le bien et compare-le aux modèles. Dans "defauts", écris en français les 3 à 5 plus gros défauts (formes bizarres, parties qui se chevauchent mal, contour blanc manquant, manque d'ombres ou de reflets, yeux pas assez brillants, personnage trop petit ou pas centré…). Puis renvoie dans "svg" le dessin entier corrigé et plus joli, même personnage, même idée.` },
    ] });
    const propreSvg = nettoyerSvg(p.svg);
    if (!propreSvg) throw new ErreurOutil("L'IA a raté son amélioration. On garde le premier dessin.", 502);
    res.json({ defauts: p.defauts, svg: propreSvg });
  });

  route('/api/admin/ia/pollinations', async (b, res) => {
    const texte = String(b.phrase || '').trim().slice(0, 200);
    if (!texte) throw new ErreurOutil('Écris ce que tu veux dessiner.', 400);
    await chargerToto(readAppris);
    const regle = Regles.verifier(texte);
    if (regle) throw new ErreurOutil(regle.reponse, 400);
    const { type, image } = await imagePollinations(texte);
    res.set('Cache-Control', 'no-store').type(type).send(image);
  });
};
