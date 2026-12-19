(function () {
// ============ Donnees : matieres organisees par section ============
const TOPIC_SECTIONS = [
  { section: 'Devoirs', items: [
    { icon: '✍️', label: 'Mes devoirs' },
  ]},
  { section: 'Sciences', items: [
    { icon: '📐', label: 'Mathématiques' },
    { icon: '🔢', label: 'Algèbre' },
    { icon: '📏', label: 'Géométrie' },
    { icon: '🧮', label: 'Calcul mental' },
    { icon: '½', label: 'Fractions' },
    { icon: '📈', label: 'Statistiques' },
    { icon: '⚡', label: 'Physique-Chimie' },
    { icon: '🧪', label: 'Chimie' },
    { icon: '🔭', label: 'Physique' },
    { icon: '🌿', label: 'SVT' },
    { icon: '🧬', label: 'Biologie' },
    { icon: '🌌', label: 'Astronomie' },
    { icon: '♻️', label: 'Écologie' },
    { icon: '🪨', label: 'Géologie' },
    { icon: '🌤️', label: 'Météorologie' },
  ]},
  { section: 'Langues & Littérature', items: [
    { icon: '📚', label: 'Français' },
    { icon: '📖', label: 'Lecture' },
    { icon: '✍️', label: 'Orthographe' },
    { icon: '📝', label: 'Grammaire' },
    { icon: '🔄', label: 'Conjugaison' },
    { icon: '🎙️', label: 'Dictée' },
    { icon: '🇬🇧', label: 'Anglais' },
    { icon: '🇪🇸', label: 'Espagnol' },
    { icon: '🇩🇪', label: 'Allemand' },
    { icon: '🇮🇹', label: 'Italien' },
    { icon: '🇵🇹', label: 'Portugais' },
    { icon: '🌙', label: 'Arabe' },
    { icon: '🇨🇳', label: 'Chinois' },
    { icon: '🇯🇵', label: 'Japonais' },
    { icon: '🏛️', label: 'Latin' },
    { icon: '⚱️', label: 'Grec ancien' },
    { icon: '🇷🇺', label: 'Russe' },
  ]},
  { section: 'Histoire & Géographie', items: [
    { icon: '🏰', label: 'Histoire' },
    { icon: '🗺️', label: 'Géographie' },
    { icon: '🌍', label: 'Histoire-Géo' },
    { icon: '🏛️', label: 'Éducation civique' },
    { icon: '⚖️', label: 'EMC' },
    { icon: '🦕', label: 'Préhistoire' },
    { icon: '🏺', label: 'Antiquité' },
    { icon: '⚔️', label: 'Moyen Âge' },
    { icon: '🗽', label: 'Révolution française' },
    { icon: '✌️', label: '2nde Guerre mondiale' },
    { icon: '🌐', label: 'Géopolitique' },
  ]},
  { section: 'Tech & Numérique', items: [
    { icon: '💻', label: 'Informatique' },
    { icon: '🖥️', label: 'Programmation' },
    { icon: '🐱', label: 'Scratch' },
    { icon: '🐍', label: 'Python' },
    { icon: '⚙️', label: 'Technologie' },
    { icon: '🤖', label: 'Robotique' },
    { icon: '🧠', label: 'Intelligence artificielle' },
    { icon: '📡', label: 'Réseaux' },
  ]},
  { section: 'Arts & Création', items: [
    { icon: '🎨', label: 'Arts plastiques' },
    { icon: '✏️', label: 'Dessin' },
    { icon: '🎵', label: 'Musique' },
    { icon: '🎤', label: 'Chant' },
    { icon: '🎭', label: 'Théâtre' },
    { icon: '💃', label: 'Danse' },
    { icon: '🎬', label: 'Cinéma' },
    { icon: '📷', label: 'Photographie' },
    { icon: '🗿', label: 'Sculpture' },
    { icon: '🖼️', label: 'Histoire des arts' },
  ]},
  { section: 'Sport & Santé', items: [
    { icon: '⚽', label: 'EPS' },
    { icon: '🏊', label: 'Natation' },
    { icon: '🏃', label: 'Athlétisme' },
    { icon: '🤸', label: 'Gymnastique' },
    { icon: '🥗', label: 'Nutrition' },
    { icon: '🏥', label: 'Santé' },
    { icon: '🩹', label: 'Premiers secours' },
  ]},
  { section: 'Économie & Société', items: [
    { icon: '📊', label: 'Économie' },
    { icon: '💹', label: 'SES' },
    { icon: '🤔', label: 'Philosophie' },
    { icon: '👥', label: 'Sociologie' },
    { icon: '🧠', label: 'Psychologie' },
    { icon: '⚖️', label: 'Droit' },
    { icon: '💰', label: 'Finance' },
  ]},
  { section: 'Spécialités lycée', items: [
    { icon: '💾', label: 'NSI' },
    { icon: '∞', label: 'Maths expertes' },
    { icon: '🌏', label: 'LLCE' },
    { icon: '🎭', label: 'AMC' },
    { icon: '🌍', label: 'HGGSP' },
    { icon: '💭', label: 'HLPSI' },
    { icon: '🩺', label: 'ST2S' },
    { icon: '🔧', label: 'STI2D' },
    { icon: '🔬', label: 'STL' },
    { icon: '📋', label: 'STMG' },
    { icon: '📐', label: 'Terminale maths' },
  ]},
  { section: 'Activités & Pratiques', items: [
    { icon: '🍳', label: 'Cuisine' },
    { icon: '🌱', label: 'Jardinage' },
    { icon: '🧵', label: 'Couture' },
    { icon: '🔨', label: 'Bricolage' },
    { icon: '🦢', label: 'Origami' },
    { icon: '🖋️', label: 'Calligraphie' },
    { icon: '♟️', label: 'Échecs' },
    { icon: '🪄', label: 'Magie' },
    { icon: '🎲', label: 'Jeux de société' },
  ]},
  { section: 'Curiosités & Découvertes', items: [
    { icon: '⚡', label: 'Mythologie grecque' },
    { icon: '🐉', label: 'Mythologie nordique' },
    { icon: '🦖', label: 'Dinosaures' },
    { icon: '🐘', label: 'Animaux' },
    { icon: '🚀', label: 'Espace' },
    { icon: '🌊', label: 'Océans' },
    { icon: '🌋', label: 'Volcans' },
    { icon: '🦋', label: 'Insectes' },
    { icon: '🫀', label: 'Corps humain' },
    { icon: '🏗️', label: 'Architecture' },
    { icon: '🏆', label: 'Sport & Champions' },
    { icon: '💡', label: 'Inventions' },
    { icon: '🗺️', label: 'Pays du monde' },
    { icon: '🌮', label: 'Recettes du monde' },
  ]},
];

const ALL_TOPICS = [];
TOPIC_SECTIONS.forEach(section => {
  section.items.forEach(item => {
    ALL_TOPICS.push({ icon: item.icon, subject: section.section, label: item.label });
  });
});

// Traduction des 109 themes : anglais complet pour l'instant (les autres langues restent en francais,
// trop de contenu pour tout traduire d'un coup - voir avec l'utilisateur si besoin d'en ajouter d'autres).
const TOPIC_TRANSLATIONS = {
  'en-US': {
    sections: {
      'Sciences': 'Sciences', 'Langues & Littérature': 'Languages & Literature',
      'Histoire & Géographie': 'History & Geography', 'Tech & Numérique': 'Tech & Digital',
      'Arts & Création': 'Arts & Creativity', 'Sport & Santé': 'Sport & Health',
      'Économie & Société': 'Economics & Society', 'Spécialités lycée': 'High School Electives',
      'Activités & Pratiques': 'Activities & Hobbies', 'Curiosités & Découvertes': 'Curiosities & Discoveries',
    },
    labels: {
      'Mathématiques': 'Mathematics', 'Algèbre': 'Algebra', 'Géométrie': 'Geometry', 'Calcul mental': 'Mental Math',
      'Fractions': 'Fractions', 'Statistiques': 'Statistics', 'Physique-Chimie': 'Physics-Chemistry', 'Chimie': 'Chemistry',
      'Physique': 'Physics', 'SVT': 'Life & Earth Sciences', 'Biologie': 'Biology', 'Astronomie': 'Astronomy',
      'Écologie': 'Ecology', 'Géologie': 'Geology', 'Météorologie': 'Meteorology',
      'Français': 'French', 'Lecture': 'Reading', 'Orthographe': 'Spelling', 'Grammaire': 'Grammar',
      'Conjugaison': 'Verb Conjugation', 'Dictée': 'Dictation', 'Anglais': 'English', 'Espagnol': 'Spanish',
      'Allemand': 'German', 'Italien': 'Italian', 'Portugais': 'Portuguese', 'Arabe': 'Arabic', 'Chinois': 'Chinese',
      'Japonais': 'Japanese', 'Latin': 'Latin', 'Grec ancien': 'Ancient Greek', 'Russe': 'Russian',
      'Histoire': 'History', 'Géographie': 'Geography', 'Histoire-Géo': 'History-Geography',
      'Éducation civique': 'Civics', 'EMC': 'Moral & Civic Education', 'Préhistoire': 'Prehistory',
      'Antiquité': 'Antiquity', 'Moyen Âge': 'Middle Ages', 'Révolution française': 'French Revolution',
      '2nde Guerre mondiale': 'World War II', 'Géopolitique': 'Geopolitics',
      'Informatique': 'Computer Science', 'Programmation': 'Programming', 'Scratch': 'Scratch', 'Python': 'Python',
      'Technologie': 'Technology', 'Robotique': 'Robotics', 'Intelligence artificielle': 'Artificial Intelligence',
      'Réseaux': 'Networks',
      'Arts plastiques': 'Visual Arts', 'Dessin': 'Drawing', 'Musique': 'Music', 'Chant': 'Singing',
      'Théâtre': 'Theater', 'Danse': 'Dance', 'Cinéma': 'Cinema', 'Photographie': 'Photography',
      'Sculpture': 'Sculpture', 'Histoire des arts': 'Art History',
      'EPS': 'Physical Education', 'Natation': 'Swimming', 'Athlétisme': 'Athletics', 'Gymnastique': 'Gymnastics',
      'Nutrition': 'Nutrition', 'Santé': 'Health', 'Premiers secours': 'First Aid',
      'Économie': 'Economics', 'SES': 'Social & Economic Sciences', 'Philosophie': 'Philosophy',
      'Sociologie': 'Sociology', 'Psychologie': 'Psychology', 'Droit': 'Law', 'Finance': 'Finance',
      'NSI': 'Computer Science (NSI)', 'Maths expertes': 'Advanced Mathematics', 'LLCE': 'Foreign Language Lit. (LLCE)',
      'AMC': 'Cinema & Audiovisual Arts', 'HGGSP': 'History-Geo & Geopolitics (HGGSP)',
      'HLPSI': 'Humanities & Philosophy (HLP)', 'ST2S': 'Health & Social Sciences (ST2S)',
      'STI2D': 'Sustainable Industry & Dev. (STI2D)', 'STL': 'Lab Sciences & Technology (STL)',
      'STMG': 'Management Sciences (STMG)', 'Terminale maths': 'Senior Year Math',
      'Cuisine': 'Cooking', 'Jardinage': 'Gardening', 'Couture': 'Sewing', 'Bricolage': 'DIY',
      'Origami': 'Origami', 'Calligraphie': 'Calligraphy', 'Échecs': 'Chess', 'Magie': 'Magic',
      'Jeux de société': 'Board Games',
      'Mythologie grecque': 'Greek Mythology', 'Mythologie nordique': 'Norse Mythology', 'Dinosaures': 'Dinosaurs',
      'Animaux': 'Animals', 'Espace': 'Space', 'Océans': 'Oceans', 'Volcans': 'Volcanoes', 'Insectes': 'Insects',
      'Corps humain': 'Human Body', 'Architecture': 'Architecture', 'Sport & Champions': 'Sports & Champions',
      'Inventions': 'Inventions', 'Pays du monde': 'Countries of the World', 'Recettes du monde': 'World Recipes',
    },
  },
};

function translateTopic(topic) {
  const dict = TOPIC_TRANSLATIONS[profLanguage.code];
  if (!dict) return topic;
  return {
    icon: topic.icon,
    subject: dict.sections[topic.subject] || topic.subject,
    label: dict.labels[topic.label] || topic.label,
  };
}

// ============ Elements ============
const selectScreen = document.getElementById('selectScreen');
const gradeScreen = document.getElementById('gradeScreen');
const subjectScreen = document.getElementById('subjectScreen');
const mainApp = document.getElementById('mainApp');

const subjectSearchOnboarding = document.getElementById('subjectSearchOnboarding');
const subjectResultsOnboarding = document.getElementById('subjectResultsOnboarding');

const avatarEl = document.getElementById('avatar');
const avatarImgEl = document.getElementById('avatarImg');
const profTitleNameEl = document.getElementById('profTitleName');
const gradeSubtitleEl = document.getElementById('gradeSubtitle');

const statusDot = document.getElementById('statusDot');
const statusText = document.getElementById('statusText');
const bubbleText = document.getElementById('bubbleText');
const eleveLine = document.getElementById('eleveLine');
const errorBanner = document.getElementById('errorBanner');
const suggestionChip = document.getElementById('suggestionChip');

const changeSubjectBtn = document.getElementById('changeSubjectBtn');
const subjectPicker = document.getElementById('subjectPicker');
const subjectSearch = document.getElementById('subjectSearch');
const subjectResults = document.getElementById('subjectResults');
const subjectIcon = document.getElementById('subjectIcon');
const subjectLabel = document.getElementById('subjectLabel');

const micBtn = document.getElementById('micBtn');
const textInput = document.getElementById('textInput');
const sendTextBtn = document.getElementById('sendTextBtn');

const canvas = document.getElementById('tableau');
const ctx = canvas.getContext('2d');
const boardPlaceholder = document.getElementById('boardPlaceholder');

const launchQuizBtn = document.getElementById('launchQuizBtn');
const launchEvalBtn = document.getElementById('launchEvalBtn');
const launchEcritBtn = document.getElementById('launchEcritBtn');
const quizScreen = document.getElementById('quizScreen');
const quizCloseBtn = document.getElementById('quizCloseBtn');
const quizBadge = document.getElementById('quizBadge');
const quizScoreEl = document.getElementById('quizScore');
const quizTimerEl = document.getElementById('quizTimer');
const quizLoading = document.getElementById('quizLoading');
const quizBody = document.getElementById('quizBody');
const quizQNumber = document.getElementById('quizQNumber');
const quizQText = document.getElementById('quizQText');
const quizOptions = document.getElementById('quizOptions');
const quizOptionsEls = Array.from(document.querySelectorAll('.quiz-option'));
const quizWritten = document.getElementById('quizWritten');
const quizWrittenInput = document.getElementById('quizWrittenInput');
const quizWrittenValidateBtn = document.getElementById('quizWrittenValidateBtn');
const quizExplanation = document.getElementById('quizExplanation');
const quizNextBtn = document.getElementById('quizNextBtn');
const quizEvalBody = document.getElementById('quizEvalBody');
const quizEvalList = document.getElementById('quizEvalList');
const quizEvalValidateBtn = document.getElementById('quizEvalValidateBtn');
const quizResult = document.getElementById('quizResult');
const quizResultScore = document.getElementById('quizResultScore');
const quizBrainNote = document.getElementById('quizBrainNote');
const quizRestartBtn = document.getElementById('quizRestartBtn');
const quizBackBtn = document.getElementById('quizBackBtn');

const openVideoBtn = document.getElementById('openVideoBtn');
const videoScreen = document.getElementById('videoScreen');
const videoScreenTitle = document.getElementById('videoScreenTitle');
const videoScreenBody = document.getElementById('videoScreenBody');
const videoCloseBtn = document.getElementById('videoCloseBtn');
const videoRewardBanner = document.getElementById('videoRewardBanner');

const openFicheBtn = document.getElementById('openFicheBtn');
const ficheScreen = document.getElementById('ficheScreen');
const ficheHeaderTitle = document.getElementById('ficheHeaderTitle');
const ficheCloseBtn = document.getElementById('ficheCloseBtn');
const ficheLoading = document.getElementById('ficheLoading');
const ficheContent = document.getElementById('ficheContent');
const ficheTitre = document.getElementById('ficheTitre');
const ficheMeta = document.getElementById('ficheMeta');
const ficheSectionsEl = document.getElementById('ficheSections');
const ficheResumeEl = document.getElementById('ficheResume');
const downloadFicheBtn = document.getElementById('downloadFicheBtn');

const openGamesBtn = document.getElementById('openGamesBtn');
const gamesScreen = document.getElementById('gamesScreen');
const gamesCloseBtn = document.getElementById('gamesCloseBtn');
const gamesStarsBadge = document.getElementById('gamesStarsBadge');
const gamesListEl = document.getElementById('gamesList');
const gamePlayScreen = document.getElementById('gamePlayScreen');
const gamePlayTitle = document.getElementById('gamePlayTitle');
const gamePlayTimer = document.getElementById('gamePlayTimer');
const gamePlayCloseBtn = document.getElementById('gamePlayCloseBtn');
const gameCanvas = document.getElementById('gameCanvas');
const gameCtx = gameCanvas.getContext('2d');
const gameEndOverlay = document.getElementById('gameEndOverlay');
const gameEndText = document.getElementById('gameEndText');
const gameEndCloseBtn = document.getElementById('gameEndCloseBtn');

const starsBadge = document.getElementById('starsBadge');

const accountOpenBtn = document.getElementById('accountOpenBtn');
const accountBtnLabel = document.getElementById('accountBtnLabel');
const accountScreen = document.getElementById('accountScreen');
const accountCloseBtn = document.getElementById('accountCloseBtn');
const accountLoggedOutView = document.getElementById('accountLoggedOutView');
const accountLoggedInView = document.getElementById('accountLoggedInView');
const accountNameInput = document.getElementById('accountNameInput');
const accountCodeInput = document.getElementById('accountCodeInput');
const accountError = document.getElementById('accountError');
const accountLoginBtn = document.getElementById('accountLoginBtn');
const accountLoggedName = document.getElementById('accountLoggedName');
const accountLoggedStars = document.getElementById('accountLoggedStars');
const accountBrain = document.getElementById('accountBrain');
const accountLogoutBtn = document.getElementById('accountLogoutBtn');

const languageOpenBtn = document.getElementById('languageOpenBtn');
const languageBtnLabel = document.getElementById('languageBtnLabel');
const languageScreen = document.getElementById('languageScreen');
const languageCloseBtn = document.getElementById('languageCloseBtn');
const languageOptionsEl = document.getElementById('languageOptions');

// ============ Etat global ============
let gender = 'femme';
let grade = null;
let subject = { icon: '📐', label: 'Mathématiques' };
let history = [];
let listening = false;
let boardColor = '#1f2b45';
let erasing = false;

const NAMES = { femme: 'Prof. Léa', homme: 'Prof. Marc' };
const TITLES = { femme: 'MADAME VIRTUELLE', homme: 'MONSIEUR VIRTUEL' };
const IMAGES = { femme: 'images/madame.jpg', homme: 'images/monsieur.jpg' };

// ============ Portefeuille d'etoiles (persiste) ============
// Sans compte, les etoiles repartent a zero a chaque visite (pas de sauvegarde locale).
// Avec un compte, elles sont sauvegardees cote serveur, attachees au code secret.
let stars = 250;
let villeAccount = null; // { code, name, stars } une fois connecte

// Le compte admin (le proprietaire du site) a des etoiles illimitees
function isAdmin() { return Boolean(villeAccount && villeAccount.admin); }

function updateStarsDisplay() {
  const shown = isAdmin() ? '∞' : stars;
  starsBadge.textContent = `⭐ ${shown}`;
  gamesStarsBadge.textContent = `⭐ ${shown}`;
  if (gamesScreen.style.display !== 'none') renderGamesList();
}

function syncAccountStars() {
  if (!villeAccount || isAdmin()) return;
  fetch('/api/account/stars', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ name: villeAccount.name, code: villeAccount.code, stars }),
  })
    .then(async (res) => {
      if (res.status === 429) {
        const data = await res.json();
        if (Number.isFinite(data.stars)) {
          stars = data.stars;
          updateStarsDisplay();
        }
      }
    })
    .catch(() => {});
}

function addStars(amount) {
  if (isAdmin()) return;
  stars += amount;
  updateStarsDisplay();
  syncAccountStars();
}

function spendStars(amount) {
  if (isAdmin()) return true;
  if (stars < amount) return false;
  stars -= amount;
  updateStarsDisplay();
  syncAccountStars();
  return true;
}

updateStarsDisplay();

// ============ Compte (prenom unique + code secret), accessible depuis le bouton en haut a droite ============
const accountRegisterView = document.getElementById('accountRegisterView');
const accountShowRegisterBtn = document.getElementById('accountShowRegisterBtn');
const accountShowLoginBtn = document.getElementById('accountShowLoginBtn');
const accountRegisterBtn = document.getElementById('accountRegisterBtn');
const regNameInput = document.getElementById('regNameInput');
const regCodeInput = document.getElementById('regCodeInput');
const regCode2Input = document.getElementById('regCode2Input');
const regCodeRules = document.getElementById('regCodeRules');
const regCodeMatch = document.getElementById('regCodeMatch');
const regAgeInput = document.getElementById('regAgeInput');
const regGradeSelect = document.getElementById('regGradeSelect');
const regGender = document.getElementById('regGender');
const regError = document.getElementById('regError');
const ACCOUNT_GRADES = ['CP', 'CE1', 'CE2', 'CM1', 'CM2', '6ème', '5ème', '4ème', '3ème', 'Seconde', 'Première', 'Terminale', 'Université', 'Autre'];
let regGenderValue = null;

function showAccountError(el, key) {
  el.classList.remove('account-ok');
  el.textContent = t(key);
  el.style.display = 'block';
}

function showAccountView(view) {
  document.getElementById('accountForgotView').style.display = view === 'forgot' ? 'block' : 'none';
  document.getElementById('accountResetView').style.display = view === 'reset' ? 'block' : 'none';
  accountLoggedOutView.style.display = view === 'login' ? 'block' : 'none';
  accountRegisterView.style.display = view === 'register' ? 'block' : 'none';
  accountLoggedInView.style.display = view === 'logged' ? 'block' : 'none';
  accountError.style.display = 'none';
  regError.style.display = 'none';
}

function openAccountScreen() {
  stopProfSpeaking();
  if (villeAccount) {
    showAccountView('logged');
    accountLoggedName.textContent = villeAccount.name;
    accountLoggedStars.textContent = stars;
    renderAccountBrain();
    renderAccountEmail();
    renderBadges();
    document.getElementById('placementBox').style.display = 'none';
    adminPanel.style.display = isAdmin() ? 'block' : 'none';
    adminContent.style.display = 'none';
  } else {
    showAccountView('login');
    accountNameInput.value = '';
    accountCodeInput.value = '';
  }
  accountScreen.style.display = 'flex';
}

function closeAccountScreen() {
  accountScreen.style.display = 'none';
}

function openRegisterView() {
  regNameInput.value = accountNameInput.value.trim();
  regCodeInput.value = '';
  regCode2Input.value = '';
  regAgeInput.value = '';
  regGenderValue = null;
  regGender.querySelectorAll('.account-gender-btn').forEach(b => b.classList.remove('selected'));
  regGradeSelect.innerHTML = `<option value="">${t('accountGradeChoose')}</option>` + ACCOUNT_GRADES.map(g =>
    `<option value="${g}">${g === 'Autre' ? t('autre').replace(/^\S+\s/, '') : translateGradeCode(g)}</option>`).join('');
  if (grade && ACCOUNT_GRADES.includes(grade)) regGradeSelect.value = grade;
  updateCodeChecks();
  showAccountView('register');
  regNameInput.focus();
}

// Coche en direct chaque regle du code secret, et dit si les deux codes sont pareils
function codeRules(code) {
  return { len: code.length >= 6, letter: /[a-zA-Z]/.test(code), digit: /[0-9]/.test(code) };
}
function updateCodeChecks() {
  const rules = codeRules(regCodeInput.value);
  regCodeRules.querySelectorAll('li').forEach(li => li.classList.toggle('ok', rules[li.dataset.rule]));
  // Toutes les regles sont respectees : on dit a l'eleve que son code est valide
  document.getElementById('regCodeValid').style.display = rules.len && rules.letter && rules.digit ? 'block' : 'none';
  const c2 = regCode2Input.value;
  regCodeMatch.className = 'account-match';
  if (!c2) regCodeMatch.textContent = '';
  else if (c2 === regCodeInput.value) { regCodeMatch.textContent = t('codesMatch'); regCodeMatch.classList.add('ok'); }
  else { regCodeMatch.textContent = t('errCodeMismatch'); regCodeMatch.classList.add('bad'); }
}
regCodeInput.addEventListener('input', updateCodeChecks);
regCode2Input.addEventListener('input', updateCodeChecks);

regGender.addEventListener('click', (e) => {
  const btn = e.target.closest('.account-gender-btn');
  if (!btn) return;
  regGenderValue = btn.dataset.gender;
  regGender.querySelectorAll('.account-gender-btn').forEach(b => b.classList.toggle('selected', b === btn));
});

function onAccountReady(account, code) {
  villeAccount = { ...account, code };
  // Le compte garde ce que la mini-IA sait ; un nouveau compte recupere ce qu'elle a appris sans compte
  if (account.brain) miniIA = MiniIA.create(account.brain);
  else saveBrain();
  stars = villeAccount.admin ? 999999 : villeAccount.stars;
  updateStarsDisplay();
  accountBtnLabel.textContent = villeAccount.name;
  showAdminTopButton();
  openAccountScreen();
}

async function postAccount(url, body, errorEl) {
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (!res.ok) {
      showAccountError(errorEl, data.error || 'errServer');
      if (data.minutes) errorEl.textContent = errorEl.textContent.replace('{minutes}', data.minutes);
      return null;
    }
    return data.account;
  } catch {
    showAccountError(errorEl, 'errServer');
    return null;
  }
}

async function loginAccount() {
  const name = accountNameInput.value.trim();
  const code = accountCodeInput.value;
  if (!name || !code) return showAccountError(accountError, 'errMissing');
  const account = await postAccount('/api/account/login', { name, code }, accountError);
  if (account) onAccountReady(account, code);
}

async function registerAccount() {
  const name = regNameInput.value.trim();
  const code = regCodeInput.value;
  const rules = codeRules(code);
  if (!/^[\p{L}][\p{L} '-]{1,15}$/u.test(name)) return showAccountError(regError, 'errName');
  if (!rules.len || !rules.letter || !rules.digit) return showAccountError(regError, 'errCodeWeak');
  if (code !== regCode2Input.value) return showAccountError(regError, 'errCodeMismatch');
  const age = Number(regAgeInput.value);
  if (!Number.isInteger(age) || age < 4 || age > 99) return showAccountError(regError, 'errAge');
  if (!regGradeSelect.value) return showAccountError(regError, 'errGrade');
  if (!regGenderValue) return showAccountError(regError, 'errGender');
  const email = document.getElementById('regEmailInput').value.trim();
  if (email && !/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email)) return showAccountError(regError, 'errEmail');
  const account = await postAccount('/api/account/register', {
    name, code, codeConfirm: regCode2Input.value, age, grade: regGradeSelect.value, gender: regGenderValue, email,
  }, regError);
  if (account) {
    onAccountReady(account, code);
    document.getElementById('placementBox').style.display = 'block';
  }
}

// ============ Espace admin (seulement pour le compte admin) ============
const adminPanel = document.getElementById('adminPanel');
const adminOpenBtn = document.getElementById('adminOpenBtn');
const adminContent = document.getElementById('adminContent');
const adminList = document.getElementById('adminList');
const adminError = document.getElementById('adminError');

function adminPost(url, extra) {
  return fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ name: villeAccount.name, code: villeAccount.code, ...extra }),
  }).then(async (res) => ({ ok: res.ok, data: await res.json() }));
}

// Reglages (quelle IA, quelle version de Claude) et statistiques
const adminModeSelect = document.getElementById('adminModeSelect');
const adminModelSelect = document.getElementById('adminModelSelect');
const adminSettingsMsg = document.getElementById('adminSettingsMsg');
const adminStats = document.getElementById('adminStats');

function fillSelect(select, options, value) {
  select.innerHTML = '';
  for (const [key, label] of Object.entries(options)) {
    const opt = document.createElement('option');
    opt.value = key;
    opt.textContent = label;
    select.appendChild(opt);
  }
  select.value = value;
}

async function loadAdminSettings(change) {
  const { ok, data } = await adminPost('/api/admin/settings', change || {});
  if (!ok) { adminSettingsMsg.textContent = data.error || 'Erreur'; return; }
  fillSelect(adminModeSelect, data.modes, data.settings.mode);
  fillSelect(adminModelSelect, data.models, data.settings.model);
  if (change) adminSettingsMsg.textContent = '✅ Enregistré ! Les élèves doivent recharger la page (Ctrl + F5) pour le voir.';
}
adminModeSelect.addEventListener('change', () => loadAdminSettings({ mode: adminModeSelect.value }));
adminModelSelect.addEventListener('change', () => loadAdminSettings({ model: adminModelSelect.value }));

async function loadAdminStats() {
  const { ok, data } = await adminPost('/api/admin/stats', {});
  if (!ok) { adminStats.textContent = data.error || 'Erreur'; return; }
  const top = data.topSubjects.length ? data.topSubjects.map((s) => s.name).join(', ') : 'pas encore';
  adminStats.innerHTML = '';
  for (const line of [
    `👥 ${data.accounts} joueur(s)${data.blocked ? ` dont ${data.blocked} bloqué(s)` : ''}`,
    `✏️ ${data.answers} réponse(s) à des quiz`,
    `🎬 ${data.videos} vidéo(s) regardée(s) en entier`,
    `💬 ${data.questions} question(s) posée(s) au prof`,
    `📚 Matières les plus travaillées : ${top}`,
    `🧠 Le prof a appris ${data.totoLearned} réponse(s) de Claude`,
    ...(data.conseils || []).map((c) => `💡 Conseil de Claude au prof : ${c.conseil}`),
  ]) {
    const p = document.createElement('p');
    p.className = 'account-text admin-stat';
    p.textContent = line;
    adminStats.appendChild(p);
  }
}

// Ce que Toto a repondu et ce que Claude a verifie, et les idees des joueurs
async function loadAdminReviewsAndIdeas() {
  const box = document.getElementById('adminReviews');
  const { ok, data } = await adminPost('/api/admin/reviews', {});
  box.innerHTML = '';
  if (!ok || !data.reviews.length) { box.textContent = ok ? 'Pas encore de vérification.' : (data.error || 'Erreur'); }
  else for (const r of data.reviews) {
    const item = document.createElement('div');
    item.className = 'admin-review ' + (r.bonne ? 'ok' : 'fixed');
    const lines = [
      [`${r.bonne ? '✅' : '✏️'} ${r.date} · Question : `, r.question],
      ['🧠 Le prof : ', r.reponse || '?'],
      [r.bonne ? '👍 Claude : bonne réponse.' : '✏️ Claude a corrigé : ', r.bonne ? '' : (r.correction || '')],
      [r.conseil ? '💡 Conseil : ' : '', r.conseil || ''],
    ];
    for (const [label, text] of lines) {
      if (!label && !text) continue;
      const p = document.createElement('p');
      const b = document.createElement('b');
      b.textContent = label;
      p.append(b, document.createTextNode(text));
      item.appendChild(p);
    }
    box.appendChild(item);
  }
  const ideasBox = document.getElementById('adminIdeas');
  const ideas = await adminPost('/api/admin/ideas', {});
  ideasBox.innerHTML = '';
  if (!ideas.ok || !ideas.data.ideas.length) { ideasBox.textContent = ideas.ok ? "Pas encore d'idée." : (ideas.data.error || 'Erreur'); return; }
  for (const i of ideas.data.ideas) {
    const p = document.createElement('p');
    p.className = 'account-text admin-stat';
    const b = document.createElement('b');
    b.textContent = `💡 ${i.name} (${i.date}) : `;
    p.append(b, document.createTextNode(i.idea));
    ideasBox.appendChild(p);
  }
}

async function loadAdminList() {
  loadAdminReviewsAndIdeas();
  if (window.chargerAdminLangues) window.chargerAdminLangues();
  if (window.chargerAdminSkins) window.chargerAdminSkins();
  loadAdminSettings();
  loadAdminStats();
  adminError.style.display = 'none';
  adminList.textContent = 'Chargement...';
  const { ok, data } = await adminPost('/api/admin/accounts', {});
  if (!ok) { adminList.textContent = ''; adminError.textContent = data.error || 'Erreur'; adminError.style.display = 'block'; return; }
  adminList.innerHTML = '';
  const count = document.createElement('p');
  count.className = 'account-text';
  count.textContent = `${data.accounts.length} compte(s)`;
  adminList.appendChild(count);
  data.accounts.forEach((a) => {
    const row = document.createElement('div');
    row.className = 'admin-row';
    const info = document.createElement('div');
    const name = document.createElement('strong');
    name.textContent = a.name + (a.admin ? ' (admin)' : '') + (a.blocked ? ' 🚫 bloqué' : '') + (a.hasEmail ? ' ✉️' : '');
    const details = document.createElement('span');
    details.textContent = ` · ${a.grade || '?'} · ${a.age || '?'} ans · ⭐ ${a.stars}${a.created ? ' · créé le ' + new Date(a.created).toLocaleDateString('fr-FR') : ''}`;
    info.append(name, details);
    row.appendChild(info);
    if (!a.admin) {
      const reset = document.createElement('button');
      reset.className = 'admin-reset-btn';
      reset.textContent = '🔑 Nouveau code';
      reset.addEventListener('click', async () => {
        const newCode = window.prompt(`Nouveau code pour ${a.name} (6 caractères minimum, avec des lettres ET des chiffres) :`);
        if (!newCode) return;
        const result = await adminPost('/api/admin/reset-code', { target: a.name, newCode });
        if (result.ok) window.alert(`C'est fait ! Le nouveau code de ${a.name} est : ${newCode}\nDonne-le-lui, il pourra se reconnecter.`);
        else window.alert(result.data.error === 'errCodeWeak' ? t('errCodeWeak') : (result.data.error || 'Erreur'));
      });
      row.appendChild(reset);
      const addButton = (label, onClick) => {
        const btn = document.createElement('button');
        btn.className = 'admin-reset-btn';
        btn.textContent = label;
        btn.addEventListener('click', onClick);
        row.appendChild(btn);
      };
      addButton('⭐ Donner', async () => {
        const amount = Number(window.prompt(`Combien d'étoiles donner à ${a.name} ?`, '100'));
        if (!amount) return;
        const result = await adminPost('/api/admin/give-stars', { target: a.name, amount });
        window.alert(result.ok ? `${a.name} a maintenant ${result.data.stars} étoiles.` : (result.data.error || 'Erreur'));
        loadAdminList();
      });
      addButton(a.blocked ? '✅ Débloquer' : '🚫 Bloquer', async () => {
        if (!a.blocked && !window.confirm(`Bloquer ${a.name} ? Il ne pourra plus se connecter (son compte n'est pas effacé).`)) return;
        const result = await adminPost('/api/admin/block', { target: a.name, blocked: !a.blocked });
        if (!result.ok) window.alert(result.data.error || 'Erreur');
        loadAdminList();
      });
      addButton('🗑️ Supprimer', async () => {
        if (!window.confirm(`Supprimer le compte de ${a.name} pour toujours ? On ne pourra pas le récupérer.`)) return;
        const result = await adminPost('/api/admin/delete', { target: a.name });
        if (!result.ok) window.alert(result.data.error || 'Erreur');
        loadAdminList();
      });
    }
    adminList.appendChild(row);
  });
}

document.getElementById('adminResetAllBtn').addEventListener('click', async () => {
  const sure = window.confirm('Remettre TOUS les comptes à zéro ?\n\nLes étoiles reviennent à 0 et la mini-IA oublie tout, pour tous les joueurs. Les comptes (prénoms et codes) restent.\n\nOn ne pourra pas revenir en arrière.');
  if (!sure) return;
  const { ok, data } = await adminPost('/api/admin/reset-all', { confirm: 'ZERO' });
  if (!ok) return window.alert(data.error || 'Erreur');
  miniIA = MiniIA.create(null);
  saveBrain();
  window.alert(`C'est fait : ${data.count} compte(s) remis à zéro.`);
  loadAdminList();
});

// Le bouton Admin en haut se place juste a gauche du bouton du compte
const adminTopBtn = document.getElementById('adminTopBtn');
function showAdminTopButton() {
  adminTopBtn.style.display = isAdmin() ? 'block' : 'none';
  if (isAdmin()) adminTopBtn.style.right = `${accountOpenBtn.offsetWidth + 22}px`;
}
window.addEventListener('resize', showAdminTopButton);
adminTopBtn.addEventListener('click', () => {
  if (!isAdmin()) return;
  openAccountScreen();
  adminContent.style.display = 'block';
  loadAdminList();
  adminPanel.scrollIntoView({ block: 'start' });
});

// Outils IA du createur : s'ouvrent par-dessus le site, seulement pour le compte admin
const outilsIA = document.getElementById('outilsIA');
const outilsIAFrame = document.getElementById('outilsIAFrame');
document.querySelectorAll('[data-outil]').forEach((btn) => btn.addEventListener('click', () => {
  if (!isAdmin()) return;
  outilsIAFrame.src = '/outils-ia/' + btn.dataset.outil;
  outilsIA.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}));
document.getElementById('outilsIAFermer').addEventListener('click', () => {
  outilsIA.style.display = 'none';
  outilsIAFrame.src = 'about:blank';
  document.body.style.overflow = '';
});

adminOpenBtn.addEventListener('click', () => {
  const open = adminContent.style.display === 'none';
  adminContent.style.display = open ? 'block' : 'none';
  if (open) loadAdminList();
});

function logoutAccount() {
  villeAccount = null;
  miniIA = MiniIA.create(loadGuestBrain());
  stars = 0;
  updateStarsDisplay();
  accountBtnLabel.textContent = t('accountBtnDefault');
  showAdminTopButton();
  openAccountScreen();
}

accountOpenBtn.addEventListener('click', openAccountScreen);
accountCloseBtn.addEventListener('click', closeAccountScreen);
accountLoginBtn.addEventListener('click', loginAccount);
accountCodeInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') loginAccount(); });
accountShowRegisterBtn.addEventListener('click', openRegisterView);
accountShowLoginBtn.addEventListener('click', () => showAccountView('login'));

// ============ Code oublie : un lien est envoye au mail du parent ============
const forgotError = document.getElementById('forgotError');
const forgotDone = document.getElementById('forgotDone');
document.getElementById('accountShowForgotBtn').addEventListener('click', () => {
  showAccountView('forgot');
  document.getElementById('forgotNameInput').value = accountNameInput.value.trim();
  forgotError.style.display = 'none';
  forgotDone.style.display = 'none';
});
document.getElementById('forgotBackBtn').addEventListener('click', () => showAccountView('login'));
document.getElementById('forgotSendBtn').addEventListener('click', async () => {
  forgotError.style.display = 'none';
  forgotDone.style.display = 'none';
  const name = document.getElementById('forgotNameInput').value.trim();
  if (!name) return showAccountError(forgotError, 'errMissing');
  try {
    const res = await fetch('/api/account/forgot', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name }) });
    const data = await res.json();
    if (!res.ok) return showAccountError(forgotError, data.error || 'errServer');
    forgotDone.textContent = t('forgotSent');
    forgotDone.style.display = 'block';
  } catch {
    showAccountError(forgotError, 'errServer');
  }
});

// Le lien du mail ouvre le site avec ?nouveau-code=... : on propose de choisir un nouveau code
const resetParams = new URLSearchParams(location.search);
const resetToken = resetParams.get('nouveau-code');
const resetForName = resetParams.get('prenom');
if (resetToken && resetForName) {
  history.replaceState(null, '', location.pathname);
  document.getElementById('resetName').textContent = resetForName;
  showAccountView('reset');
  accountScreen.style.display = 'flex';
}
document.getElementById('resetSendBtn').addEventListener('click', async () => {
  const resetError = document.getElementById('resetError');
  resetError.style.display = 'none';
  const newCode = document.getElementById('resetCodeInput').value;
  const newCodeConfirm = document.getElementById('resetCode2Input').value;
  const rules = codeRules(newCode);
  if (!rules.len || !rules.letter || !rules.digit) return showAccountError(resetError, 'errCodeWeak');
  if (newCode !== newCodeConfirm) return showAccountError(resetError, 'errCodeMismatch');
  try {
    const res = await fetch('/api/account/reset', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name: resetForName, token: resetToken, newCode, newCodeConfirm }) });
    const data = await res.json();
    if (!res.ok) return showAccountError(resetError, data.error || 'errServer');
    showAccountView('login');
    accountNameInput.value = resetForName || '';
    accountError.textContent = t('resetDone');
    accountError.style.display = 'block';
    accountError.classList.add('account-ok');
  } catch {
    showAccountError(resetError, 'errServer');
  }
});

// Mail du parent depuis son compte (pour pouvoir recuperer son code plus tard)
// Boite a idees (dans le compte)
document.getElementById('ideaSendBtn').addEventListener('click', async () => {
  const input = document.getElementById('ideaInput');
  const msg = document.getElementById('ideaMsg');
  const idea = input.value.trim();
  if (idea.length < 3) return showAccountError(msg, 'errMissing');
  const res = await fetch('/api/account/idea', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name: villeAccount.name, code: villeAccount.code, idea }) });
  const data = await res.json();
  if (!res.ok) return showAccountError(msg, data.error || 'errServer');
  input.value = '';
  showAccountError(msg, 'ideaThanks');
  msg.classList.add('account-ok');
});

function renderAccountEmail() {
  document.getElementById('accountEmailStatus').textContent = villeAccount && villeAccount.hasEmail ? t('accountEmailHas') : t('accountEmailNone');
  document.getElementById('accountEmailInput').value = '';
  document.getElementById('accountEmailError').style.display = 'none';
}
document.getElementById('accountEmailSaveBtn').addEventListener('click', async () => {
  const errorEl = document.getElementById('accountEmailError');
  errorEl.style.display = 'none';
  errorEl.classList.remove('account-ok');
  const email = document.getElementById('accountEmailInput').value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email)) return showAccountError(errorEl, 'errEmail');
  const res = await fetch('/api/account/email', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name: villeAccount.name, code: villeAccount.code, email }) });
  const data = await res.json();
  if (!res.ok) return showAccountError(errorEl, data.error || 'errServer');
  villeAccount.hasEmail = true;
  renderAccountEmail();
  showAccountError(errorEl, 'accountEmailSaved');
  errorEl.classList.add('account-ok');
});
accountRegisterBtn.addEventListener('click', registerAccount);
accountLogoutBtn.addEventListener('click', logoutAccount);

// ============ Langue : le prof parle/ecrit dans la langue choisie (menus du site restent en francais) ============
const LANGUAGES = [
  { code: 'en-US', label: 'Anglais', native: 'English' },
  { code: 'zh-CN', label: 'Chinois', native: '中文（普通话）' },
  { code: 'hi-IN', label: 'Hindi', native: 'हिन्दी' },
  { code: 'es-ES', label: 'Espagnol', native: 'Español' },
  { code: 'fr-FR', label: 'Français', native: 'Français' },
  { code: 'ar-SA', label: 'Arabe', native: 'العربية' },
  { code: 'bn-BD', label: 'Bengali', native: 'বাংলা' },
  { code: 'pt-PT', label: 'Portugais', native: 'Português' },
  { code: 'ru-RU', label: 'Russe', native: 'Русский' },
  { code: 'ur-PK', label: 'Ourdou', native: 'اردو' },
  { code: 'id-ID', label: 'Indonésien', native: 'Bahasa Indonesia' },
  { code: 'de-DE', label: 'Allemand', native: 'Deutsch' },
  { code: 'ja-JP', label: 'Japonais', native: '日本語' },
  { code: 'ko-KR', label: 'Coréen', native: '한국어' },
  { code: 'it-IT', label: 'Italien', native: 'Italiano' },
];
const FRENCH_LANG = LANGUAGES.find(l => l.code === 'fr-FR');

// Toujours francais au demarrage, meme si une autre langue a ete choisie lors d'une visite precedente
let profLanguage = FRENCH_LANG;

function renderLanguageOptions() {
  languageOptionsEl.innerHTML = '';
  LANGUAGES.forEach(lang => {
    const btn = document.createElement('button');
    btn.className = 'language-option' + (lang.code === profLanguage.code ? ' active' : '');
    btn.innerHTML = `<span>${lang.label}</span><span class="language-option-native">${lang.native}</span>`;
    btn.addEventListener('click', () => selectLanguage(lang));
    languageOptionsEl.appendChild(btn);
  });
}

function selectLanguage(lang) {
  profLanguage = lang;
  languageBtnLabel.textContent = lang.label;
  renderLanguageOptions();
  applyTranslations();
  applyGradeTranslations();
}

languageOpenBtn.addEventListener('click', () => {
  renderLanguageOptions();
  languageScreen.style.display = 'flex';
});
languageCloseBtn.addEventListener('click', () => {
  languageScreen.style.display = 'none';
});

languageBtnLabel.textContent = profLanguage.label;

// ============ Traduction de l'interface (menus/boutons), 15 langues ============
// Note : les 109 sujets de la recherche et les pieces de "Mon ecole de reve" restent en francais
// (trop de contenu a traduire), seuls les menus/boutons/textes fixes sont couverts ici.
const I18N = {
  'fr-FR': {
    accountBtnDefault: "Se connecter à ton compte", appTitle: "Prof Aide IA",
    appSubtitle: "Ton prof virtuel t'aide à comprendre sans donner la réponse !",
    chooseProf: "CHOISIS TON PROFESSEUR", madameName: "Madame", madameSub: "Virtuelle",
    monsieurName: "Monsieur", monsieurSub: "Virtuel", back: "‹ Retour",
    gradeQuestion: "Tu es en quelle classe ?", gradeSubtitle: "Ton prof virtuel va adapter ses explications pour toi.",
    groupPrimaire: "ÉCOLE PRIMAIRE", groupCollege: "COLLÈGE", groupLycee: "LYCÉE", groupSuperieur: "SUPÉRIEUR",
    groupAutre: "AUTRE", autre: "❓ Autre", subjectQuestion: "Sur quoi veux-tu travailler ?",
    subjectSubtitle: "Cherche une matière parmi plus de 100 sujets, organisés par catégorie.",
    searchPlaceholderLong: "Rechercher un thème (ex: fractions, conjugaison, Révolution française...)",
    searchPlaceholderShort: "Rechercher un thème (ex: fractions, conjugaison...)",
    statusWaiting: "En attente", changer: "Changer", modeVoix: "🎤 Voix", modeEcrire: "⌨️ Écrire",
    modeQuestions: "💡 Questions", micBtn: "🎤 Parler au professeur", writePlaceholder: "Écris ta question...",
    sendBtn: "Envoyer", quizLaunchBtn: "🎮 Lancer le quiz sur ce thème", videoBtn: "🎥 Vidéo", ficheBtn: "📄 Fiche",
    suggestVideo: "🎥 Regarder une vidéo sur ce sujet", suggestFiche: "📄 Voir la fiche de cours", suggestQuiz: "❓ Faire des questions là-dessus",
    ecoleBtn: "🏫 Mon école de rêve", tableauTitle: "🎓 Tableau", gommeTitle: "Gomme", effacerBtn: "🗑 Effacer",
    quizLaunchBtnQcm: "🎯 QCM comme avant (⭐ 25/bonne réponse)", quizLaunchBtnEval: "📋 Évaluation complète (⭐ 30/bonne réponse)",
    quizLaunchBtnEcrit: "✍️ Réponses écrites (⭐ 25-50/bonne réponse)", quizWrittenPlaceholder: "Écris ta réponse...",
    interroBtnStart: "🗣️ Le prof m'interroge", interroBtnStop: "⏹️ Arrêter l'interrogation",
    interroStartMsg: "Interroge-moi ! Pose-moi des questions une par une sur cette matière.",
    interroStopMsg: "On arrête l'interrogation, fais-moi un petit bilan.",
    monIABtnStart: "🧠 Le prof", monIABtnStop: "⏹️ Arrêter",
    monIARelay: "Petit souci de connexion, le prof prend le relais !",
    quizValidateBtn: "Valider", quizValidateAllBtn: "Valider mes réponses",
    videoWatchedReward: "🎉 Vidéo entièrement regardée ! +{n} étoiles",
    gamesBtn: "🎮 Jeux vidéo", gamesHeaderTitle: "🎮 Jeux vidéo", gamePriceLabel: "Prix d'entrée",
    gameSeconds: "secondes", gamePlayBtn: "Jouer", gameNeedStars: "Besoin de {n}", gameOverScore: "🎉 Score final : {n}",
    toutEffacerTitle: "Tout effacer", boardPlaceholder: "✏️ Dessine ici ou parle au prof pour qu'il écrive sur le tableau",
    quizLoading: "Préparation du quiz...", quizNextBtn: "Suivant →", quizResultTitle: "🎉 Quiz terminé !",
    quizRestartBtn: "🔁 Recommencer", ficheHeaderTitle: "📄 Fiche de cours", downloadFicheBtn: "⬇️ Télécharger",
    ficheLoading: "Génération de ta fiche de cours...", ficheResumeLabel: "📌 À retenir",
    ecoleProgressLabel: "PROGRESSION ÉCOLE", ecoleSettingsHeading: "⚙️ Paramètres",
    ecoleHint: "⌨️ Flèches pour te déplacer · 🖱️ Clique sur une case vide pour construire",
    ecoleSatisfactionLabel: "SATISFACTION ÉLÈVES", ecoleOpenSchool: "🔔 Ouvrir l'école", ecoleCloseSchool: "🔕 Fermer l'école",
    ecoleScheduleBtn: "📅 Emploi du temps", ecoleSafetyBtn: "🛡️ Sécurité",
    ecoleScheduleTitle: "📅 Emploi du temps", ecoleScheduleIntro: "Place une activité dans chaque créneau. Plus la journée est remplie, plus les élèves sont contents.",
    ecoleScheduleEmpty: "— Rien de prévu —", ecoleScheduleNoRooms: "Construis d'abord des pièces pour pouvoir remplir l'emploi du temps !",
    ecoleRoomConflict: "🚫 Cette salle est déjà prise par l'autre classe à ce créneau !",
    ecoleFloor2Btn: "🏗️ Étage 2 — ⭐ 400", ecoleNotEnoughStars: "⭐ Pas assez d'étoiles pour ça !",
    ecoleFloor2Unlocked: "🏗️ Étage 2 débloqué ! Encore plus de pièces à construire.",
    ecoleTeacherLabel: "👩‍🏫 Maître/Maîtresse (surveille et soigne)", ecoleHireTeacher: "Embaucher",
    ecoleTeacherHired: "👩‍🏫 Un nouveau maître a rejoint l'école !",
    ecoleInjuryNoKit: "🤕 Un élève s'est fait mal ! Pas de trousse de secours... -{n} étoiles.",
    ecoleInjuryHandled: "🩹 Un élève s'est fait mal, mais la trousse de secours a suffi !",
    ecoleFireHandled: "🔥 Un petit incendie s'est déclaré, mais ton équipement l'a vite maîtrisé !",
    ecoleFireDamage: "🔥 Incendie ! Sans assez d'équipement de sécurité, ça a fait des dégâts. -{n} étoiles.",
    ecoleFloor1Tab: "1️⃣ Étage 1", ecoleFloor2Tab: "2️⃣ Étage 2",
    ecolePlayerTookOver: "🧑 Tu prends la place du maître dans cette salle, il va en surveiller une autre !",
    ecoleStudentDroppedOut: "😭 Personne n'est arrivé à temps... cet élève ne revient plus à l'école.",
    ecoleFireEvacuation: "🔥 Tout le monde évacue l'école ! Pas beaucoup d'élèves reviendront demain...",
    ecoleSafetyTitle: "🛡️ Contrôle de sécurité", ecoleSafetyIntro: "Équipe ton école, puis passe le contrôle. Si tu réussis, tu gagnes des étoiles !",
    ecoleRunInspection: "🔍 Lancer le contrôle", ecoleSafetyOwned: "✔ Installé", ecoleSafetyBuy: "Acheter",
    ecoleNeedRooms: "Construis au moins une pièce avant d'ouvrir l'école !",
    ecoleNeedSafetyFirst: "🛡️ Équipe complètement la sécurité avant d'ouvrir l'école !",
    ecoleNeedTeachersFirst: "👩‍🏫 Il faut {n} maître(s) avant d'ouvrir (tu en as {have}) — une classe peut compter sur toi !",
    ecoleSchoolOpened: "🔔 L'école est ouverte ! Les élèves arrivent.", ecoleSchoolClosed: "🔕 L'école est fermée.",
    ecoleInspectionPass: "✅ Contrôle réussi ! Ton école est sûre.",
    ecoleInspectionFail: "❌ Contrôle raté ! Il manque des équipements de sécurité. Les élèves sont inquiets.",
    ecoleBuildTitle: "🧱 Construis cette pièce", cancel: "‹ Annuler", ecoleKeysIntro: "Touches pour se déplacer :",
    avancer: "Avancer", reculer: "Reculer", gauche: "Gauche", droite: "Droite", close: "‹ Fermer",
    accountHeading: "👤 Ton compte",
    accountIntro: "Crée un compte pour garder tes étoiles d'une visite à l'autre. Sans compte, tout repart à zéro à chaque visite.",
    accountNamePlaceholder: "Ton prénom", accountCodePlaceholder: "Code secret (ex: pomme123)",
    accountLoginBtn: "Se connecter / Créer mon compte", accountLoggedAs: "Connecté en tant que",
    accountStarsSaved: "étoiles sauvegardées", accountLogoutBtn: "Se déconnecter",
    languageHeading: "🌐 Choisis ta langue", languageIntro: "Le professeur te parlera et t'écrira dans cette langue.",
    statusThinking: "Elle réfléchit...", statusTalking: "Elle parle...", statusListening: "Je t'écoute...",
    videoComingSoon: "Bientôt disponible !", noResults: "Aucun thème trouvé.", customTopicLabel: "Thème personnalisé",
    noVideoFound: "Aucune vidéo trouvée.", serverError: "Impossible de contacter le serveur.",
    customTopicWorkOn: "✨ Travailler sur :", micNotSupported: "Micro non supporté (essaie Chrome)",
    micErrorPrefix: "Erreur micro :",
    greetingTemplate: "Bonjour ! Je suis {name}. On travaille en {subject} aujourd'hui. Appuie sur le micro et dis-moi ce que tu ne comprends pas !",
    quizResultTemplate: "Score final : {score} points ({correct}/{total} bonnes réponses). {note}",
    quizDifficultySame: "Le niveau du prochain quiz reste le même.",
    quizDifficultyEasier: "Le prochain quiz sera un peu plus facile.",
    quizDifficultyHarder: "Le prochain quiz sera un peu plus difficile !",
  },
  'en-US': {
    accountBtnDefault: "Log in to your account", appTitle: "Prof Aide IA",
    appSubtitle: "Your virtual teacher helps you understand without giving the answer!",
    chooseProf: "CHOOSE YOUR TEACHER", madameName: "Ms.", madameSub: "Virtual",
    monsieurName: "Mr.", monsieurSub: "Virtual", back: "‹ Back",
    gradeQuestion: "What grade are you in?", gradeSubtitle: "Your virtual teacher will adapt explanations for you.",
    groupPrimaire: "ELEMENTARY SCHOOL", groupCollege: "MIDDLE SCHOOL", groupLycee: "HIGH SCHOOL", groupSuperieur: "UNIVERSITY",
    groupAutre: "OTHER", autre: "❓ Other", subjectQuestion: "What do you want to work on?",
    subjectSubtitle: "Search among more than 100 subjects, organized by category.",
    searchPlaceholderLong: "Search a topic (e.g. fractions, verb tenses, French Revolution...)",
    searchPlaceholderShort: "Search a topic (e.g. fractions, verb tenses...)",
    statusWaiting: "Waiting", changer: "Change", modeVoix: "🎤 Voice", modeEcrire: "⌨️ Write",
    modeQuestions: "💡 Questions", micBtn: "🎤 Talk to the teacher", writePlaceholder: "Write your question...",
    sendBtn: "Send", quizLaunchBtn: "🎮 Start the quiz on this topic", videoBtn: "🎥 Video", ficheBtn: "📄 Summary sheet",
    suggestVideo: "🎥 Watch a video about this", suggestFiche: "📄 See the summary sheet", suggestQuiz: "❓ Try some questions on this",
    ecoleBtn: "🏫 My Dream School", tableauTitle: "🎓 Board", gommeTitle: "Eraser", effacerBtn: "🗑 Clear",
    quizLaunchBtnQcm: "🎯 Classic multiple choice (⭐ 25/correct answer)", quizLaunchBtnEval: "📋 Full evaluation (⭐ 30/correct answer)",
    quizLaunchBtnEcrit: "✍️ Written answers (⭐ 25-50/correct answer)", quizWrittenPlaceholder: "Write your answer...",
    interroBtnStart: "🗣️ Quiz me out loud", interroBtnStop: "⏹️ Stop the questions",
    interroStartMsg: "Quiz me! Ask me questions one at a time on this subject.",
    interroStopMsg: "Let's stop the questions, give me a short summary.",
    monIABtnStart: "🧠 The teacher", monIABtnStop: "⏹️ Stop",
    monIARelay: "Small connection problem, the teacher takes over!",
    quizValidateBtn: "Check", quizValidateAllBtn: "Check my answers",
    videoWatchedReward: "🎉 Video fully watched! +{n} stars",
    gamesBtn: "🎮 Video games", gamesHeaderTitle: "🎮 Video games", gamePriceLabel: "Entry price",
    gameSeconds: "seconds", gamePlayBtn: "Play", gameNeedStars: "Need {n}", gameOverScore: "🎉 Final score: {n}",
    toutEffacerTitle: "Clear everything", boardPlaceholder: "✏️ Draw here or ask the teacher to write on the board",
    quizLoading: "Preparing the quiz...", quizNextBtn: "Next →", quizResultTitle: "🎉 Quiz finished!",
    quizRestartBtn: "🔁 Restart", ficheHeaderTitle: "📄 Summary sheet", downloadFicheBtn: "⬇️ Download",
    ficheLoading: "Generating your summary sheet...", ficheResumeLabel: "📌 Key takeaway",
    ecoleProgressLabel: "SCHOOL PROGRESS", ecoleSettingsHeading: "⚙️ Settings",
    ecoleHint: "⌨️ Arrows to move · 🖱️ Click an empty plot to build",
    ecoleSatisfactionLabel: "STUDENT HAPPINESS", ecoleOpenSchool: "🔔 Open the school", ecoleCloseSchool: "🔕 Close the school",
    ecoleScheduleBtn: "📅 Timetable", ecoleSafetyBtn: "🛡️ Safety",
    ecoleScheduleTitle: "📅 Timetable", ecoleScheduleIntro: "Put an activity in each time slot. The fuller the day, the happier your students.",
    ecoleScheduleEmpty: "— Nothing planned —", ecoleScheduleNoRooms: "Build some rooms first so you can fill the timetable!",
    ecoleRoomConflict: "🚫 This room is already taken by the other class at this time slot!",
    ecoleFloor2Btn: "🏗️ Floor 2 — ⭐ 400", ecoleNotEnoughStars: "⭐ Not enough stars for that!",
    ecoleFloor2Unlocked: "🏗️ Floor 2 unlocked! Even more rooms to build.",
    ecoleTeacherLabel: "👩‍🏫 Teacher (supervises and treats)", ecoleHireTeacher: "Hire",
    ecoleTeacherHired: "👩‍🏫 A new teacher joined the school!",
    ecoleInjuryNoKit: "🤕 A student got hurt! No first aid kit... -{n} stars.",
    ecoleInjuryHandled: "🩹 A student got hurt, but the first aid kit was enough!",
    ecoleFireHandled: "🔥 A small fire broke out, but your equipment handled it fast!",
    ecoleFireDamage: "🔥 Fire! Without enough safety equipment, it caused damage. -{n} stars.",
    ecoleFloor1Tab: "1️⃣ Floor 1", ecoleFloor2Tab: "2️⃣ Floor 2",
    ecolePlayerTookOver: "🧑 You took the teacher's spot in this room, they'll go supervise another one!",
    ecoleStudentDroppedOut: "😭 Nobody arrived in time... this student won't come back to school.",
    ecoleFireEvacuation: "🔥 Everyone is evacuating the school! Not many students will come back tomorrow...",
    ecoleSafetyTitle: "🛡️ Safety inspection", ecoleSafetyIntro: "Equip your school, then run the inspection. Pass it and you earn stars!",
    ecoleRunInspection: "🔍 Run the inspection", ecoleSafetyOwned: "✔ Installed", ecoleSafetyBuy: "Buy",
    ecoleNeedRooms: "Build at least one room before opening the school!",
    ecoleNeedSafetyFirst: "🛡️ Fully equip safety before opening the school!",
    ecoleNeedTeachersFirst: "👩‍🏫 You need {n} teacher(s) before opening (you have {have}) — one class can rely on you!",
    ecoleSchoolOpened: "🔔 The school is open! Students are arriving.", ecoleSchoolClosed: "🔕 The school is closed.",
    ecoleInspectionPass: "✅ Inspection passed! Your school is safe.",
    ecoleInspectionFail: "❌ Inspection failed! Safety equipment is missing. Your students are worried.",
    ecoleBuildTitle: "🧱 Build this room", cancel: "‹ Cancel", ecoleKeysIntro: "Movement keys:",
    avancer: "Forward", reculer: "Backward", gauche: "Left", droite: "Right", close: "‹ Close",
    accountHeading: "👤 Your account",
    accountIntro: "Create an account to keep your stars from one visit to the next. Without an account, everything resets each visit.",
    accountNamePlaceholder: "Your first name", accountCodePlaceholder: "Secret code (e.g. apple123)",
    accountLoginBtn: "Log in / Create my account", accountLoggedAs: "Logged in as",
    accountStarsSaved: "stars saved", accountLogoutBtn: "Log out",
    languageHeading: "🌐 Choose your language", languageIntro: "The teacher will speak and write to you in this language.",
    statusThinking: "Thinking...", statusTalking: "Speaking...", statusListening: "Listening...",
    videoComingSoon: "Coming soon!", noResults: "No topic found.", customTopicLabel: "Custom topic",
    noVideoFound: "No video found.", serverError: "Could not reach the server.",
    customTopicWorkOn: "✨ Work on:", micNotSupported: "Microphone not supported (try Chrome)",
    micErrorPrefix: "Mic error:",
    greetingTemplate: "Hello! I'm {name}. Today we're working on {subject}. Press the microphone and tell me what you don't understand!",
    quizResultTemplate: "Final score: {score} points ({correct}/{total} correct answers). {note}",
    quizDifficultySame: "The next quiz level stays the same.",
    quizDifficultyEasier: "The next quiz will be a bit easier.",
    quizDifficultyHarder: "The next quiz will be a bit harder!",
  },
  'zh-CN': {
    accountBtnDefault: "登录你的账户", appTitle: "Prof Aide IA", appSubtitle: "你的虚拟老师帮助你理解，而不是直接给答案！",
    chooseProf: "选择你的老师", madameName: "女老师", madameSub: "虚拟", monsieurName: "男老师", monsieurSub: "虚拟",
    back: "‹ 返回", gradeQuestion: "你在读几年级？", gradeSubtitle: "你的虚拟老师会为你调整讲解方式。",
    groupPrimaire: "小学", groupCollege: "初中", groupLycee: "高中", groupSuperieur: "大学", groupAutre: "其他",
    autre: "❓ 其他", subjectQuestion: "你想学习什么内容？", subjectSubtitle: "在100多个主题中搜索，按类别整理。",
    searchPlaceholderLong: "搜索主题（例如：分数、动词变位、法国大革命...）", searchPlaceholderShort: "搜索主题（例如：分数、动词变位...）",
    statusWaiting: "等待中", changer: "更改", modeVoix: "🎤 语音", modeEcrire: "⌨️ 输入", modeQuestions: "💡 问题",
    micBtn: "🎤 和老师说话", writePlaceholder: "输入你的问题...", sendBtn: "发送", quizLaunchBtn: "🎮 开始本主题的测验",
    videoBtn: "🎥 视频", ficheBtn: "📄 复习卡", ecoleBtn: "🏫 我的梦想学校", tableauTitle: "🎓 黑板", gommeTitle: "橡皮擦",
    suggestVideo: "🎥 看一个关于这个的视频", suggestFiche: "📄 查看复习卡", suggestQuiz: "❓ 做几道相关题目",
    effacerBtn: "🗑 清除", toutEffacerTitle: "清除全部", boardPlaceholder: "✏️ 在这里画画，或让老师在黑板上写字",
    quizLoading: "正在准备测验...", quizNextBtn: "下一题 →", quizResultTitle: "🎉 测验完成！", quizRestartBtn: "🔁 重新开始",
    ficheHeaderTitle: "📄 复习卡", downloadFicheBtn: "⬇️ 下载", ficheLoading: "正在生成你的复习卡...", ficheResumeLabel: "📌 要点",
    ecoleProgressLabel: "学校进度", ecoleSettingsHeading: "⚙️ 设置", ecoleHint: "⌨️ 方向键移动 · 🖱️ 点击空地建造",
    ecoleBuildTitle: "🧱 建造这个房间", cancel: "‹ 取消", ecoleKeysIntro: "移动按键：", avancer: "前进", reculer: "后退",
    gauche: "左", droite: "右", close: "‹ 关闭", accountHeading: "👤 你的账户",
    accountIntro: "创建账户以在每次访问间保留你的星星。没有账户，每次访问都会重置。",
    accountNamePlaceholder: "你的名字", accountCodePlaceholder: "密码（例如：apple123）", accountLoginBtn: "登录/创建账户",
    accountLoggedAs: "已登录为", accountStarsSaved: "颗星星已保存", accountLogoutBtn: "退出登录",
    languageHeading: "🌐 选择你的语言", languageIntro: "老师将用这种语言和你交流。", statusThinking: "思考中...",
    statusTalking: "说话中...", statusListening: "正在听...", videoComingSoon: "即将推出！", noResults: "未找到主题。",
    noVideoFound: "未找到视频。", serverError: "无法连接服务器。",
    customTopicLabel: "自定义主题", customTopicWorkOn: "✨ 学习：", micNotSupported: "不支持麦克风（请试试Chrome浏览器）",
    micErrorPrefix: "麦克风错误：",
    greetingTemplate: "你好！我是{name}。今天我们学习{subject}。按下麦克风，告诉我你不懂的地方！",
    quizResultTemplate: "最终得分：{score} 分（{correct}/{total} 题正确）。{note}",
    quizDifficultySame: "下次测验难度保持不变。", quizDifficultyEasier: "下次测验会稍微简单一些。",
    quizDifficultyHarder: "下次测验会更难一些！",
  },
  'hi-IN': {
    accountBtnDefault: "अपने खाते में लॉग इन करें", appTitle: "Prof Aide IA",
    appSubtitle: "तुम्हारा वर्चुअल शिक्षक बिना उत्तर दिए तुम्हें समझने में मदद करता है!",
    chooseProf: "अपना शिक्षक चुनो", madameName: "मैडम", madameSub: "वर्चुअल", monsieurName: "सर", monsieurSub: "वर्चुअल",
    back: "‹ वापस", gradeQuestion: "तुम किस कक्षा में हो?", gradeSubtitle: "तुम्हारा शिक्षक अपनी व्याख्या तुम्हारे अनुसार ढालेगा।",
    groupPrimaire: "प्राथमिक विद्यालय", groupCollege: "मिडिल स्कूल", groupLycee: "हाई स्कूल", groupSuperieur: "विश्वविद्यालय",
    groupAutre: "अन्य", autre: "❓ अन्य", subjectQuestion: "तुम किस विषय पर काम करना चाहते हो?",
    subjectSubtitle: "100 से अधिक विषयों में खोजें, श्रेणी अनुसार व्यवस्थित।",
    searchPlaceholderLong: "विषय खोजें (जैसे: भिन्न, क्रिया रूप...)", searchPlaceholderShort: "विषय खोजें (जैसे: भिन्न...)",
    statusWaiting: "प्रतीक्षा में", changer: "बदलें", modeVoix: "🎤 आवाज़", modeEcrire: "⌨️ लिखें", modeQuestions: "💡 प्रश्न",
    micBtn: "🎤 शिक्षक से बात करें", writePlaceholder: "अपना प्रश्न लिखें...", sendBtn: "भेजें",
    quizLaunchBtn: "🎮 इस विषय पर क्विज़ शुरू करें", videoBtn: "🎥 वीडियो", ficheBtn: "📄 सारांश शीट",
    suggestVideo: "🎥 इस बारे में एक वीडियो देखो", suggestFiche: "📄 सारांश शीट देखो", suggestQuiz: "❓ इस पर सवाल करो",
    ecoleBtn: "🏫 मेरा सपनों का स्कूल", tableauTitle: "🎓 बोर्ड", gommeTitle: "इरेज़र", effacerBtn: "🗑 मिटाएं",
    toutEffacerTitle: "सब मिटाएं", boardPlaceholder: "✏️ यहाँ चित्र बनाओ या शिक्षक को बोर्ड पर लिखने को कहो",
    quizLoading: "क्विज़ तैयार हो रहा है...", quizNextBtn: "अगला →", quizResultTitle: "🎉 क्विज़ समाप्त!",
    quizRestartBtn: "🔁 फिर से शुरू करें", ficheHeaderTitle: "📄 सारांश शीट", downloadFicheBtn: "⬇️ डाउनलोड करें",
    ficheLoading: "तुम्हारी सारांश शीट बन रही है...", ficheResumeLabel: "📌 याद रखें",
    ecoleProgressLabel: "स्कूल प्रगति", ecoleSettingsHeading: "⚙️ सेटिंग्स",
    ecoleHint: "⌨️ चलने के लिए तीर · 🖱️ खाली जगह पर क्लिक करके बनाएं",
    ecoleBuildTitle: "🧱 यह कमरा बनाओ", cancel: "‹ रद्द करें", ecoleKeysIntro: "चलने की कुंजियाँ:",
    avancer: "आगे", reculer: "पीछे", gauche: "बाएं", droite: "दाएं", close: "‹ बंद करें",
    accountHeading: "👤 तुम्हारा खाता",
    accountIntro: "हर मुलाकात में अपने सितारे रखने के लिए खाता बनाओ। बिना खाते के, हर बार सब शून्य हो जाता है।",
    accountNamePlaceholder: "तुम्हारा नाम", accountCodePlaceholder: "गुप्त कोड (जैसे: apple123)",
    accountLoginBtn: "लॉग इन करें / खाता बनाएं", accountLoggedAs: "इस रूप में लॉग इन",
    accountStarsSaved: "सितारे सहेजे गए", accountLogoutBtn: "लॉग आउट करें",
    languageHeading: "🌐 अपनी भाषा चुनो", languageIntro: "शिक्षक तुमसे इसी भाषा में बात करेगा और लिखेगा।",
    statusThinking: "सोच रही है...", statusTalking: "बोल रही है...", statusListening: "सुन रही है...",
    videoComingSoon: "जल्द आ रहा है!", noResults: "कोई विषय नहीं मिला।", customTopicLabel: "कस्टम विषय",
    noVideoFound: "कोई वीडियो नहीं मिला।", serverError: "सर्वर से संपर्क नहीं हो सका।",
    customTopicWorkOn: "✨ इस पर काम करें:", micNotSupported: "माइक्रोफ़ोन समर्थित नहीं (Chrome आज़माएं)",
    micErrorPrefix: "माइक्रोफ़ोन त्रुटि:",
    greetingTemplate: "नमस्ते! मैं {name} हूँ। आज हम {subject} पर काम करेंगे। माइक्रोफ़ोन दबाओ और बताओ तुम्हें क्या समझ नहीं आया!",
    quizResultTemplate: "अंतिम स्कोर: {score} अंक ({correct}/{total} सही उत्तर)। {note}",
    quizDifficultySame: "अगले क्विज़ का स्तर वही रहेगा।", quizDifficultyEasier: "अगला क्विज़ थोड़ा आसान होगा।",
    quizDifficultyHarder: "अगला क्विज़ थोड़ा कठिन होगा!",
  },
  'es-ES': {
    accountBtnDefault: "Inicia sesión en tu cuenta", appTitle: "Prof Aide IA",
    appSubtitle: "¡Tu profesor virtual te ayuda a entender sin darte la respuesta!",
    chooseProf: "ELIGE A TU PROFESOR", madameName: "Señora", madameSub: "Virtual", monsieurName: "Señor", monsieurSub: "Virtual",
    back: "‹ Volver", gradeQuestion: "¿En qué curso estás?", gradeSubtitle: "Tu profesor virtual adaptará sus explicaciones para ti.",
    groupPrimaire: "PRIMARIA", groupCollege: "SECUNDARIA", groupLycee: "BACHILLERATO", groupSuperieur: "UNIVERSIDAD",
    groupAutre: "OTRO", autre: "❓ Otro", subjectQuestion: "¿En qué quieres trabajar?",
    subjectSubtitle: "Busca entre más de 100 temas, organizados por categoría.",
    searchPlaceholderLong: "Buscar un tema (ej: fracciones, conjugación, Revolución Francesa...)",
    searchPlaceholderShort: "Buscar un tema (ej: fracciones, conjugación...)",
    statusWaiting: "En espera", changer: "Cambiar", modeVoix: "🎤 Voz", modeEcrire: "⌨️ Escribir", modeQuestions: "💡 Preguntas",
    micBtn: "🎤 Habla con el profesor", writePlaceholder: "Escribe tu pregunta...", sendBtn: "Enviar",
    quizLaunchBtn: "🎮 Iniciar el quiz sobre este tema", videoBtn: "🎥 Vídeo", ficheBtn: "📄 Resumen",
    suggestVideo: "🎥 Ver un vídeo sobre esto", suggestFiche: "📄 Ver la ficha resumen", suggestQuiz: "❓ Hacer preguntas sobre esto",
    ecoleBtn: "🏫 Mi Escuela de Ensueño", tableauTitle: "🎓 Pizarra", gommeTitle: "Borrador", effacerBtn: "🗑 Borrar",
    toutEffacerTitle: "Borrar todo", boardPlaceholder: "✏️ Dibuja aquí o pide al profesor que escriba en la pizarra",
    quizLoading: "Preparando el quiz...", quizNextBtn: "Siguiente →", quizResultTitle: "🎉 ¡Quiz terminado!",
    quizRestartBtn: "🔁 Reiniciar", ficheHeaderTitle: "📄 Resumen", downloadFicheBtn: "⬇️ Descargar",
    ficheLoading: "Generando tu resumen...", ficheResumeLabel: "📌 Para recordar",
    ecoleProgressLabel: "PROGRESO ESCUELA", ecoleSettingsHeading: "⚙️ Ajustes",
    ecoleHint: "⌨️ Flechas para moverte · 🖱️ Haz clic en una parcela vacía para construir",
    ecoleBuildTitle: "🧱 Construye esta habitación", cancel: "‹ Cancelar", ecoleKeysIntro: "Teclas de movimiento:",
    avancer: "Adelante", reculer: "Atrás", gauche: "Izquierda", droite: "Derecha", close: "‹ Cerrar",
    accountHeading: "👤 Tu cuenta",
    accountIntro: "Crea una cuenta para conservar tus estrellas entre visitas. Sin cuenta, todo se reinicia cada vez.",
    accountNamePlaceholder: "Tu nombre", accountCodePlaceholder: "Código secreto (ej: manzana123)",
    accountLoginBtn: "Iniciar sesión / Crear mi cuenta", accountLoggedAs: "Conectado como",
    accountStarsSaved: "estrellas guardadas", accountLogoutBtn: "Cerrar sesión",
    languageHeading: "🌐 Elige tu idioma", languageIntro: "El profesor te hablará y escribirá en este idioma.",
    statusThinking: "Está pensando...", statusTalking: "Está hablando...", statusListening: "Te escucho...",
    videoComingSoon: "¡Próximamente!", noResults: "Ningún tema encontrado.", customTopicLabel: "Tema personalizado",
    noVideoFound: "Ningún vídeo encontrado.", serverError: "No se pudo contactar con el servidor.",
    customTopicWorkOn: "✨ Trabajar en:", micNotSupported: "Micrófono no compatible (prueba Chrome)",
    micErrorPrefix: "Error de micrófono:",
    greetingTemplate: "¡Hola! Soy {name}. Hoy trabajamos en {subject}. ¡Pulsa el micrófono y dime qué no entiendes!",
    quizResultTemplate: "Puntuación final: {score} puntos ({correct}/{total} respuestas correctas). {note}",
    quizDifficultySame: "El nivel del próximo quiz sigue igual.",
    quizDifficultyEasier: "El próximo quiz será un poco más fácil.",
    quizDifficultyHarder: "¡El próximo quiz será un poco más difícil!",
  },
  'ar-SA': {
    accountBtnDefault: "سجّل الدخول إلى حسابك", appTitle: "Prof Aide IA",
    appSubtitle: "معلمك الافتراضي يساعدك على الفهم دون إعطائك الإجابة!",
    chooseProf: "اختر معلمك", madameName: "المعلمة", madameSub: "الافتراضية", monsieurName: "المعلم", monsieurSub: "الافتراضي",
    back: "‹ رجوع", gradeQuestion: "في أي صف أنت؟", gradeSubtitle: "سيكيّف معلمك الافتراضي شرحه من أجلك.",
    groupPrimaire: "الابتدائية", groupCollege: "المتوسطة", groupLycee: "الثانوية", groupSuperieur: "الجامعة",
    groupAutre: "أخرى", autre: "❓ أخرى", subjectQuestion: "على ماذا تريد أن تعمل؟",
    subjectSubtitle: "ابحث بين أكثر من 100 موضوع، منظمة حسب الفئة.",
    searchPlaceholderLong: "ابحث عن موضوع (مثال: الكسور، تصريف الأفعال...)", searchPlaceholderShort: "ابحث عن موضوع (مثال: الكسور...)",
    statusWaiting: "في الانتظار", changer: "تغيير", modeVoix: "🎤 صوت", modeEcrire: "⌨️ كتابة", modeQuestions: "💡 أسئلة",
    micBtn: "🎤 تحدث إلى المعلم", writePlaceholder: "اكتب سؤالك...", sendBtn: "إرسال",
    quizLaunchBtn: "🎮 ابدأ الاختبار حول هذا الموضوع", videoBtn: "🎥 فيديو", ficheBtn: "📄 ملخص الدرس",
    suggestVideo: "🎥 مشاهدة فيديو عن هذا", suggestFiche: "📄 عرض ملخص الدرس", suggestQuiz: "❓ الإجابة عن أسئلة حول هذا",
    ecoleBtn: "🏫 مدرستي الحلم", tableauTitle: "🎓 السبورة", gommeTitle: "ممحاة", effacerBtn: "🗑 مسح",
    toutEffacerTitle: "مسح الكل", boardPlaceholder: "✏️ ارسم هنا أو اطلب من المعلم الكتابة على السبورة",
    quizLoading: "جارٍ تحضير الاختبار...", quizNextBtn: "التالي ←", quizResultTitle: "🎉 انتهى الاختبار!",
    quizRestartBtn: "🔁 إعادة", ficheHeaderTitle: "📄 ملخص الدرس", downloadFicheBtn: "⬇️ تحميل",
    ficheLoading: "جارٍ إنشاء ملخص الدرس...", ficheResumeLabel: "📌 للتذكر",
    ecoleProgressLabel: "تقدّم المدرسة", ecoleSettingsHeading: "⚙️ الإعدادات",
    ecoleHint: "⌨️ الأسهم للتحرك · 🖱️ انقر على مكان فارغ للبناء",
    ecoleBuildTitle: "🧱 ابنِ هذه الغرفة", cancel: "‹ إلغاء", ecoleKeysIntro: "مفاتيح الحركة:",
    avancer: "أمام", reculer: "خلف", gauche: "يسار", droite: "يمين", close: "‹ إغلاق",
    accountHeading: "👤 حسابك",
    accountIntro: "أنشئ حسابًا للاحتفاظ بنجومك من زيارة لأخرى. بدون حساب، يعاد كل شيء إلى الصفر في كل زيارة.",
    accountNamePlaceholder: "اسمك", accountCodePlaceholder: "رمز سري (مثال: تفاحة123)",
    accountLoginBtn: "تسجيل الدخول / إنشاء حسابي", accountLoggedAs: "متصل باسم",
    accountStarsSaved: "نجوم محفوظة", accountLogoutBtn: "تسجيل الخروج",
    languageHeading: "🌐 اختر لغتك", languageIntro: "سيتحدث معك المعلم ويكتب لك بهذه اللغة.",
    statusThinking: "تفكر...", statusTalking: "تتحدث...", statusListening: "أستمع إليك...",
    videoComingSoon: "قريبًا!", noResults: "لم يتم العثور على موضوع.", customTopicLabel: "موضوع مخصص",
    noVideoFound: "لم يتم العثور على فيديو.", serverError: "تعذر الاتصال بالخادم.",
    customTopicWorkOn: "✨ العمل على:", micNotSupported: "الميكروفون غير مدعوم (جرّب Chrome)",
    micErrorPrefix: "خطأ في الميكروفون:",
    greetingTemplate: "مرحبًا! أنا {name}. سنعمل اليوم على {subject}. اضغط على الميكروفون وأخبرني بما لا تفهمه!",
    quizResultTemplate: "النتيجة النهائية: {score} نقطة ({correct}/{total} إجابات صحيحة). {note}",
    quizDifficultySame: "مستوى الاختبار القادم يبقى كما هو.",
    quizDifficultyEasier: "سيكون الاختبار القادم أسهل قليلاً.",
    quizDifficultyHarder: "سيكون الاختبار القادم أصعب قليلاً!",
  },
  'bn-BD': {
    accountBtnDefault: "তোমার অ্যাকাউন্টে লগ ইন করো", appTitle: "Prof Aide IA",
    appSubtitle: "তোমার ভার্চুয়াল শিক্ষক উত্তর না দিয়ে তোমাকে বুঝতে সাহায্য করে!",
    chooseProf: "তোমার শিক্ষক বেছে নাও", madameName: "ম্যাডাম", madameSub: "ভার্চুয়াল", monsieurName: "স্যার", monsieurSub: "ভার্চুয়াল",
    back: "‹ ফিরে যাও", gradeQuestion: "তুমি কোন শ্রেণিতে পড়ো?", gradeSubtitle: "তোমার শিক্ষক তোমার জন্য ব্যাখ্যা মানিয়ে নেবে।",
    groupPrimaire: "প্রাথমিক বিদ্যালয়", groupCollege: "মাধ্যমিক", groupLycee: "উচ্চ মাধ্যমিক", groupSuperieur: "বিশ্ববিদ্যালয়",
    groupAutre: "অন্যান্য", autre: "❓ অন্যান্য", subjectQuestion: "তুমি কী নিয়ে কাজ করতে চাও?",
    subjectSubtitle: "১০০টিরও বেশি বিষয়ের মধ্যে খুঁজুন, শ্রেণী অনুসারে সাজানো।",
    searchPlaceholderLong: "একটি বিষয় খুঁজুন (যেমন: ভগ্নাংশ, ক্রিয়ার রূপ...)", searchPlaceholderShort: "একটি বিষয় খুঁজুন (যেমন: ভগ্নাংশ...)",
    statusWaiting: "অপেক্ষায়", changer: "পরিবর্তন", modeVoix: "🎤 কণ্ঠস্বর", modeEcrire: "⌨️ লিখুন", modeQuestions: "💡 প্রশ্ন",
    micBtn: "🎤 শিক্ষকের সাথে কথা বলুন", writePlaceholder: "তোমার প্রশ্ন লেখো...", sendBtn: "পাঠান",
    quizLaunchBtn: "🎮 এই বিষয়ে কুইজ শুরু করুন", videoBtn: "🎥 ভিডিও", ficheBtn: "📄 সারসংক্ষেপ",
    suggestVideo: "🎥 এই বিষয়ে একটি ভিডিও দেখো", suggestFiche: "📄 সারসংক্ষেপ দেখো", suggestQuiz: "❓ এই বিষয়ে প্রশ্ন করো",
    ecoleBtn: "🏫 আমার স্বপ্নের স্কুল", tableauTitle: "🎓 বোর্ড", gommeTitle: "রাবার", effacerBtn: "🗑 মুছুন",
    toutEffacerTitle: "সব মুছুন", boardPlaceholder: "✏️ এখানে আঁকো অথবা শিক্ষককে বোর্ডে লিখতে বলো",
    quizLoading: "কুইজ প্রস্তুত হচ্ছে...", quizNextBtn: "পরবর্তী →", quizResultTitle: "🎉 কুইজ শেষ!",
    quizRestartBtn: "🔁 আবার শুরু করুন", ficheHeaderTitle: "📄 সারসংক্ষেপ", downloadFicheBtn: "⬇️ ডাউনলোড",
    ficheLoading: "তোমার সারসংক্ষেপ তৈরি হচ্ছে...", ficheResumeLabel: "📌 মনে রাখার বিষয়",
    ecoleProgressLabel: "স্কুল অগ্রগতি", ecoleSettingsHeading: "⚙️ সেটিংস",
    ecoleHint: "⌨️ চলাচলের জন্য তীরচিহ্ন · 🖱️ খালি জায়গায় ক্লিক করে তৈরি করুন",
    ecoleBuildTitle: "🧱 এই কক্ষটি তৈরি করো", cancel: "‹ বাতিল", ecoleKeysIntro: "চলাচলের কী:",
    avancer: "সামনে", reculer: "পেছনে", gauche: "বামে", droite: "ডানে", close: "‹ বন্ধ করুন",
    accountHeading: "👤 তোমার অ্যাকাউন্ট",
    accountIntro: "প্রতিবার তোমার তারা রাখতে একটি অ্যাকাউন্ট তৈরি করো। অ্যাকাউন্ট ছাড়া, প্রতিবার সব শূন্য হয়ে যায়।",
    accountNamePlaceholder: "তোমার নাম", accountCodePlaceholder: "গোপন কোড (যেমন: apple123)",
    accountLoginBtn: "লগ ইন / অ্যাকাউন্ট তৈরি করুন", accountLoggedAs: "লগ ইন করা আছে",
    accountStarsSaved: "তারা সংরক্ষিত", accountLogoutBtn: "লগ আউট",
    languageHeading: "🌐 তোমার ভাষা বেছে নাও", languageIntro: "শিক্ষক এই ভাষায় তোমার সাথে কথা বলবে ও লিখবে।",
    statusThinking: "ভাবছে...", statusTalking: "কথা বলছে...", statusListening: "শুনছে...",
    videoComingSoon: "শীঘ্রই আসছে!", noResults: "কোনো বিষয় পাওয়া যায়নি।", customTopicLabel: "কাস্টম বিষয়",
    noVideoFound: "কোনো ভিডিও পাওয়া যায়নি।", serverError: "সার্ভারের সাথে যোগাযোগ করা যায়নি।",
    customTopicWorkOn: "✨ কাজ করুন:", micNotSupported: "মাইক্রোফোন সমর্থিত নয় (Chrome চেষ্টা করুন)",
    micErrorPrefix: "মাইক্রোফোন ত্রুটি:",
    greetingTemplate: "হ্যালো! আমি {name}। আজ আমরা {subject} নিয়ে কাজ করব। মাইক্রোফোনে চাপ দাও এবং বলো তুমি কী বুঝছো না!",
    quizResultTemplate: "চূড়ান্ত স্কোর: {score} পয়েন্ট ({correct}/{total} সঠিক উত্তর)। {note}",
    quizDifficultySame: "পরবর্তী কুইজের স্তর একই থাকবে।", quizDifficultyEasier: "পরবর্তী কুইজ কিছুটা সহজ হবে।",
    quizDifficultyHarder: "পরবর্তী কুইজ কিছুটা কঠিন হবে!",
  },
  'pt-PT': {
    accountBtnDefault: "Inicia sessão na tua conta", appTitle: "Prof Aide IA",
    appSubtitle: "O teu professor virtual ajuda-te a compreender sem te dar a resposta!",
    chooseProf: "ESCOLHE O TEU PROFESSOR", madameName: "Senhora", madameSub: "Virtual", monsieurName: "Senhor", monsieurSub: "Virtual",
    back: "‹ Voltar", gradeQuestion: "Em que ano estás?", gradeSubtitle: "O teu professor virtual vai adaptar as explicações para ti.",
    groupPrimaire: "ENSINO PRIMÁRIO", groupCollege: "ENSINO BÁSICO", groupLycee: "ENSINO SECUNDÁRIO", groupSuperieur: "UNIVERSIDADE",
    groupAutre: "OUTRO", autre: "❓ Outro", subjectQuestion: "Em que queres trabalhar?",
    subjectSubtitle: "Procura entre mais de 100 temas, organizados por categoria.",
    searchPlaceholderLong: "Procurar um tema (ex: frações, conjugação...)", searchPlaceholderShort: "Procurar um tema (ex: frações...)",
    statusWaiting: "À espera", changer: "Mudar", modeVoix: "🎤 Voz", modeEcrire: "⌨️ Escrever", modeQuestions: "💡 Perguntas",
    micBtn: "🎤 Fala com o professor", writePlaceholder: "Escreve a tua pergunta...", sendBtn: "Enviar",
    quizLaunchBtn: "🎮 Iniciar o quiz sobre este tema", videoBtn: "🎥 Vídeo", ficheBtn: "📄 Resumo",
    suggestVideo: "🎥 Ver um vídeo sobre isto", suggestFiche: "📄 Ver a ficha resumo", suggestQuiz: "❓ Fazer perguntas sobre isto",
    ecoleBtn: "🏫 A Minha Escola dos Sonhos", tableauTitle: "🎓 Quadro", gommeTitle: "Borracha", effacerBtn: "🗑 Apagar",
    toutEffacerTitle: "Apagar tudo", boardPlaceholder: "✏️ Desenha aqui ou pede ao professor para escrever no quadro",
    quizLoading: "A preparar o quiz...", quizNextBtn: "Seguinte →", quizResultTitle: "🎉 Quiz terminado!",
    quizRestartBtn: "🔁 Recomeçar", ficheHeaderTitle: "📄 Resumo", downloadFicheBtn: "⬇️ Descarregar",
    ficheLoading: "A gerar o teu resumo...", ficheResumeLabel: "📌 Para recordar",
    ecoleProgressLabel: "PROGRESSO DA ESCOLA", ecoleSettingsHeading: "⚙️ Definições",
    ecoleHint: "⌨️ Setas para mover · 🖱️ Clica numa parcela vazia para construir",
    ecoleBuildTitle: "🧱 Constrói esta divisão", cancel: "‹ Cancelar", ecoleKeysIntro: "Teclas de movimento:",
    avancer: "Frente", reculer: "Trás", gauche: "Esquerda", droite: "Direita", close: "‹ Fechar",
    accountHeading: "👤 A tua conta",
    accountIntro: "Cria uma conta para guardares as tuas estrelas entre visitas. Sem conta, tudo reinicia a cada visita.",
    accountNamePlaceholder: "O teu nome", accountCodePlaceholder: "Código secreto (ex: maçã123)",
    accountLoginBtn: "Iniciar sessão / Criar a minha conta", accountLoggedAs: "Sessão iniciada como",
    accountStarsSaved: "estrelas guardadas", accountLogoutBtn: "Terminar sessão",
    languageHeading: "🌐 Escolhe o teu idioma", languageIntro: "O professor vai falar e escrever-te neste idioma.",
    statusThinking: "A pensar...", statusTalking: "A falar...", statusListening: "A ouvir-te...",
    videoComingSoon: "Brevemente!", noResults: "Nenhum tema encontrado.", customTopicLabel: "Tema personalizado",
    noVideoFound: "Nenhum vídeo encontrado.", serverError: "Não foi possível contactar o servidor.",
    customTopicWorkOn: "✨ Trabalhar em:", micNotSupported: "Microfone não suportado (experimenta o Chrome)",
    micErrorPrefix: "Erro de microfone:",
    greetingTemplate: "Olá! Eu sou {name}. Hoje vamos trabalhar em {subject}. Carrega no microfone e diz-me o que não percebes!",
    quizResultTemplate: "Pontuação final: {score} pontos ({correct}/{total} respostas corretas). {note}",
    quizDifficultySame: "O nível do próximo quiz mantém-se igual.",
    quizDifficultyEasier: "O próximo quiz vai ser um pouco mais fácil.",
    quizDifficultyHarder: "O próximo quiz vai ser um pouco mais difícil!",
  },
  'ru-RU': {
    accountBtnDefault: "Войти в свой аккаунт", appTitle: "Prof Aide IA",
    appSubtitle: "Твой виртуальный учитель помогает понять, не давая готовый ответ!",
    chooseProf: "ВЫБЕРИ СВОЕГО УЧИТЕЛЯ", madameName: "Мадам", madameSub: "Виртуальная", monsieurName: "Месье", monsieurSub: "Виртуальный",
    back: "‹ Назад", gradeQuestion: "В каком ты классе?", gradeSubtitle: "Твой виртуальный учитель адаптирует объяснения для тебя.",
    groupPrimaire: "НАЧАЛЬНАЯ ШКОЛА", groupCollege: "СРЕДНЯЯ ШКОЛА", groupLycee: "СТАРШАЯ ШКОЛА", groupSuperieur: "УНИВЕРСИТЕТ",
    groupAutre: "ДРУГОЕ", autre: "❓ Другое", subjectQuestion: "Над чем ты хочешь работать?",
    subjectSubtitle: "Найди среди более 100 тем, организованных по категориям.",
    searchPlaceholderLong: "Найти тему (напр.: дроби, спряжение глаголов...)", searchPlaceholderShort: "Найти тему (напр.: дроби...)",
    statusWaiting: "Ожидание", changer: "Изменить", modeVoix: "🎤 Голос", modeEcrire: "⌨️ Написать", modeQuestions: "💡 Вопросы",
    micBtn: "🎤 Говорить с учителем", writePlaceholder: "Напиши свой вопрос...", sendBtn: "Отправить",
    quizLaunchBtn: "🎮 Начать тест по этой теме", videoBtn: "🎥 Видео", ficheBtn: "📄 Конспект",
    suggestVideo: "🎥 Посмотреть видео об этом", suggestFiche: "📄 Посмотреть конспект", suggestQuiz: "❓ Ответить на вопросы по теме",
    ecoleBtn: "🏫 Моя школа мечты", tableauTitle: "🎓 Доска", gommeTitle: "Ластик", effacerBtn: "🗑 Стереть",
    toutEffacerTitle: "Стереть всё", boardPlaceholder: "✏️ Рисуй здесь или попроси учителя написать на доске",
    quizLoading: "Подготовка теста...", quizNextBtn: "Далее →", quizResultTitle: "🎉 Тест завершён!",
    quizRestartBtn: "🔁 Начать заново", ficheHeaderTitle: "📄 Конспект", downloadFicheBtn: "⬇️ Скачать",
    ficheLoading: "Создание твоего конспекта...", ficheResumeLabel: "📌 Запомнить",
    ecoleProgressLabel: "ПРОГРЕСС ШКОЛЫ", ecoleSettingsHeading: "⚙️ Настройки",
    ecoleHint: "⌨️ Стрелки для движения · 🖱️ Кликни на пустую клетку, чтобы строить",
    ecoleBuildTitle: "🧱 Построй эту комнату", cancel: "‹ Отмена", ecoleKeysIntro: "Клавиши движения:",
    avancer: "Вперёд", reculer: "Назад", gauche: "Влево", droite: "Вправо", close: "‹ Закрыть",
    accountHeading: "👤 Твой аккаунт",
    accountIntro: "Создай аккаунт, чтобы сохранять звёзды между визитами. Без аккаунта всё сбрасывается каждый раз.",
    accountNamePlaceholder: "Твоё имя", accountCodePlaceholder: "Секретный код (напр.: яблоко123)",
    accountLoginBtn: "Войти / Создать аккаунт", accountLoggedAs: "Вошёл как",
    accountStarsSaved: "звёзд сохранено", accountLogoutBtn: "Выйти",
    languageHeading: "🌐 Выбери свой язык", languageIntro: "Учитель будет говорить и писать тебе на этом языке.",
    statusThinking: "Думает...", statusTalking: "Говорит...", statusListening: "Слушает тебя...",
    videoComingSoon: "Скоро!", noResults: "Тема не найдена.", customTopicLabel: "Своя тема",
    noVideoFound: "Видео не найдено.", serverError: "Не удалось связаться с сервером.",
    customTopicWorkOn: "✨ Работать над:", micNotSupported: "Микрофон не поддерживается (попробуй Chrome)",
    micErrorPrefix: "Ошибка микрофона:",
    greetingTemplate: "Привет! Я {name}. Сегодня мы работаем над темой «{subject}». Нажми на микрофон и скажи, что тебе непонятно!",
    quizResultTemplate: "Итоговый результат: {score} очков ({correct}/{total} правильных ответов). {note}",
    quizDifficultySame: "Уровень следующего теста останется прежним.",
    quizDifficultyEasier: "Следующий тест будет немного легче.",
    quizDifficultyHarder: "Следующий тест будет немного сложнее!",
  },
  'ur-PK': {
    accountBtnDefault: "اپنے اکاؤنٹ میں لاگ ان کریں", appTitle: "Prof Aide IA",
    appSubtitle: "تمہارا ورچوئل استاد جواب دیے بغیر تمہیں سمجھنے میں مدد کرتا ہے!",
    chooseProf: "اپنا استاد چنیں", madameName: "میڈم", madameSub: "ورچوئل", monsieurName: "سر", monsieurSub: "ورچوئل",
    back: "‹ واپس", gradeQuestion: "تم کس جماعت میں ہو؟", gradeSubtitle: "تمہارا استاد اپنی وضاحت تمہارے لیے ڈھالے گا۔",
    groupPrimaire: "پرائمری اسکول", groupCollege: "مڈل اسکول", groupLycee: "ہائی اسکول", groupSuperieur: "یونیورسٹی",
    groupAutre: "دیگر", autre: "❓ دیگر", subjectQuestion: "تم کس موضوع پر کام کرنا چاہتے ہو؟",
    subjectSubtitle: "100 سے زیادہ موضوعات میں تلاش کریں، قسم کے مطابق ترتیب دیے گئے۔",
    searchPlaceholderLong: "موضوع تلاش کریں (مثلاً: کسر، فعل کی صرف...)", searchPlaceholderShort: "موضوع تلاش کریں (مثلاً: کسر...)",
    statusWaiting: "انتظار میں", changer: "تبدیل کریں", modeVoix: "🎤 آواز", modeEcrire: "⌨️ لکھیں", modeQuestions: "💡 سوالات",
    micBtn: "🎤 استاد سے بات کریں", writePlaceholder: "اپنا سوال لکھیں...", sendBtn: "بھیجیں",
    quizLaunchBtn: "🎮 اس موضوع پر کوئز شروع کریں", videoBtn: "🎥 ویڈیو", ficheBtn: "📄 خلاصہ",
    suggestVideo: "🎥 اس بارے میں ایک ویڈیو دیکھیں", suggestFiche: "📄 خلاصہ دیکھیں", suggestQuiz: "❓ اس پر سوالات کریں",
    ecoleBtn: "🏫 میرا خوابوں کا اسکول", tableauTitle: "🎓 بورڈ", gommeTitle: "ربڑ", effacerBtn: "🗑 مٹائیں",
    toutEffacerTitle: "سب مٹائیں", boardPlaceholder: "✏️ یہاں ڈرا کریں یا استاد سے بورڈ پر لکھنے کو کہیں",
    quizLoading: "کوئز تیار ہو رہا ہے...", quizNextBtn: "اگلا ←", quizResultTitle: "🎉 کوئز مکمل!",
    quizRestartBtn: "🔁 دوبارہ شروع کریں", ficheHeaderTitle: "📄 خلاصہ", downloadFicheBtn: "⬇️ ڈاؤن لوڈ",
    ficheLoading: "تمہارا خلاصہ بن رہا ہے...", ficheResumeLabel: "📌 یاد رکھیں",
    ecoleProgressLabel: "اسکول کی پیش رفت", ecoleSettingsHeading: "⚙️ ترتیبات",
    ecoleHint: "⌨️ حرکت کے لیے تیر · 🖱️ خالی جگہ پر کلک کر کے بنائیں",
    ecoleBuildTitle: "🧱 یہ کمرہ بنائیں", cancel: "‹ منسوخ کریں", ecoleKeysIntro: "حرکت کی کیز:",
    avancer: "آگے", reculer: "پیچھے", gauche: "بائیں", droite: "دائیں", close: "‹ بند کریں",
    accountHeading: "👤 آپ کا اکاؤنٹ",
    accountIntro: "ہر وزٹ میں اپنے ستارے رکھنے کے لیے اکاؤنٹ بنائیں۔ اکاؤنٹ کے بغیر، ہر بار سب کچھ صفر ہو جاتا ہے۔",
    accountNamePlaceholder: "آپ کا نام", accountCodePlaceholder: "خفیہ کوڈ (مثلاً: apple123)",
    accountLoginBtn: "لاگ ان / اکاؤنٹ بنائیں", accountLoggedAs: "بطور لاگ ان",
    accountStarsSaved: "ستارے محفوظ", accountLogoutBtn: "لاگ آؤٹ",
    languageHeading: "🌐 اپنی زبان چنیں", languageIntro: "استاد اسی زبان میں آپ سے بات کرے گا اور لکھے گا۔",
    statusThinking: "سوچ رہی ہے...", statusTalking: "بول رہی ہے...", statusListening: "سن رہی ہے...",
    videoComingSoon: "جلد آرہا ہے!", noResults: "کوئی موضوع نہیں ملا۔", customTopicLabel: "مخصوص موضوع",
    noVideoFound: "کوئی ویڈیو نہیں ملی۔", serverError: "سرور سے رابطہ نہیں ہو سکا۔",
    customTopicWorkOn: "✨ اس پر کام کریں:", micNotSupported: "مائیکروفون سپورٹ نہیں (Chrome آزمائیں)",
    micErrorPrefix: "مائیکروفون کی خرابی:",
    greetingTemplate: "ہیلو! میں {name} ہوں۔ آج ہم {subject} پر کام کریں گے۔ مائیکروفون دبائیں اور بتائیں آپ کو کیا سمجھ نہیں آیا!",
    quizResultTemplate: "حتمی اسکور: {score} پوائنٹس ({correct}/{total} درست جوابات)۔ {note}",
    quizDifficultySame: "اگلے کوئز کی سطح وہی رہے گی۔", quizDifficultyEasier: "اگلا کوئز تھوڑا آسان ہوگا۔",
    quizDifficultyHarder: "اگلا کوئز تھوڑا مشکل ہوگا!",
  },
  'de-DE': {
    accountBtnDefault: "In dein Konto einloggen", appTitle: "Prof Aide IA",
    appSubtitle: "Dein virtueller Lehrer hilft dir zu verstehen, ohne die Antwort zu verraten!",
    chooseProf: "WÄHLE DEINE LEHRKRAFT", madameName: "Frau", madameSub: "Virtuell",
    monsieurName: "Herr", monsieurSub: "Virtuell", back: "‹ Zurück",
    gradeQuestion: "In welcher Klasse bist du?", gradeSubtitle: "Dein virtueller Lehrer passt seine Erklärungen an dich an.",
    groupPrimaire: "GRUNDSCHULE", groupCollege: "MITTELSTUFE", groupLycee: "OBERSTUFE", groupSuperieur: "HOCHSCHULE",
    groupAutre: "SONSTIGES", autre: "❓ Sonstiges", subjectQuestion: "Woran möchtest du arbeiten?",
    subjectSubtitle: "Suche ein Fach unter über 100 Themen, nach Kategorien geordnet.",
    searchPlaceholderLong: "Ein Thema suchen (z. B. Brüche, Zeitformen, Französische Revolution...)",
    searchPlaceholderShort: "Ein Thema suchen (z. B. Brüche, Zeitformen...)",
    statusWaiting: "Wartet", changer: "Ändern", modeVoix: "🎤 Sprache", modeEcrire: "⌨️ Schreiben",
    modeQuestions: "💡 Fragen", micBtn: "🎤 Mit dem Lehrer sprechen", writePlaceholder: "Schreib deine Frage...",
    sendBtn: "Senden", quizLaunchBtn: "🎮 Quiz zu diesem Thema starten", videoBtn: "🎥 Video", ficheBtn: "📄 Lernzettel",
    suggestVideo: "🎥 Ein Video zu diesem Thema ansehen", suggestFiche: "📄 Den Lernzettel ansehen", suggestQuiz: "❓ Dazu ein paar Fragen beantworten",
    ecoleBtn: "🏫 Meine Traumschule", tableauTitle: "🎓 Tafel", gommeTitle: "Radiergummi", effacerBtn: "🗑 Löschen",
    quizLaunchBtnQcm: "🎯 Multiple-Choice wie bisher (⭐ 25/richtige Antwort)", quizLaunchBtnEval: "📋 Komplette Prüfung (⭐ 30/richtige Antwort)",
    quizLaunchBtnEcrit: "✍️ Schriftliche Antworten (⭐ 25-50/richtige Antwort)", quizWrittenPlaceholder: "Schreib deine Antwort...",
    quizValidateBtn: "Prüfen", quizValidateAllBtn: "Meine Antworten prüfen",
    videoWatchedReward: "🎉 Video komplett angesehen! +{n} Sterne",
    gamesBtn: "🎮 Videospiele", gamesHeaderTitle: "🎮 Videospiele", gamePriceLabel: "Eintrittspreis",
    gameSeconds: "Sekunden", gamePlayBtn: "Spielen", gameNeedStars: "Du brauchst {n}", gameOverScore: "🎉 Endpunktzahl: {n}",
    toutEffacerTitle: "Alles löschen", boardPlaceholder: "✏️ Zeichne hier oder bitte den Lehrer, etwas an die Tafel zu schreiben",
    quizLoading: "Das Quiz wird vorbereitet...", quizNextBtn: "Weiter →", quizResultTitle: "🎉 Quiz beendet!",
    quizRestartBtn: "🔁 Nochmal", ficheHeaderTitle: "📄 Lernzettel", downloadFicheBtn: "⬇️ Herunterladen",
    ficheLoading: "Dein Lernzettel wird erstellt...", ficheResumeLabel: "📌 Merke",
    ecoleProgressLabel: "SCHULFORTSCHRITT", ecoleSettingsHeading: "⚙️ Einstellungen",
    ecoleHint: "⌨️ Pfeiltasten zum Bewegen · 🖱️ Klicke auf ein leeres Feld, um zu bauen",
    ecoleSatisfactionLabel: "ZUFRIEDENHEIT DER SCHÜLER", ecoleOpenSchool: "🔔 Schule öffnen", ecoleCloseSchool: "🔕 Schule schließen",
    ecoleScheduleBtn: "📅 Stundenplan", ecoleSafetyBtn: "🛡️ Sicherheit",
    ecoleScheduleTitle: "📅 Stundenplan", ecoleScheduleIntro: "Plane in jede Zeitspanne eine Aktivität ein. Je voller der Tag, desto zufriedener die Schüler.",
    ecoleScheduleEmpty: "— Nichts geplant —", ecoleScheduleNoRooms: "Baue zuerst Räume, damit du den Stundenplan füllen kannst!",
    ecoleRoomConflict: "🚫 Dieser Raum ist zu dieser Zeit schon von der anderen Klasse belegt!",
    ecoleFloor2Btn: "🏗️ Stockwerk 2 — ⭐ 400", ecoleNotEnoughStars: "⭐ Dafür hast du nicht genug Sterne!",
    ecoleFloor2Unlocked: "🏗️ Stockwerk 2 freigeschaltet! Noch mehr Räume zum Bauen.",
    ecoleTeacherLabel: "👩‍🏫 Lehrkraft (beaufsichtigt und versorgt)", ecoleHireTeacher: "Einstellen",
    ecoleTeacherHired: "👩‍🏫 Eine neue Lehrkraft ist an die Schule gekommen!",
    ecoleInjuryNoKit: "🤕 Ein Schüler hat sich wehgetan! Kein Erste-Hilfe-Kasten... -{n} Sterne.",
    ecoleInjuryHandled: "🩹 Ein Schüler hat sich wehgetan, aber der Erste-Hilfe-Kasten hat gereicht!",
    ecoleFireHandled: "🔥 Ein kleines Feuer ist ausgebrochen, aber deine Ausrüstung hat es schnell gelöscht!",
    ecoleFireDamage: "🔥 Feuer! Ohne genug Sicherheitsausrüstung gab es Schäden. -{n} Sterne.",
    ecoleFloor1Tab: "1️⃣ Stockwerk 1", ecoleFloor2Tab: "2️⃣ Stockwerk 2",
    ecolePlayerTookOver: "🧑 Du übernimmst den Platz der Lehrkraft in diesem Raum, sie beaufsichtigt jetzt einen anderen!",
    ecoleStudentDroppedOut: "😭 Niemand war rechtzeitig da... dieser Schüler kommt nicht mehr in die Schule.",
    ecoleFireEvacuation: "🔥 Alle verlassen die Schule! Morgen werden nicht viele Schüler wiederkommen...",
    ecoleSafetyTitle: "🛡️ Sicherheitsprüfung", ecoleSafetyIntro: "Rüste deine Schule aus und mach dann die Prüfung. Wenn du bestehst, gewinnst du Sterne!",
    ecoleRunInspection: "🔍 Prüfung starten", ecoleSafetyOwned: "✔ Installiert", ecoleSafetyBuy: "Kaufen",
    ecoleNeedRooms: "Baue mindestens einen Raum, bevor du die Schule öffnest!",
    ecoleNeedSafetyFirst: "🛡️ Rüste die Sicherheit komplett aus, bevor du die Schule öffnest!",
    ecoleNeedTeachersFirst: "👩‍🏫 Du brauchst {n} Lehrkraft/Lehrkräfte, bevor du öffnest (du hast {have}) — eine Klasse kann auf dich zählen!",
    ecoleSchoolOpened: "🔔 Die Schule ist geöffnet! Die Schüler kommen.", ecoleSchoolClosed: "🔕 Die Schule ist geschlossen.",
    ecoleInspectionPass: "✅ Prüfung bestanden! Deine Schule ist sicher.",
    ecoleInspectionFail: "❌ Prüfung nicht bestanden! Es fehlt Sicherheitsausrüstung. Die Schüler machen sich Sorgen.",
    ecoleBuildTitle: "🧱 Diesen Raum bauen", cancel: "‹ Abbrechen", ecoleKeysIntro: "Tasten zum Bewegen:",
    avancer: "Vorwärts", reculer: "Rückwärts", gauche: "Links", droite: "Rechts", close: "‹ Schließen",
    accountHeading: "👤 Dein Konto",
    accountIntro: "Erstelle ein Konto, um deine Sterne von Besuch zu Besuch zu behalten. Ohne Konto fängt bei jedem Besuch alles wieder bei null an.",
    accountNamePlaceholder: "Dein Vorname", accountCodePlaceholder: "Geheimcode (z. B. apfel123)",
    accountLoginBtn: "Einloggen / Konto erstellen", accountLoggedAs: "Eingeloggt als",
    accountStarsSaved: "Sterne gespeichert", accountLogoutBtn: "Ausloggen",
    languageHeading: "🌐 Wähle deine Sprache", languageIntro: "Der Lehrer spricht und schreibt in dieser Sprache mit dir.",
    statusThinking: "Denkt nach...", statusTalking: "Spricht...", statusListening: "Ich höre dir zu...",
    videoComingSoon: "Bald verfügbar!", noResults: "Kein Thema gefunden.", customTopicLabel: "Eigenes Thema",
    noVideoFound: "Kein Video gefunden.", serverError: "Der Server ist nicht erreichbar.",
    customTopicWorkOn: "✨ Arbeiten an:", micNotSupported: "Mikrofon nicht unterstützt (probier Chrome)",
    micErrorPrefix: "Mikrofonfehler:",
    greetingTemplate: "Hallo! Ich bin {name}. Heute arbeiten wir an {subject}. Drück auf das Mikrofon und sag mir, was du nicht verstehst!",
    quizResultTemplate: "Endpunktzahl: {score} Punkte ({correct}/{total} richtige Antworten). {note}",
    quizDifficultySame: "Das Niveau des nächsten Quiz bleibt gleich.",
    quizDifficultyEasier: "Das nächste Quiz wird etwas leichter.",
    quizDifficultyHarder: "Das nächste Quiz wird etwas schwerer!",
  },
  'ja-JP': {
    accountBtnDefault: "アカウントにログイン", appTitle: "Prof Aide IA",
    appSubtitle: "バーチャル先生は、答えを教えずに「わかった！」を手伝ってくれるよ！",
    chooseProf: "先生を選ぼう", madameName: "女の先生", madameSub: "バーチャル",
    monsieurName: "男の先生", monsieurSub: "バーチャル", back: "‹ 戻る",
    gradeQuestion: "何年生？", gradeSubtitle: "バーチャル先生があなたに合わせて説明を変えてくれるよ。",
    groupPrimaire: "小学校", groupCollege: "中学校", groupLycee: "高校", groupSuperieur: "大学",
    groupAutre: "その他", autre: "❓ その他", subjectQuestion: "何を勉強したい？",
    subjectSubtitle: "100以上のテーマから、カテゴリ別に探せるよ。",
    searchPlaceholderLong: "テーマを検索（例：分数、動詞の活用、フランス革命...）",
    searchPlaceholderShort: "テーマを検索（例：分数、動詞の活用...）",
    statusWaiting: "待機中", changer: "変更", modeVoix: "🎤 音声", modeEcrire: "⌨️ 入力",
    modeQuestions: "💡 質問", micBtn: "🎤 先生に話しかける", writePlaceholder: "質問を書いてね...",
    sendBtn: "送信", quizLaunchBtn: "🎮 このテーマのクイズを始める", videoBtn: "🎥 動画", ficheBtn: "📄 まとめプリント",
    suggestVideo: "🎥 このテーマの動画を見る", suggestFiche: "📄 まとめプリントを見る", suggestQuiz: "❓ これについて問題に挑戦する",
    ecoleBtn: "🏫 私の理想の学校", tableauTitle: "🎓 黒板", gommeTitle: "消しゴム", effacerBtn: "🗑 消す",
    quizLaunchBtnQcm: "🎯 いつもの選択式クイズ（⭐ 正解1問につき25）", quizLaunchBtnEval: "📋 総合テスト（⭐ 正解1問につき30）",
    quizLaunchBtnEcrit: "✍️ 記述式の答え（⭐ 正解1問につき25〜50）", quizWrittenPlaceholder: "答えを書いてね...",
    quizValidateBtn: "確認", quizValidateAllBtn: "答えを確認する",
    videoWatchedReward: "🎉 動画を最後まで見たね！ +{n} 個の星",
    gamesBtn: "🎮 ゲーム", gamesHeaderTitle: "🎮 ゲーム", gamePriceLabel: "参加料",
    gameSeconds: "秒", gamePlayBtn: "プレイ", gameNeedStars: "{n} 必要", gameOverScore: "🎉 最終スコア：{n}",
    toutEffacerTitle: "すべて消す", boardPlaceholder: "✏️ ここに描くか、先生に黒板に書いてもらおう",
    quizLoading: "クイズを準備中...", quizNextBtn: "次へ →", quizResultTitle: "🎉 クイズ終了！",
    quizRestartBtn: "🔁 もう一度", ficheHeaderTitle: "📄 まとめプリント", downloadFicheBtn: "⬇️ ダウンロード",
    ficheLoading: "まとめプリントを作成中...", ficheResumeLabel: "📌 ポイント",
    ecoleProgressLabel: "学校の進み具合", ecoleSettingsHeading: "⚙️ 設定",
    ecoleHint: "⌨️ 矢印キーで移動 · 🖱️ 空いているマスをクリックして建てよう",
    ecoleSatisfactionLabel: "生徒の満足度", ecoleOpenSchool: "🔔 学校を開ける", ecoleCloseSchool: "🔕 学校を閉める",
    ecoleScheduleBtn: "📅 時間割", ecoleSafetyBtn: "🛡️ 安全",
    ecoleScheduleTitle: "📅 時間割", ecoleScheduleIntro: "それぞれの時間にアクティビティを入れよう。1日が充実するほど、生徒は喜ぶよ。",
    ecoleScheduleEmpty: "— 予定なし —", ecoleScheduleNoRooms: "時間割を埋めるには、まず部屋を建てよう！",
    ecoleRoomConflict: "🚫 この時間、この部屋はもう別のクラスが使っているよ！",
    ecoleFloor2Btn: "🏗️ 2階 — ⭐ 400", ecoleNotEnoughStars: "⭐ 星が足りないよ！",
    ecoleFloor2Unlocked: "🏗️ 2階が解放されたよ！もっと部屋を建てられるね。",
    ecoleTeacherLabel: "👩‍🏫 先生（見守り・手当て担当）", ecoleHireTeacher: "雇う",
    ecoleTeacherHired: "👩‍🏫 新しい先生が学校に加わったよ！",
    ecoleInjuryNoKit: "🤕 生徒がけがをしたよ！救急箱がない... 星 -{n}。",
    ecoleInjuryHandled: "🩹 生徒がけがをしたけど、救急箱で大丈夫だったよ！",
    ecoleFireHandled: "🔥 小さな火事が起きたけど、設備のおかげですぐに消えたよ！",
    ecoleFireDamage: "🔥 火事！安全設備が足りなくて被害が出たよ。星 -{n}。",
    ecoleFloor1Tab: "1️⃣ 1階", ecoleFloor2Tab: "2️⃣ 2階",
    ecolePlayerTookOver: "🧑 この部屋では、あなたが先生の代わりを務めるよ。先生は別の部屋を見守るね！",
    ecoleStudentDroppedOut: "😭 誰も間に合わなかった... この生徒はもう学校に来ないよ。",
    ecoleFireEvacuation: "🔥 みんな学校から避難したよ！明日は戻ってくる生徒が少ないかも...",
    ecoleSafetyTitle: "🛡️ 安全検査", ecoleSafetyIntro: "学校に設備をそろえて、検査を受けよう。合格したら星がもらえるよ！",
    ecoleRunInspection: "🔍 検査を受ける", ecoleSafetyOwned: "✔ 設置済み", ecoleSafetyBuy: "買う",
    ecoleNeedRooms: "学校を開ける前に、部屋を最低1つ建てよう！",
    ecoleNeedSafetyFirst: "🛡️ 学校を開ける前に、安全設備をすべてそろえよう！",
    ecoleNeedTeachersFirst: "👩‍🏫 開校には先生が {n} 人必要だよ（今は {have} 人）— 1つのクラスはあなたに任せたよ！",
    ecoleSchoolOpened: "🔔 学校が開いたよ！生徒たちが来るよ。", ecoleSchoolClosed: "🔕 学校は閉まっているよ。",
    ecoleInspectionPass: "✅ 検査に合格！あなたの学校は安全だよ。",
    ecoleInspectionFail: "❌ 検査に不合格！安全設備が足りないよ。生徒たちは不安がっているよ。",
    ecoleBuildTitle: "🧱 この部屋を建てる", cancel: "‹ キャンセル", ecoleKeysIntro: "移動キー：",
    avancer: "前へ", reculer: "後ろへ", gauche: "左", droite: "右", close: "‹ 閉じる",
    accountHeading: "👤 あなたのアカウント",
    accountIntro: "アカウントを作ると、星を次回以降も持ち越せるよ。アカウントがないと、訪れるたびにすべてリセットされるよ。",
    accountNamePlaceholder: "あなたの名前", accountCodePlaceholder: "あいことば（例：apple123）",
    accountLoginBtn: "ログイン / アカウント作成", accountLoggedAs: "ログイン中：",
    accountStarsSaved: "個の星を保存済み", accountLogoutBtn: "ログアウト",
    languageHeading: "🌐 言語を選ぼう", languageIntro: "先生はこの言語で話したり書いたりするよ。",
    statusThinking: "考え中...", statusTalking: "話し中...", statusListening: "聞いているよ...",
    videoComingSoon: "近日公開！", noResults: "テーマが見つかりませんでした。", customTopicLabel: "自分で決めたテーマ",
    noVideoFound: "動画が見つかりませんでした。", serverError: "サーバーに接続できませんでした。",
    customTopicWorkOn: "✨ これを勉強する：", micNotSupported: "マイクに対応していません（Chromeを試してね）",
    micErrorPrefix: "マイクエラー：",
    greetingTemplate: "こんにちは！{name}です。今日は{subject}を勉強しよう。マイクを押して、わからないところを教えてね！",
    quizResultTemplate: "最終スコア：{score}点（{correct}/{total}問正解）。{note}",
    quizDifficultySame: "次のクイズのレベルは同じだよ。",
    quizDifficultyEasier: "次のクイズは少しやさしくなるよ。",
    quizDifficultyHarder: "次のクイズは少しむずかしくなるよ！",
  },
  'it-IT': {
    accountBtnDefault: "Accedi al tuo account", appTitle: "Prof Aide IA",
    appSubtitle: "Il tuo insegnante virtuale ti aiuta a capire senza darti la risposta!",
    chooseProf: "SCEGLI IL TUO INSEGNANTE", madameName: "Professoressa", madameSub: "Virtuale",
    monsieurName: "Professore", monsieurSub: "Virtuale", back: "‹ Indietro",
    gradeQuestion: "In che classe sei?", gradeSubtitle: "Il tuo insegnante virtuale adatterà le sue spiegazioni per te.",
    groupPrimaire: "SCUOLA ELEMENTARE", groupCollege: "SCUOLA MEDIA", groupLycee: "SCUOLA SUPERIORE", groupSuperieur: "UNIVERSITÀ",
    groupAutre: "ALTRO", autre: "❓ Altro", subjectQuestion: "Su cosa vuoi lavorare?",
    subjectSubtitle: "Cerca una materia tra più di 100 argomenti, organizzati per categoria.",
    searchPlaceholderLong: "Cerca un tema (es: frazioni, coniugazione, Rivoluzione francese...)",
    searchPlaceholderShort: "Cerca un tema (es: frazioni, coniugazione...)",
    statusWaiting: "In attesa", changer: "Cambia", modeVoix: "🎤 Voce", modeEcrire: "⌨️ Scrivi",
    modeQuestions: "💡 Domande", micBtn: "🎤 Parla con l'insegnante", writePlaceholder: "Scrivi la tua domanda...",
    sendBtn: "Invia", quizLaunchBtn: "🎮 Avvia il quiz su questo tema", videoBtn: "🎥 Video", ficheBtn: "📄 Scheda",
    suggestVideo: "🎥 Guarda un video su questo argomento", suggestFiche: "📄 Vedi la scheda di studio", suggestQuiz: "❓ Fai qualche domanda su questo",
    ecoleBtn: "🏫 La mia scuola dei sogni", tableauTitle: "🎓 Lavagna", gommeTitle: "Gomma", effacerBtn: "🗑 Cancella",
    quizLaunchBtnQcm: "🎯 Quiz a scelta multipla come prima (⭐ 25/risposta corretta)", quizLaunchBtnEval: "📋 Verifica completa (⭐ 30/risposta corretta)",
    quizLaunchBtnEcrit: "✍️ Risposte scritte (⭐ 25-50/risposta corretta)", quizWrittenPlaceholder: "Scrivi la tua risposta...",
    quizValidateBtn: "Conferma", quizValidateAllBtn: "Conferma le mie risposte",
    videoWatchedReward: "🎉 Video guardato fino alla fine! +{n} stelle",
    gamesBtn: "🎮 Videogiochi", gamesHeaderTitle: "🎮 Videogiochi", gamePriceLabel: "Prezzo d'ingresso",
    gameSeconds: "secondi", gamePlayBtn: "Gioca", gameNeedStars: "Servono {n}", gameOverScore: "🎉 Punteggio finale: {n}",
    toutEffacerTitle: "Cancella tutto", boardPlaceholder: "✏️ Disegna qui o chiedi all'insegnante di scrivere sulla lavagna",
    quizLoading: "Preparazione del quiz...", quizNextBtn: "Avanti →", quizResultTitle: "🎉 Quiz terminato!",
    quizRestartBtn: "🔁 Ricomincia", ficheHeaderTitle: "📄 Scheda di studio", downloadFicheBtn: "⬇️ Scarica",
    ficheLoading: "Creazione della tua scheda di studio...", ficheResumeLabel: "📌 Da ricordare",
    ecoleProgressLabel: "PROGRESSI DELLA SCUOLA", ecoleSettingsHeading: "⚙️ Impostazioni",
    ecoleHint: "⌨️ Frecce per muoverti · 🖱️ Clicca su una casella vuota per costruire",
    ecoleSatisfactionLabel: "SODDISFAZIONE DEGLI STUDENTI", ecoleOpenSchool: "🔔 Apri la scuola", ecoleCloseSchool: "🔕 Chiudi la scuola",
    ecoleScheduleBtn: "📅 Orario", ecoleSafetyBtn: "🛡️ Sicurezza",
    ecoleScheduleTitle: "📅 Orario", ecoleScheduleIntro: "Inserisci un'attività in ogni fascia oraria. Più la giornata è piena, più gli studenti sono contenti.",
    ecoleScheduleEmpty: "— Niente in programma —", ecoleScheduleNoRooms: "Costruisci prima delle stanze per poter riempire l'orario!",
    ecoleRoomConflict: "🚫 Quest'aula è già occupata dall'altra classe in questa fascia oraria!",
    ecoleFloor2Btn: "🏗️ Piano 2 — ⭐ 400", ecoleNotEnoughStars: "⭐ Non hai abbastanza stelle per questo!",
    ecoleFloor2Unlocked: "🏗️ Piano 2 sbloccato! Ancora più stanze da costruire.",
    ecoleTeacherLabel: "👩‍🏫 Insegnante (sorveglia e cura)", ecoleHireTeacher: "Assumi",
    ecoleTeacherHired: "👩‍🏫 Un nuovo insegnante si è unito alla scuola!",
    ecoleInjuryNoKit: "🤕 Uno studente si è fatto male! Nessuna cassetta del pronto soccorso... -{n} stelle.",
    ecoleInjuryHandled: "🩹 Uno studente si è fatto male, ma la cassetta del pronto soccorso è bastata!",
    ecoleFireHandled: "🔥 Si è sviluppato un piccolo incendio, ma la tua attrezzatura lo ha spento subito!",
    ecoleFireDamage: "🔥 Incendio! Senza abbastanza attrezzature di sicurezza, ha fatto dei danni. -{n} stelle.",
    ecoleFloor1Tab: "1️⃣ Piano 1", ecoleFloor2Tab: "2️⃣ Piano 2",
    ecolePlayerTookOver: "🧑 Prendi il posto dell'insegnante in quest'aula, lui andrà a sorvegliarne un'altra!",
    ecoleStudentDroppedOut: "😭 Nessuno è arrivato in tempo... questo studente non tornerà più a scuola.",
    ecoleFireEvacuation: "🔥 Tutti evacuano la scuola! Domani non torneranno molti studenti...",
    ecoleSafetyTitle: "🛡️ Controllo di sicurezza", ecoleSafetyIntro: "Attrezza la tua scuola, poi fai il controllo. Se lo superi, guadagni delle stelle!",
    ecoleRunInspection: "🔍 Avvia il controllo", ecoleSafetyOwned: "✔ Installato", ecoleSafetyBuy: "Compra",
    ecoleNeedRooms: "Costruisci almeno una stanza prima di aprire la scuola!",
    ecoleNeedSafetyFirst: "🛡️ Attrezza completamente la sicurezza prima di aprire la scuola!",
    ecoleNeedTeachersFirst: "👩‍🏫 Servono {n} insegnante/i prima di aprire (ne hai {have}) — una classe può contare su di te!",
    ecoleSchoolOpened: "🔔 La scuola è aperta! Gli studenti stanno arrivando.", ecoleSchoolClosed: "🔕 La scuola è chiusa.",
    ecoleInspectionPass: "✅ Controllo superato! La tua scuola è sicura.",
    ecoleInspectionFail: "❌ Controllo fallito! Mancano delle attrezzature di sicurezza. Gli studenti sono preoccupati.",
    ecoleBuildTitle: "🧱 Costruisci questa stanza", cancel: "‹ Annulla", ecoleKeysIntro: "Tasti per muoversi:",
    avancer: "Avanti", reculer: "Indietro", gauche: "Sinistra", droite: "Destra", close: "‹ Chiudi",
    accountHeading: "👤 Il tuo account",
    accountIntro: "Crea un account per conservare le tue stelle da una visita all'altra. Senza account, ogni volta si riparte da zero.",
    accountNamePlaceholder: "Il tuo nome", accountCodePlaceholder: "Codice segreto (es: mela123)",
    accountLoginBtn: "Accedi / Crea il mio account", accountLoggedAs: "Connesso come",
    accountStarsSaved: "stelle salvate", accountLogoutBtn: "Esci",
    languageHeading: "🌐 Scegli la tua lingua", languageIntro: "L'insegnante ti parlerà e ti scriverà in questa lingua.",
    statusThinking: "Sta pensando...", statusTalking: "Sta parlando...", statusListening: "Ti ascolto...",
    videoComingSoon: "Presto disponibile!", noResults: "Nessun tema trovato.", customTopicLabel: "Tema personalizzato",
    noVideoFound: "Nessun video trovato.", serverError: "Impossibile contattare il server.",
    customTopicWorkOn: "✨ Lavorare su:", micNotSupported: "Microfono non supportato (prova Chrome)",
    micErrorPrefix: "Errore del microfono:",
    greetingTemplate: "Ciao! Sono {name}. Oggi lavoriamo su {subject}. Premi il microfono e dimmi cosa non capisci!",
    quizResultTemplate: "Punteggio finale: {score} punti ({correct}/{total} risposte corrette). {note}",
    quizDifficultySame: "Il livello del prossimo quiz resta lo stesso.",
    quizDifficultyEasier: "Il prossimo quiz sarà un po' più facile.",
    quizDifficultyHarder: "Il prossimo quiz sarà un po' più difficile!",
  },
  'ko-KR': {
    accountBtnDefault: "내 계정에 로그인", appTitle: "Prof Aide IA",
    appSubtitle: "가상 선생님이 정답을 알려 주지 않고 이해하도록 도와줘요!",
    chooseProf: "선생님을 골라 보세요", madameName: "여자 선생님", madameSub: "가상",
    monsieurName: "남자 선생님", monsieurSub: "가상", back: "‹ 뒤로",
    gradeQuestion: "몇 학년이에요?", gradeSubtitle: "가상 선생님이 너에게 맞게 설명을 조절해 줄 거예요.",
    groupPrimaire: "초등학교", groupCollege: "중학교", groupLycee: "고등학교", groupSuperieur: "대학교",
    groupAutre: "기타", autre: "❓ 기타", subjectQuestion: "무엇을 공부하고 싶어요?",
    subjectSubtitle: "100개가 넘는 주제 중에서 카테고리별로 찾아보세요.",
    searchPlaceholderLong: "주제 검색 (예: 분수, 동사 활용, 프랑스 혁명...)",
    searchPlaceholderShort: "주제 검색 (예: 분수, 동사 활용...)",
    statusWaiting: "대기 중", changer: "변경", modeVoix: "🎤 음성", modeEcrire: "⌨️ 글쓰기",
    modeQuestions: "💡 질문", micBtn: "🎤 선생님께 말하기", writePlaceholder: "질문을 써 보세요...",
    sendBtn: "보내기", quizLaunchBtn: "🎮 이 주제로 퀴즈 시작하기", videoBtn: "🎥 영상", ficheBtn: "📄 요약 노트",
    suggestVideo: "🎥 이 주제의 영상 보기", suggestFiche: "📄 요약 노트 보기", suggestQuiz: "❓ 이것에 대해 문제 풀기",
    ecoleBtn: "🏫 나의 꿈의 학교", tableauTitle: "🎓 칠판", gommeTitle: "지우개", effacerBtn: "🗑 지우기",
    quizLaunchBtnQcm: "🎯 예전처럼 객관식 (⭐ 정답당 25)", quizLaunchBtnEval: "📋 종합 평가 (⭐ 정답당 30)",
    quizLaunchBtnEcrit: "✍️ 서술형 답안 (⭐ 정답당 25-50)", quizWrittenPlaceholder: "답을 써 보세요...",
    quizValidateBtn: "확인", quizValidateAllBtn: "내 답안 확인",
    videoWatchedReward: "🎉 영상을 끝까지 봤어요! +{n} 별",
    gamesBtn: "🎮 비디오 게임", gamesHeaderTitle: "🎮 비디오 게임", gamePriceLabel: "입장료",
    gameSeconds: "초", gamePlayBtn: "플레이", gameNeedStars: "{n} 필요", gameOverScore: "🎉 최종 점수: {n}",
    toutEffacerTitle: "모두 지우기", boardPlaceholder: "✏️ 여기에 그리거나 선생님께 칠판에 써 달라고 해 보세요",
    quizLoading: "퀴즈를 준비하는 중...", quizNextBtn: "다음 →", quizResultTitle: "🎉 퀴즈 끝!",
    quizRestartBtn: "🔁 다시 시작", ficheHeaderTitle: "📄 요약 노트", downloadFicheBtn: "⬇️ 다운로드",
    ficheLoading: "요약 노트를 만드는 중...", ficheResumeLabel: "📌 꼭 기억하기",
    ecoleProgressLabel: "학교 진행도", ecoleSettingsHeading: "⚙️ 설정",
    ecoleHint: "⌨️ 화살표로 이동 · 🖱️ 빈 칸을 클릭해서 건설하세요",
    ecoleSatisfactionLabel: "학생 만족도", ecoleOpenSchool: "🔔 학교 열기", ecoleCloseSchool: "🔕 학교 닫기",
    ecoleScheduleBtn: "📅 시간표", ecoleSafetyBtn: "🛡️ 안전",
    ecoleScheduleTitle: "📅 시간표", ecoleScheduleIntro: "각 시간대에 활동을 하나씩 넣어 보세요. 하루가 알차질수록 학생들이 더 좋아해요.",
    ecoleScheduleEmpty: "— 계획 없음 —", ecoleScheduleNoRooms: "시간표를 채우려면 먼저 교실을 지어야 해요!",
    ecoleRoomConflict: "🚫 이 시간에는 이 교실을 다른 반이 이미 쓰고 있어요!",
    ecoleFloor2Btn: "🏗️ 2층 — ⭐ 400", ecoleNotEnoughStars: "⭐ 별이 부족해요!",
    ecoleFloor2Unlocked: "🏗️ 2층이 열렸어요! 지을 수 있는 교실이 더 많아졌어요.",
    ecoleTeacherLabel: "👩‍🏫 선생님 (지켜보고 돌봐 줘요)", ecoleHireTeacher: "고용하기",
    ecoleTeacherHired: "👩‍🏫 새 선생님이 학교에 오셨어요!",
    ecoleInjuryNoKit: "🤕 학생이 다쳤어요! 구급상자가 없어요... 별 -{n}.",
    ecoleInjuryHandled: "🩹 학생이 다쳤지만 구급상자로 충분했어요!",
    ecoleFireHandled: "🔥 작은 불이 났지만, 장비 덕분에 금방 껐어요!",
    ecoleFireDamage: "🔥 화재! 안전 장비가 부족해서 피해가 생겼어요. 별 -{n}.",
    ecoleFloor1Tab: "1️⃣ 1층", ecoleFloor2Tab: "2️⃣ 2층",
    ecolePlayerTookOver: "🧑 이 교실에서는 네가 선생님 자리를 맡고, 선생님은 다른 교실을 지켜봐요!",
    ecoleStudentDroppedOut: "😭 아무도 제시간에 오지 못했어요... 이 학생은 더 이상 학교에 오지 않아요.",
    ecoleFireEvacuation: "🔥 모두 학교에서 대피해요! 내일은 돌아오는 학생이 많지 않을 거예요...",
    ecoleSafetyTitle: "🛡️ 안전 점검", ecoleSafetyIntro: "학교에 장비를 갖추고 점검을 받으세요. 통과하면 별을 받아요!",
    ecoleRunInspection: "🔍 점검 시작", ecoleSafetyOwned: "✔ 설치됨", ecoleSafetyBuy: "구매",
    ecoleNeedRooms: "학교를 열기 전에 교실을 적어도 하나는 지어야 해요!",
    ecoleNeedSafetyFirst: "🛡️ 학교를 열기 전에 안전 장비를 모두 갖춰야 해요!",
    ecoleNeedTeachersFirst: "👩‍🏫 학교를 열려면 선생님이 {n}명 필요해요 (지금은 {have}명) — 한 반은 네가 맡을 수 있어요!",
    ecoleSchoolOpened: "🔔 학교가 열렸어요! 학생들이 오고 있어요.", ecoleSchoolClosed: "🔕 학교가 문을 닫았어요.",
    ecoleInspectionPass: "✅ 점검 통과! 네 학교는 안전해요.",
    ecoleInspectionFail: "❌ 점검 실패! 안전 장비가 부족해요. 학생들이 걱정하고 있어요.",
    ecoleBuildTitle: "🧱 이 교실 짓기", cancel: "‹ 취소", ecoleKeysIntro: "이동 키:",
    avancer: "앞으로", reculer: "뒤로", gauche: "왼쪽", droite: "오른쪽", close: "‹ 닫기",
    accountHeading: "👤 내 계정",
    accountIntro: "계정을 만들면 방문할 때마다 별을 이어서 모을 수 있어요. 계정이 없으면 방문할 때마다 모든 게 처음부터 시작돼요.",
    accountNamePlaceholder: "이름", accountCodePlaceholder: "비밀 코드 (예: apple123)",
    accountLoginBtn: "로그인 / 계정 만들기", accountLoggedAs: "로그인한 사용자:",
    accountStarsSaved: "별 저장됨", accountLogoutBtn: "로그아웃",
    languageHeading: "🌐 언어를 골라 보세요", languageIntro: "선생님이 이 언어로 말하고 글을 써 줄 거예요.",
    statusThinking: "생각 중...", statusTalking: "말하는 중...", statusListening: "듣고 있어요...",
    videoComingSoon: "곧 만나요!", noResults: "주제를 찾지 못했어요.", customTopicLabel: "나만의 주제",
    noVideoFound: "영상을 찾지 못했어요.", serverError: "서버에 연결할 수 없어요.",
    customTopicWorkOn: "✨ 공부할 주제:", micNotSupported: "마이크를 지원하지 않아요 (Chrome을 써 보세요)",
    micErrorPrefix: "마이크 오류:",
    greetingTemplate: "안녕하세요! 저는 {name}이에요. 오늘은 {subject}을(를) 공부해요. 마이크를 누르고 이해가 안 되는 걸 말해 주세요!",
    quizResultTemplate: "최종 점수: {score}점 ({correct}/{total} 정답). {note}",
    quizDifficultySame: "다음 퀴즈 난이도는 그대로예요.",
    quizDifficultyEasier: "다음 퀴즈는 조금 더 쉬워질 거예요.",
    quizDifficultyHarder: "다음 퀴즈는 조금 더 어려워질 거예요!",
  },
  'id-ID': {
    accountBtnDefault: "Masuk ke akunmu", appTitle: "Prof Aide IA",
    appSubtitle: "Guru virtualmu membantumu memahami tanpa langsung memberi jawaban!",
    chooseProf: "PILIH GURUMU", madameName: "Ibu Guru", madameSub: "Virtual",
    monsieurName: "Bapak Guru", monsieurSub: "Virtual", back: "‹ Kembali",
    gradeQuestion: "Kamu kelas berapa?", gradeSubtitle: "Guru virtualmu akan menyesuaikan penjelasannya untukmu.",
    groupPrimaire: "SEKOLAH DASAR", groupCollege: "SEKOLAH MENENGAH PERTAMA", groupLycee: "SEKOLAH MENENGAH ATAS", groupSuperieur: "PERGURUAN TINGGI",
    groupAutre: "LAINNYA", autre: "❓ Lainnya", subjectQuestion: "Kamu mau belajar apa?",
    subjectSubtitle: "Cari pelajaran dari lebih dari 100 topik, diatur berdasarkan kategori.",
    searchPlaceholderLong: "Cari topik (mis: pecahan, konjugasi, Revolusi Prancis...)",
    searchPlaceholderShort: "Cari topik (mis: pecahan, konjugasi...)",
    statusWaiting: "Menunggu", changer: "Ganti", modeVoix: "🎤 Suara", modeEcrire: "⌨️ Tulis",
    modeQuestions: "💡 Pertanyaan", micBtn: "🎤 Bicara dengan guru", writePlaceholder: "Tulis pertanyaanmu...",
    sendBtn: "Kirim", quizLaunchBtn: "🎮 Mulai kuis tentang topik ini", videoBtn: "🎥 Video", ficheBtn: "📄 Ringkasan",
    suggestVideo: "🎥 Tonton video tentang topik ini", suggestFiche: "📄 Lihat lembar ringkasan", suggestQuiz: "❓ Coba beberapa pertanyaan tentang ini",
    ecoleBtn: "🏫 Sekolah Impianku", tableauTitle: "🎓 Papan Tulis", gommeTitle: "Penghapus", effacerBtn: "🗑 Hapus",
    quizLaunchBtnQcm: "🎯 Pilihan ganda seperti biasa (⭐ 25/jawaban benar)", quizLaunchBtnEval: "📋 Penilaian lengkap (⭐ 30/jawaban benar)",
    quizLaunchBtnEcrit: "✍️ Jawaban tertulis (⭐ 25-50/jawaban benar)", quizWrittenPlaceholder: "Tulis jawabanmu...",
    quizValidateBtn: "Periksa", quizValidateAllBtn: "Periksa jawabanku",
    videoWatchedReward: "🎉 Video sudah ditonton sampai habis! +{n} bintang",
    gamesBtn: "🎮 Video game", gamesHeaderTitle: "🎮 Video game", gamePriceLabel: "Harga masuk",
    gameSeconds: "detik", gamePlayBtn: "Main", gameNeedStars: "Butuh {n}", gameOverScore: "🎉 Skor akhir: {n}",
    toutEffacerTitle: "Hapus semua", boardPlaceholder: "✏️ Gambar di sini atau minta guru menulis di papan tulis",
    quizLoading: "Menyiapkan kuis...", quizNextBtn: "Lanjut →", quizResultTitle: "🎉 Kuis selesai!",
    quizRestartBtn: "🔁 Ulangi", ficheHeaderTitle: "📄 Lembar ringkasan", downloadFicheBtn: "⬇️ Unduh",
    ficheLoading: "Membuat lembar ringkasanmu...", ficheResumeLabel: "📌 Yang perlu diingat",
    ecoleProgressLabel: "KEMAJUAN SEKOLAH", ecoleSettingsHeading: "⚙️ Pengaturan",
    ecoleHint: "⌨️ Tombol panah untuk bergerak · 🖱️ Klik petak kosong untuk membangun",
    ecoleSatisfactionLabel: "KEPUASAN SISWA", ecoleOpenSchool: "🔔 Buka sekolah", ecoleCloseSchool: "🔕 Tutup sekolah",
    ecoleScheduleBtn: "📅 Jadwal pelajaran", ecoleSafetyBtn: "🛡️ Keselamatan",
    ecoleScheduleTitle: "📅 Jadwal pelajaran", ecoleScheduleIntro: "Taruh satu kegiatan di setiap waktu. Makin penuh harinya, makin senang para siswa.",
    ecoleScheduleEmpty: "— Belum ada rencana —", ecoleScheduleNoRooms: "Bangun beberapa ruangan dulu supaya kamu bisa mengisi jadwal!",
    ecoleRoomConflict: "🚫 Ruangan ini sudah dipakai kelas lain pada waktu tersebut!",
    ecoleFloor2Btn: "🏗️ Lantai 2 — ⭐ 400", ecoleNotEnoughStars: "⭐ Bintangmu tidak cukup untuk itu!",
    ecoleFloor2Unlocked: "🏗️ Lantai 2 terbuka! Lebih banyak ruangan untuk dibangun.",
    ecoleTeacherLabel: "👩‍🏫 Guru (mengawasi dan merawat)", ecoleHireTeacher: "Rekrut",
    ecoleTeacherHired: "👩‍🏫 Seorang guru baru bergabung di sekolah!",
    ecoleInjuryNoKit: "🤕 Seorang siswa terluka! Tidak ada kotak P3K... -{n} bintang.",
    ecoleInjuryHandled: "🩹 Seorang siswa terluka, tapi kotak P3K sudah cukup!",
    ecoleFireHandled: "🔥 Terjadi kebakaran kecil, tapi peralatanmu cepat memadamkannya!",
    ecoleFireDamage: "🔥 Kebakaran! Tanpa peralatan keselamatan yang cukup, terjadi kerusakan. -{n} bintang.",
    ecoleFloor1Tab: "1️⃣ Lantai 1", ecoleFloor2Tab: "2️⃣ Lantai 2",
    ecolePlayerTookOver: "🧑 Kamu menggantikan guru di ruangan ini, dan guru akan mengawasi ruangan lain!",
    ecoleStudentDroppedOut: "😭 Tidak ada yang datang tepat waktu... siswa ini tidak akan kembali ke sekolah.",
    ecoleFireEvacuation: "🔥 Semua orang mengungsi dari sekolah! Besok tidak banyak siswa yang akan kembali...",
    ecoleSafetyTitle: "🛡️ Pemeriksaan keselamatan", ecoleSafetyIntro: "Lengkapi sekolahmu, lalu jalani pemeriksaan. Kalau lulus, kamu dapat bintang!",
    ecoleRunInspection: "🔍 Mulai pemeriksaan", ecoleSafetyOwned: "✔ Terpasang", ecoleSafetyBuy: "Beli",
    ecoleNeedRooms: "Bangun minimal satu ruangan sebelum membuka sekolah!",
    ecoleNeedSafetyFirst: "🛡️ Lengkapi semua peralatan keselamatan sebelum membuka sekolah!",
    ecoleNeedTeachersFirst: "👩‍🏫 Kamu butuh {n} guru sebelum membuka sekolah (kamu punya {have}) — satu kelas bisa mengandalkanmu!",
    ecoleSchoolOpened: "🔔 Sekolah sudah buka! Para siswa berdatangan.", ecoleSchoolClosed: "🔕 Sekolah sudah tutup.",
    ecoleInspectionPass: "✅ Pemeriksaan lulus! Sekolahmu aman.",
    ecoleInspectionFail: "❌ Pemeriksaan gagal! Peralatan keselamatan kurang. Para siswa jadi khawatir.",
    ecoleBuildTitle: "🧱 Bangun ruangan ini", cancel: "‹ Batal", ecoleKeysIntro: "Tombol untuk bergerak:",
    avancer: "Maju", reculer: "Mundur", gauche: "Kiri", droite: "Kanan", close: "‹ Tutup",
    accountHeading: "👤 Akunmu",
    accountIntro: "Buat akun untuk menyimpan bintangmu dari kunjungan ke kunjungan. Tanpa akun, semuanya mulai dari nol setiap kali kamu berkunjung.",
    accountNamePlaceholder: "Nama depanmu", accountCodePlaceholder: "Kode rahasia (mis: apel123)",
    accountLoginBtn: "Masuk / Buat akunku", accountLoggedAs: "Masuk sebagai",
    accountStarsSaved: "bintang tersimpan", accountLogoutBtn: "Keluar",
    languageHeading: "🌐 Pilih bahasamu", languageIntro: "Guru akan berbicara dan menulis kepadamu dalam bahasa ini.",
    statusThinking: "Sedang berpikir...", statusTalking: "Sedang bicara...", statusListening: "Aku mendengarkan...",
    videoComingSoon: "Segera hadir!", noResults: "Topik tidak ditemukan.", customTopicLabel: "Topik pilihanmu",
    noVideoFound: "Video tidak ditemukan.", serverError: "Tidak bisa terhubung ke server.",
    customTopicWorkOn: "✨ Belajar tentang:", micNotSupported: "Mikrofon tidak didukung (coba Chrome)",
    micErrorPrefix: "Kesalahan mikrofon:",
    greetingTemplate: "Halo! Aku {name}. Hari ini kita belajar {subject}. Tekan mikrofon dan ceritakan apa yang belum kamu pahami!",
    quizResultTemplate: "Skor akhir: {score} poin ({correct}/{total} jawaban benar). {note}",
    quizDifficultySame: "Tingkat kuis berikutnya tetap sama.",
    quizDifficultyEasier: "Kuis berikutnya akan sedikit lebih mudah.",
    quizDifficultyHarder: "Kuis berikutnya akan sedikit lebih sulit!",
  },
};

// Alias de secours pour d'eventuelles langues sans traduction complete (vide : les 15 langues
// proposees ont toutes un bloc complet). Mecanisme conserve pour de futurs ajouts.
const I18N_FALLBACK_ALIAS = {};

// Textes de la mini-IA de progression, dans les 15 langues (meme ordre que BRAIN_I18N_KEYS)
const BRAIN_I18N_KEYS = ['brainLevel', 'brainLearning', 'brainAdvice', 'brainAccountTitle', 'brainNoData', 'brainSeen', 'brainCheerLow', 'brainCheerMid', 'brainCheerHigh', 'brainCheerReset', 'topicNotEducational', 'sportVideoLimit', 'errBlocked', 'regEmailLabel', 'regConsent', 'forgotLink', 'forgotHeading', 'forgotIntro', 'forgotSend', 'forgotSent', 'forgotUnavailable', 'resetHeading', 'resetBtn', 'resetDone', 'resetBad', 'errEmail', 'errConsent', 'accountEmailSave', 'accountEmailSaved', 'accountEmailHas', 'accountEmailNone', 'forgotPlaceholder', 'codeValid', 'errLocked', 'regParentHint', 'testOffer', 'testYes', 'testNo', 'homeworkGreeting', 'ideaTitle', 'ideaPlaceholder', 'ideaSend', 'ideaThanks', 'photoBtn', 'photoSent', 'photoReading', 'photoNeedsClaude', 'badgesTitle', 'badgeNew', 'badge_premier_quiz', 'badge_quiz_parfait', 'badge_curieux', 'badge_cinephile', 'badge_travailleur', 'badge_expert', 'badge_polyvalent', 'themeBtn'];
const BRAIN_I18N = {
  'fr-FR': ['🧠 Ta mini-IA pense que ton niveau en {subject} est de {pct} %.', '🧠 Ta mini-IA apprend encore à te connaître en {subject}.', 'Conseil : révise « {subject} », c\'est là que tu as le plus de mal.', '🧠 Ce que ta mini-IA a appris sur toi', 'Ta mini-IA ne te connaît pas encore. Fais quelques quiz !', "Elle a aussi vu {videos} vidéo(s) regardée(s) en entier et {questions} question(s) posée(s) au prof.", "Tu as bien cherché, c'est comme ça qu'on apprend !", "Bon travail, tu progresses, continue !", "Super méthode, tu es prêt pour un défi !", "Pas de souci : on reprend une étape plus facile, tu vas y arriver.", "Ce thème sert à se divertir, pas à apprendre. Choisis une matière d'école.", "Tu as déjà regardé une vidéo de sport aujourd'hui. Reviens demain, ou travaille une autre matière !", "Ton compte est bloqué. Demande à l'administrateur du site.", "Ton mail ou celui d'un parent (pas obligatoire, mais c'est mieux : si tu oublies ton code, tu pourras le changer)", "Mon parent est d'accord pour donner son mail", "J'ai oublié mon code", "🔑 Code oublié", "Écris ton prénom ou le mail que tu as mis : on t'enverra un lien pour choisir un nouveau code.", "Envoyer le lien", "Si ce compte a le mail d'un parent, un lien vient d'y être envoyé. Regarde aussi dans les spams.", "Cette fonction n'est pas encore disponible. Demande à l'administrateur du site.", "🔑 Choisis un nouveau code", "Changer mon code", "C'est fait ! Connecte-toi avec ton nouveau code.", "Ce lien ne marche plus. Redemande un lien.", "Écris un mail valide.", "Coche la case : ton parent doit être d'accord.", "Enregistrer le mail de mon parent", "Mail enregistré !", "✉️ Le mail d'un parent est enregistré : tu pourras récupérer ton code si tu l'oublies.", "Ajoute le mail d'un parent pour pouvoir récupérer ton code si tu l'oublies.", "Ton prénom ou ton mail", "🔒 Code sécurisé validé !", "Trop de mauvais codes. Pour ta sécurité, attends {minutes} minute(s) avant de réessayer.", "Demande à un parent avant de mettre ton mail.", "🎯 Veux-tu faire un petit test de 5 questions ? Ta mini-IA saura ton niveau, et tes questions seront adaptées à toi. Ce n'est pas obligatoire.", "Oui, je fais le test", "Non merci, plus tard", "Bonjour ! Je suis {name}. Écris ou recopie la consigne de ton devoir, et je vais t'aider à le faire toi-même, étape par étape.", "💡 J'ai une idée pour améliorer le site", "Écris ton idée ici...", "Envoyer mon idée", "Merci ! Ton idée a été envoyée.", "Envoyer la photo de mon exercice", "📷 Voici la photo de mon exercice", "Je regarde ta photo...", "La photo a besoin du prof Claude, qui n'est pas disponible en ce moment. Écris plutôt la consigne de ton exercice.", "🏅 Tes badges", "🏅 Nouveau badge !", "Premier quiz", "Quiz parfait", "10 questions au prof", "5 vidéos regardées", "100 réponses", "Expert (80 % dans une matière)", "3 matières travaillées", "Mode nuit / mode jour"],
  'en-US': ['🧠 Your mini-AI thinks your level in {subject} is {pct}%.', '🧠 Your mini-AI is still getting to know you in {subject}.', 'Tip: review "{subject}", that\'s where you struggle the most.', '🧠 What your mini-AI has learned about you', 'Your mini-AI doesn\'t know you yet. Take a few quizzes!', "It also saw {videos} video(s) watched to the end and {questions} question(s) asked to the teacher.", "You searched well, that's how we learn!", "Good work, you're improving, keep going!", "Great method, you're ready for a challenge!", "No worries: we'll go back to an easier step, you can do it.", "This topic is for fun, not for learning. Choose a school subject.", "You already watched a sports video today. Come back tomorrow, or work on another subject!", "Your account is blocked. Ask the site administrator.", "Your email or a parent's (optional, but better: if you forget your code, you can change it)", "My parent agrees to give their email", "I forgot my code", "🔑 Forgot code", "Type your first name or the email you gave: we will send you a link to choose a new code.", "Send the link", "If this account has a parent's email, a link was just sent there. Check the spam folder too.", "This feature is not available yet. Ask the site administrator.", "🔑 Choose a new code", "Change my code", "Done! Log in with your new code.", "This link no longer works. Ask for a new one.", "Type a valid email.", "Tick the box: your parent must agree.", "Save my parent's email", "Email saved!", "✉️ A parent's email is saved: you can get your code back if you forget it.", "Add a parent's email so you can get your code back if you forget it.", "Your first name or your email", "🔒 Secure code approved!", "Too many wrong codes. For your safety, wait {minutes} minute(s) before trying again.", "Ask a parent before entering your email.", "🎯 Want to take a short 5-question test? Your mini-AI will learn your level, and your questions will be adapted to you. It is optional.", "Yes, I'll take the test", "No thanks, later", "Hello! I'm {name}. Type or copy your homework instructions, and I'll help you do it yourself, step by step.", "💡 I have an idea to improve the site", "Write your idea here...", "Send my idea", "Thanks! Your idea was sent.", "Send a photo of my exercise", "📷 Here is a photo of my exercise", "I'm looking at your photo...", "Photos need the Claude teacher, who is not available right now. Type your exercise instructions instead.", "🏅 Your badges", "🏅 New badge!", "First quiz", "Perfect quiz", "10 questions to the teacher", "5 videos watched", "100 answers", "Expert (80% in a subject)", "3 subjects studied", "Night mode / day mode"],
  'zh-CN': ['🧠 你的迷你AI认为你在{subject}的水平是 {pct}%。', '🧠 你的迷你AI还在了解你在{subject}的水平。', '建议：复习"{subject}"，这是你最薄弱的地方。', '🧠 你的迷你AI对你的了解', '你的迷你AI还不了解你。做几个测验吧！', "它还看到你完整看了 {videos} 个视频，并向老师提了 {questions} 个问题。", "你认真思考了，学习就是这样的！", "做得好，你在进步，继续加油！", "方法很棒，你可以接受挑战了！", "没关系：我们回到更简单的一步，你一定可以的。", "这个主题是娱乐，不是学习。请选择一个学校科目。", "你今天已经看过一个体育视频了。明天再来，或者学习别的科目吧！", "你的账户已被封禁。请联系网站管理员。", "你的邮箱或家长的邮箱（不是必须的，但最好填：忘记密码时可以修改）", "我的家长同意提供邮箱", "我忘记密码了", "🔑 忘记密码", "输入你的名字或你填写的邮箱：我们会发给你一个设置新密码的链接。", "发送链接", "如果这个账户有家长邮箱，链接已经发送。也请看看垃圾邮件。", "这个功能还不能用。请联系网站管理员。", "🔑 设置新密码", "修改密码", "完成！用新密码登录吧。", "这个链接已失效。请重新申请。", "请输入有效的邮箱。", "请勾选：需要家长同意。", "保存家长邮箱", "邮箱已保存！", "✉️ 已保存家长邮箱：忘记密码时可以找回。", "添加家长邮箱，忘记密码时就能找回。", "你的名字或邮箱", "🔒 密码安全，已通过！", "错误密码太多了。为了安全，请等 {minutes} 分钟后再试。", "填写邮箱前，请先问问家长。", "🎯 想做一个5道题的小测验吗？你的迷你AI会知道你的水平，题目会更适合你。不是必须的。", "好，我来测试", "不用了，以后再说", "你好！我是{name}。把作业要求写下来或抄下来，我会一步一步帮你自己完成。", "💡 我有一个改进网站的想法", "在这里写下你的想法……", "发送我的想法", "谢谢！你的想法已发送。", "发送我的练习照片", "📷 这是我的练习照片", "我在看你的照片……", "照片需要Claude老师，但他现在不在。请把练习要求写下来。", "🏅 你的徽章", "🏅 新徽章！", "第一次测验", "满分测验", "向老师提了10个问题", "看了5个视频", "100次回答", "专家（某科达到80%）", "学习了3门科目", "夜间模式 / 日间模式"],
  'hi-IN': ['🧠 तुम्हारी मिनी-AI के अनुसार {subject} में तुम्हारा स्तर {pct}% है।', '🧠 तुम्हारी मिनी-AI अभी {subject} में तुम्हें जान रही है।', 'सलाह: "{subject}" दोहराओ, इसमें तुम्हें सबसे ज़्यादा मुश्किल होती है।', '🧠 तुम्हारी मिनी-AI ने तुम्हारे बारे में क्या सीखा', 'तुम्हारी मिनी-AI अभी तुम्हें नहीं जानती। कुछ क्विज़ करो!', "उसने यह भी देखा कि तुमने {videos} वीडियो पूरे देखे और शिक्षक से {questions} सवाल पूछे।", "तुमने अच्छी कोशिश की, ऐसे ही सीखते हैं!", "अच्छा काम, तुम आगे बढ़ रहे हो, जारी रखो!", "बढ़िया तरीका, तुम चुनौती के लिए तैयार हो!", "कोई बात नहीं: हम आसान कदम पर लौटते हैं, तुम कर लोगे।", "यह विषय मनोरंजन के लिए है, सीखने के लिए नहीं। कोई स्कूल विषय चुनो।", "तुमने आज एक खेल वीडियो पहले ही देख लिया है। कल आना, या कोई और विषय पढ़ो!", "तुम्हारा खाता बंद कर दिया गया है। साइट के व्यवस्थापक से पूछो।", "तुम्हारा या माता-पिता का ईमेल (ज़रूरी नहीं, पर बेहतर है: कोड भूलने पर बदल सकोगे)", "मेरे माता-पिता ईमेल देने के लिए राज़ी हैं", "मैं अपना कोड भूल गया", "🔑 कोड भूल गए", "अपना नाम या दिया हुआ ईमेल लिखो: नया कोड चुनने के लिए लिंक भेजेंगे।", "लिंक भेजो", "अगर इस खाते में माता-पिता का ईमेल है, तो लिंक भेज दिया गया है। स्पैम भी देखो।", "यह सुविधा अभी उपलब्ध नहीं है। साइट के व्यवस्थापक से पूछो।", "🔑 नया कोड चुनो", "मेरा कोड बदलो", "हो गया! नए कोड से लॉग इन करो।", "यह लिंक अब काम नहीं करता। नया लिंक मांगो।", "सही ईमेल लिखो।", "बॉक्स पर टिक करो: माता-पिता की सहमति ज़रूरी है।", "माता-पिता का ईमेल सहेजो", "ईमेल सहेज लिया!", "✉️ माता-पिता का ईमेल सहेजा गया है: कोड भूलने पर वापस पा सकते हो।", "माता-पिता का ईमेल जोड़ो ताकि कोड भूलने पर वापस पा सको।", "तुम्हारा नाम या ईमेल", "🔒 सुरक्षित कोड मान्य!", "बहुत सारे गलत कोड। तुम्हारी सुरक्षा के लिए, फिर से कोशिश करने से पहले {minutes} मिनट रुको।", "ईमेल डालने से पहले माता-पिता से पूछो।", "🎯 क्या तुम 5 सवालों का छोटा टेस्ट करना चाहोगे? तुम्हारी मिनी-AI तुम्हारा स्तर जान लेगी और सवाल तुम्हारे हिसाब से होंगे। यह ज़रूरी नहीं है।", "हाँ, मैं टेस्ट करूँगा", "नहीं, बाद में", "नमस्ते! मैं {name} हूँ। अपने गृहकार्य का निर्देश लिखो या कॉपी करो, मैं तुम्हें इसे खुद करने में कदम-दर-कदम मदद करूँगा।", "💡 साइट को बेहतर बनाने का मेरा एक विचार है", "अपना विचार यहाँ लिखो...", "मेरा विचार भेजो", "धन्यवाद! तुम्हारा विचार भेज दिया गया।", "मेरे अभ्यास की फ़ोटो भेजो", "📷 यह मेरे अभ्यास की फ़ोटो है", "मैं तुम्हारी फ़ोटो देख रहा हूँ...", "फ़ोटो के लिए Claude शिक्षक चाहिए, जो अभी उपलब्ध नहीं हैं। अपने अभ्यास का निर्देश लिखो।", "🏅 तुम्हारे बैज", "🏅 नया बैज!", "पहला क्विज़", "परफ़ेक्ट क्विज़", "शिक्षक से 10 सवाल", "5 वीडियो देखे", "100 जवाब", "विशेषज्ञ (एक विषय में 80%)", "3 विषय पढ़े", "रात मोड / दिन मोड"],
  'es-ES': ['🧠 Tu mini-IA cree que tu nivel en {subject} es del {pct} %.', '🧠 Tu mini-IA todavía te está conociendo en {subject}.', 'Consejo: repasa «{subject}», es donde más te cuesta.', '🧠 Lo que tu mini-IA ha aprendido sobre ti', 'Tu mini-IA aún no te conoce. ¡Haz algunos quiz!', "También vio {videos} vídeo(s) vistos hasta el final y {questions} pregunta(s) al profesor.", "Has buscado bien, ¡así se aprende!", "¡Buen trabajo, estás progresando, sigue así!", "¡Gran método, estás listo para un reto!", "No pasa nada: volvemos a un paso más fácil, lo vas a conseguir.", "Este tema es para divertirse, no para aprender. Elige una asignatura del colegio.", "Ya has visto un vídeo de deporte hoy. Vuelve mañana, ¡o trabaja otra asignatura!", "Tu cuenta está bloqueada. Pregunta al administrador del sitio.", "Tu correo o el de un padre o madre (no es obligatorio, pero es mejor: si olvidas tu código, podrás cambiarlo)", "Mi padre o madre está de acuerdo en dar su correo", "He olvidado mi código", "🔑 Código olvidado", "Escribe tu nombre o el correo que pusiste: te enviaremos un enlace para elegir un nuevo código.", "Enviar el enlace", "Si esta cuenta tiene el correo de un padre o madre, se acaba de enviar un enlace. Mira también en spam.", "Esta función aún no está disponible. Pregunta al administrador del sitio.", "🔑 Elige un nuevo código", "Cambiar mi código", "¡Hecho! Inicia sesión con tu nuevo código.", "Este enlace ya no funciona. Pide otro.", "Escribe un correo válido.", "Marca la casilla: tu padre o madre debe estar de acuerdo.", "Guardar el correo de mi padre o madre", "¡Correo guardado!", "✉️ Se ha guardado el correo de un padre o madre: podrás recuperar tu código si lo olvidas.", "Añade el correo de un padre o madre para poder recuperar tu código si lo olvidas.", "Tu nombre o tu correo", "🔒 ¡Código seguro validado!", "Demasiados códigos incorrectos. Por tu seguridad, espera {minutes} minuto(s) antes de volver a intentarlo.", "Pregunta a tu padre o madre antes de poner tu correo.", "🎯 ¿Quieres hacer un pequeño test de 5 preguntas? Tu mini-IA sabrá tu nivel y tus preguntas se adaptarán a ti. No es obligatorio.", "Sí, hago el test", "No, gracias, más tarde", "¡Hola! Soy {name}. Escribe o copia el enunciado de tus deberes y te ayudaré a hacerlos tú mismo, paso a paso.", "💡 Tengo una idea para mejorar el sitio", "Escribe tu idea aquí...", "Enviar mi idea", "¡Gracias! Tu idea ha sido enviada.", "Enviar la foto de mi ejercicio", "📷 Aquí está la foto de mi ejercicio", "Estoy mirando tu foto...", "La foto necesita al profesor Claude, que no está disponible ahora. Escribe mejor el enunciado de tu ejercicio.", "🏅 Tus insignias", "🏅 ¡Nueva insignia!", "Primer quiz", "Quiz perfecto", "10 preguntas al profesor", "5 vídeos vistos", "100 respuestas", "Experto (80 % en una asignatura)", "3 asignaturas trabajadas", "Modo noche / modo día"],
  'ar-SA': ['🧠 يعتقد ذكاؤك الاصطناعي الصغير أن مستواك في {subject} هو {pct}٪.', '🧠 ما زال ذكاؤك الاصطناعي الصغير يتعرف عليك في {subject}.', 'نصيحة: راجع «{subject}»، فهنا تجد أكبر صعوبة.', '🧠 ما تعلمه ذكاؤك الاصطناعي الصغير عنك', 'ذكاؤك الاصطناعي الصغير لا يعرفك بعد. قم ببعض الاختبارات!', "رأى أيضًا {videos} فيديو شاهدته حتى النهاية و{questions} سؤالًا طرحته على المعلم.", "لقد بحثت جيدًا، هكذا نتعلم!", "عمل جيد، أنت تتقدم، واصل!", "طريقة رائعة، أنت مستعد لتحدٍّ!", "لا بأس: سنعود إلى خطوة أسهل، ستنجح.", "هذا الموضوع للتسلية وليس للتعلم. اختر مادة مدرسية.", "لقد شاهدت فيديو رياضيًا اليوم. عد غدًا، أو اعمل على مادة أخرى!", "حسابك محظور. اسأل مسؤول الموقع.", "بريدك أو بريد أحد الوالدين (ليس إجباريًا، لكنه أفضل: إذا نسيت رمزك يمكنك تغييره)", "والدي موافق على إعطاء بريده", "نسيت رمزي", "🔑 رمز منسي", "اكتب اسمك أو البريد الذي وضعته: سنرسل لك رابطًا لاختيار رمز جديد.", "إرسال الرابط", "إذا كان لهذا الحساب بريد أحد الوالدين، فقد أُرسل الرابط. انظر أيضًا في الرسائل غير المرغوب فيها.", "هذه الخاصية غير متاحة بعد. اسأل مسؤول الموقع.", "🔑 اختر رمزًا جديدًا", "تغيير رمزي", "تم! سجّل الدخول برمزك الجديد.", "هذا الرابط لم يعد يعمل. اطلب رابطًا جديدًا.", "اكتب بريدًا صحيحًا.", "ضع علامة في المربع: يجب موافقة والدك.", "حفظ بريد والدي", "تم حفظ البريد!", "✉️ تم حفظ بريد أحد الوالدين: يمكنك استرجاع رمزك إذا نسيته.", "أضف بريد أحد الوالدين لتتمكن من استرجاع رمزك إذا نسيته.", "اسمك أو بريدك", "🔒 تم قبول الرمز الآمن!", "رموز خاطئة كثيرة. من أجل أمانك، انتظر {minutes} دقيقة قبل المحاولة مجددًا.", "اسأل أحد والديك قبل أن تضع بريدك.", "🎯 هل تريد إجراء اختبار صغير من 5 أسئلة؟ سيعرف ذكاؤك الاصطناعي الصغير مستواك وستكون أسئلتك مناسبة لك. هذا ليس إجباريًا.", "نعم، سأجري الاختبار", "لا شكرًا، لاحقًا", "مرحبًا! أنا {name}. اكتب أو انسخ نص واجبك، وسأساعدك على حله بنفسك خطوة بخطوة.", "💡 لدي فكرة لتحسين الموقع", "اكتب فكرتك هنا...", "إرسال فكرتي", "شكرًا! تم إرسال فكرتك.", "إرسال صورة تمريني", "📷 هذه صورة تمريني", "أنا أنظر إلى صورتك...", "الصورة تحتاج إلى المعلم Claude، وهو غير متاح الآن. اكتب نص تمرينك بدلًا من ذلك.", "🏅 شاراتك", "🏅 شارة جديدة!", "أول اختبار", "اختبار كامل", "10 أسئلة للمعلم", "شاهدت 5 فيديوهات", "100 إجابة", "خبير (80٪ في مادة)", "درست 3 مواد", "الوضع الليلي / الوضع النهاري"],
  'bn-BD': ['🧠 তোমার মিনি-AI মনে করে {subject}-এ তোমার স্তর {pct}%।', '🧠 তোমার মিনি-AI এখনো {subject}-এ তোমাকে চিনছে।', 'পরামর্শ: "{subject}" আবার পড়ো, এখানেই তোমার সবচেয়ে বেশি অসুবিধা।', '🧠 তোমার মিনি-AI তোমার সম্পর্কে যা শিখেছে', 'তোমার মিনি-AI এখনো তোমাকে চেনে না। কয়েকটা কুইজ করো!', "সে আরও দেখেছে তুমি {videos}টি ভিডিও পুরো দেখেছ এবং শিক্ষককে {questions}টি প্রশ্ন করেছ।", "তুমি ভালো করে খুঁজেছ, এভাবেই শেখা হয়!", "ভালো কাজ, তুমি এগোচ্ছ, চালিয়ে যাও!", "দারুণ পদ্ধতি, তুমি চ্যালেঞ্জের জন্য প্রস্তুত!", "চিন্তা নেই: আমরা সহজ ধাপে ফিরে যাই, তুমি পারবে।", "এই বিষয়টি বিনোদনের জন্য, শেখার জন্য নয়। একটি স্কুলের বিষয় বেছে নাও।", "তুমি আজ একটি খেলার ভিডিও দেখে ফেলেছ। কাল এসো, বা অন্য বিষয় পড়ো!", "তোমার অ্যাকাউন্ট বন্ধ করা হয়েছে। সাইটের প্রশাসককে জিজ্ঞেস করো।", "তোমার বা বাবা-মায়ের ইমেইল (বাধ্যতামূলক নয়, তবে ভালো: কোড ভুলে গেলে বদলাতে পারবে)", "আমার বাবা-মা ইমেইল দিতে রাজি", "আমি কোড ভুলে গেছি", "🔑 কোড ভুলে গেছ", "তোমার নাম বা দেওয়া ইমেইল লেখো: নতুন কোড বেছে নিতে একটি লিংক পাঠাব।", "লিংক পাঠাও", "এই অ্যাকাউন্টে বাবা-মায়ের ইমেইল থাকলে, লিংক পাঠানো হয়েছে। স্প্যামেও দেখো।", "এই সুবিধা এখনো চালু হয়নি। সাইটের প্রশাসককে জিজ্ঞেস করো।", "🔑 নতুন কোড বেছে নাও", "আমার কোড বদলাও", "হয়ে গেছে! নতুন কোড দিয়ে লগ ইন করো।", "এই লিংক আর কাজ করে না। নতুন লিংক চাও।", "সঠিক ইমেইল লেখো।", "বাক্সে টিক দাও: বাবা-মায়ের সম্মতি লাগবে।", "বাবা-মায়ের ইমেইল সংরক্ষণ করো", "ইমেইল সংরক্ষিত!", "✉️ বাবা-মায়ের ইমেইল সংরক্ষিত: কোড ভুলে গেলে ফিরে পাবে।", "কোড ভুলে গেলে ফিরে পেতে বাবা-মায়ের ইমেইল যোগ করো।", "তোমার নাম বা ইমেইল", "🔒 নিরাপদ কোড অনুমোদিত!", "অনেক ভুল কোড। তোমার নিরাপত্তার জন্য, আবার চেষ্টার আগে {minutes} মিনিট অপেক্ষা করো।", "ইমেইল দেওয়ার আগে বাবা-মাকে জিজ্ঞেস করো।", "🎯 ৫টি প্রশ্নের একটি ছোট পরীক্ষা দিতে চাও? তোমার মিনি-AI তোমার স্তর জানবে আর প্রশ্নগুলো তোমার মতো হবে। এটা বাধ্যতামূলক নয়।", "হ্যাঁ, পরীক্ষা দেব", "না, পরে", "নমস্কার! আমি {name}। তোমার বাড়ির কাজের নির্দেশ লেখো বা কপি করো, আমি ধাপে ধাপে তোমাকে নিজে করতে সাহায্য করব।", "💡 সাইটটি আরও ভালো করার একটা ধারণা আছে", "তোমার ধারণা এখানে লেখো...", "আমার ধারণা পাঠাও", "ধন্যবাদ! তোমার ধারণা পাঠানো হয়েছে।", "আমার অনুশীলনের ছবি পাঠাও", "📷 এই যে আমার অনুশীলনের ছবি", "আমি তোমার ছবিটা দেখছি...", "ছবির জন্য Claude শিক্ষক লাগবে, যিনি এখন নেই। বরং অনুশীলনের নির্দেশটা লেখো।", "🏅 তোমার ব্যাজ", "🏅 নতুন ব্যাজ!", "প্রথম কুইজ", "নিখুঁত কুইজ", "শিক্ষককে ১০টি প্রশ্ন", "৫টি ভিডিও দেখা", "১০০টি উত্তর", "বিশেষজ্ঞ (একটি বিষয়ে ৮০%)", "৩টি বিষয় পড়া", "রাতের মোড / দিনের মোড"],
  'pt-PT': ['🧠 A tua mini-IA acha que o teu nível em {subject} é de {pct} %.', '🧠 A tua mini-IA ainda está a conhecer-te em {subject}.', 'Conselho: revê «{subject}», é aí que tens mais dificuldade.', '🧠 O que a tua mini-IA aprendeu sobre ti', 'A tua mini-IA ainda não te conhece. Faz alguns quizzes!', "Também viu {videos} vídeo(s) vistos até ao fim e {questions} pergunta(s) feitas ao professor.", "Procuraste bem, é assim que se aprende!", "Bom trabalho, estás a progredir, continua!", "Ótimo método, estás pronto para um desafio!", "Não faz mal: voltamos a um passo mais fácil, vais conseguir.", "Este tema é para te divertires, não para aprender. Escolhe uma disciplina da escola.", "Já viste um vídeo de desporto hoje. Volta amanhã, ou trabalha outra disciplina!", "A tua conta está bloqueada. Pergunta ao administrador do site.", "O teu email ou o de um pai ou mãe (não é obrigatório, mas é melhor: se esqueceres o código, podes mudá-lo)", "O meu pai ou mãe concorda em dar o email", "Esqueci-me do meu código", "🔑 Código esquecido", "Escreve o teu nome ou o email que puseste: vamos enviar-te um link para escolheres um novo código.", "Enviar o link", "Se esta conta tiver o email de um pai ou mãe, acabou de ser enviado um link. Vê também no spam.", "Esta função ainda não está disponível. Pergunta ao administrador do site.", "🔑 Escolhe um novo código", "Mudar o meu código", "Feito! Inicia sessão com o teu novo código.", "Este link já não funciona. Pede um novo.", "Escreve um email válido.", "Marca a caixa: o teu pai ou mãe tem de concordar.", "Guardar o email do meu pai ou mãe", "Email guardado!", "✉️ O email de um pai ou mãe está guardado: podes recuperar o teu código se o esqueceres.", "Adiciona o email de um pai ou mãe para poderes recuperar o teu código se o esqueceres.", "O teu nome ou o teu email", "🔒 Código seguro validado!", "Demasiados códigos errados. Para tua segurança, espera {minutes} minuto(s) antes de tentar outra vez.", "Pergunta a um pai ou mãe antes de pores o teu email.", "🎯 Queres fazer um pequeno teste de 5 perguntas? A tua mini-IA vai saber o teu nível e as perguntas serão adaptadas a ti. Não é obrigatório.", "Sim, faço o teste", "Não, obrigado, mais tarde", "Olá! Sou {name}. Escreve ou copia o enunciado do teu trabalho de casa e vou ajudar-te a fazê-lo tu mesmo, passo a passo.", "💡 Tenho uma ideia para melhorar o site", "Escreve a tua ideia aqui...", "Enviar a minha ideia", "Obrigado! A tua ideia foi enviada.", "Enviar a foto do meu exercício", "📷 Aqui está a foto do meu exercício", "Estou a ver a tua foto...", "A foto precisa do professor Claude, que não está disponível agora. Escreve antes o enunciado do exercício.", "🏅 Os teus crachás", "🏅 Novo crachá!", "Primeiro quiz", "Quiz perfeito", "10 perguntas ao professor", "5 vídeos vistos", "100 respostas", "Especialista (80 % numa disciplina)", "3 disciplinas trabalhadas", "Modo noite / modo dia"],
  'ru-RU': ['🧠 Твой мини-ИИ считает, что твой уровень по теме «{subject}» — {pct} %.', '🧠 Твой мини-ИИ ещё узнаёт тебя по теме «{subject}».', 'Совет: повтори «{subject}», здесь тебе труднее всего.', '🧠 Что твой мини-ИИ узнал о тебе', 'Твой мини-ИИ тебя ещё не знает. Пройди несколько тестов!', "Он также увидел {videos} видео, просмотренных до конца, и {questions} вопросов учителю.", "Ты хорошо искал, так и учатся!", "Хорошая работа, ты прогрессируешь, продолжай!", "Отличный метод, ты готов к испытанию!", "Ничего страшного: вернёмся к шагу полегче, у тебя получится.", "Эта тема для развлечения, а не для учёбы. Выбери школьный предмет.", "Ты уже посмотрел спортивное видео сегодня. Возвращайся завтра или займись другим предметом!", "Твой аккаунт заблокирован. Обратись к администратору сайта.", "Твоя почта или почта родителя (необязательно, но лучше: если забудешь код, сможешь его сменить)", "Мой родитель согласен дать свою почту", "Я забыл код", "🔑 Забыл код", "Напиши своё имя или почту, которую указал: мы пришлём ссылку, чтобы выбрать новый код.", "Отправить ссылку", "Если у этого аккаунта есть почта родителя, ссылка уже отправлена. Проверь и папку «Спам».", "Эта функция пока недоступна. Обратись к администратору сайта.", "🔑 Выбери новый код", "Изменить код", "Готово! Войди с новым кодом.", "Эта ссылка больше не работает. Запроси новую.", "Напиши правильную почту.", "Поставь галочку: нужно согласие родителя.", "Сохранить почту родителя", "Почта сохранена!", "✉️ Почта родителя сохранена: ты сможешь восстановить код, если забудешь.", "Добавь почту родителя, чтобы восстановить код, если забудешь.", "Твоё имя или почта", "🔒 Надёжный код принят!", "Слишком много неверных кодов. Для безопасности подожди {minutes} мин., прежде чем пробовать снова.", "Спроси у родителей, прежде чем указывать почту.", "🎯 Хочешь пройти короткий тест из 5 вопросов? Твой мини-ИИ узнает твой уровень, и вопросы будут подобраны для тебя. Это необязательно.", "Да, пройду тест", "Нет, спасибо, потом", "Привет! Я {name}. Напиши или перепиши задание, и я помогу тебе выполнить его самому, шаг за шагом.", "💡 У меня есть идея, как улучшить сайт", "Напиши свою идею здесь...", "Отправить идею", "Спасибо! Твоя идея отправлена.", "Отправить фото задания", "📷 Вот фото моего задания", "Смотрю на твоё фото...", "Для фото нужен учитель Claude, но он сейчас недоступен. Напиши условие задания.", "🏅 Твои значки", "🏅 Новый значок!", "Первый тест", "Идеальный тест", "10 вопросов учителю", "5 видео просмотрено", "100 ответов", "Эксперт (80 % по предмету)", "3 предмета", "Ночной режим / дневной режим"],
  'ur-PK': ['🧠 آپ کی منی-AI کے مطابق {subject} میں آپ کی سطح {pct}% ہے۔', '🧠 آپ کی منی-AI ابھی {subject} میں آپ کو جان رہی ہے۔', 'مشورہ: "{subject}" دہرائیں، اس میں آپ کو سب سے زیادہ مشکل ہوتی ہے۔', '🧠 آپ کی منی-AI نے آپ کے بارے میں کیا سیکھا', 'آپ کی منی-AI ابھی آپ کو نہیں جانتی۔ کچھ کوئز کریں!', "اس نے یہ بھی دیکھا کہ آپ نے {videos} ویڈیو پوری دیکھیں اور استاد سے {questions} سوال پوچھے۔", "آپ نے اچھی کوشش کی، ایسے ہی سیکھتے ہیں!", "اچھا کام، آپ آگے بڑھ رہے ہیں، جاری رکھیں!", "زبردست طریقہ، آپ چیلنج کے لیے تیار ہیں!", "کوئی بات نہیں: ہم آسان قدم پر واپس جاتے ہیں، آپ کر لیں گے۔", "یہ موضوع تفریح کے لیے ہے، سیکھنے کے لیے نہیں۔ کوئی اسکول کا مضمون چنیں۔", "آپ آج ایک کھیل کی ویڈیو دیکھ چکے ہیں۔ کل آئیں، یا کوئی اور مضمون پڑھیں!", "آپ کا اکاؤنٹ بند ہے۔ سائٹ کے منتظم سے پوچھیں۔", "آپ کا یا والدین کا ای میل (ضروری نہیں، لیکن بہتر ہے: کوڈ بھولنے پر بدل سکیں گے)", "میرے والدین ای میل دینے پر راضی ہیں", "میں اپنا کوڈ بھول گیا", "🔑 کوڈ بھول گئے", "اپنا نام یا دیا ہوا ای میل لکھیں: نیا کوڈ چننے کے لیے لنک بھیجیں گے۔", "لنک بھیجیں", "اگر اس اکاؤنٹ میں والدین کا ای میل ہے تو لنک بھیج دیا گیا ہے۔ اسپام بھی دیکھیں۔", "یہ سہولت ابھی دستیاب نہیں۔ سائٹ کے منتظم سے پوچھیں۔", "🔑 نیا کوڈ چنیں", "میرا کوڈ بدلیں", "ہو گیا! نئے کوڈ سے لاگ ان کریں۔", "یہ لنک اب کام نہیں کرتا۔ نیا لنک مانگیں۔", "درست ای میل لکھیں۔", "خانے پر نشان لگائیں: والدین کی رضامندی ضروری ہے۔", "والدین کا ای میل محفوظ کریں", "ای میل محفوظ ہو گیا!", "✉️ والدین کا ای میل محفوظ ہے: کوڈ بھولنے پر واپس پا سکیں گے۔", "کوڈ بھولنے پر واپس پانے کے لیے والدین کا ای میل شامل کریں۔", "آپ کا نام یا ای میل", "🔒 محفوظ کوڈ منظور!", "بہت زیادہ غلط کوڈ۔ آپ کی حفاظت کے لیے دوبارہ کوشش سے پہلے {minutes} منٹ انتظار کریں۔", "ای میل ڈالنے سے پہلے والدین سے پوچھیں۔", "🎯 کیا آپ 5 سوالوں کا چھوٹا ٹیسٹ دینا چاہیں گے؟ آپ کی منی-AI آپ کی سطح جان لے گی اور سوال آپ کے مطابق ہوں گے۔ یہ ضروری نہیں۔", "جی، میں ٹیسٹ دوں گا", "نہیں، بعد میں", "سلام! میں {name} ہوں۔ اپنے ہوم ورک کی ہدایت لکھیں یا نقل کریں، میں قدم بہ قدم آپ کو خود کرنے میں مدد کروں گا۔", "💡 سائٹ بہتر بنانے کا میرا ایک خیال ہے", "اپنا خیال یہاں لکھیں...", "میرا خیال بھیجیں", "شکریہ! آپ کا خیال بھیج دیا گیا۔", "میری مشق کی تصویر بھیجیں", "📷 یہ میری مشق کی تصویر ہے", "میں آپ کی تصویر دیکھ رہا ہوں...", "تصویر کے لیے Claude استاد چاہیے، جو ابھی دستیاب نہیں۔ اپنی مشق کی ہدایت لکھ دیں۔", "🏅 آپ کے بیج", "🏅 نیا بیج!", "پہلا کوئز", "بہترین کوئز", "استاد سے 10 سوال", "5 ویڈیوز دیکھیں", "100 جوابات", "ماہر (ایک مضمون میں 80%)", "3 مضامین پڑھے", "رات کا موڈ / دن کا موڈ"],
  'id-ID': ['🧠 Mini-AI-mu mengira levelmu di {subject} adalah {pct}%.', '🧠 Mini-AI-mu masih mengenalmu di {subject}.', 'Saran: ulangi "{subject}", di situ kamu paling kesulitan.', '🧠 Apa yang dipelajari mini-AI-mu tentangmu', 'Mini-AI-mu belum mengenalmu. Kerjakan beberapa kuis!', "Ia juga melihat {videos} video yang ditonton sampai habis dan {questions} pertanyaan ke guru.", "Kamu sudah berusaha, begitulah cara belajar!", "Kerja bagus, kamu makin maju, lanjutkan!", "Cara yang hebat, kamu siap untuk tantangan!", "Tidak apa-apa: kita kembali ke langkah yang lebih mudah, kamu pasti bisa.", "Topik ini untuk hiburan, bukan untuk belajar. Pilih mata pelajaran sekolah.", "Kamu sudah menonton satu video olahraga hari ini. Kembali besok, atau pelajari mata pelajaran lain!", "Akunmu diblokir. Tanyakan kepada admin situs.", "Emailmu atau email orang tua (tidak wajib, tapi lebih baik: jika lupa kode, kamu bisa menggantinya)", "Orang tuaku setuju memberikan emailnya", "Aku lupa kodeku", "🔑 Lupa kode", "Tulis nama depanmu atau email yang kamu berikan: kami akan mengirim tautan untuk memilih kode baru.", "Kirim tautan", "Jika akun ini punya email orang tua, tautan baru saja dikirim. Cek juga folder spam.", "Fitur ini belum tersedia. Tanyakan kepada admin situs.", "🔑 Pilih kode baru", "Ganti kodeku", "Selesai! Masuk dengan kode barumu.", "Tautan ini sudah tidak berlaku. Minta tautan baru.", "Tulis email yang benar.", "Centang kotaknya: orang tuamu harus setuju.", "Simpan email orang tuaku", "Email tersimpan!", "✉️ Email orang tua sudah tersimpan: kamu bisa mendapatkan kodemu kembali jika lupa.", "Tambahkan email orang tua agar bisa mendapatkan kodemu kembali jika lupa.", "Nama depan atau emailmu", "🔒 Kode aman disetujui!", "Terlalu banyak kode salah. Demi keamananmu, tunggu {minutes} menit sebelum mencoba lagi.", "Tanyakan orang tua sebelum memasukkan emailmu.", "🎯 Mau ikut tes kecil 5 pertanyaan? Mini-AI-mu akan tahu levelmu dan pertanyaanmu akan disesuaikan. Ini tidak wajib.", "Ya, aku ikut tes", "Tidak, nanti saja", "Halo! Aku {name}. Tulis atau salin perintah PR-mu, dan aku akan membantumu mengerjakannya sendiri, langkah demi langkah.", "💡 Aku punya ide untuk memperbaiki situs", "Tulis idemu di sini...", "Kirim ideku", "Terima kasih! Idemu sudah terkirim.", "Kirim foto latihanku", "📷 Ini foto latihanku", "Aku sedang melihat fotomu...", "Foto membutuhkan guru Claude, yang sedang tidak tersedia. Tulis saja perintah latihanmu.", "🏅 Lencanamu", "🏅 Lencana baru!", "Kuis pertama", "Kuis sempurna", "10 pertanyaan ke guru", "5 video ditonton", "100 jawaban", "Ahli (80% di satu mata pelajaran)", "3 mata pelajaran", "Mode malam / mode siang"],
  'de-DE': ['🧠 Deine Mini-KI schätzt dein Niveau in {subject} auf {pct} %.', '🧠 Deine Mini-KI lernt dich in {subject} noch kennen.', 'Tipp: Wiederhole „{subject}", dort hast du die meisten Schwierigkeiten.', '🧠 Was deine Mini-KI über dich gelernt hat', 'Deine Mini-KI kennt dich noch nicht. Mach ein paar Quiz!', "Sie hat auch {videos} komplett angesehene Video(s) und {questions} Frage(n) an den Lehrer gesehen.", "Du hast gut nachgedacht, so lernt man!", "Gute Arbeit, du machst Fortschritte, weiter so!", "Tolle Methode, du bist bereit für eine Herausforderung!", "Kein Problem: Wir gehen einen leichteren Schritt zurück, du schaffst das.", "Dieses Thema ist zum Spaß, nicht zum Lernen. Wähle ein Schulfach.", "Du hast heute schon ein Sportvideo gesehen. Komm morgen wieder oder lerne ein anderes Fach!", "Dein Konto ist gesperrt. Frag den Administrator der Seite.", "Deine E-Mail oder die eines Elternteils (freiwillig, aber besser: Wenn du deinen Code vergisst, kannst du ihn ändern)", "Mein Elternteil ist einverstanden, seine E-Mail anzugeben", "Ich habe meinen Code vergessen", "🔑 Code vergessen", "Schreib deinen Vornamen oder die E-Mail, die du angegeben hast: Wir schicken dir einen Link, um einen neuen Code zu wählen.", "Link senden", "Wenn dieses Konto die E-Mail eines Elternteils hat, wurde gerade ein Link geschickt. Schau auch im Spam nach.", "Diese Funktion ist noch nicht verfügbar. Frag den Administrator der Seite.", "🔑 Wähle einen neuen Code", "Meinen Code ändern", "Fertig! Melde dich mit deinem neuen Code an.", "Dieser Link funktioniert nicht mehr. Fordere einen neuen an.", "Gib eine gültige E-Mail ein.", "Kreuze das Kästchen an: Deine Eltern müssen einverstanden sein.", "E-Mail meiner Eltern speichern", "E-Mail gespeichert!", "✉️ Die E-Mail eines Elternteils ist gespeichert: Du kannst deinen Code zurückbekommen, wenn du ihn vergisst.", "Füge die E-Mail eines Elternteils hinzu, um deinen Code zurückzubekommen, wenn du ihn vergisst.", "Dein Vorname oder deine E-Mail", "🔒 Sicherer Code bestätigt!", "Zu viele falsche Codes. Zu deiner Sicherheit warte {minutes} Minute(n), bevor du es erneut versuchst.", "Frag deine Eltern, bevor du deine E-Mail eingibst.", "🎯 Möchtest du einen kleinen Test mit 5 Fragen machen? Deine Mini-KI lernt dein Niveau kennen und deine Fragen werden an dich angepasst. Das ist freiwillig.", "Ja, ich mache den Test", "Nein danke, später", "Hallo! Ich bin {name}. Schreib die Aufgabe deiner Hausaufgabe auf oder kopiere sie, und ich helfe dir, sie Schritt für Schritt selbst zu lösen.", "💡 Ich habe eine Idee, um die Seite zu verbessern", "Schreib deine Idee hier...", "Meine Idee senden", "Danke! Deine Idee wurde gesendet.", "Foto meiner Aufgabe senden", "📷 Hier ist das Foto meiner Aufgabe", "Ich schaue mir dein Foto an...", "Für Fotos braucht man den Lehrer Claude, der gerade nicht verfügbar ist. Schreib lieber die Aufgabe ab.", "🏅 Deine Abzeichen", "🏅 Neues Abzeichen!", "Erstes Quiz", "Perfektes Quiz", "10 Fragen an den Lehrer", "5 Videos angesehen", "100 Antworten", "Experte (80 % in einem Fach)", "3 Fächer geübt", "Nachtmodus / Tagmodus"],
  'ja-JP': ['🧠 ミニAIは、{subject}のあなたのレベルを {pct}% だと考えています。', '🧠 ミニAIは{subject}でのあなたをまだ学んでいるところです。', 'アドバイス：「{subject}」を復習しよう。いちばん苦手なところだよ。', '🧠 ミニAIがあなたについて学んだこと', 'ミニAIはまだあなたのことを知りません。クイズをいくつかやってみよう！', "動画を最後まで {videos} 本見て、先生に {questions} 回質問したことも学んだよ。", "よく考えたね、そうやって学ぶんだよ！", "よくできました、上達しているよ、その調子！", "すばらしいやり方、チャレンジの準備ができたね！", "大丈夫：もっとやさしいステップに戻ろう、きっとできるよ。", "このテーマは遊びのためで、勉強のためではないよ。学校の教科を選んでね。", "今日はもうスポーツの動画を1本見たよ。また明日来るか、ほかの教科を勉強しよう！", "アカウントはブロックされています。サイトの管理者に聞いてね。", "あなたか保護者のメール（必須ではないけど、あると安心：コードを忘れても変えられるよ）", "保護者がメールを教えることに同意しています", "コードを忘れた", "🔑 コードを忘れた", "名前か、登録したメールを書いてね：新しいコードを選ぶためのリンクを送るよ。", "リンクを送る", "このアカウントに保護者のメールがあれば、リンクを送ったよ。迷惑メールも見てね。", "この機能はまだ使えません。サイトの管理者に聞いてね。", "🔑 新しいコードを選ぼう", "コードを変える", "できた！新しいコードでログインしてね。", "このリンクはもう使えません。新しいリンクを頼んでね。", "正しいメールを書いてね。", "チェックを入れてね：保護者の同意が必要です。", "保護者のメールを保存", "メールを保存したよ！", "✉️ 保護者のメールが保存されています：コードを忘れても取り戻せるよ。", "コードを忘れたときのために、保護者のメールを追加しよう。", "名前またはメール", "🔒 安全なコードだよ、OK！", "まちがったコードが多すぎます。安全のため、{minutes} 分待ってからもう一度ためしてね。", "メールを入れる前に、保護者に聞いてね。", "🎯 5問のミニテストをやってみる？ミニAIがあなたのレベルを知って、問題があなたに合うようになるよ。やらなくてもOK。", "うん、テストする", "あとでにする", "こんにちは！{name}だよ。宿題の問題文を書くか写してね。自分でできるように、一歩ずつ手伝うよ。", "💡 サイトをよくするアイデアがある", "ここにアイデアを書いてね…", "アイデアを送る", "ありがとう！アイデアを送ったよ。", "問題の写真を送る", "📷 これが問題の写真だよ", "写真を見ているよ…", "写真にはClaude先生が必要だけど、今は使えないよ。問題文を書いてね。", "🏅 あなたのバッジ", "🏅 新しいバッジ！", "はじめてのクイズ", "パーフェクトクイズ", "先生に10回質問", "動画を5本見た", "100回回答", "エキスパート（1教科で80%）", "3教科を勉強", "ナイトモード / デイモード"],
  'ko-KR': ['🧠 미니 AI는 {subject} 실력을 {pct}%로 보고 있어요.', '🧠 미니 AI가 아직 {subject}에서 당신을 알아가는 중이에요.', '조언: "{subject}"를 복습하세요. 가장 어려워하는 부분이에요.', '🧠 미니 AI가 당신에 대해 배운 것', '미니 AI가 아직 당신을 잘 몰라요. 퀴즈를 몇 개 풀어 보세요!', "영상 {videos}개를 끝까지 보고 선생님께 질문 {questions}개를 한 것도 배웠어요.", "잘 생각했어요, 그렇게 배우는 거예요!", "잘했어요, 실력이 늘고 있어요, 계속해요!", "멋진 방법이에요, 도전할 준비가 됐어요!", "괜찮아요: 더 쉬운 단계로 돌아가요, 할 수 있어요.", "이 주제는 놀이용이지 공부용이 아니에요. 학교 과목을 골라 주세요.", "오늘 이미 스포츠 영상을 하나 봤어요. 내일 다시 오거나 다른 과목을 공부해요!", "계정이 차단되었어요. 사이트 관리자에게 문의하세요.", "내 이메일 또는 보호자 이메일 (필수는 아니지만 있으면 좋아요: 코드를 잊어도 바꿀 수 있어요)", "보호자가 이메일 제공에 동의했어요", "코드를 잊어버렸어요", "🔑 코드 분실", "이름이나 등록한 이메일을 쓰세요: 새 코드를 고를 수 있는 링크를 보내 줄게요.", "링크 보내기", "이 계정에 보호자 이메일이 있으면 링크를 보냈어요. 스팸함도 확인하세요.", "이 기능은 아직 사용할 수 없어요. 사이트 관리자에게 문의하세요.", "🔑 새 코드를 고르세요", "코드 바꾸기", "완료! 새 코드로 로그인하세요.", "이 링크는 더 이상 작동하지 않아요. 새 링크를 요청하세요.", "올바른 이메일을 쓰세요.", "체크하세요: 보호자의 동의가 필요해요.", "보호자 이메일 저장", "이메일이 저장됐어요!", "✉️ 보호자 이메일이 저장됐어요: 코드를 잊어도 되찾을 수 있어요.", "코드를 잊었을 때 되찾을 수 있도록 보호자 이메일을 추가하세요.", "이름 또는 이메일", "🔒 안전한 코드로 확인됐어요!", "틀린 코드가 너무 많아요. 안전을 위해 {minutes}분 기다린 뒤 다시 시도하세요.", "이메일을 넣기 전에 보호자에게 물어보세요.", "🎯 5문제짜리 작은 테스트를 해 볼래요? 미니 AI가 실력을 알게 되고, 문제가 나에게 맞춰져요. 꼭 하지 않아도 돼요.", "네, 테스트할래요", "아니요, 나중에", "안녕! 나는 {name}이야. 숙제 문제를 쓰거나 옮겨 적어 줘. 스스로 할 수 있게 한 단계씩 도와줄게.", "💡 사이트를 더 좋게 만들 아이디어가 있어요", "여기에 아이디어를 쓰세요...", "아이디어 보내기", "고마워요! 아이디어를 보냈어요.", "문제 사진 보내기", "📷 이게 내 문제 사진이에요", "사진을 보고 있어요...", "사진은 Claude 선생님이 필요한데 지금은 사용할 수 없어요. 문제를 글로 써 주세요.", "🏅 나의 배지", "🏅 새 배지!", "첫 퀴즈", "완벽한 퀴즈", "선생님께 질문 10개", "영상 5개 시청", "답변 100개", "전문가 (한 과목 80%)", "3과목 공부", "야간 모드 / 주간 모드"],
  'it-IT': ['🧠 La tua mini-IA pensa che il tuo livello in {subject} sia del {pct} %.', '🧠 La tua mini-IA sta ancora imparando a conoscerti in {subject}.', 'Consiglio: ripassa «{subject}», è lì che fai più fatica.', '🧠 Cosa ha imparato su di te la tua mini-IA', 'La tua mini-IA non ti conosce ancora. Fai qualche quiz!', "Ha visto anche {videos} video guardati fino alla fine e {questions} domanda/e fatte al prof.", "Hai cercato bene, è così che si impara!", "Bel lavoro, stai migliorando, continua!", "Ottimo metodo, sei pronto per una sfida!", "Nessun problema: torniamo a un passo più facile, ce la farai.", "Questo tema serve a divertirsi, non a imparare. Scegli una materia scolastica.", "Hai già guardato un video di sport oggi. Torna domani, o studia un'altra materia!", "Il tuo account è bloccato. Chiedi all'amministratore del sito.", "La tua email o quella di un genitore (non obbligatoria, ma meglio: se dimentichi il codice potrai cambiarlo)", "Il mio genitore è d'accordo a dare la sua email", "Ho dimenticato il codice", "🔑 Codice dimenticato", "Scrivi il tuo nome o l'email che hai messo: ti invieremo un link per scegliere un nuovo codice.", "Invia il link", "Se questo account ha l'email di un genitore, un link è appena stato inviato. Guarda anche nello spam.", "Questa funzione non è ancora disponibile. Chiedi all'amministratore del sito.", "🔑 Scegli un nuovo codice", "Cambia il mio codice", "Fatto! Accedi con il tuo nuovo codice.", "Questo link non funziona più. Chiedine uno nuovo.", "Scrivi un'email valida.", "Spunta la casella: il tuo genitore deve essere d'accordo.", "Salva l'email del mio genitore", "Email salvata!", "✉️ L'email di un genitore è salvata: potrai recuperare il codice se lo dimentichi.", "Aggiungi l'email di un genitore per recuperare il codice se lo dimentichi.", "Il tuo nome o la tua email", "🔒 Codice sicuro convalidato!", "Troppi codici sbagliati. Per la tua sicurezza, aspetta {minutes} minuto/i prima di riprovare.", "Chiedi a un genitore prima di mettere la tua email.", "🎯 Vuoi fare un piccolo test di 5 domande? La tua mini-IA conoscerà il tuo livello e le domande saranno adatte a te. Non è obbligatorio.", "Sì, faccio il test", "No grazie, più tardi", "Ciao! Sono {name}. Scrivi o copia la consegna dei tuoi compiti e ti aiuterò a farli da solo, passo dopo passo.", "💡 Ho un'idea per migliorare il sito", "Scrivi qui la tua idea...", "Invia la mia idea", "Grazie! La tua idea è stata inviata.", "Invia la foto del mio esercizio", "📷 Ecco la foto del mio esercizio", "Sto guardando la tua foto...", "La foto ha bisogno del prof Claude, che ora non è disponibile. Scrivi la consegna dell'esercizio.", "🏅 I tuoi badge", "🏅 Nuovo badge!", "Primo quiz", "Quiz perfetto", "10 domande al prof", "5 video guardati", "100 risposte", "Esperto (80 % in una materia)", "3 materie studiate", "Modalità notte / modalità giorno"],
};
Object.keys(BRAIN_I18N).forEach((lang) => {
  if (!I18N[lang]) return;
  BRAIN_I18N_KEYS.forEach((key, i) => { I18N[lang][key] = BRAIN_I18N[lang][i]; });
});


// Textes de la creation de compte, dans les 15 langues (meme ordre que ACCOUNT_I18N_KEYS)
const ACCOUNT_I18N_KEYS = ['accountLoginBtn', 'accountCodeLoginPlaceholder', 'accountNoAccount', 'accountCreateBtn', 'accountCreateHeading',
  'accountNameLabel', 'accountCodeLabel', 'ruleLen', 'ruleLetter', 'ruleDigit', 'accountCodeConfirmPlaceholder', 'codesMatch',
  'accountAgeLabel', 'accountGradeLabel', 'accountGradeChoose', 'accountGenderLabel', 'genderGirl', 'genderBoy', 'genderSecret',
  'accountRegisterBtn', 'accountHaveAccount', 'errName', 'errNameTaken', 'errCodeWeak', 'errCodeMismatch', 'errAge', 'errGrade',
  'errGender', 'errMissing', 'errLogin', 'errTooMany', 'errServer'];
const ACCOUNT_I18N = {
  'fr-FR': ['Se connecter', 'Ton code secret', 'Pas encore de compte ?', '✨ Créer un compte', '✨ Créer ton compte',
    'Ton prénom', 'Ton code secret', 'Au moins 6 caractères', 'Au moins une lettre', 'Au moins un chiffre', 'Retape ton code secret', '✅ Les deux codes sont pareils',
    'Ton âge', 'Ta classe', 'Choisis…', 'Tu es :', '👧 Une fille', '👦 Un garçon', '🤐 Je préfère ne pas le dire',
    'Créer mon compte', "J'ai déjà un compte", 'Écris un vrai prénom (2 à 16 lettres).', 'Ce prénom est déjà pris. Ajoute une lettre ou ton initiale (ex : Léa B).',
    "Ton code n'est pas assez sécurisé : 6 caractères minimum, avec des lettres ET des chiffres.", 'Les deux codes ne sont pas pareils.', 'Écris ton âge (entre 4 et 99 ans).', 'Choisis ta classe.',
    'Choisis : fille, garçon ou je préfère ne pas le dire.', 'Écris ton prénom et ton code secret.', 'Prénom ou code secret incorrect.', 'Trop d’essais. Attends une minute.', 'Connexion impossible, réessaie.'],
  'en-US': ['Log in', 'Your secret code', 'No account yet?', '✨ Create an account', '✨ Create your account',
    'Your first name', 'Your secret code', 'At least 6 characters', 'At least one letter', 'At least one number', 'Type your secret code again', '✅ Both codes match',
    'Your age', 'Your grade', 'Choose…', 'You are:', '👧 A girl', '👦 A boy', '🤐 I prefer not to say',
    'Create my account', 'I already have an account', 'Type a real first name (2 to 16 letters).', 'This name is already taken. Add a letter or your initial (e.g. Lea B).',
    'Your code is not secure enough: at least 6 characters, with letters AND numbers.', 'The two codes are not the same.', 'Type your age (between 4 and 99).', 'Choose your grade.',
    'Choose: girl, boy or I prefer not to say.', 'Type your first name and secret code.', 'Wrong first name or secret code.', 'Too many tries. Wait a minute.', 'Connection failed, try again.'],
  'zh-CN': ['登录', '你的密码', '还没有账户？', '✨ 创建账户', '✨ 创建你的账户',
    '你的名字', '你的密码', '至少6个字符', '至少一个字母', '至少一个数字', '再输入一次密码', '✅ 两次密码一致',
    '你的年龄', '你的年级', '请选择…', '你是：', '👧 女孩', '👦 男孩', '🤐 我不想说',
    '创建我的账户', '我已经有账户了', '请输入真实的名字（2到16个字）。', '这个名字已被使用。请加一个字母或你的姓氏首字母。',
    '密码不够安全：至少6个字符，要有字母和数字。', '两次输入的密码不一样。', '请输入你的年龄（4到99岁）。', '请选择你的年级。',
    '请选择：女孩、男孩或我不想说。', '请输入名字和密码。', '名字或密码错误。', '尝试次数太多，请等一分钟。', '连接失败，请重试。'],
  'hi-IN': ['लॉग इन करें', 'तुम्हारा गुप्त कोड', 'अभी तक खाता नहीं है?', '✨ खाता बनाएं', '✨ अपना खाता बनाओ',
    'तुम्हारा नाम', 'तुम्हारा गुप्त कोड', 'कम से कम 6 अक्षर', 'कम से कम एक अक्षर', 'कम से कम एक अंक', 'गुप्त कोड फिर से लिखो', '✅ दोनों कोड एक जैसे हैं',
    'तुम्हारी उम्र', 'तुम्हारी कक्षा', 'चुनो…', 'तुम हो:', '👧 लड़की', '👦 लड़का', '🤐 मैं नहीं बताना चाहता/चाहती',
    'मेरा खाता बनाओ', 'मेरा पहले से खाता है', 'असली नाम लिखो (2 से 16 अक्षर)।', 'यह नाम पहले से लिया गया है। एक अक्षर या अपना उपनाम जोड़ो।',
    'तुम्हारा कोड सुरक्षित नहीं है: कम से कम 6 अक्षर, अक्षर और अंक दोनों।', 'दोनों कोड एक जैसे नहीं हैं।', 'अपनी उम्र लिखो (4 से 99)।', 'अपनी कक्षा चुनो।',
    'चुनो: लड़की, लड़का या नहीं बताना।', 'अपना नाम और गुप्त कोड लिखो।', 'नाम या गुप्त कोड गलत है।', 'बहुत ज़्यादा कोशिशें। एक मिनट रुको।', 'कनेक्शन नहीं हुआ, फिर से कोशिश करो।'],
  'es-ES': ['Iniciar sesión', 'Tu código secreto', '¿Aún no tienes cuenta?', '✨ Crear una cuenta', '✨ Crea tu cuenta',
    'Tu nombre', 'Tu código secreto', 'Al menos 6 caracteres', 'Al menos una letra', 'Al menos un número', 'Vuelve a escribir tu código', '✅ Los dos códigos coinciden',
    'Tu edad', 'Tu curso', 'Elige…', 'Eres:', '👧 Una chica', '👦 Un chico', '🤐 Prefiero no decirlo',
    'Crear mi cuenta', 'Ya tengo una cuenta', 'Escribe un nombre real (de 2 a 16 letras).', 'Este nombre ya está cogido. Añade una letra o tu inicial (ej.: Lea B).',
    'Tu código no es bastante seguro: mínimo 6 caracteres, con letras Y números.', 'Los dos códigos no son iguales.', 'Escribe tu edad (entre 4 y 99).', 'Elige tu curso.',
    'Elige: chica, chico o prefiero no decirlo.', 'Escribe tu nombre y tu código secreto.', 'Nombre o código secreto incorrecto.', 'Demasiados intentos. Espera un minuto.', 'Conexión imposible, inténtalo de nuevo.'],
  'ar-SA': ['تسجيل الدخول', 'رمزك السري', 'ليس لديك حساب بعد؟', '✨ إنشاء حساب', '✨ أنشئ حسابك',
    'اسمك', 'رمزك السري', '6 أحرف على الأقل', 'حرف واحد على الأقل', 'رقم واحد على الأقل', 'أعد كتابة رمزك السري', '✅ الرمزان متطابقان',
    'عمرك', 'صفك', 'اختر…', 'أنت:', '👧 بنت', '👦 ولد', '🤐 أفضل عدم القول',
    'إنشاء حسابي', 'لدي حساب بالفعل', 'اكتب اسمًا حقيقيًا (من 2 إلى 16 حرفًا).', 'هذا الاسم مستخدم. أضف حرفًا أو الحرف الأول من اسم عائلتك.',
    'رمزك غير آمن بما يكفي: 6 أحرف على الأقل، مع أحرف وأرقام.', 'الرمزان غير متطابقين.', 'اكتب عمرك (بين 4 و99).', 'اختر صفك.',
    'اختر: بنت، ولد أو أفضل عدم القول.', 'اكتب اسمك ورمزك السري.', 'الاسم أو الرمز السري غير صحيح.', 'محاولات كثيرة. انتظر دقيقة.', 'تعذر الاتصال، حاول مرة أخرى.'],
  'bn-BD': ['লগ ইন', 'তোমার গোপন কোড', 'এখনো অ্যাকাউন্ট নেই?', '✨ অ্যাকাউন্ট তৈরি করো', '✨ তোমার অ্যাকাউন্ট তৈরি করো',
    'তোমার নাম', 'তোমার গোপন কোড', 'অন্তত ৬টি অক্ষর', 'অন্তত একটি বর্ণ', 'অন্তত একটি সংখ্যা', 'গোপন কোড আবার লেখো', '✅ দুটি কোড মিলেছে',
    'তোমার বয়স', 'তোমার শ্রেণি', 'বেছে নাও…', 'তুমি:', '👧 মেয়ে', '👦 ছেলে', '🤐 বলতে চাই না',
    'আমার অ্যাকাউন্ট তৈরি করো', 'আমার আগে থেকেই অ্যাকাউন্ট আছে', 'আসল নাম লেখো (২ থেকে ১৬ অক্ষর)।', 'এই নাম আগেই নেওয়া হয়েছে। একটি অক্ষর বা পদবির আদ্যক্ষর যোগ করো।',
    'তোমার কোড যথেষ্ট নিরাপদ নয়: অন্তত ৬টি অক্ষর, বর্ণ ও সংখ্যা দুটোই।', 'দুটি কোড এক নয়।', 'তোমার বয়স লেখো (৪ থেকে ৯৯)।', 'তোমার শ্রেণি বেছে নাও।',
    'বেছে নাও: মেয়ে, ছেলে বা বলতে চাই না।', 'তোমার নাম ও গোপন কোড লেখো।', 'নাম বা গোপন কোড ভুল।', 'অনেক বার চেষ্টা হয়েছে। এক মিনিট অপেক্ষা করো।', 'সংযোগ হয়নি, আবার চেষ্টা করো।'],
  'pt-PT': ['Iniciar sessão', 'O teu código secreto', 'Ainda não tens conta?', '✨ Criar uma conta', '✨ Cria a tua conta',
    'O teu nome', 'O teu código secreto', 'Pelo menos 6 caracteres', 'Pelo menos uma letra', 'Pelo menos um número', 'Escreve outra vez o teu código', '✅ Os dois códigos são iguais',
    'A tua idade', 'O teu ano', 'Escolhe…', 'És:', '👧 Uma rapariga', '👦 Um rapaz', '🤐 Prefiro não dizer',
    'Criar a minha conta', 'Já tenho uma conta', 'Escreve um nome verdadeiro (2 a 16 letras).', 'Este nome já está ocupado. Junta uma letra ou a tua inicial (ex.: Lea B).',
    'O teu código não é seguro: mínimo 6 caracteres, com letras E números.', 'Os dois códigos não são iguais.', 'Escreve a tua idade (entre 4 e 99).', 'Escolhe o teu ano.',
    'Escolhe: rapariga, rapaz ou prefiro não dizer.', 'Escreve o teu nome e o teu código secreto.', 'Nome ou código secreto incorreto.', 'Demasiadas tentativas. Espera um minuto.', 'Ligação impossível, tenta outra vez.'],
  'ru-RU': ['Войти', 'Твой секретный код', 'Ещё нет аккаунта?', '✨ Создать аккаунт', '✨ Создай свой аккаунт',
    'Твоё имя', 'Твой секретный код', 'Не меньше 6 символов', 'Хотя бы одна буква', 'Хотя бы одна цифра', 'Повтори секретный код', '✅ Коды совпадают',
    'Твой возраст', 'Твой класс', 'Выбери…', 'Ты:', '👧 Девочка', '👦 Мальчик', '🤐 Не хочу говорить',
    'Создать аккаунт', 'У меня уже есть аккаунт', 'Напиши настоящее имя (от 2 до 16 букв).', 'Это имя уже занято. Добавь букву или инициал фамилии.',
    'Код недостаточно надёжный: не меньше 6 символов, буквы И цифры.', 'Коды не совпадают.', 'Напиши свой возраст (от 4 до 99).', 'Выбери свой класс.',
    'Выбери: девочка, мальчик или не хочу говорить.', 'Напиши имя и секретный код.', 'Неверное имя или секретный код.', 'Слишком много попыток. Подожди минуту.', 'Не удалось подключиться, попробуй ещё раз.'],
  'ur-PK': ['لاگ ان', 'آپ کا خفیہ کوڈ', 'ابھی تک اکاؤنٹ نہیں؟', '✨ اکاؤنٹ بنائیں', '✨ اپنا اکاؤنٹ بنائیں',
    'آپ کا نام', 'آپ کا خفیہ کوڈ', 'کم از کم 6 حروف', 'کم از کم ایک حرف', 'کم از کم ایک ہندسہ', 'خفیہ کوڈ دوبارہ لکھیں', '✅ دونوں کوڈ ایک جیسے ہیں',
    'آپ کی عمر', 'آپ کی جماعت', 'منتخب کریں…', 'آپ ہیں:', '👧 لڑکی', '👦 لڑکا', '🤐 میں بتانا نہیں چاہتا/چاہتی',
    'میرا اکاؤنٹ بنائیں', 'میرا پہلے سے اکاؤنٹ ہے', 'اصلی نام لکھیں (2 سے 16 حروف)۔', 'یہ نام پہلے سے لیا جا چکا ہے۔ ایک حرف یا اپنا ابتدائی حرف شامل کریں۔',
    'آپ کا کوڈ کافی محفوظ نہیں: کم از کم 6 حروف، حروف اور ہندسے دونوں۔', 'دونوں کوڈ ایک جیسے نہیں ہیں۔', 'اپنی عمر لکھیں (4 سے 99)۔', 'اپنی جماعت منتخب کریں۔',
    'منتخب کریں: لڑکی، لڑکا یا نہیں بتانا۔', 'اپنا نام اور خفیہ کوڈ لکھیں۔', 'نام یا خفیہ کوڈ غلط ہے۔', 'بہت زیادہ کوششیں۔ ایک منٹ انتظار کریں۔', 'رابطہ نہیں ہوا، دوبارہ کوشش کریں۔'],
  'id-ID': ['Masuk', 'Kode rahasiamu', 'Belum punya akun?', '✨ Buat akun', '✨ Buat akunmu',
    'Nama depanmu', 'Kode rahasiamu', 'Minimal 6 karakter', 'Minimal satu huruf', 'Minimal satu angka', 'Ketik ulang kode rahasiamu', '✅ Kedua kode sama',
    'Umurmu', 'Kelasmu', 'Pilih…', 'Kamu:', '👧 Perempuan', '👦 Laki-laki', '🤐 Aku memilih tidak menyebutkan',
    'Buat akunku', 'Aku sudah punya akun', 'Tulis nama asli (2 sampai 16 huruf).', 'Nama ini sudah dipakai. Tambahkan huruf atau inisialmu.',
    'Kodemu kurang aman: minimal 6 karakter, dengan huruf DAN angka.', 'Kedua kode tidak sama.', 'Tulis umurmu (antara 4 dan 99).', 'Pilih kelasmu.',
    'Pilih: perempuan, laki-laki, atau tidak menyebutkan.', 'Tulis nama dan kode rahasiamu.', 'Nama atau kode rahasia salah.', 'Terlalu banyak percobaan. Tunggu sebentar.', 'Gagal terhubung, coba lagi.'],
  'de-DE': ['Einloggen', 'Dein Geheimcode', 'Noch kein Konto?', '✨ Konto erstellen', '✨ Erstelle dein Konto',
    'Dein Vorname', 'Dein Geheimcode', 'Mindestens 6 Zeichen', 'Mindestens ein Buchstabe', 'Mindestens eine Zahl', 'Gib deinen Geheimcode noch einmal ein', '✅ Beide Codes sind gleich',
    'Dein Alter', 'Deine Klasse', 'Wähle…', 'Du bist:', '👧 Ein Mädchen', '👦 Ein Junge', '🤐 Möchte ich nicht sagen',
    'Mein Konto erstellen', 'Ich habe schon ein Konto', 'Schreib einen echten Vornamen (2 bis 16 Buchstaben).', 'Dieser Name ist schon vergeben. Füge einen Buchstaben oder deinen Anfangsbuchstaben hinzu.',
    'Dein Code ist nicht sicher genug: mindestens 6 Zeichen, mit Buchstaben UND Zahlen.', 'Die beiden Codes sind nicht gleich.', 'Gib dein Alter ein (zwischen 4 und 99).', 'Wähle deine Klasse.',
    'Wähle: Mädchen, Junge oder möchte ich nicht sagen.', 'Gib deinen Vornamen und Geheimcode ein.', 'Vorname oder Geheimcode falsch.', 'Zu viele Versuche. Warte eine Minute.', 'Verbindung fehlgeschlagen, versuch es nochmal.'],
  'ja-JP': ['ログイン', 'ひみつのコード', 'まだアカウントがない？', '✨ アカウントを作る', '✨ アカウントを作ろう',
    'あなたの名前', 'ひみつのコード', '6文字以上', '文字を1つ以上', '数字を1つ以上', 'もう一度コードを入力', '✅ 2つのコードが同じです',
    '年齢', '学年', '選んでね…', 'あなたは：', '👧 女の子', '👦 男の子', '🤐 言いたくない',
    'アカウントを作成', 'もうアカウントがある', '本当の名前を書いてね（2〜16文字）。', 'この名前はもう使われています。文字やイニシャルを足してね。',
    'コードが安全ではありません：6文字以上で、文字と数字を両方入れてね。', '2つのコードが同じではありません。', '年齢を入力してね（4〜99歳）。', '学年を選んでね。',
    '女の子・男の子・言いたくない から選んでね。', '名前とひみつのコードを入力してね。', '名前かコードがちがいます。', '試しすぎです。1分待ってね。', '接続できませんでした。もう一度試してね。'],
  'ko-KR': ['로그인', '비밀 코드', '아직 계정이 없나요?', '✨ 계정 만들기', '✨ 계정을 만들어 보세요',
    '이름', '비밀 코드', '6자 이상', '글자 1개 이상', '숫자 1개 이상', '비밀 코드를 다시 입력하세요', '✅ 두 코드가 같아요',
    '나이', '학년', '선택하세요…', '나는:', '👧 여자아이', '👦 남자아이', '🤐 말하고 싶지 않아요',
    '계정 만들기', '이미 계정이 있어요', '진짜 이름을 써 주세요 (2~16자).', '이미 사용 중인 이름이에요. 글자나 성의 첫 글자를 추가하세요.',
    '코드가 충분히 안전하지 않아요: 6자 이상, 글자와 숫자를 모두 넣으세요.', '두 코드가 같지 않아요.', '나이를 입력하세요 (4~99세).', '학년을 선택하세요.',
    '여자아이, 남자아이, 말하고 싶지 않아요 중에서 고르세요.', '이름과 비밀 코드를 입력하세요.', '이름 또는 비밀 코드가 틀렸어요.', '시도가 너무 많아요. 1분 기다리세요.', '연결할 수 없어요. 다시 시도하세요.'],
  'it-IT': ['Accedi', 'Il tuo codice segreto', 'Non hai ancora un account?', '✨ Crea un account', '✨ Crea il tuo account',
    'Il tuo nome', 'Il tuo codice segreto', 'Almeno 6 caratteri', 'Almeno una lettera', 'Almeno un numero', 'Riscrivi il tuo codice segreto', '✅ I due codici sono uguali',
    'La tua età', 'La tua classe', 'Scegli…', 'Sei:', '👧 Una ragazza', '👦 Un ragazzo', '🤐 Preferisco non dirlo',
    'Crea il mio account', 'Ho già un account', 'Scrivi un nome vero (da 2 a 16 lettere).', 'Questo nome è già preso. Aggiungi una lettera o la tua iniziale (es: Lea B).',
    'Il tuo codice non è abbastanza sicuro: almeno 6 caratteri, con lettere E numeri.', 'I due codici non sono uguali.', 'Scrivi la tua età (tra 4 e 99).', 'Scegli la tua classe.',
    'Scegli: ragazza, ragazzo o preferisco non dirlo.', 'Scrivi il tuo nome e il tuo codice segreto.', 'Nome o codice segreto sbagliato.', 'Troppi tentativi. Aspetta un minuto.', 'Connessione impossibile, riprova.'],
};
Object.keys(ACCOUNT_I18N).forEach((lang) => {
  if (!I18N[lang]) return;
  ACCOUNT_I18N_KEYS.forEach((key, i) => { I18N[lang][key] = ACCOUNT_I18N[lang][i]; });
});


function getUiStrings(langCode) {
  if (I18N[langCode]) return I18N[langCode];
  const alias = I18N_FALLBACK_ALIAS[langCode];
  if (alias && I18N[alias]) return I18N[alias];
  return I18N['fr-FR'];
}

function t(key) {
  const strings = getUiStrings(profLanguage.code);
  return strings[key] ?? I18N['fr-FR'][key] ?? key;
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    el.title = t(el.dataset.i18nTitle);
  });
  if (typeof placeThemeButton === 'function') setTimeout(placeThemeButton, 0);
}

applyTranslations();

// ============ Etape 1 : choix du professeur ============
function setGender(g) {
  gender = g;
  avatarEl.classList.toggle('homme', g === 'homme');
  avatarImgEl.src = IMAGES[g];
  profTitleNameEl.textContent = TITLES[g];
  gradeSubtitleEl.textContent = `${NAMES[g]} va adapter ses explications pour toi.`;
}

document.getElementById('pickFemale').addEventListener('click', () => {
  setGender('femme');
  selectScreen.style.display = 'none';
  gradeScreen.style.display = 'flex';
});
document.getElementById('pickMale').addEventListener('click', () => {
  setGender('homme');
  selectScreen.style.display = 'none';
  gradeScreen.style.display = 'flex';
});

document.getElementById('backToProf').addEventListener('click', () => {
  gradeScreen.style.display = 'none';
  selectScreen.style.display = 'flex';
});

// ============ Etape 2 : choix de la classe ============
// Traduction des noms de classe (CP, 6eme...) selon le systeme scolaire du pays de chaque langue,
// pas juste une traduction litterale du mot francais (ex: CP -> "1st Grade" en anglais).
const GRADE_LABELS = {
  'fr-FR': { CP: 'CP', CE1: 'CE1', CE2: 'CE2', CM1: 'CM1', CM2: 'CM2', '6ème': '6ème', '5ème': '5ème', '4ème': '4ème', '3ème': '3ème', Seconde: 'Seconde', Première: 'Première', Terminale: 'Terminale', Université: 'Université' },
  'en-US': { CP: '1st Grade', CE1: '2nd Grade', CE2: '3rd Grade', CM1: '4th Grade', CM2: '5th Grade', '6ème': '6th Grade', '5ème': '7th Grade', '4ème': '8th Grade', '3ème': '9th Grade', Seconde: '10th Grade', Première: '11th Grade', Terminale: '12th Grade', Université: 'University' },
  'zh-CN': { CP: '一年级', CE1: '二年级', CE2: '三年级', CM1: '四年级', CM2: '五年级', '6ème': '六年级', '5ème': '初一', '4ème': '初二', '3ème': '初三', Seconde: '高一', Première: '高二', Terminale: '高三', Université: '大学' },
  'hi-IN': { CP: 'पहली कक्षा', CE1: 'दूसरी कक्षा', CE2: 'तीसरी कक्षा', CM1: 'चौथी कक्षा', CM2: 'पाँचवीं कक्षा', '6ème': 'छठी कक्षा', '5ème': 'सातवीं कक्षा', '4ème': 'आठवीं कक्षा', '3ème': 'नौवीं कक्षा', Seconde: 'दसवीं कक्षा', Première: 'ग्यारहवीं कक्षा', Terminale: 'बारहवीं कक्षा', Université: 'विश्वविद्यालय' },
  'es-ES': { CP: '1º Primaria', CE1: '2º Primaria', CE2: '3º Primaria', CM1: '4º Primaria', CM2: '5º Primaria', '6ème': '6º Primaria', '5ème': '1º ESO', '4ème': '2º ESO', '3ème': '3º ESO', Seconde: '4º ESO', Première: '1º Bachillerato', Terminale: '2º Bachillerato', Université: 'Universidad' },
  'ar-SA': { CP: 'الصف الأول', CE1: 'الصف الثاني', CE2: 'الصف الثالث', CM1: 'الصف الرابع', CM2: 'الصف الخامس', '6ème': 'الصف السادس', '5ème': 'الصف السابع', '4ème': 'الصف الثامن', '3ème': 'الصف التاسع', Seconde: 'الصف العاشر', Première: 'الصف الحادي عشر', Terminale: 'الصف الثاني عشر', Université: 'الجامعة' },
  'bn-BD': { CP: 'প্রথম শ্রেণি', CE1: 'দ্বিতীয় শ্রেণি', CE2: 'তৃতীয় শ্রেণি', CM1: 'চতুর্থ শ্রেণি', CM2: 'পঞ্চম শ্রেণি', '6ème': 'ষষ্ঠ শ্রেণি', '5ème': 'সপ্তম শ্রেণি', '4ème': 'অষ্টম শ্রেণি', '3ème': 'নবম শ্রেণি', Seconde: 'দশম শ্রেণি', Première: 'একাদশ শ্রেণি', Terminale: 'দ্বাদশ শ্রেণি', Université: 'বিশ্ববিদ্যালয়' },
  'pt-PT': { CP: '1º Ano', CE1: '2º Ano', CE2: '3º Ano', CM1: '4º Ano', CM2: '5º Ano', '6ème': '6º Ano', '5ème': '7º Ano', '4ème': '8º Ano', '3ème': '9º Ano', Seconde: '10º Ano', Première: '11º Ano', Terminale: '12º Ano', Université: 'Universidade' },
  'ru-RU': { CP: '1 класс', CE1: '2 класс', CE2: '3 класс', CM1: '4 класс', CM2: '5 класс', '6ème': '6 класс', '5ème': '7 класс', '4ème': '8 класс', '3ème': '9 класс', Seconde: '10 класс', Première: '11 класс', Terminale: '12 класс (выпускной)', Université: 'Университет' },
  'ur-PK': { CP: 'پہلی جماعت', CE1: 'دوسری جماعت', CE2: 'تیسری جماعت', CM1: 'چوتھی جماعت', CM2: 'پانچویں جماعت', '6ème': 'چھٹی جماعت', '5ème': 'ساتویں جماعت', '4ème': 'آٹھویں جماعت', '3ème': 'نویں جماعت', Seconde: 'دسویں جماعت', Première: 'گیارہویں جماعت', Terminale: 'بارہویں جماعت', Université: 'یونیورسٹی' },
  'de-DE': { CP: '1. Klasse', CE1: '2. Klasse', CE2: '3. Klasse', CM1: '4. Klasse', CM2: '5. Klasse', '6ème': '6. Klasse', '5ème': '7. Klasse', '4ème': '8. Klasse', '3ème': '9. Klasse', Seconde: '10. Klasse', Première: '11. Klasse', Terminale: '12./13. Klasse', Université: 'Universität' },
  'ja-JP': { CP: '小学1年生', CE1: '小学2年生', CE2: '小学3年生', CM1: '小学4年生', CM2: '小学5年生', '6ème': '小学6年生', '5ème': '中学1年生', '4ème': '中学2年生', '3ème': '中学3年生', Seconde: '高校1年生', Première: '高校2年生', Terminale: '高校3年生', Université: '大学' },
  'it-IT': { CP: 'Prima elementare', CE1: 'Seconda elementare', CE2: 'Terza elementare', CM1: 'Quarta elementare', CM2: 'Quinta elementare', '6ème': 'Prima media', '5ème': 'Seconda media', '4ème': 'Terza media', '3ème': 'Prima superiore', Seconde: 'Seconda superiore', Première: 'Terza superiore', Terminale: 'Quarta superiore', Université: 'Università' },
  'ko-KR': { CP: '초등학교 1학년', CE1: '초등학교 2학년', CE2: '초등학교 3학년', CM1: '초등학교 4학년', CM2: '초등학교 5학년', '6ème': '초등학교 6학년', '5ème': '중학교 1학년', '4ème': '중학교 2학년', '3ème': '중학교 3학년', Seconde: '고등학교 1학년', Première: '고등학교 2학년', Terminale: '고등학교 3학년', Université: '대학교' },
  'id-ID': { CP: 'Kelas 1', CE1: 'Kelas 2', CE2: 'Kelas 3', CM1: 'Kelas 4', CM2: 'Kelas 5', '6ème': 'Kelas 6', '5ème': 'Kelas 7', '4ème': 'Kelas 8', '3ème': 'Kelas 9', Seconde: 'Kelas 10', Première: 'Kelas 11', Terminale: 'Kelas 12', Université: 'Universitas' },
};

function getGradeLabels(langCode) {
  if (GRADE_LABELS[langCode]) return GRADE_LABELS[langCode];
  const alias = I18N_FALLBACK_ALIAS[langCode];
  if (alias && GRADE_LABELS[alias]) return GRADE_LABELS[alias];
  return GRADE_LABELS['fr-FR'];
}

function translateGradeCode(code) {
  if (!code) return code;
  const labels = getGradeLabels(profLanguage.code);
  return labels[code] || code;
}

function applyGradeTranslations() {
  document.querySelectorAll('.grade-btn[data-grade]:not([data-grade=""])').forEach(btn => {
    const code = btn.dataset.grade;
    const emojiMatch = btn.textContent.match(/^\S+\s/);
    const emoji = emojiMatch ? emojiMatch[0] : '';
    btn.textContent = emoji + translateGradeCode(code);
  });
}
applyGradeTranslations();

document.querySelectorAll('.grade-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    grade = translateGradeCode(btn.dataset.grade);
    gradeScreen.style.display = 'none';
    subjectScreen.style.display = 'flex';
    subjectSearchOnboarding.value = '';
    renderTopicList(subjectResultsOnboarding, '', (t) => {
      applySubject(t);
      subjectScreen.style.display = 'none';
      mainApp.style.display = 'block';
      bubbleText.textContent = buildGreeting();
    });
  });
});

document.getElementById('backToGrade').addEventListener('click', () => {
  subjectScreen.style.display = 'none';
  gradeScreen.style.display = 'flex';
});

subjectSearchOnboarding.addEventListener('input', () => {
  renderTopicList(subjectResultsOnboarding, subjectSearchOnboarding.value, (t) => {
    applySubject(t);
    subjectScreen.style.display = 'none';
    mainApp.style.display = 'block';
    bubbleText.textContent = buildGreeting();
  });
});

document.getElementById('backToSubjectBtn').addEventListener('click', () => {
  if (recognition && listening) recognition.stop();
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  mainApp.style.display = 'none';
  subjectScreen.style.display = 'flex';
  subjectSearchOnboarding.value = '';
  renderTopicList(subjectResultsOnboarding, '', (t) => {
    applySubject(t);
    subjectScreen.style.display = 'none';
    mainApp.style.display = 'block';
    bubbleText.textContent = buildGreeting();
  });
});

// Matiere "Mes devoirs" : l'eleve ecrit la consigne de son devoir, le prof l'aide a le faire
const HOMEWORK_LABEL = 'Mes devoirs';
function isHomework() { return subject && subject.label === HOMEWORK_LABEL; }
let claudeHelp = true;

function buildGreeting() {
  if (isHomework()) return t('homeworkGreeting').replace('{name}', NAMES[gender]);
  const gradeSuffix = grade ? ` (${grade})` : '';
  return t('greetingTemplate')
    .replace('{name}', NAMES[gender])
    .replace('{subject}', `${subject.label}${gradeSuffix}`);
}

// ============ Selecteur de matiere (recherche parmi 300+ themes) ============
// Memoire commune : ce que la mini-IA sait du niveau moyen des eleves de cette classe dans cette matiere
const collectiveInfo = {};
function collectiveGroupKey(label) { return `${grade || 'Autre'}|${label}`; }
async function loadCollective(label) {
  try {
    const res = await fetch(`/api/brain/collective?grade=${encodeURIComponent(grade || 'Autre')}&subject=${encodeURIComponent(label)}`);
    const data = await res.json();
    if (!data.count) return;
    collectiveInfo[collectiveGroupKey(label)] = data;
    // Il faut au moins 5 eleves pour que la moyenne veuille dire quelque chose
    if (data.count >= 5) MiniIA.setPrior(miniIA, label, data.mean);
  } catch {}
}
function shareWithCollective(label) {
  const s = miniIA.subjects[label];
  if (!s || s.n < 3) return;
  fetch('/api/brain/collective', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ grade: grade || 'Autre', subject: label, theta: s.theta }),
  }).catch(() => {});
}

// Les dessins des matieres (faits avec ChatGPT), choisis d'apres l'emoji de la matiere
const MATIERE_IMG = { '📐': 1, '📏': 1, '📚': 2, '📖': 2, '⚡': 3, '🧪': 3, '🌿': 4, '🧬': 4, '🏰': 5, '⚔️': 5, '🗺️': 6, '🌍': 7, '⚖️': 8, '🇬🇧': 9, '🇪🇸': 10, '🇩🇪': 11, '🇮🇹': 12, '💻': 13, '🎨': 14, '🎵': 15, '⚽': 16,
  '✍️': 17, '🔢': 18, '🧮': 19, '½': 20, '📈': 21, '🔭': 22, '🌌': 23, '♻️': 24, '🪨': 25, '🌤️': 27, '📝': 29, '🔄': 30, '🎙️': 31, '🏛️': 32, '🦕': 33, '🏺': 34, '⚱️': 34, '🗽': 35, '🖥️': 36, '⚙️': 37,
  '🇵🇹': 38, '🇨🇳': 39, '🇯🇵': 40, '🇷🇺': 41, '🍳': 42, '🌱': 43, '🦖': 44, '🐘': 45, '🚀': 46, '🌊': 47, '🌋': 48, '🦋': 49, '🫀': 50, '🏥': 50, '🪄': 51, '🎲': 52, '💡': 53, '🎭': 54, '📷': 55, '🎬': 56, '🤖': 57 };
function iconeMatiere(topic, taille) {
  let n = MATIERE_IMG[topic.icon];
  if (topic.icon === '⚡' && !/physi/i.test(topic.label)) n = 0; // la mythologie garde son eclair
  if (topic.icon === '✍️' && /orth|spell/i.test(topic.label)) n = 28; // orthographe : le crayon avec la coche
  if (topic.icon === '🏛️' && !/latin/i.test(topic.label)) n = 8; // education civique : la balance
  if (/^(échecs|echecs|chess)$/i.test(topic.label)) return '<img src="echecs/piece-5.webp" alt="" width="' + taille + '" height="' + taille + '" style="object-fit:contain;vertical-align:middle">'; // les echecs : le cavalier
  return n ? '<img src="matieres/ma-' + n + '.webp" alt="' + topic.icon + '" width="' + taille + '" height="' + taille + '" style="object-fit:contain;vertical-align:middle">' : topic.icon;
}

function applySubject(topic) {
  photoActive = false;
  subject = { icon: topic.icon, label: topic.label };
  loadCollective(topic.label);
  subjectIcon.innerHTML = iconeMatiere(topic, 30);
  subjectLabel.textContent = topic.label;
}

function renderTopicList(container, query, onPick) {
  const trimmedQuery = query.trim();
  const q = trimmedQuery.toLowerCase();
  const translatedTopics = ALL_TOPICS.map(translateTopic);
  const matches = q
    ? translatedTopics.filter(topic => topic.label.toLowerCase().includes(q) || topic.subject.toLowerCase().includes(q))
    : translatedTopics;

  container.innerHTML = '';
  // Sans recherche on montre TOUTES les matieres (sinon Echecs, Cuisine, Dinosaures... etaient cachees)
  const limited = q ? matches.slice(0, 60) : matches;

  // Si l'eleve a tape un theme qui n'est pas dans la liste (ou meme un theme different
  // de ce qu'il a trouve), il peut quand meme travailler dessus avec un theme personnalise.
  if (trimmedQuery) {
    const customBtn = document.createElement('button');
    customBtn.className = 'subject-option subject-option-custom';
    const main = document.createElement('span');
    main.textContent = `${t('customTopicWorkOn')} "${trimmedQuery}"`;
    const sub = document.createElement('span');
    sub.className = 'opt-subject';
    sub.textContent = t('customTopicLabel');
    customBtn.appendChild(main);
    customBtn.appendChild(sub);
    // Avant d'accepter un theme personnalise, le site verifie qu'il sert a apprendre (pas de jeux video ni de youtubeurs)
    customBtn.addEventListener('click', async () => {
      customBtn.disabled = true;
      let ok = true;
      try {
        const res = await fetch('/api/topic-check', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ subject: trimmedQuery }) });
        ok = (await res.json()).ok !== false;
      } catch {}
      customBtn.disabled = false;
      if (ok) return onPick({ icon: '✨', subject: t('customTopicLabel'), label: trimmedQuery });
      sub.textContent = t('topicNotEducational');
      customBtn.classList.add('subject-option-refused');
    });
    container.appendChild(customBtn);
  }

  if (limited.length === 0) {
    if (!trimmedQuery) {
      const div = document.createElement('div');
      div.className = 'subject-no-results';
      div.textContent = t('noResults');
      container.appendChild(div);
    }
    return;
  }

  limited.forEach(topic => {
    const btn = document.createElement('button');
    btn.className = 'subject-option';
    btn.innerHTML = `<span>${iconeMatiere(topic, 24)} ${topic.label}</span><span class="opt-subject">${topic.subject}</span>`;
    btn.addEventListener('click', () => onPick(topic));
    container.appendChild(btn);
  });
}

changeSubjectBtn.addEventListener('click', () => {
  const willShow = subjectPicker.style.display === 'none';
  subjectPicker.style.display = willShow ? 'flex' : 'none';
  if (willShow) {
    subjectSearch.value = '';
    renderTopicList(subjectResults, '', (t) => {
      applySubject(t);
      subjectPicker.style.display = 'none';
    });
    subjectSearch.focus();
  }
});

subjectSearch.addEventListener('input', () => {
  renderTopicList(subjectResults, subjectSearch.value, (t) => {
    applySubject(t);
    subjectPicker.style.display = 'none';
  });
});

// ============ Onglets Voix / Ecrire / Questions ============
document.querySelectorAll('.mode-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.mode-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById('modeVoix').style.display = tab.dataset.mode === 'voix' ? 'block' : 'none';
    document.getElementById('modeEcrire').style.display = tab.dataset.mode === 'ecrire' ? 'block' : 'none';
    document.getElementById('modeQuestions').style.display = tab.dataset.mode === 'questions' ? 'block' : 'none';
  });
});

// ============ Mode "Le prof m'interroge" ============
// C'est le prof qui pose les questions une par une ; l'eleve repond a la voix ou par ecrit
let interroActive = false;
const interroBtn = document.getElementById('interroBtn');

function setInterroButton() {
  interroBtn.dataset.i18n = interroActive ? 'interroBtnStop' : 'interroBtnStart';
  interroBtn.textContent = t(interroBtn.dataset.i18n);
  interroBtn.classList.toggle('active', interroActive);
}

interroBtn.addEventListener('click', async () => {
  // Mon IA a la place de Claude : c'est elle qui interroge
  if (monIAPartout) {
    const answerTab = document.querySelector(`.mode-tab[data-mode="${recognition ? 'voix' : 'ecrire'}"]`);
    if (answerTab) answerTab.click();
    return askMonIA(monIAState.current ? 'stop' : 'interroge-moi');
  }
  if (!interroActive) {
    if (monIAActive) setMonIA(false);
    interroActive = true;
    setInterroButton();
    // Bascule sur l'onglet Voix (ou Ecrire si pas de micro) pour que l'eleve puisse repondre
    const answerTab = document.querySelector(`.mode-tab[data-mode="${recognition ? 'voix' : 'ecrire'}"]`);
    if (answerTab) answerTab.click();
    await askProf(t('interroStartMsg'));
  } else {
    await askProf(t('interroStopMsg'));
    interroActive = false;
    setInterroButton();
  }
});

// ============ Mon IA : le prof maison (public/mon-ia.js) ============
// Elle tourne dans le navigateur, sans Claude ni cle API : elle interroge l'eleve, corrige, donne
// des indices et explique les notions. Elle prend aussi le relais si Claude ne repond pas.
let monIAActive = false;
const monIAState = MonIA.newState();
const monIABtn = document.getElementById('monIABtn');

// Interrupteur MON_IA_PARTOUT (fichier .env du serveur) : si "oui", Mon IA remplace Claude partout.
// Eteint par defaut : tant qu'il n'est pas a "oui", le site marche avec Claude comme avant.
let monIAPartout = false;
fetch('/api/config').then((r) => r.json()).then((cfg) => {
  monIAPartout = !!(cfg && cfg.monIAPartout);
  claudeHelp = !(cfg && cfg.claudeHelp === false);
  if (monIAPartout) monIABtn.style.display = 'none'; // plus besoin du bouton : c'est toujours elle
}).catch(() => {});

function setMonIA(on) {
  monIAActive = on;
  monIABtn.dataset.i18n = on ? 'monIABtnStop' : 'monIABtnStart';
  monIABtn.textContent = t(monIABtn.dataset.i18n);
  monIABtn.classList.toggle('active', on);
  if (on && interroActive) { interroActive = false; setInterroButton(); }
}

async function askMonIA(eleveText) {
  setStatus('thinking', t('statusThinking'));
  suggestionChip.style.display = 'none';
  await new Promise((r) => setTimeout(r, 350)); // le temps de "reflechir", pour que ce soit naturel
  const r = MonIA.reply(eleveText, monIAState, { subject: subject.label, grade, brain: miniIA, MiniIA });
  saveBrain();
  // On garde la conversation (pour la fiche, la video, et Claude s'il reprend la main)
  if (eleveText) {
    history.push({ role: 'user', content: eleveText });
    history.push({ role: 'assistant', content: JSON.stringify({ reponse: r.reponse, tableau: r.tableau || null }) });
  }
  bubbleText.textContent = r.reponse;
  writeOnBoard(r.tableau);
  if (r.stop) setMonIA(false);
  if (r.askClaude) {
    speak(r.reponse);
    return askClaudeForMonIA(r.askClaude, r.again);
  }
  // Claude relit la reponse de Toto ; si elle peut etre meilleure, l'eleve recoit la version amelioree
  // Le prof parle tout de suite ; Claude verifie en meme temps et corrige apres si besoin
  const review = r.reviewable && r.notion ? reviewTotoAnswer(eleveText, r) : Promise.resolve(null);
  await speak(r.reponse);
  const better = await review;
  if (better) {
    bubbleText.textContent = '✏️ ' + better.text;
    if (better.tableau) writeOnBoard(better.tableau);
    await speak(better.text);
  }
  setStatus(null, t('statusWaiting'));
}

// Mon IA ne sait pas : elle demande au prof Claude, montre sa reponse et l'apprend pour la prochaine fois
// Envoie la reponse de Toto a Claude pour qu'il la relise (6 secondes maximum, sinon on garde celle de Toto)
async function reviewTotoAnswer(question, r) {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);
    const res = await fetch('/api/revue-toto', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ question, reponse: r.reponse, notion: r.notion, grade, subject: subject.label, history: history.slice(-8, -2) }),
      signal: controller.signal,
    });
    clearTimeout(timer);
    const data = await res.json();
    if (!data.notion) return null;
    MonIA.learn(data.notion);
    monIAState.lastNotion = data.notion;
    return { text: MonIA.explainLearned(data.notion), tableau: data.notion.tableau || null };
  } catch {
    return null;
  }
}

async function askClaudeForMonIA(question, again) {
  setStatus('thinking', t('statusThinking'));
  try {
    let data = null;
    for (let essaiClaude = 0; essaiClaude < 2 && !(data && data.notion); essaiClaude++) {
      if (essaiClaude) await new Promise((r) => setTimeout(r, 1500));
      try {
        const res = await fetch('/api/demande-claude', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ question, grade, subject: subject.label, again: Boolean(again), history: history.slice(-8, -2) }),
        });
        data = await res.json();
      } catch (e) { data = null; }
    }
    if (!data || data.error || !data.notion) throw new Error((data && data.error) || 'pas de reponse');
    const n = data.notion;
    if (data.appris) MonIA.learn(n);
    const texte = n.mots && n.mots.length ? MonIA.explainLearned(n) : n.texte;
    const merci = data.appris ? ' (Maintenant je le sais !)' : '';
    // La source n'est pas affichee aux eleves
    let site = '';
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    bubbleText.textContent = `🎓 ${texte}${merci}${site}`;
    writeOnBoard(n.tableau || null);
    history.push({ role: 'assistant', content: JSON.stringify({ reponse: texte, tableau: n.tableau || null }) });
    await speak(texte);
  } catch (err) {
    console.error(err);
    const msg = "Je ne sais pas encore répondre à ça, et le prof Claude n'est pas disponible pour le moment. Essaie avec d'autres mots, par exemple « c'est quoi une fraction ? ».";
    bubbleText.textContent = msg;
    await speak(msg);
  }
  setStatus(null, t('statusWaiting'));
}

monIABtn.addEventListener('click', async () => {
  if (!monIAActive) {
    setMonIA(true);
    const answerTab = document.querySelector(`.mode-tab[data-mode="${recognition ? 'voix' : 'ecrire'}"]`);
    if (answerTab) answerTab.click();
    monIAState.current = null; // repart sur une nouvelle interrogation
    await askMonIA('');
  } else {
    await askMonIA('stop');
    setMonIA(false);
  }
});

document.querySelectorAll('.question-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    showEleveLine(chip.textContent);
    askProf(chip.textContent);
  });
});

sendTextBtn.addEventListener('click', sendTextMessage);
textInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') sendTextMessage();
});

// ============ Photo d'exercice ============
// Apres une photo, les questions suivantes vont au prof Claude (Toto ne voit pas les photos)
let photoActive = false;
const photoInput = document.getElementById('photoInput');
document.getElementById('photoBtn').addEventListener('click', () => photoInput.click());

// On reduit la photo (1280 px maximum) pour qu'elle parte vite, meme depuis un telephone
function shrinkPhoto(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, 1280 / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(img.src);
      resolve(canvas.toDataURL('image/jpeg', 0.82).split(',')[1]);
    };
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });
}

photoInput.addEventListener('change', async () => {
  const file = photoInput.files && photoInput.files[0];
  photoInput.value = '';
  if (!file) return;
  stopProfSpeaking();
  showEleveLine(t('photoSent'));
  setStatus('thinking', t('photoReading'));
  bubbleText.textContent = t('photoReading');
  try {
    const image = await shrinkPhoto(file);
    const res = await fetch('/api/photo', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ image, mediaType: 'image/jpeg', grade, subject: subject.label, language: profLanguage.label, history: history.slice(-6) }),
    });
    const data = await res.json();
    if (data.error) {
      showError(data.error === 'photoNeedsClaude' ? t('photoNeedsClaude') : data.error);
      setStatus(null, t('statusWaiting'));
      return;
    }
    photoActive = true;
    history.push({ role: 'user', content: t('photoSent') });
    history.push({ role: 'assistant', content: JSON.stringify(data) });
    MiniIA.activity(miniIA, subject.label, 'question');
    saveBrain();
    bubbleText.textContent = data.reponse;
    writeOnBoard(data.tableau);
    await speak(data.reponse);
    setStatus(null, t('statusWaiting'));
  } catch (err) {
    console.error(err);
    showError(t('serverError'));
    setStatus(null, t('statusWaiting'));
  }
});

// ============ Mode nuit ============
const themeBtn = document.getElementById('themeBtn');
const languageOpenBtnForTheme = document.getElementById('languageOpenBtn');
function placeThemeButton() {
  themeBtn.textContent = document.documentElement.classList.contains('dark') ? '☀️' : '🌙';
  themeBtn.style.left = `${languageOpenBtnForTheme.offsetWidth + 22}px`;
}
themeBtn.addEventListener('click', () => {
  const dark = document.documentElement.classList.toggle('dark');
  try { localStorage.setItem('profAideIA.theme', dark ? 'nuit' : 'jour'); } catch {}
  placeThemeButton();
});
window.addEventListener('resize', placeThemeButton);
window.addEventListener('load', placeThemeButton);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(placeThemeButton);
setTimeout(placeThemeButton, 0);

function sendTextMessage() {
  const text = textInput.value.trim();
  if (!text) return;
  showEleveLine(text);
  textInput.value = '';
  askProf(text);
}

// ============ Boutons decoratifs ============
document.querySelectorAll('.extra-btn[data-soon]').forEach(btn => {
  btn.addEventListener('click', () => showError('Bientôt disponible !'));
});

// ============ Tableau (canvas) ============
function clearBoard() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  boardPlaceholder.style.display = 'flex';
}
clearBoard();

document.getElementById('clearBoardBtn').addEventListener('click', clearBoard);

document.getElementById('eraserBtn').addEventListener('click', () => {
  erasing = !erasing;
  document.getElementById('eraserBtn').classList.toggle('active', erasing);
});

document.querySelectorAll('.color-dot').forEach(dot => {
  dot.addEventListener('click', () => {
    boardColor = dot.dataset.color;
    erasing = false;
    document.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
    dot.classList.add('active');
  });
});

let drawing = false;
let lastX = 0, lastY = 0;

function getPos(e) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  const clientX = e.touches ? e.touches[0].clientX : e.clientX;
  const clientY = e.touches ? e.touches[0].clientY : e.clientY;
  return { x: (clientX - rect.left) * scaleX, y: (clientY - rect.top) * scaleY };
}

function startDraw(e) {
  drawing = true;
  boardPlaceholder.style.display = 'none';
  const pos = getPos(e);
  lastX = pos.x;
  lastY = pos.y;
}

function moveDraw(e) {
  if (!drawing) return;
  e.preventDefault();
  const pos = getPos(e);
  ctx.strokeStyle = erasing ? '#fdf8e8' : boardColor;
  ctx.lineWidth = erasing ? 22 : 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(lastX, lastY);
  ctx.lineTo(pos.x, pos.y);
  ctx.stroke();
  lastX = pos.x;
  lastY = pos.y;
}

function endDraw() { drawing = false; }

canvas.addEventListener('mousedown', startDraw);
canvas.addEventListener('mousemove', moveDraw);
window.addEventListener('mouseup', endDraw);
canvas.addEventListener('touchstart', startDraw);
canvas.addEventListener('touchmove', moveDraw);
canvas.addEventListener('touchend', endDraw);

function writeOnBoard(text) {
  if (!text) return;
  boardPlaceholder.style.display = 'none';
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = boardColor;
  ctx.font = '24px "Comic Sans MS", "Segoe UI", cursive';
  ctx.textBaseline = 'top';

  const maxWidth = canvas.width - 40;
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);

  let i = 0;
  let charIndex = 0;
  const lineHeight = 34;
  const startY = 30;

  function drawStep() {
    if (i >= lines.length) return;
    const current = lines[i];
    charIndex++;
    ctx.clearRect(20, startY + i * lineHeight, maxWidth, lineHeight);
    ctx.fillText(current.slice(0, charIndex), 20, startY + i * lineHeight);
    if (charIndex >= current.length) {
      i++;
      charIndex = 0;
    }
    if (i < lines.length) setTimeout(drawStep, 35);
  }
  drawStep();
}

// ============ Zone de conversation (bulle unique) ============
function showEleveLine(text) {
  eleveLine.textContent = text;
  eleveLine.style.display = 'block';
  errorBanner.style.display = 'none';
}

function showError(text) {
  errorBanner.textContent = text;
  errorBanner.style.display = 'block';
}

// ============ Voix ============
// Prenoms des voix (dont les voix naturelles d'Edge) dans les 15 langues du site
const FEMALE_NAME_HINTS = ['julie', 'hortense', 'denise', 'eloise', 'vivienne', 'amelie', 'audrey', 'celine', 'jenny', 'aria', 'ava', 'emma', 'michelle', 'samantha', 'zira',
  'elvira', 'helena', 'katja', 'amala', 'hedda', 'elsa', 'isabella', 'nanami', 'haruka', 'sunhi', 'heami', 'xiaoxiao', 'xiaoyi', 'huihui', 'raquel', 'fernanda',
  'svetlana', 'irina', 'zariyah', 'swara', 'kalpana', 'nabanita', 'uzma', 'gadis', 'female', 'femme'];
const MALE_NAME_HINTS = ['paul', 'guillaume', 'thomas', 'nicolas', 'henri', 'remy', 'jerome', 'guy', 'andrew', 'brian', 'christopher', 'eric', 'david', 'mark',
  'alvaro', 'pablo', 'conrad', 'stefan', 'diego', 'cosimo', 'keita', 'ichiro', 'injoon', 'yunxi', 'yunyang', 'kangkang', 'duarte', 'dmitry', 'pavel',
  'hamed', 'madhur', 'hemant', 'pradeep', 'asad', 'ardi', 'male', 'homme'];
// Les voix "Online (Natural)"/"Neural" (disponibles surtout dans Microsoft Edge) sonnent bien plus
// humaines que les vieilles voix locales (ex: Microsoft Hortense/Paul, assez mécaniques). On les
// prefere des qu'elles existent.
const NATURAL_NAME_HINTS = ['natural', 'online', 'neural'];

// 'female' contient 'male' : on verifie les mots entiers pour ne pas confondre
function voiceMatches(voice, hints) {
  const words = voice.name.toLowerCase().split(/[^a-z]+/);
  return hints.some(h => words.includes(h));
}

function pickVoice(g) {
  const langPrefix = profLanguage.code.split('-')[0];
  const voices = speechSynthesis.getVoices().filter(v => v.lang && v.lang.startsWith(langPrefix));
  if (voices.length === 0) return null;
  const hints = g === 'homme' ? MALE_NAME_HINTS : FEMALE_NAME_HINTS;
  const isNatural = (v) => NATURAL_NAME_HINTS.some(h => v.name.toLowerCase().includes(h));

  // 1. Voix naturelle qui correspond au genre choisi
  const naturalGendered = voices.find(v => isNatural(v) && voiceMatches(v, hints));
  if (naturalGendered) return naturalGendered;
  // 2. N'importe quelle voix naturelle
  const natural = voices.find(isNatural);
  if (natural) return natural;
  // 3. Voix Google (Chrome), plus agreables que les vieilles voix locales
  const google = voices.find(v => v.name.toLowerCase().includes('google'));
  if (google) return google;
  // 4. Voix locale qui correspond au genre choisi
  const gendered = voices.find(v => voiceMatches(v, hints));
  if (gendered) return gendered;
  // 5. Repli : la premiere voix disponible dans la langue
  return voices[0];
}

function setStatus(state, label) {
  statusDot.className = 'status-dot' + (state ? ' ' + state : '');
  statusText.textContent = label;
}

// Arrete la voix du prof (et le micro s'il ecoutait) : a appeler des qu'on quitte le chat pour
// une autre page (quiz, video, fiche, ecole...), sinon il continue a parler par-dessus.
function stopProfSpeaking() {
  if (recognition && listening) recognition.stop();
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  avatarEl.classList.remove('talking');
}

// Les symboles markdown/ponctuation en rafale (ex: "**", "...", "--") font buter les vieilles voix
// locales sur des mots bizarres ou des pauses trop longues : on nettoie avant de parler.
function cleanSpeechText(text) {
  return text
    .replace(/[*_#>`~]/g, '')
    .replace(/\.{2,}/g, ',')
    .replace(/\s+/g, ' ')
    .trim();
}

// Une seule longue utterance sonne monotone d'un bout a l'autre. En decoupant phrase par phrase et
// en variant tres legerement la hauteur de l'une a l'autre (comme une vraie intonation), avec une
// courte pause entre chaque, le rendu est nettement moins mécanique sur les vieilles voix locales.
function splitIntoSentences(text) {
  const parts = text.match(/[^.!?]+[.!?]*/g) || [text];
  return parts.map(s => s.trim()).filter(Boolean);
}

function speakSentence(sentence, voice, isNaturalVoice, pitch) {
  return new Promise((resolve) => {
    const utter = new SpeechSynthesisUtterance(sentence);
    utter.lang = profLanguage.code;
    if (voice) utter.voice = voice;
    utter.rate = isNaturalVoice ? 1 : 0.92;
    utter.pitch = pitch;
    utter.onend = () => resolve();
    utter.onerror = () => resolve();
    speechSynthesis.speak(utter);
  });
}

async function speak(text) {
  if (!('speechSynthesis' in window) || !text) return;

  const cleaned = cleanSpeechText(text);
  const sentences = splitIntoSentences(cleaned);
  if (sentences.length === 0) return;

  const voice = pickVoice(gender);
  const isNaturalVoice = voice && NATURAL_NAME_HINTS.some(h => voice.name.toLowerCase().includes(h));

  avatarEl.classList.add('talking');
  setStatus('talking', t('statusTalking'));

  for (let i = 0; i < sentences.length; i++) {
    // Legere variation de hauteur d'une phrase a l'autre, seulement pour les voix locales
    // (les voix naturelles gerent deja tres bien leur propre intonation).
    const pitch = isNaturalVoice ? 1 : 1 + (i % 2 === 0 ? -0.02 : 0.03);
    await speakSentence(sentences[i], voice, isNaturalVoice, pitch);
    if (i < sentences.length - 1) {
      await new Promise(r => setTimeout(r, isNaturalVoice ? 60 : 150));
    }
  }

  avatarEl.classList.remove('talking');
}

// Affiche un bouton suggerant a l'eleve d'aller regarder une video, lire la fiche ou faire le quiz,
// quand le prof juge que c'est pertinent pour la notion en cours.
const SUGGESTION_ACTIONS = {
  video: { labelKey: 'suggestVideo', open: openVideo },
  fiche: { labelKey: 'suggestFiche', open: openFiche },
  quiz: { labelKey: 'suggestQuiz', open: openQuiz },
};

function showSuggestion(kind) {
  const action = SUGGESTION_ACTIONS[kind];
  if (!action) {
    suggestionChip.style.display = 'none';
    return;
  }
  suggestionChip.textContent = t(action.labelKey);
  suggestionChip.style.display = 'flex';
  suggestionChip.onclick = action.open;
}

// ============ Appel au serveur (Claude) ============
async function askProf(eleveText) {
  // Pour les devoirs, c'est Claude qui aide (Toto ne sait pas lire une consigne), sauf en mode "Toto seul"
  if ((monIAActive || monIAPartout) && !((isHomework() || photoActive) && claudeHelp)) return askMonIA(eleveText);
  history.push({ role: 'user', content: eleveText });
  setStatus('thinking', t('statusThinking'));
  suggestionChip.style.display = 'none';

  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ messages: history, grade, subject: subject.label, language: profLanguage.label, profile: MiniIA.profile(miniIA, subject.label), interro: interroActive, devoirs: isHomework() || photoActive }),
    });
    const data = await res.json();

    if (data.error) {
      // Claude ne peut pas repondre (pas de cle, limite du jour...) : Mon IA prend le relais
      history.pop();
      showError(`${data.error} ${t('monIARelay')}`);
      setMonIA(true);
      monIAState.current = null;
      return askMonIA(eleveText);
    }

    history.push({ role: 'assistant', content: JSON.stringify(data) });
    MiniIA.activity(miniIA, subject.label, 'question');
    saveBrain();

    bubbleText.textContent = data.reponse;
    writeOnBoard(data.tableau);
    showSuggestion(data.suggestion);
    await speak(data.reponse);
    setStatus(null, t('statusWaiting'));
  } catch (err) {
    console.error(err);
    // Pas de serveur ou pas d'internet : Mon IA marche quand meme, elle prend le relais
    if (history.length && history[history.length - 1].role === 'user') {
      history.pop();
      showError(`${t('serverError')} ${t('monIARelay')}`);
      setMonIA(true);
      monIAState.current = null;
      return askMonIA(eleveText);
    }
    showError('Impossible de contacter le serveur.');
    setStatus(null, t('statusWaiting'));
  }
}

// ============ Reconnaissance vocale ============
const SpeechRecognitionImpl = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;

if (SpeechRecognitionImpl) {
  recognition = new SpeechRecognitionImpl();
  recognition.lang = profLanguage.code;
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => {
    listening = true;
    micBtn.classList.add('listening');
    setStatus('listening', t('statusListening'));
  };

  recognition.onresult = (event) => {
    const texte = event.results[0][0].transcript;
    showEleveLine(texte);
    askProf(texte);
  };

  recognition.onerror = (event) => {
    setStatus(null, t('micErrorPrefix') + " " + event.error);
  };

  recognition.onend = () => {
    listening = false;
    micBtn.classList.remove('listening');
  };
} else {
  micBtn.disabled = true;
  setStatus(null, t('micNotSupported'));
}

micBtn.addEventListener('click', () => {
  if (!recognition || listening) return;
  try {
    recognition.lang = profLanguage.code;
    recognition.start();
  } catch (e) {
    console.error(e);
  }
});

// ============ Quiz (3 modes : QCM classique, evaluation complete, reponses ecrites) ============
const QUIZ_TIME_PER_QUESTION = 20;

// Difficulte adaptative : la mini-IA de progression (brain.js) apprend le niveau de l'eleve dans
// chaque matiere a chaque reponse, et choisit la difficulte du prochain quiz. Sans compte, ce
// qu'elle sait reste dans le navigateur ; avec un compte, elle est sauvegardee avec les etoiles.
let quizDifficulty = 'normal';
// Petit test de niveau propose a la creation du compte (5 questions, pour que la mini-IA connaisse l'eleve)
let placementTest = false;
document.getElementById('placementYesBtn').addEventListener('click', () => {
  document.getElementById('placementBox').style.display = 'none';
  if (!grade && villeAccount && villeAccount.grade && villeAccount.grade !== 'Autre') grade = villeAccount.grade;
  placementTest = true;
  closeAccountScreen();
  openQuiz('qcm');
});
document.getElementById('placementNoBtn').addEventListener('click', () => {
  document.getElementById('placementBox').style.display = 'none';
});
const QUIZ_LEVEL_LABELS = { facile: 'Facile', normal: 'Normal', difficile: 'Difficile' };
const BRAIN_STORAGE_KEY = 'profAideIA.miniIA';

function loadGuestBrain() {
  try { return JSON.parse(localStorage.getItem(BRAIN_STORAGE_KEY)); } catch { return null; }
}
let miniIA = MiniIA.create(loadGuestBrain());

function saveBrain() {
  // Nouveaux badges gagnes ? On felicite l'eleve
  const freshBadges = MiniIA.checkBadges(miniIA);
  if (freshBadges.length) showBadgeToast(freshBadges);
  if (!villeAccount) {
    try { localStorage.setItem(BRAIN_STORAGE_KEY, JSON.stringify(miniIA)); } catch {}
    return;
  }
  fetch('/api/account/brain', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ name: villeAccount.name, code: villeAccount.code, brain: miniIA }),
  }).catch(() => {});
}

// En QCM on peut trouver au hasard (1 chance sur 4), a l'ecrit non
function brainGuess(type) { return type === 'ecrit' ? 0 : 0.25; }

function learnFromAnswer(index, correct, type) {
  MiniIA.record(miniIA, subject.label, { level: quizDifficulty, index, total: quizQuestions.length, guess: brainGuess(type) }, correct);
}

function renderBrainNote() {
  const pct = MiniIA.mastery(miniIA, subject.label);
  const cheer = MiniIA.encouragement(miniIA, subject.label);
  let text = (cheer ? t(cheer) + ' ' : '') + (pct === null
    ? t('brainLearning').replace('{subject}', subject.label)
    : t('brainLevel').replace('{subject}', subject.label).replace('{pct}', pct));
  const weak = MiniIA.weakest(miniIA);
  if (weak && weak !== subject.label && MiniIA.mastery(miniIA, weak) < 60) text += ' ' + t('brainAdvice').replace('{subject}', weak);
  quizBrainNote.textContent = text;
}

// ---------- Badges ----------
function badgeLabel(id) {
  const badge = MiniIA.BADGES.find((b) => b.id === id);
  return `${badge ? badge.emoji : '🏅'} ${t('badge_' + id.replace(/-/g, '_'))}`;
}
let badgeToastTimer = null;
function showBadgeToast(ids) {
  const toast = document.getElementById('badgeToast');
  toast.textContent = `${t('badgeNew')} ${ids.map(badgeLabel).join(' · ')}`;
  toast.style.display = 'block';
  clearTimeout(badgeToastTimer);
  badgeToastTimer = setTimeout(() => { toast.style.display = 'none'; }, 5000);
}
function renderBadges() {
  const box = document.getElementById('accountBadges');
  box.innerHTML = '';
  const title = document.createElement('p');
  title.className = 'account-brain-title';
  const earned = miniIA.badges || [];
  title.textContent = `${t('badgesTitle')} (${earned.length}/${MiniIA.BADGES.length})`;
  box.appendChild(title);
  const grid = document.createElement('div');
  grid.className = 'badge-grid';
  for (const badge of MiniIA.BADGES) {
    const item = document.createElement('span');
    item.className = 'badge-item' + (earned.includes(badge.id) ? ' earned' : '');
    item.textContent = badgeLabel(badge.id);
    grid.appendChild(item);
  }
  box.appendChild(grid);
}

function renderAccountBrain() {
  const list = MiniIA.summary(miniIA);
  accountBrain.innerHTML = '';
  const title = document.createElement('p');
  title.className = 'account-brain-title';
  title.textContent = t('brainAccountTitle');
  accountBrain.appendChild(title);
  const { videos, questions } = MiniIA.totals(miniIA);
  if (videos || questions) {
    const seen = document.createElement('p');
    seen.className = 'account-text account-brain-seen';
    seen.textContent = t('brainSeen').replace('{videos}', videos).replace('{questions}', questions);
    accountBrain.appendChild(seen);
  }
  if (!list.length) {
    const empty = document.createElement('p');
    empty.className = 'account-text';
    empty.textContent = t('brainNoData');
    accountBrain.appendChild(empty);
    return;
  }
  list.slice(0, 8).forEach(({ name, mastery }) => {
    const row = document.createElement('div');
    row.className = 'account-brain-row';
    row.innerHTML = '<span></span><div class="account-brain-bar"><div></div></div><b></b>';
    row.children[0].textContent = name;
    row.querySelector('.account-brain-bar div').style.width = mastery + '%';
    row.children[2].textContent = mastery + ' %';
    accountBrain.appendChild(row);
  });
}

let quizQuestions = [];
let quizIndex = 0;
let quizScore = 0;
let quizCorrectCount = 0;
let quizTimeLeft = QUIZ_TIME_PER_QUESTION;
let quizTimerHandle = null;
let quizAnswered = false;
let quizMode = 'qcm'; // 'qcm' | 'evaluation' | 'ecrit'
let quizEvalSelections = [];
let quizEvalTitle = '';

function quizPointsPerCorrect(elaborated) {
  if (quizMode === 'qcm') return 25;
  if (quizMode === 'evaluation') return 30;
  return elaborated ? 50 : 25; // ecrit : phrase complete = 50, juste la reponse brute = 25
}

// Compare deux textes en tolerant les petites fautes de frappe/orthographe (accents, casse,
// ponctuation, et une distance d'edition proportionnelle a la longueur du mot).
function normalizeAnswerText(str) {
  return (str || '')
    .toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}
function levenshtein(a, b) {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      dp[i][j] = a[i - 1] === b[j - 1]
        ? dp[i - 1][j - 1]
        : 1 + Math.min(dp[i - 1][j - 1], dp[i - 1][j], dp[i][j - 1]);
    }
  }
  return dp[a.length][b.length];
}
function fuzzyAnswerMatch(userAnswer, expected) {
  const a = normalizeAnswerText(userAnswer);
  const b = normalizeAnswerText(expected);
  if (!a || !b) return false;
  if (a === b) return true;

  // La bonne reponse peut etre noyee dans une phrase complete (ex: "ca fait 10" contient "10") :
  // on cherche la sequence de mots attendue a l'interieur de ce que l'eleve a ecrit.
  const aWords = a.split(' ');
  const bWords = b.split(' ');
  for (let i = 0; i <= aWords.length - bWords.length; i++) {
    if (aWords.slice(i, i + bWords.length).join(' ') === bWords.join(' ')) return true;
  }

  // Sinon, tolerance aux fautes de frappe si l'eleve a tape juste la reponse (avec une petite erreur)
  const dist = levenshtein(a, b);
  const tolerance = Math.max(1, Math.floor(b.length * 0.25));
  return dist <= tolerance;
}

// Vrai si l'eleve a redige une phrase complete (pas juste le mot/chiffre attendu tout seul)
function answerIsElaborated(userAnswer, expected) {
  const userWords = normalizeAnswerText(userAnswer).split(' ').filter(Boolean);
  const expectedWords = normalizeAnswerText(expected).split(' ').filter(Boolean);
  return userWords.length >= expectedWords.length + 2;
}

function openQuiz(mode) {
  stopProfSpeaking();
  quizMode = mode || 'qcm';
  quizDifficulty = MiniIA.chooseLevel(miniIA, subject.label, brainGuess(quizMode));
  quizScreen.style.display = 'flex';
  quizBadge.textContent = `🎓 ${subject.icon} ${subject.label} · ${QUIZ_LEVEL_LABELS[quizDifficulty]}`;
  quizResult.style.display = 'none';
  quizBody.style.display = 'none';
  quizEvalBody.style.display = 'none';
  quizLoading.style.display = 'block';
  quizLoading.textContent = t('quizLoading');

  quizScore = 0;
  quizCorrectCount = 0;
  quizIndex = 0;
  updateQuizScore();

  loadQuiz();
}

function closeQuiz() {
  placementTest = false;
  stopQuizTimer();
  quizScreen.style.display = 'none';
}

async function loadQuiz() {
  try {
    // Mon IA a la place de Claude : elle fabrique le quiz elle-meme, sans serveur
    const data = monIAPartout
      ? MonIA.makeQuiz(subject.label, quizMode, quizDifficulty, grade, monIAState.lastNotion ? monIAState.lastNotion.quiz : null)
      : await (await fetch('/api/quiz', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ grade, subject: subject.label, difficulty: quizDifficulty, language: profLanguage.label, mode: quizMode, history, profile: MiniIA.profile(miniIA, subject.label) }),
      })).json();

    if (data.error || !Array.isArray(data.questions) || data.questions.length === 0) {
      quizLoading.textContent = data.error || "Impossible de générer le quiz pour le moment.";
      return;
    }

    quizQuestions = data.questions;
    // Petit test de niveau : seulement 5 questions
    if (placementTest) quizQuestions = quizQuestions.slice(0, 5);
    quizIndex = 0;
    quizLoading.style.display = 'none';

    if (quizMode === 'evaluation') {
      quizEvalTitle = data.titre || '';
      renderEvalPage();
    } else {
      quizBody.style.display = 'flex';
      showQuizQuestion();
    }
  } catch (err) {
    console.error(err);
    quizLoading.textContent = 'Impossible de contacter le serveur.';
  }
}

function updateQuizScore() {
  quizScoreEl.textContent = String(quizScore).padStart(4, '0');
}

function showQuizQuestion() {
  const q = quizQuestions[quizIndex];
  quizAnswered = false;
  quizQNumber.textContent = `Question ${quizIndex + 1} / ${quizQuestions.length}`;
  quizQText.textContent = q.question;

  if (quizMode === 'ecrit') {
    quizOptions.style.display = 'none';
    quizWritten.style.display = 'flex';
    quizWrittenInput.value = '';
    quizWrittenInput.disabled = false;
    quizWrittenInput.classList.remove('correct', 'wrong');
    quizWrittenValidateBtn.style.display = 'inline-block';
  } else {
    quizWritten.style.display = 'none';
    quizOptions.style.display = 'grid';
    quizOptionsEls.forEach((btn, i) => {
      btn.querySelector('.quiz-option-text').textContent = q.options[i] ?? '';
      btn.classList.remove('correct', 'wrong');
      btn.disabled = false;
    });
  }

  quizExplanation.style.display = 'none';
  quizNextBtn.style.display = 'none';

  startQuizTimer();
}

function startQuizTimer() {
  stopQuizTimer();
  quizTimeLeft = QUIZ_TIME_PER_QUESTION;
  quizTimerEl.textContent = quizTimeLeft;
  quizTimerEl.classList.remove('urgent');

  quizTimerHandle = setInterval(() => {
    quizTimeLeft--;
    quizTimerEl.textContent = quizTimeLeft;
    if (quizTimeLeft <= 5) quizTimerEl.classList.add('urgent');
    if (quizTimeLeft <= 0) {
      stopQuizTimer();
      if (quizMode === 'ecrit') revealWrittenAnswer();
      else revealQuizAnswer(-1);
    }
  }, 1000);
}

function stopQuizTimer() {
  if (quizTimerHandle) {
    clearInterval(quizTimerHandle);
    quizTimerHandle = null;
  }
}

function revealQuizAnswer(chosenIdx) {
  if (quizAnswered) return;
  quizAnswered = true;
  stopQuizTimer();

  const q = quizQuestions[quizIndex];
  quizOptionsEls.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.correctIndex) btn.classList.add('correct');
    else if (i === chosenIdx) btn.classList.add('wrong');
  });
  learnFromAnswer(quizIndex, chosenIdx === q.correctIndex, 'qcm');

  if (chosenIdx === q.correctIndex) {
    const points = quizPointsPerCorrect();
    quizScore += points;
    quizCorrectCount++;
    addStars(points);
    updateQuizScore();
  }

  quizExplanation.textContent = q.explanation || '';
  quizExplanation.style.display = 'block';
  quizNextBtn.style.display = 'inline-block';
  quizNextBtn.textContent = quizIndex < quizQuestions.length - 1 ? 'Suivant →' : 'Voir mon score →';
}

// Bonne reponse ecrite ? (les quiz de Mon IA donnent aussi la liste des formes acceptees : "3 sur 4", "trois quarts"...)
function writtenAnswerOk(value, q) {
  if (fuzzyAnswerMatch(value, q.answer)) return true;
  return Array.isArray(q.accept) && MonIA.check(value, { answers: q.accept }) !== null;
}

function revealWrittenAnswer() {
  if (quizAnswered) return;
  quizAnswered = true;
  stopQuizTimer();

  const q = quizQuestions[quizIndex];
  const correct = writtenAnswerOk(quizWrittenInput.value, q);
  learnFromAnswer(quizIndex, correct, 'ecrit');
  quizWrittenInput.disabled = true;
  quizWrittenInput.classList.add(correct ? 'correct' : 'wrong');
  quizWrittenValidateBtn.style.display = 'none';

  if (correct) {
    const points = quizPointsPerCorrect(answerIsElaborated(quizWrittenInput.value, q.answer));
    quizScore += points;
    quizCorrectCount++;
    addStars(points);
    updateQuizScore();
  }

  quizExplanation.textContent = `${correct ? '' : `✅ ${q.answer} — `}${q.explanation || ''}`;
  quizExplanation.style.display = 'block';
  quizNextBtn.style.display = 'inline-block';
  quizNextBtn.textContent = quizIndex < quizQuestions.length - 1 ? 'Suivant →' : 'Voir mon score →';
}

quizOptionsEls.forEach((btn) => {
  btn.addEventListener('click', () => revealQuizAnswer(Number(btn.dataset.idx)));
});
quizWrittenValidateBtn.addEventListener('click', revealWrittenAnswer);
quizWrittenInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') revealWrittenAnswer();
});

quizNextBtn.addEventListener('click', () => {
  quizIndex++;
  if (quizIndex >= quizQuestions.length) {
    showQuizResult();
  } else {
    showQuizQuestion();
  }
});

// --- Mode evaluation : toutes les questions affichees en une seule page, groupees par exercice ---
function renderEvalPage() {
  quizEvalSelections = quizQuestions.map(() => null);
  quizEvalList.innerHTML = '';

  if (quizEvalTitle) {
    const titleEl = document.createElement('div');
    titleEl.className = 'quiz-eval-title';
    titleEl.textContent = quizEvalTitle;
    quizEvalList.appendChild(titleEl);
  }

  let lastExercice = null;
  quizQuestions.forEach((q, qi) => {
    if (q.exercice && q.exercice !== lastExercice) {
      lastExercice = q.exercice;
      const header = document.createElement('div');
      header.className = 'quiz-eval-exercice';
      header.innerHTML = `<div class="quiz-eval-exercice-title">${q.exercice}</div>${
        q.consigne ? `<div class="quiz-eval-exercice-consigne">${q.consigne}</div>` : ''
      }`;
      quizEvalList.appendChild(header);
    }

    const item = document.createElement('div');
    item.className = 'quiz-eval-item';
    if (q.type === 'ecrit') {
      item.innerHTML = `
        <div class="quiz-eval-question">${qi + 1}. ${q.question}</div>
        <input type="text" class="quiz-written-input quiz-eval-written" data-q="${qi}" data-i18n-placeholder="quizWrittenPlaceholder" placeholder="${t('quizWrittenPlaceholder')}">
      `;
    } else {
      const optionsHtml = q.options.map((opt, oi) =>
        `<button class="quiz-eval-option" data-q="${qi}" data-o="${oi}">${opt}</button>`
      ).join('');
      item.innerHTML = `
        <div class="quiz-eval-question">${qi + 1}. ${q.question}</div>
        <div class="quiz-eval-options">${optionsHtml}</div>
      `;
    }
    quizEvalList.appendChild(item);
  });
  quizEvalList.querySelectorAll('.quiz-eval-option').forEach(btn => {
    btn.addEventListener('click', () => {
      if (quizEvalValidateBtn.disabled) return;
      const qi = Number(btn.dataset.q);
      quizEvalSelections[qi] = Number(btn.dataset.o);
      quizEvalList.querySelectorAll(`.quiz-eval-option[data-q="${qi}"]`).forEach(b => {
        b.classList.toggle('selected', Number(b.dataset.o) === quizEvalSelections[qi]);
      });
    });
  });
  quizEvalValidateBtn.disabled = false;
  quizEvalValidateBtn.textContent = t('quizValidateAllBtn');
  quizEvalBody.style.display = 'flex';
}

quizEvalValidateBtn.addEventListener('click', () => {
  quizEvalValidateBtn.disabled = true;
  const points = quizPointsPerCorrect();
  quizQuestions.forEach((q, qi) => {
    if (q.type === 'ecrit') {
      const input = quizEvalList.querySelector(`.quiz-eval-written[data-q="${qi}"]`);
      const correct = writtenAnswerOk(input.value, q);
      learnFromAnswer(qi, correct, 'ecrit');
      input.disabled = true;
      input.classList.add(correct ? 'correct' : 'wrong');
      if (!correct) {
        const hint = document.createElement('div');
        hint.className = 'quiz-eval-written-answer';
        hint.textContent = `✅ ${q.answer}`;
        input.insertAdjacentElement('afterend', hint);
      }
      if (correct) { quizScore += points; quizCorrectCount++; }
    } else {
      const chosen = quizEvalSelections[qi];
      learnFromAnswer(qi, chosen === q.correctIndex, 'qcm');
      if (chosen === q.correctIndex) { quizScore += points; quizCorrectCount++; }
      quizEvalList.querySelectorAll(`.quiz-eval-option[data-q="${qi}"]`).forEach(b => {
        const oi = Number(b.dataset.o);
        b.classList.remove('selected');
        if (oi === q.correctIndex) b.classList.add('correct');
        else if (oi === chosen) b.classList.add('wrong');
      });
    }
  });
  addStars(quizCorrectCount * points);
  updateQuizScore();
  setTimeout(showQuizResult, 900);
});

function showQuizResult() {
  quizBody.style.display = 'none';
  quizEvalBody.style.display = 'none';
  quizResult.style.display = 'block';

  const total = quizQuestions.length;
  // La mini-IA vient d'apprendre de chaque reponse : elle choisit le niveau du prochain quiz
  MiniIA.endQuiz(miniIA, subject.label, quizCorrectCount, total);
  shareWithCollective(subject.label);
  const levels = MiniIA.LEVELS;
  const nextDifficulty = MiniIA.chooseLevel(miniIA, subject.label, brainGuess(quizMode));
  let difficultyNote = t('quizDifficultySame');
  if (levels.indexOf(nextDifficulty) < levels.indexOf(quizDifficulty)) difficultyNote = t('quizDifficultyEasier');
  else if (levels.indexOf(nextDifficulty) > levels.indexOf(quizDifficulty)) difficultyNote = t('quizDifficultyHarder');
  saveBrain();
  renderBrainNote();
  placementTest = false;

  quizResultScore.textContent = t('quizResultTemplate')
    .replace('{score}', String(quizScore).padStart(4, '0'))
    .replace('{correct}', quizCorrectCount)
    .replace('{total}', total)
    .replace('{note}', difficultyNote);
}

launchQuizBtn.addEventListener('click', () => openQuiz('qcm'));
launchEvalBtn.addEventListener('click', () => openQuiz('evaluation'));
launchEcritBtn.addEventListener('click', () => openQuiz('ecrit'));
quizCloseBtn.addEventListener('click', closeQuiz);
quizBackBtn.addEventListener('click', closeQuiz);
quizRestartBtn.addEventListener('click', () => openQuiz(quizMode));

// ============ Video (recherche YouTube integree) ============
// L'API IFrame de YouTube (pas juste un src d'iframe classique) permet d'ecouter le vrai etat de
// lecture (onStateChange -> ENDED) : c'est la seule facon fiable de savoir que l'eleve a regarde
// la video jusqu'au bout, plutot que de deviner ou de faire confiance a un simple minuteur.
let ytApiLoadingPromise = null;
function loadYouTubeIframeApi() {
  if (window.YT && window.YT.Player) return Promise.resolve();
  if (ytApiLoadingPromise) return ytApiLoadingPromise;
  ytApiLoadingPromise = new Promise((resolve) => {
    const previousCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (previousCallback) previousCallback();
      resolve();
    };
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(tag);
  });
  return ytApiLoadingPromise;
}

let ytPlayer = null;
let videoWatchedRewardGiven = false;

function showVideoRewardBanner() {
  videoRewardBanner.textContent = t('videoWatchedReward').replace('{n}', 500);
  videoRewardBanner.style.display = 'block';
}

// Empeche de gagner les etoiles en avancant simplement la barre de lecture jusqu'a la fin :
// on verifie regulierement que le temps de lecture avance a peu pres a la meme vitesse que le
// temps reel, et on renvoie l'eleve la ou il en etait vraiment s'il essaie de sauter en avant.
let videoWatchGuardHandle = null;
let videoFurthestTime = 0;
function startVideoWatchGuard() {
  stopVideoWatchGuard();
  videoFurthestTime = 0;
  videoWatchGuardHandle = setInterval(() => {
    if (!ytPlayer || !ytPlayer.getCurrentTime || ytPlayer.getPlayerState() !== YT.PlayerState.PLAYING) return;
    const current = ytPlayer.getCurrentTime();
    if (current > videoFurthestTime + 3) {
      ytPlayer.seekTo(videoFurthestTime, true);
    } else {
      videoFurthestTime = Math.max(videoFurthestTime, current);
    }
  }, 1000);
}
function stopVideoWatchGuard() {
  if (videoWatchGuardHandle) { clearInterval(videoWatchGuardHandle); videoWatchGuardHandle = null; }
}

function resetVideoPlayer() {
  stopVideoWatchGuard();
  if (ytPlayer && ytPlayer.destroy) {
    try { ytPlayer.destroy(); } catch (err) { /* deja detruit */ }
  }
  ytPlayer = null;
  // Le YT.Player precedent remplace/detruit son propre element : on redonne toujours un
  // conteneur frais avant d'en creer un nouveau, plutot que de reutiliser un noeud possiblement disparu.
  videoScreenBody.innerHTML = '<div id="videoIframe"></div>';
}

// Sports : une seule video par sport et par jour (le reste du temps, on apprend autre chose)
const SPORT_VIDEO_KEY = 'profAideIA.videosSport';
function sportVideosToday() {
  try {
    const saved = JSON.parse(localStorage.getItem(SPORT_VIDEO_KEY)) || {};
    return saved.day === new Date().toDateString() ? saved : { day: new Date().toDateString(), topics: {} };
  } catch { return { day: new Date().toDateString(), topics: {} }; }
}
function markSportVideo(label) {
  const saved = sportVideosToday();
  saved.topics[label] = true;
  try { localStorage.setItem(SPORT_VIDEO_KEY, JSON.stringify(saved)); } catch {}
}

async function openVideo() {
  stopProfSpeaking();
  if (sportVideosToday().topics[subject.label]) {
    videoScreenTitle.textContent = t('sportVideoLimit');
    videoRewardBanner.style.display = 'none';
    videoScreen.style.display = 'flex';
    resetVideoPlayer();
    return;
  }
  videoScreenTitle.textContent = `🎥 ${subject.label}...`;
  videoRewardBanner.style.display = 'none';
  videoWatchedRewardGiven = false;
  videoScreen.style.display = 'flex';
  resetVideoPlayer();

  try {
    const res = await fetch('/api/video-search', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ grade, subject: subject.label, history }),
    });
    const data = await res.json();

    if (data.error || !data.videoId) {
      videoScreenTitle.textContent = data.error || t('noVideoFound');
      return;
    }

    videoScreenTitle.textContent = `🎥 ${data.title || subject.label}`;
    if (data.sport) markSportVideo(subject.label);

    await loadYouTubeIframeApi();
    resetVideoPlayer();
    ytPlayer = new YT.Player('videoIframe', {
      videoId: data.videoId,
      playerVars: { autoplay: 1, disablekb: 1 },
      events: {
        onReady: () => startVideoWatchGuard(),
        onStateChange: (event) => {
          if (event.data === YT.PlayerState.ENDED) {
            stopVideoWatchGuard();
            if (!videoWatchedRewardGiven) {
              videoWatchedRewardGiven = true;
              addStars(500);
              MiniIA.activity(miniIA, subject.label, 'video');
              saveBrain();
              showVideoRewardBanner();
            }
          }
        },
      },
    });
  } catch (err) {
    console.error(err);
    videoScreenTitle.textContent = t('serverError');
  }
}

function closeVideo() {
  videoScreen.style.display = 'none';
  resetVideoPlayer();
}

openVideoBtn.addEventListener('click', openVideo);
videoCloseBtn.addEventListener('click', closeVideo);

// ============ Fiche de cours ============
let currentFiche = null;

async function openFiche() {
  stopProfSpeaking();
  ficheScreen.style.display = 'flex';
  ficheHeaderTitle.textContent = `📄 Fiche : ${subject.label}`;
  ficheLoading.style.display = 'block';
  ficheLoading.textContent = t('ficheLoading');
  ficheContent.style.display = 'none';
  downloadFicheBtn.style.display = 'none';
  currentFiche = null;

  try {
    // Mon IA a la place de Claude : elle ecrit la fiche avec son savoir (et la derniere question de l'eleve)
    const lastAsked = [...history].reverse().find((m) => m.role === 'user');
    const data = monIAPartout
      ? MonIA.makeFiche(subject.label, lastAsked ? lastAsked.content : '')
      : await (await fetch('/api/fiche', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ grade, subject: subject.label, history, language: profLanguage.label, profile: MiniIA.profile(miniIA, subject.label) }),
      })).json();

    if (data.error) {
      ficheLoading.textContent = data.error;
      return;
    }

    currentFiche = data;
    renderFiche(data);
  } catch (err) {
    console.error(err);
    ficheLoading.textContent = 'Impossible de contacter le serveur.';
  }
}

function renderFiche(fiche) {
  ficheTitre.textContent = fiche.titre || subject.label;
  ficheMeta.textContent = `${subject.icon} ${subject.label}${grade ? ' · ' + grade : ''} · ${NAMES[gender]}`;

  ficheSectionsEl.innerHTML = '';
  (fiche.sections || []).forEach(s => {
    const block = document.createElement('div');
    block.className = 'fiche-section-block';
    const title = document.createElement('div');
    title.className = 'fiche-section-title';
    title.textContent = s.titre;
    const text = document.createElement('div');
    text.className = 'fiche-section-text';
    text.textContent = s.contenu;
    block.appendChild(title);
    block.appendChild(text);
    ficheSectionsEl.appendChild(block);
  });

  ficheResumeEl.textContent = fiche.resume || '';

  ficheLoading.style.display = 'none';
  ficheContent.style.display = 'block';
  downloadFicheBtn.style.display = 'inline-block';
}

function closeFiche() {
  ficheScreen.style.display = 'none';
}

function downloadFiche() {
  if (!currentFiche) return;

  let text = `${currentFiche.titre}\n`;
  text += `${subject.label}${grade ? ' - ' + grade : ''}\n`;
  text += '='.repeat(40) + '\n\n';

  (currentFiche.sections || []).forEach(s => {
    text += `${s.titre}\n${'-'.repeat(s.titre.length)}\n${s.contenu}\n\n`;
  });

  text += `À retenir :\n${currentFiche.resume || ''}\n`;

  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `fiche-${subject.label.replace(/\s+/g, '_')}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

openFicheBtn.addEventListener('click', openFiche);
ficheCloseBtn.addEventListener('click', closeFiche);
downloadFicheBtn.addEventListener('click', downloadFiche);

// ============ Salle d'arcade : 4 mini-jeux contre des etoiles ============
const GAME_COST = 250;
const GAME_DURATION = 30;
// Choix de duree : 250 etoiles pour 30 secondes, ou 500 etoiles pour une minute complete
const GAME_TIERS = [
  { cost: 250, duration: 30 },
  { cost: 500, duration: 60 },
];
const GAMES = [
  { key: 'stars', icon: '⭐', title: 'Attrape les Étoiles', desc: "Attrape un maximum d'étoiles en 30 secondes !", controls: '← →', gradient: 'linear-gradient(135deg, #7c5cff, #4b3fd6)' },
  { key: 'space', icon: '🚀', title: "Esquive l'Espace", desc: 'Pilote ton vaisseau, esquive les météorites et tire avec Espace !', controls: '← ↑ → ↓ · Espace', gradient: 'linear-gradient(135deg, #232946, #121629)' },
  { key: 'snake', icon: '🐍', title: 'Serpent Gourmand', desc: 'Guide le serpent pour manger des pommes sans te mordre !', controls: '← ↑ → ↓', gradient: 'linear-gradient(135deg, #1fa87a, #0d7a55)' },
  { key: 'saut', icon: '🦘', title: 'Saute les Obstacles', desc: 'Saute au-dessus des cactus et des rochers, et attrape les pièces !', controls: 'Espace ou ↑', gradient: 'linear-gradient(135deg, #3fb5ff, #1e88e5)' },
  { key: 'brique', icon: '🧱', title: 'Casse-Briques', desc: 'Renvoie la balle avec ta raquette et casse toutes les briques !', controls: '← →', gradient: 'linear-gradient(135deg, #a66cff, #5b2bd6)' },
  { key: 'plongee', icon: '🐠', title: 'Plongée', desc: 'Ramasse les coquillages et les diamants, et évite les requins !', controls: '↑ ↓', gradient: 'linear-gradient(135deg, #2fb7e8, #0b4f8a)' },
  { key: 'course', icon: '🏎️', title: 'Course de Voitures', desc: 'Change de voie, évite les voitures et attrape les pièces ! ⚡ = turbo', controls: '← →', gradient: 'linear-gradient(135deg, #ff7043, #d84315)' },
  { key: 'taupe', icon: '🐹', title: 'Tape-Taupe', desc: 'Tape les taupes avant qu\'elles se cachent… mais pas les lapins !', controls: '🖱️ / toucher', gradient: 'linear-gradient(135deg, #8fd16a, #3f8a1f)' },
  { key: 'pong', icon: '🏓', title: 'Ping-Pong', desc: 'Renvoie la balle et marque contre le robot !', controls: '↑ ↓ / doigt', gradient: 'linear-gradient(135deg, #2ecc71, #1e7b4f)' },
  { key: 'peche', icon: '🎣', title: 'Pêche', desc: 'Lance ton hameçon et attrape les poissons… pas les bottes !', controls: '← → et Espace / clic', gradient: 'linear-gradient(135deg, #29a8e0, #0a3d6b)' },
  { key: 'jongle', icon: '⚽', title: 'Jongle', desc: 'Touche le ballon pour qu\'il ne tombe jamais par terre !', controls: '🖱️ / toucher', gradient: 'linear-gradient(135deg, #5ec8ff, #43a047)' },
  { key: 'ski', icon: '⛷️', title: 'Descente à Ski', desc: 'Passe entre les drapeaux et évite les sapins !', controls: '← →', gradient: 'linear-gradient(135deg, #9fd8ff, #5a7a99)' },
  { key: 'oiseau', icon: '🐤', title: 'Oiseau Volant', desc: 'Bats des ailes pour passer entre les arbres sans les toucher !', controls: 'Espace / clic', gradient: 'linear-gradient(135deg, #7ec8ff, #f7b733)' },
  { key: 'fruits', icon: '🍉', title: 'Tranche les Fruits', desc: 'Glisse sur les fruits pour les couper… mais pas sur les bombes !', controls: '🖱️ / doigt', gradient: 'linear-gradient(135deg, #ff6a6a, #7a4a2a)' },
  { key: 'memo', icon: '🃏', title: 'Memory des Animaux', desc: 'Retourne les cartes et trouve les paires d\'animaux !', controls: '🖱️ / toucher', gradient: 'linear-gradient(135deg, #4facfe, #7b5cff)' },
  { key: 'tour', icon: '🏗️', title: 'Tour de Blocs', desc: 'Lâche chaque bloc au bon moment pour construire la plus haute tour !', controls: 'Espace / clic', gradient: 'linear-gradient(135deg, #ffb88c, #ff6f91)' },
  { key: 'balloons', icon: '🎈', title: 'Tir aux Ballons', desc: 'Vise avec la souris et tire (clic ou Espace) pour éclater les ballons !', controls: '🖱️ · Espace', gradient: 'linear-gradient(135deg, #ff5c9c, #e0245e)' },
];

function renderGamesList() {
  gamesListEl.innerHTML = '';
  GAMES.forEach(g => {
    const card = document.createElement('div');
    card.className = 'game-card';
    const tiersHtml = GAME_TIERS.map((tier, ti) => {
      const canAfford = stars >= tier.cost;
      return `
        <div class="game-card-tier">
          <div>
            <div class="game-card-price">⭐ ${tier.cost}</div>
            <div class="game-card-duration">⏱ ${tier.duration} ${t('gameSeconds')}</div>
          </div>
          <button class="game-card-play" data-key="${g.key}" data-tier="${ti}" ${canAfford ? '' : 'disabled'}>${
            canAfford ? t('gamePlayBtn') : t('gameNeedStars').replace('{n}', tier.cost)
          }</button>
        </div>
      `;
    }).join('');
    card.innerHTML = `
      <div class="game-card-header" style="background:${g.gradient}">
        <div class="game-card-icon">${({ stars: 1, space: 2, snake: 3, balloons: 4 })[g.key] ? `<img src="jeux/jeu-${({ stars: 1, space: 2, snake: 3, balloons: 4 })[g.key]}.webp" alt="${g.icon}" style="width:64px;height:64px;object-fit:contain;display:block;filter:drop-shadow(0 2px 2px rgba(0,0,0,.3))">` : g.icon}</div>
        <div>
          <div class="game-card-title">${g.title}</div>
          <div class="game-card-desc">${g.desc}${g.controls ? ' ' + g.controls : ''}</div>
        </div>
      </div>
      <div class="game-card-body">
        <div class="game-card-price-label">${t('gamePriceLabel')}</div>
        <div class="game-card-tiers">${tiersHtml}</div>
      </div>
    `;
    gamesListEl.appendChild(card);
  });
  gamesListEl.querySelectorAll('.game-card-play').forEach(btn => {
    btn.addEventListener('click', () => startGame(btn.dataset.key, GAME_TIERS[Number(btn.dataset.tier)]));
  });
}

function openGames() {
  stopProfSpeaking();
  gamesScreen.style.display = 'flex';
  renderGamesList();
}
function closeGames() {
  gamesScreen.style.display = 'none';
}
openGamesBtn.addEventListener('click', openGames);
gamesCloseBtn.addEventListener('click', closeGames);

// --- Moteur commun aux 4 jeux : un seul canvas, un seul timer, une seule boucle d'animation ---
let activeGame = null;
let gameOver = false;
let gameScore = 0;
let gameFrame = 0;
let gameTimeLeft = GAME_DURATION;
let gameTimerHandle = null;
let gameAnimHandle = null;
const gameKeysPressed = new Set();

function resizeGameCanvas() {
  gameCanvas.width = gameCanvas.clientWidth;
  gameCanvas.height = gameCanvas.clientHeight;
}
window.addEventListener('resize', () => {
  if (gamePlayScreen.style.display !== 'none') resizeGameCanvas();
});

function gameKeyDown(e) {
  if (gamePlayScreen.style.display === 'none') return;
  if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(e.key)) {
    e.preventDefault();
    gameKeysPressed.add(e.key);
  }
}
function gameKeyUp(e) { gameKeysPressed.delete(e.key); }
window.addEventListener('keydown', gameKeyDown);
window.addEventListener('keyup', gameKeyUp);

// Manette tactile : chaque bouton fait comme la touche du clavier correspondante
document.querySelectorAll('.game-touch-btn').forEach((btn) => {
  const key = btn.dataset.key;
  const press = (e) => { e.preventDefault(); gameKeysPressed.add(key); btn.classList.add('pressed'); };
  const release = (e) => { e.preventDefault(); gameKeysPressed.delete(key); btn.classList.remove('pressed'); };
  btn.addEventListener('pointerdown', press);
  btn.addEventListener('pointerup', release);
  btn.addEventListener('pointercancel', release);
  btn.addEventListener('pointerleave', release);
  btn.addEventListener('contextmenu', (e) => e.preventDefault());
});

function gameCanvasPos(e) {
  const rect = gameCanvas.getBoundingClientRect();
  return {
    x: (e.clientX - rect.left) * (gameCanvas.width / rect.width),
    y: (e.clientY - rect.top) * (gameCanvas.height / rect.height),
  };
}

gameCanvas.addEventListener('mousemove', (e) => {
  if (activeGame !== 'balloons' || !balloonGame) return;
  const pos = gameCanvasPos(e);
  balloonGame.aimX = pos.x;
  balloonGame.aimY = pos.y;
});

gameCanvas.addEventListener('pointerdown', (e) => {
  if (gameOver) return;
  if (activeGame === 'taupe') { const p = gameCanvasPos(e); taperTaupe(p.x, p.y); }
  else if (activeGame === 'tour') lacherBloc();
  else if (activeGame === 'oiseau') battreAiles();
  else if (activeGame === 'peche') lancerLigne();
  else if (activeGame === 'jongle') { const p = gameCanvasPos(e); taperBallon(p.x, p.y); }
  else if (activeGame === 'pong') pongGame.doigt = gameCanvasPos(e).y;
  else if (activeGame === 'memo') { const p = gameCanvasPos(e); toucherCarte(p.x, p.y); }
  else if (activeGame === 'fruits') { fruitGame.bas = true; const p = gameCanvasPos(e); trancher(p.x, p.y); }
});
gameCanvas.addEventListener('pointermove', (e) => {
  if (activeGame === 'pong' && pongGame && (e.buttons || e.pointerType !== 'mouse')) { pongGame.doigt = gameCanvasPos(e).y; return; }
  if (activeGame !== 'fruits' || !fruitGame) return;
  const p = gameCanvasPos(e); trancher(p.x, p.y);
});
window.addEventListener('pointerup', () => { if (fruitGame) fruitGame.bas = false; if (pongGame) pongGame.doigt = null; });

gameCanvas.addEventListener('click', (e) => {
  if (activeGame !== 'balloons' || gameOver) return;
  const pos = gameCanvasPos(e);
  balloonGame.aimX = pos.x;
  balloonGame.aimY = pos.y;
  fireBalloonBullet();
});

function startGame(key, tier) {
  const chosenTier = tier || GAME_TIERS[0];
  if (!spendStars(chosenTier.cost)) return;
  activeGame = key;
  gameOver = false;
  gameScore = 0;
  gameFrame = 0;
  gameTimeLeft = chosenTier.duration;
  gameKeysPressed.clear();
  gamePlayScreen.dataset.game = key;
  gamePlayTitle.textContent = GAMES.find(g => g.key === key).title;
  gamePlayTimer.textContent = gameTimeLeft;
  gameEndOverlay.style.display = 'none';
  gamePlayScreen.style.display = 'flex';
  resizeGameCanvas();
  initGame(key);

  if (gameTimerHandle) clearInterval(gameTimerHandle);
  gameTimerHandle = setInterval(() => {
    if (gameOver) return;
    gameTimeLeft--;
    gamePlayTimer.textContent = gameTimeLeft;
    if (gameTimeLeft <= 0) endGame();
  }, 1000);

  if (!gameAnimHandle) gameLoop();
}

function endGame() {
  if (gameOver) return;
  gameOver = true;
  if (gameTimerHandle) { clearInterval(gameTimerHandle); gameTimerHandle = null; }
  gameEndText.textContent = t('gameOverScore').replace('{n}', gameScore);
  gameEndOverlay.style.display = 'flex';
}

function closeGamePlay() {
  gameOver = true;
  if (gameTimerHandle) { clearInterval(gameTimerHandle); gameTimerHandle = null; }
  if (gameAnimHandle) { cancelAnimationFrame(gameAnimHandle); gameAnimHandle = null; }
  gamePlayScreen.style.display = 'none';
  activeGame = null;
}
gamePlayCloseBtn.addEventListener('click', closeGamePlay);
gameEndCloseBtn.addEventListener('click', closeGamePlay);

function gameLoop() {
  gameAnimHandle = requestAnimationFrame(gameLoop);
  if (!activeGame) return;
  gameFrame++;
  if (!gameOver) updateGame(activeGame);
  drawGame(activeGame);
}

function initGame(key) {
  if (key === 'stars') initStarGame();
  else if (key === 'space') initSpaceGame();
  else if (key === 'snake') initSnakeGame();
  else if (key === 'balloons') initBalloonGame();
  else if (key === 'saut') initSautGame();
  else if (key === 'brique') initBriqueGame();
  else if (key === 'plongee') initPlongeeGame();
  else if (key === 'course') initCourseGame();
  else if (key === 'taupe') initTaupeGame();
  else if (key === 'tour') initTourGame();
  else if (key === 'oiseau') initOiseauGame();
  else if (key === 'fruits') initFruitGame();
  else if (key === 'memo') initMemoGame();
  else if (key === 'pong') initPongGame();
  else if (key === 'peche') initPecheGame();
  else if (key === 'jongle') initJongleGame();
  else if (key === 'ski') initSkiGame();
}
function updateGame(key) {
  if (key === 'stars') updateStarGame();
  else if (key === 'space') updateSpaceGame();
  else if (key === 'snake') updateSnakeGame();
  else if (key === 'balloons') updateBalloonGame();
  else if (key === 'saut') updateSautGame();
  else if (key === 'brique') updateBriqueGame();
  else if (key === 'plongee') updatePlongeeGame();
  else if (key === 'course') updateCourseGame();
  else if (key === 'taupe') updateTaupeGame();
  else if (key === 'tour') updateTourGame();
  else if (key === 'oiseau') updateOiseauGame();
  else if (key === 'fruits') updateFruitGame();
  else if (key === 'memo') updateMemoGame();
  else if (key === 'pong') updatePongGame();
  else if (key === 'peche') updatePecheGame();
  else if (key === 'jongle') updateJongleGame();
  else if (key === 'ski') updateSkiGame();
}
// Skin choisi dans la boutique (sinon l'apparence normale)
function skin(k, d) { const v = window.skinsChoisis && window.skinsChoisis[k]; return v || d; }

// Les dessins des jeux (faits avec ChatGPT) : jeux/jeu-N.webp
// 1-4 fonds (etoiles, espace, serpent, ballons), 5 etoile, 6 panier, 7 vaisseau, 8 meteorite, 9 tete de serpent, 10 pomme, 11 ballon, 12 viseur
const JEU_IMG = {};
function jeuImg(n) {
  if (!JEU_IMG[n]) { const im = new Image(); im.src = typeof n === 'number' ? 'jeux/jeu-' + n + '.webp' : n; JEU_IMG[n] = im; }
  const im = JEU_IMG[n]; return im.complete && im.naturalWidth ? im : null;
}
for (let n = 1; n <= 12; n++) jeuImg(n);
for (let n = 1; n <= 16; n++) jeuImg('boutique/bo-' + n + '.webp');
function jeuDessin(n, x, y, taille) {
  const im = jeuImg(n); if (!im) return false;
  const k = taille / Math.max(im.naturalWidth, im.naturalHeight), w = im.naturalWidth * k, h = im.naturalHeight * k;
  gameCtx.drawImage(im, x - w / 2, y - h / 2, w, h); return true;
}
function jeuFond(n, voile) {
  const im = jeuImg(n); if (!im) return false;
  const W = gameCanvas.width, H = gameCanvas.height, m = 0.06;
  const sx = im.naturalWidth * m, sy = im.naturalHeight * m, sw = im.naturalWidth * (1 - 2 * m), sh = im.naturalHeight * (1 - 2 * m);
  const k = Math.max(W / sw, H / sh), cw = W / k, ch = H / k;
  gameCtx.drawImage(im, sx + (sw - cw) / 2, sy + (sh - ch) / 2, cw, ch, 0, 0, W, H);
  if (voile) { gameCtx.fillStyle = voile; gameCtx.fillRect(0, 0, W, H); }
  return true;
}

function drawGame(key) {
  if (key === 'stars') drawStarGame();
  else if (key === 'space') drawSpaceGame();
  else if (key === 'snake') drawSnakeGame();
  else if (key === 'balloons') drawBalloonGame();
  else if (key === 'saut') drawSautGame();
  else if (key === 'brique') drawBriqueGame();
  else if (key === 'plongee') drawPlongeeGame();
  else if (key === 'course') drawCourseGame();
  else if (key === 'taupe') drawTaupeGame();
  else if (key === 'tour') drawTourGame();
  else if (key === 'oiseau') drawOiseauGame();
  else if (key === 'fruits') drawFruitGame();
  else if (key === 'memo') drawMemoGame();
  else if (key === 'pong') drawPongGame();
  else if (key === 'peche') drawPecheGame();
  else if (key === 'jongle') drawJongleGame();
  else if (key === 'ski') drawSkiGame();
}

// ===================== Les nouveaux jeux =====================
const EMO = '"Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';
function jeuEmoji(e, x, y, taille, miroir) {
  gameCtx.save(); gameCtx.translate(x, y); if (miroir) gameCtx.scale(-1, 1);
  gameCtx.globalAlpha = 1; gameCtx.fillStyle = '#000'; gameCtx.font = taille + 'px ' + EMO; gameCtx.textAlign = 'center'; gameCtx.textBaseline = 'middle';
  gameCtx.fillText(e, 0, 0); gameCtx.restore();
}
const toucheSaut = () => gameKeysPressed.has(' ') || gameKeysPressed.has('ArrowUp');
// petit texte qui monte quand on gagne / perd des points
let jeuBulles = [];
function jeuPlus(txt, x, y, couleur) { jeuBulles.push({ txt, x, y, c: couleur || '#ffe14d', t: 40 }); }
function jeuDessineBulles() {
  jeuBulles = jeuBulles.filter((b) => b.t-- > 0);
  for (const b of jeuBulles) { gameCtx.globalAlpha = Math.min(1, b.t / 20); gameCtx.fillStyle = b.c; gameCtx.font = 'bold 22px sans-serif'; gameCtx.textAlign = 'center'; gameCtx.fillText(b.txt, b.x, b.y - (40 - b.t)); }
  gameCtx.globalAlpha = 1;
}
function perdre(n, x, y) { gameScore = Math.max(0, gameScore - n); jeuPlus('-' + n, x, y, '#ff6b6b'); }
function gagner(n, x, y) { gameScore += n; jeuPlus('+' + n, x, y); }

// --- Jeu 5 : Saute les Obstacles (le kangourou court, Espace ou fleche du haut pour sauter) ---
let sautGame = null;
function initSautGame() { jeuBulles = []; sautGame = { y: 0, vy: 0, obst: [], pieces: [], nuages: [], inv: 0, prochain: 70, sol: gameCanvas.height - 70 }; }
function updateSautGame() {
  const G = sautGame, W = gameCanvas.width; G.sol = gameCanvas.height - 70;
  const vit = 6 + Math.min(6, gameFrame / 500);
  if (toucheSaut() && G.y === 0) G.vy = 15.5;
  G.vy -= 0.8; G.y = Math.max(0, G.y + G.vy); if (G.y === 0) G.vy = 0;
  if (G.inv > 0) G.inv--;
  if (--G.prochain <= 0) {
    G.obst.push({ x: W + 30, e: ['🌵', '🪨', '🔥', '🌵'][Math.floor(Math.random() * 4)], vu: false });
    G.prochain = Math.round((55 + Math.random() * 70) * 6 / vit);
  }
  if (gameFrame % 75 === 0) G.pieces.push({ x: W + 30, h: 60 + Math.random() * 110 });
  if (gameFrame % 120 === 0) G.nuages.push({ x: W + 60, y: 30 + Math.random() * 90 });
  const px = 110, py = G.sol - 28 - G.y;
  G.obst = G.obst.filter((o) => {
    o.x -= vit;
    if (!o.vu && o.x < px - 30) { o.vu = true; gagner(1, px, py - 40); }
    if (G.inv === 0 && Math.abs(o.x - px) < 30 && G.y < 34) { perdre(3, px, py - 40); G.inv = 60; }
    return o.x > -40;
  });
  G.pieces = G.pieces.filter((p) => { p.x -= vit; if (Math.abs(p.x - px) < 32 && Math.abs((G.sol - p.h) - py) < 36) { gagner(2, p.x, G.sol - p.h); return false; } return p.x > -40; });
  G.nuages = G.nuages.filter((n) => (n.x -= vit * 0.3) > -100);
}
function drawSautGame() {
  const G = sautGame, W = gameCanvas.width, H = gameCanvas.height;
  const ciel = gameCtx.createLinearGradient(0, 0, 0, H); ciel.addColorStop(0, '#6ec6ff'); ciel.addColorStop(1, '#d8f1ff');
  gameCtx.fillStyle = ciel; gameCtx.fillRect(0, 0, W, H);
  jeuEmoji('☀️', W - 70, 60, 56);
  for (const n of G.nuages) jeuEmoji('☁️', n.x, n.y, 60);
  // collines qui defilent doucement
  gameCtx.fillStyle = '#8fd16a';
  for (let i = -1; i < W / 260 + 2; i++) { const x = i * 260 - (gameFrame * 1.5) % 260; gameCtx.beginPath(); gameCtx.arc(x, G.sol + 30, 150, Math.PI, 0); gameCtx.fill(); }
  gameCtx.fillStyle = '#6dbb43'; gameCtx.fillRect(0, G.sol, W, 14);
  gameCtx.fillStyle = '#a0703c'; gameCtx.fillRect(0, G.sol + 14, W, H - G.sol);
  for (const p of G.pieces) jeuEmoji('🪙', p.x, G.sol - p.h, 34);
  for (const o of G.obst) jeuEmoji(o.e, o.x, G.sol - 22, 44);
  if (!(G.inv > 0 && gameFrame % 8 < 4)) jeuEmoji('🦘', 110, G.sol - 28 - G.y, 58, true);
  jeuDessineBulles(); gameDrawScore();
}

// --- Jeu 6 : Casse-Briques (fleches gauche/droite) ---
let briqueGame = null;
function nouvellesBriques(B) {
  const W = gameCanvas.width; const cols = Math.max(6, Math.min(12, Math.floor(W / 80))); const bw = (W - 40) / cols;
  const C = ['#ff5c7c', '#ff9f43', '#ffd93d', '#6bcB77', '#4d96ff', '#a66cff'];
  B.briques = [];
  for (let r = 0; r < 5; r++) for (let c = 0; c < cols; c++) B.briques.push({ x: 20 + c * bw, y: 50 + r * 28, w: bw - 6, h: 22, c: C[(r + B.niveau) % C.length] });
}
function initBriqueGame() {
  jeuBulles = [];
  briqueGame = { px: gameCanvas.width / 2, pw: 120, bx: 0, by: 0, vx: 0, vy: 0, colle: 30, niveau: 0, vit: 7 };
  nouvellesBriques(briqueGame);
}
function updateBriqueGame() {
  const B = briqueGame, W = gameCanvas.width, H = gameCanvas.height, py = H - 40;
  if (gameKeysPressed.has('ArrowLeft')) B.px -= 10;
  if (gameKeysPressed.has('ArrowRight')) B.px += 10;
  B.px = Math.max(B.pw / 2, Math.min(W - B.pw / 2, B.px));
  if (B.colle > 0) {
    B.bx = B.px; B.by = py - 14;
    if (--B.colle === 0 || gameKeysPressed.has(' ') || gameKeysPressed.has('ArrowUp')) { B.colle = 0; const a = -Math.PI / 2 + (Math.random() - 0.5) * 0.8; B.vx = Math.cos(a) * B.vit; B.vy = Math.sin(a) * B.vit; }
    return;
  }
  B.bx += B.vx; B.by += B.vy;
  if (B.bx < 9 || B.bx > W - 9) { B.vx = -B.vx; B.bx = Math.max(9, Math.min(W - 9, B.bx)); }
  if (B.by < 9) { B.vy = Math.abs(B.vy); }
  if (B.vy > 0 && B.by > py - 10 && B.by < py + 8 && Math.abs(B.bx - B.px) < B.pw / 2 + 8) {
    const k = (B.bx - B.px) / (B.pw / 2); const a = -Math.PI / 2 + k * 1.05;
    B.vx = Math.cos(a) * B.vit; B.vy = Math.sin(a) * B.vit;
  }
  for (let i = 0; i < B.briques.length; i++) {
    const b = B.briques[i];
    if (B.bx > b.x - 8 && B.bx < b.x + b.w + 8 && B.by > b.y - 8 && B.by < b.y + b.h + 8) {
      B.briques.splice(i, 1); gagner(1, b.x + b.w / 2, b.y);
      if (B.bx > b.x && B.bx < b.x + b.w) B.vy = -B.vy; else B.vx = -B.vx;
      break;
    }
  }
  if (!B.briques.length) { B.niveau++; B.vit *= 1.12; gagner(5, W / 2, H / 2); nouvellesBriques(B); B.colle = 40; }
  if (B.by > H + 10) { perdre(2, B.px, py - 30); B.colle = 40; }
}
function drawBriqueGame() {
  const B = briqueGame, W = gameCanvas.width, H = gameCanvas.height;
  const f = gameCtx.createLinearGradient(0, 0, 0, H); f.addColorStop(0, '#1d1446'); f.addColorStop(1, '#3b2a8a');
  gameCtx.fillStyle = f; gameCtx.fillRect(0, 0, W, H);
  for (const b of B.briques) {
    gameCtx.fillStyle = b.c; gameCtx.beginPath(); gameCtx.roundRect(b.x, b.y, b.w, b.h, 6); gameCtx.fill();
    gameCtx.fillStyle = 'rgba(255,255,255,.35)'; gameCtx.fillRect(b.x + 4, b.y + 3, b.w - 8, 5);
  }
  gameCtx.fillStyle = '#ffd54a'; gameCtx.beginPath(); gameCtx.roundRect(B.px - B.pw / 2, H - 40, B.pw, 14, 7); gameCtx.fill();
  gameCtx.fillStyle = '#fff'; gameCtx.shadowColor = '#9fd8ff'; gameCtx.shadowBlur = 14;
  gameCtx.beginPath(); gameCtx.arc(B.bx, B.by, 9, 0, Math.PI * 2); gameCtx.fill(); gameCtx.shadowBlur = 0;
  if (B.colle > 0) { gameCtx.fillStyle = 'rgba(255,255,255,.8)'; gameCtx.font = 'bold 18px sans-serif'; gameCtx.textAlign = 'center'; gameCtx.fillText('Niveau ' + (B.niveau + 1), W / 2, H / 2 + 40); }
  jeuDessineBulles(); gameDrawScore();
}

// --- Jeu 7 : Plongee (fleches haut/bas : ramasse les coquillages, evite les requins) ---
let plongeeGame = null;
function initPlongeeGame() { jeuBulles = []; plongeeGame = { y: gameCanvas.height / 2, choses: [], bulles: [], inv: 0 }; }
function updatePlongeeGame() {
  const P = plongeeGame, W = gameCanvas.width, H = gameCanvas.height;
  if (gameKeysPressed.has('ArrowUp')) P.y -= 6;
  if (gameKeysPressed.has('ArrowDown')) P.y += 6;
  P.y = Math.max(40, Math.min(H - 50, P.y));
  if (P.inv > 0) P.inv--;
  const vit = 4 + Math.min(5, gameFrame / 700);
  if (gameFrame % 32 === 0) {
    const r = Math.random();
    P.choses.push({ x: W + 30, y: 40 + Math.random() * (H - 100), e: r < 0.08 ? '💎' : r < 0.6 ? '🐚' : r < 0.82 ? '🦈' : '🐡', v: vit * (0.8 + Math.random() * 0.5) });
  }
  if (gameFrame % 6 === 0) P.bulles.push({ x: Math.random() * W, y: H + 10, r: 2 + Math.random() * 5 });
  P.bulles = P.bulles.filter((b) => (b.y -= 1.5) > -10);
  P.choses = P.choses.filter((c) => {
    c.x -= c.v;
    if (Math.hypot(c.x - 110, c.y - P.y) < 38) {
      if (c.e === '💎') { gagner(5, c.x, c.y); return false; }
      if (c.e === '🐚') { gagner(1, c.x, c.y); return false; }
      if (P.inv === 0) { perdre(3, 110, P.y - 30); P.inv = 60; }
    }
    return c.x > -40;
  });
}
function drawPlongeeGame() {
  const P = plongeeGame, W = gameCanvas.width, H = gameCanvas.height;
  const f = gameCtx.createLinearGradient(0, 0, 0, H); f.addColorStop(0, '#2fb7e8'); f.addColorStop(1, '#063a6b');
  gameCtx.fillStyle = f; gameCtx.fillRect(0, 0, W, H);
  // rayons de lumiere
  gameCtx.fillStyle = 'rgba(255,255,255,.07)';
  for (let i = 0; i < 4; i++) { const x = ((i * 300 + gameFrame * 0.4) % (W + 300)) - 150; gameCtx.beginPath(); gameCtx.moveTo(x, 0); gameCtx.lineTo(x + 80, 0); gameCtx.lineTo(x + 220, H); gameCtx.lineTo(x + 120, H); gameCtx.fill(); }
  gameCtx.strokeStyle = 'rgba(255,255,255,.5)'; gameCtx.lineWidth = 1.5;
  for (const b of P.bulles) { gameCtx.beginPath(); gameCtx.arc(b.x, b.y, b.r, 0, Math.PI * 2); gameCtx.stroke(); }
  // algues au fond
  gameCtx.strokeStyle = '#2ecc71'; gameCtx.lineWidth = 6; gameCtx.lineCap = 'round';
  for (let x = 30; x < W; x += 70) { gameCtx.beginPath(); gameCtx.moveTo(x, H); for (let k = 1; k <= 4; k++) gameCtx.lineTo(x + Math.sin(gameFrame / 20 + x + k) * 10, H - k * 18); gameCtx.stroke(); }
  for (const c of P.choses) jeuEmoji(c.e, c.x, c.y, c.e === '🦈' ? 54 : 40, c.e === '🦈' || c.e === '🐡' ? false : false);
  if (!(P.inv > 0 && gameFrame % 8 < 4)) jeuEmoji('🐠', 110, P.y, 52, true);
  jeuDessineBulles(); gameDrawScore();
}

const auHasard = (l) => l[Math.floor(Math.random() * l.length)];
// --- Jeu 8 : Course de Voitures (fleches gauche/droite : change de voie, evite les voitures, prends les pieces) ---
let courseGame = null;
function initCourseGame() { jeuBulles = []; courseGame = { voie: 1, x: 0, autos: [], pieces: [], route: 0, inv: 0, turbo: 0, appui: false }; }
// une voiture vue du dessus
function voitureDessus(x, y, c, joueur) {
  const g = gameCtx; g.save(); g.translate(x, y);
  g.fillStyle = '#222'; for (const [a, b] of [[-26, -24], [18, -24], [-26, 14], [18, 14]]) { g.beginPath(); g.roundRect(a, b, 8, 18, 3); g.fill(); }
  g.fillStyle = c; g.beginPath(); g.roundRect(-22, -42, 44, 84, 14); g.fill();
  g.fillStyle = 'rgba(255,255,255,.25)'; g.beginPath(); g.roundRect(-16, -38, 10, 70, 5); g.fill();
  g.fillStyle = '#9fd8ff'; g.beginPath(); g.roundRect(-16, joueur ? -24 : 8, 32, 16, 5); g.fill();
  g.fillStyle = '#7fb8df'; g.beginPath(); g.roundRect(-16, joueur ? 14 : -22, 32, 12, 5); g.fill();
  g.fillStyle = joueur ? '#fff59d' : '#ff5252'; g.fillRect(-18, joueur ? -44 : 38, 10, 5); g.fillRect(8, joueur ? -44 : 38, 10, 5);
  if (joueur) { g.fillStyle = '#fff'; g.font = 'bold 16px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('1', 0, -2); }
  g.restore();
}
function voieX(v) { const W = gameCanvas.width, larg = Math.min(W, 520); return W / 2 - larg / 2 + larg / 6 + v * larg / 3; }
function updateCourseGame() {
  const C = courseGame, H = gameCanvas.height;
  const g = gameKeysPressed.has('ArrowLeft'), d = gameKeysPressed.has('ArrowRight');
  if ((g || d) && !C.appui) { C.voie = Math.max(0, Math.min(2, C.voie + (g ? -1 : 1))); C.appui = true; }
  if (!g && !d) C.appui = false;
  C.x += (voieX(C.voie) - C.x) * 0.25; if (!C.x) C.x = voieX(1);
  if (C.inv > 0) C.inv--; if (C.turbo > 0) C.turbo--;
  const vit = (7 + Math.min(7, gameFrame / 400)) * (C.turbo > 0 ? 1.6 : 1);
  C.route = (C.route + vit) % 80;
  if (gameFrame % Math.max(28, 60 - Math.floor(gameFrame / 120)) === 0) C.autos.push({ v: Math.floor(Math.random() * 3), y: -60, e: auHasard(['#4d96ff', '#ffd93d', '#6bcb77', '#a66cff', '#ff9f43', '#f5f5f5']), lent: 0.35 + Math.random() * 0.3 });
  if (gameFrame % 45 === 0) C.pieces.push({ v: Math.floor(Math.random() * 3), y: -40, e: Math.random() < 0.12 ? '⚡' : '🪙' });
  const py = H - 90;
  C.autos = C.autos.filter((a) => {
    a.y += vit * a.lent;
    if (C.inv === 0 && Math.abs(voieX(a.v) - C.x) < 50 && Math.abs(a.y - py) < 60) { perdre(5, C.x, py - 50); C.inv = 70; }
    return a.y < H + 80;
  });
  C.pieces = C.pieces.filter((p) => {
    p.y += vit;
    if (Math.abs(voieX(p.v) - C.x) < 50 && Math.abs(p.y - py) < 50) { if (p.e === '⚡') { C.turbo = 150; gagner(3, C.x, py - 50); } else gagner(1, C.x, py - 50); return false; }
    return p.y < H + 40;
  });
  if (gameFrame % 30 === 0) gameScore += C.turbo > 0 ? 2 : 1;
}
function drawCourseGame() {
  const C = courseGame, W = gameCanvas.width, H = gameCanvas.height, larg = Math.min(W, 520), x0 = W / 2 - larg / 2;
  gameCtx.fillStyle = '#4caf50'; gameCtx.fillRect(0, 0, W, H);
  // arbres sur les cotes qui defilent
  for (let y = -80 + C.route * 1.5 % 160; y < H + 80; y += 160) { jeuEmoji('🌳', x0 / 2, y, 50); jeuEmoji('🌲', W - x0 / 2, y + 70, 50); }
  gameCtx.fillStyle = '#555'; gameCtx.fillRect(x0, 0, larg, H);
  gameCtx.fillStyle = '#fff'; gameCtx.fillRect(x0, 0, 6, H); gameCtx.fillRect(x0 + larg - 6, 0, 6, H);
  gameCtx.fillStyle = '#ffd54a';
  for (let k = 1; k < 3; k++) for (let y = -80 + C.route; y < H; y += 80) gameCtx.fillRect(x0 + k * larg / 3 - 3, y, 6, 44);
  for (const p of C.pieces) jeuEmoji(p.e, voieX(p.v), p.y, 38);
  for (const a of C.autos) voitureDessus(voieX(a.v), a.y, a.e, false);
  if (C.turbo > 0) { gameCtx.fillStyle = 'rgba(255,200,0,.25)'; gameCtx.fillRect(C.x - 30, H - 40, 60, 40); }
  if (!(C.inv > 0 && gameFrame % 8 < 4)) {
    voitureDessus(C.x, H - 90, '#e53935', true);
  }
  if (C.turbo > 0) { gameCtx.fillStyle = '#ffd54a'; gameCtx.font = 'bold 20px sans-serif'; gameCtx.textAlign = 'center'; gameCtx.fillText('⚡ TURBO !', W / 2, 30); }
  jeuDessineBulles(); gameDrawScore();
}

// --- Jeu 9 : Tape-Taupe (clique ou touche les taupes avant qu'elles se cachent, pas les lapins !) ---
let taupeGame = null;
function initTaupeGame() { jeuBulles = []; taupeGame = { trous: [], marteau: null }; for (let i = 0; i < 9; i++) taupeGame.trous.push({ qui: null, t: 0, tape: 0 }); }
function trouPos(i) { const W = gameCanvas.width, H = gameCanvas.height, c = i % 3, r = Math.floor(i / 3), w = Math.min(W, 640); return { x: W / 2 - w / 3 + c * w / 3, y: H * 0.3 + r * H * 0.24 }; }
function updateTaupeGame() {
  const T = taupeGame;
  for (const h of T.trous) { if (h.qui) { h.t--; if (h.t <= 0) h.qui = null; } if (h.tape > 0) h.tape--; }
  const vite = Math.max(22, 50 - Math.floor(gameFrame / 120));
  if (gameFrame % vite === 0) {
    const libres = T.trous.filter((h) => !h.qui); if (libres.length) { const h = auHasard(libres); const r = Math.random(); h.qui = r < 0.12 ? '⭐' : r < 0.3 ? '🐰' : '🐹'; h.t = Math.max(40, 80 - gameFrame / 60); }
  }
  if (T.marteau) { T.marteau.t--; if (T.marteau.t <= 0) T.marteau = null; }
}
function taperTaupe(x, y) {
  const T = taupeGame; if (!T || gameOver) return;
  T.marteau = { x, y, t: 10 };
  T.trous.forEach((h, i) => {
    const p = trouPos(i); if (!h.qui || Math.hypot(x - p.x, y - (p.y - 20)) > 60) return;
    if (h.qui === '🐰') perdre(3, p.x, p.y - 60); else gagner(h.qui === '⭐' ? 5 : 1, p.x, p.y - 60);
    h.qui = null; h.tape = 12;
  });
}
function drawTaupeGame() {
  const T = taupeGame, W = gameCanvas.width, H = gameCanvas.height;
  const f = gameCtx.createLinearGradient(0, 0, 0, H); f.addColorStop(0, '#8fd16a'); f.addColorStop(1, '#4e9a2f');
  gameCtx.fillStyle = f; gameCtx.fillRect(0, 0, W, H);
  for (let k = 0; k < 14; k++) jeuEmoji('🌼', (k * 137) % W, ((k * 251) % H), 22);
  T.trous.forEach((h, i) => {
    const p = trouPos(i);
    gameCtx.fillStyle = '#5b3a1a'; gameCtx.beginPath(); gameCtx.ellipse(p.x, p.y, 62, 22, 0, 0, Math.PI * 2); gameCtx.fill();
    if (h.qui) { gameCtx.save(); gameCtx.beginPath(); gameCtx.rect(p.x - 70, p.y - 120, 140, 120); gameCtx.clip(); jeuEmoji(h.qui, p.x, p.y - 30, 70); gameCtx.restore(); }
    if (h.tape > 0) jeuEmoji('💥', p.x, p.y - 40, 60);
    gameCtx.fillStyle = '#3e2610'; gameCtx.beginPath(); gameCtx.ellipse(p.x, p.y + 4, 62, 12, 0, 0, Math.PI); gameCtx.fill();
  });
  if (T.marteau) { gameCtx.save(); gameCtx.translate(T.marteau.x, T.marteau.y); gameCtx.rotate(-0.6 + (10 - T.marteau.t) * 0.08); jeuEmoji('🔨', 0, 0, 60); gameCtx.restore(); }
  gameCtx.fillStyle = '#fff'; gameCtx.font = 'bold 16px sans-serif'; gameCtx.textAlign = 'right'; gameCtx.fillText('Tape les 🐹, pas les 🐰 !', W - 14, 28);
  jeuDessineBulles(); gameDrawScore();
}

// --- Jeu 10 : Tour de Blocs (Espace ou clic pour lacher le bloc : construis la plus haute tour !) ---
let tourGame = null;
const TOUR_C = ['#ff5c7c', '#ff9f43', '#ffd93d', '#6bcb77', '#4d96ff', '#a66cff'];
function initTourGame() {
  jeuBulles = []; const W = gameCanvas.width;
  tourGame = { blocs: [{ x: W / 2 - 90, w: 180 }], mobile: { x: 0, w: 180, dir: 1 }, appui: false, tombe: [], camera: 0 };
}
function lacherBloc() {
  const T = tourGame; if (!T || gameOver) return;
  const bas = T.blocs[T.blocs.length - 1], m = T.mobile;
  const g = Math.max(m.x, bas.x), d = Math.min(m.x + m.w, bas.x + bas.w);
  if (d - g <= 4) { perdre(3, gameCanvas.width / 2, 120); T.tombe.push({ x: m.x, w: m.w, y: 0, vy: 0, c: T.blocs.length }); T.mobile = { x: 0, w: Math.max(60, m.w), dir: 1 }; return; }
  if (m.x < bas.x) T.tombe.push({ x: m.x, w: bas.x - m.x, y: 0, vy: 0, c: T.blocs.length });
  if (m.x + m.w > bas.x + bas.w) T.tombe.push({ x: bas.x + bas.w, w: m.x + m.w - bas.x - bas.w, y: 0, vy: 0, c: T.blocs.length });
  const parfait = Math.abs(m.x - bas.x) < 6;
  T.blocs.push({ x: parfait ? bas.x : g, w: parfait ? bas.w : d - g });
  gagner(parfait ? 3 : 1, gameCanvas.width / 2, 120);
  if (parfait) jeuPlus('PARFAIT !', gameCanvas.width / 2, 160, '#ffffff');
  const nb = T.blocs[T.blocs.length - 1];
  T.mobile = { x: T.blocs.length % 2 ? 0 : gameCanvas.width - nb.w, w: nb.w, dir: T.blocs.length % 2 ? 1 : -1 };
}
function updateTourGame() {
  const T = tourGame, W = gameCanvas.width;
  const appui = gameKeysPressed.has(' ') || gameKeysPressed.has('ArrowDown');
  if (appui && !T.appui) lacherBloc(); T.appui = appui;
  const vit = 4 + Math.min(6, T.blocs.length * 0.35);
  T.mobile.x += T.mobile.dir * vit;
  if (T.mobile.x < 0) { T.mobile.x = 0; T.mobile.dir = 1; } if (T.mobile.x + T.mobile.w > W) { T.mobile.x = W - T.mobile.w; T.mobile.dir = -1; }
  T.tombe = T.tombe.filter((b) => { b.vy += 0.6; b.y += b.vy; return b.y < 800; });
  const cible = Math.max(0, (T.blocs.length - 8) * 34); T.camera += (cible - T.camera) * 0.1;
}
function drawTourGame() {
  const T = tourGame, W = gameCanvas.width, H = gameCanvas.height, BH = 34;
  const f = gameCtx.createLinearGradient(0, 0, 0, H); f.addColorStop(0, '#ffb88c'); f.addColorStop(1, '#ff6f91');
  gameCtx.fillStyle = f; gameCtx.fillRect(0, 0, W, H);
  jeuEmoji('☁️', 120, 90 + T.camera * 0.3 % 200, 70); jeuEmoji('☁️', W - 150, 170 + T.camera * 0.3 % 200, 60);
  const yDe = (k) => H - 30 - (k + 1) * BH + T.camera;
  gameCtx.fillStyle = '#6d4c41'; gameCtx.fillRect(0, H - 30 + T.camera, W, 400);
  const bloc = (x, y, w, k) => { gameCtx.fillStyle = TOUR_C[k % TOUR_C.length]; gameCtx.beginPath(); gameCtx.roundRect(x, y, w, BH - 3, 6); gameCtx.fill(); gameCtx.fillStyle = 'rgba(255,255,255,.35)'; gameCtx.fillRect(x + 4, y + 4, Math.max(0, w - 8), 6); };
  T.blocs.forEach((b, k) => bloc(b.x, yDe(k), b.w, k));
  for (const b of T.tombe) bloc(b.x, yDe(b.c) + b.y, b.w, b.c);
  bloc(T.mobile.x, yDe(T.blocs.length), T.mobile.w, T.blocs.length);
  gameCtx.fillStyle = '#fff'; gameCtx.font = 'bold 22px sans-serif'; gameCtx.textAlign = 'right'; gameCtx.fillText('🏗️ ' + (T.blocs.length - 1) + ' étages', W - 14, 30);
  jeuDessineBulles(); gameDrawScore();
}

// --- Jeu 11 : Oiseau Volant (Espace / clic pour battre des ailes, passe entre les arbres) ---
let oiseauGame = null;
function initOiseauGame() { jeuBulles = []; oiseauGame = { y: gameCanvas.height / 2, vy: 0, murs: [], appui: false, inv: 0 }; }
function battreAiles() { if (oiseauGame && !gameOver) oiseauGame.vy = -8.5; }
function updateOiseauGame() {
  const O = oiseauGame, W = gameCanvas.width, H = gameCanvas.height;
  const appui = gameKeysPressed.has(' ') || gameKeysPressed.has('ArrowUp');
  if (appui && !O.appui) battreAiles(); O.appui = appui;
  O.vy = Math.min(10, O.vy + 0.45); O.y += O.vy;
  if (O.y > H - 30) { O.y = H - 30; O.vy = -7; if (O.inv === 0) { perdre(2, 150, O.y - 40); O.inv = 50; } }
  if (O.y < 20) { O.y = 20; O.vy = 1; }
  if (O.inv > 0) O.inv--;
  const ecart = Math.max(170, 240 - gameFrame / 20);
  if (gameFrame % 100 === 0) O.murs.push({ x: W + 40, trou: 90 + Math.random() * (H - 180 - ecart) + ecart / 2, ecart, vu: false });
  O.murs = O.murs.filter((m) => {
    m.x -= 4.5;
    if (!m.vu && m.x < 120) { m.vu = true; gagner(1, 150, O.y - 40); }
    if (O.inv === 0 && Math.abs(m.x - 150) < 50 && Math.abs(O.y - m.trou) > m.ecart / 2 - 22) { perdre(2, 150, O.y - 40); O.inv = 50; }
    return m.x > -80;
  });
}
function drawOiseauGame() {
  const O = oiseauGame, W = gameCanvas.width, H = gameCanvas.height;
  const f = gameCtx.createLinearGradient(0, 0, 0, H); f.addColorStop(0, '#7ec8ff'); f.addColorStop(1, '#fff1c1');
  gameCtx.fillStyle = f; gameCtx.fillRect(0, 0, W, H);
  for (let i = 0; i < 5; i++) jeuEmoji('☁️', ((i * 330 - gameFrame) % (W + 200) + W + 200) % (W + 200) - 100, 60 + (i * 97) % 200, 60);
  for (const m of O.murs) {
    gameCtx.fillStyle = '#5bb346'; gameCtx.strokeStyle = '#2e7d32'; gameCtx.lineWidth = 4;
    const h1 = m.trou - m.ecart / 2, y2 = m.trou + m.ecart / 2;
    gameCtx.beginPath(); gameCtx.roundRect(m.x - 34, -10, 68, h1 + 10, 10); gameCtx.fill(); gameCtx.stroke();
    gameCtx.beginPath(); gameCtx.roundRect(m.x - 34, y2, 68, H - y2 + 10, 10); gameCtx.fill(); gameCtx.stroke();
    jeuEmoji('🌸', m.x, h1 - 12, 26); jeuEmoji('🌼', m.x, y2 + 14, 26);
  }
  if (!(O.inv > 0 && gameFrame % 8 < 4)) { gameCtx.save(); gameCtx.translate(150, O.y); gameCtx.rotate(Math.max(-0.5, Math.min(0.8, O.vy / 14))); jeuEmoji('🐤', 0, 0, 54, true); gameCtx.restore(); }
  jeuDessineBulles(); gameDrawScore();
}

// --- Jeu 12 : Tranche les Fruits (glisse le doigt ou la souris sur les fruits, pas sur les bombes !) ---
let fruitGame = null;
function initFruitGame() { jeuBulles = []; fruitGame = { fruits: [], trace: [], morceaux: [], bas: false }; }
function trancher(x, y) {
  const F = fruitGame; if (!F || gameOver) return;
  F.trace.push({ x, y, t: 12 });
  F.fruits = F.fruits.filter((f) => {
    if (Math.hypot(f.x - x, f.y - y) > 42) return true;
    if (f.e === '💣') { perdre(5, f.x, f.y); jeuPlus('BOUM !', f.x, f.y - 30, '#ff6b6b'); }
    else { gagner(f.e === '🍉' ? 2 : 1, f.x, f.y); F.morceaux.push({ x: f.x - 10, y: f.y, vx: -3, vy: -2, e: f.e }, { x: f.x + 10, y: f.y, vx: 3, vy: -2, e: f.e }); }
    return false;
  });
}
function updateFruitGame() {
  const F = fruitGame, W = gameCanvas.width, H = gameCanvas.height;
  if (gameFrame % Math.max(22, 45 - Math.floor(gameFrame / 150)) === 0) {
    const n = 1 + (Math.random() < 0.35 ? 1 : 0);
    for (let k = 0; k < n; k++) F.fruits.push({ x: 120 + Math.random() * (W - 240), y: H + 30, vx: (Math.random() - 0.5) * 5, vy: -(14 + Math.random() * 4) * Math.sqrt(H / 700), e: Math.random() < 0.15 ? '💣' : auHasard(['🍉', '🍎', '🍊', '🍌', '🍍', '🍓', '🥝', '🍑']), r: 0 });
  }
  const gr = 0.32 * Math.sqrt(H / 700);
  F.fruits = F.fruits.filter((f) => { f.x += f.vx; f.y += f.vy; f.vy += gr; f.r += 0.05; return f.y < H + 60; });
  F.morceaux = F.morceaux.filter((m) => { m.x += m.vx; m.y += m.vy; m.vy += gr; return m.y < H + 60; });
  F.trace = F.trace.filter((p) => --p.t > 0);
}
function drawFruitGame() {
  const F = fruitGame, W = gameCanvas.width, H = gameCanvas.height;
  gameCtx.fillStyle = '#6d4c2f'; gameCtx.fillRect(0, 0, W, H);
  gameCtx.strokeStyle = '#5a3d24'; gameCtx.lineWidth = 3;
  for (let y = 60; y < H; y += 80) { gameCtx.beginPath(); gameCtx.moveTo(0, y); gameCtx.lineTo(W, y); gameCtx.stroke(); }
  for (const f of F.fruits) { gameCtx.save(); gameCtx.translate(f.x, f.y); gameCtx.rotate(f.r); jeuEmoji(f.e, 0, 0, 62); gameCtx.restore(); }
  for (const m of F.morceaux) { gameCtx.globalAlpha = 0.6; jeuEmoji(m.e, m.x, m.y, 40); gameCtx.globalAlpha = 1; }
  if (F.trace.length > 1) {
    gameCtx.strokeStyle = '#fff'; gameCtx.lineWidth = 6; gameCtx.lineCap = 'round'; gameCtx.shadowColor = '#9fd8ff'; gameCtx.shadowBlur = 12;
    gameCtx.beginPath(); F.trace.forEach((p, i) => (i ? gameCtx.lineTo(p.x, p.y) : gameCtx.moveTo(p.x, p.y))); gameCtx.stroke(); gameCtx.shadowBlur = 0;
  }
  gameCtx.fillStyle = '#fff'; gameCtx.font = 'bold 16px sans-serif'; gameCtx.textAlign = 'right'; gameCtx.fillText('Glisse sur les fruits, pas sur les 💣 !', W - 14, 28);
  jeuDessineBulles(); gameDrawScore();
}

// --- Jeu 13 : Memory des Animaux (retourne 2 cartes pareilles) ---
let memoGame = null;
function nouvellesCartes(M) {
  const animaux = ['🐶', '🐱', '🦊', '🐼', '🐸', '🦁', '🐵', '🐧', '🦄', '🐙', '🐢', '🐝'].sort(() => Math.random() - 0.5).slice(0, 8);
  M.cartes = [...animaux, ...animaux].sort(() => Math.random() - 0.5).map((e) => ({ e, vue: false, trouvee: false }));
  M.choix = []; M.attente = 0;
}
function initMemoGame() { jeuBulles = []; memoGame = {}; nouvellesCartes(memoGame); }
function carteRect(i) {
  const W = gameCanvas.width, H = gameCanvas.height, t = Math.min((W - 80) / 4, (H - 80) / 4) - 12;
  const c = i % 4, r = Math.floor(i / 4); return { x: W / 2 - 2 * (t + 12) + c * (t + 12) + 6, y: 50 + r * (t + 12), t };
}
function toucherCarte(x, y) {
  const M = memoGame; if (!M || gameOver || M.attente > 0) return;
  M.cartes.forEach((c, i) => {
    const r = carteRect(i); if (c.vue || c.trouvee || x < r.x || x > r.x + r.t || y < r.y || y > r.y + r.t || M.choix.length >= 2) return;
    c.vue = true; M.choix.push(i);
    if (M.choix.length === 2) {
      const [a, b] = M.choix.map((k) => M.cartes[k]);
      if (a.e === b.e) { a.trouvee = b.trouvee = true; M.choix = []; gagner(3, r.x + r.t / 2, r.y); }
      else M.attente = 40;
    }
  });
}
function updateMemoGame() {
  const M = memoGame;
  if (M.attente > 0 && --M.attente === 0) { M.choix.forEach((k) => (M.cartes[k].vue = false)); M.choix = []; }
  if (M.cartes.every((c) => c.trouvee)) { gagner(5, gameCanvas.width / 2, gameCanvas.height / 2); nouvellesCartes(M); }
}
function drawMemoGame() {
  const M = memoGame, W = gameCanvas.width, H = gameCanvas.height;
  const f = gameCtx.createLinearGradient(0, 0, W, H); f.addColorStop(0, '#4facfe'); f.addColorStop(1, '#7b5cff');
  gameCtx.fillStyle = f; gameCtx.fillRect(0, 0, W, H);
  M.cartes.forEach((c, i) => {
    const r = carteRect(i); const face = c.vue || c.trouvee;
    gameCtx.fillStyle = c.trouvee ? '#c8f7c5' : face ? '#fff' : '#ffb84d';
    gameCtx.beginPath(); gameCtx.roundRect(r.x, r.y, r.t, r.t, 14); gameCtx.fill();
    gameCtx.strokeStyle = 'rgba(0,0,0,.15)'; gameCtx.lineWidth = 3; gameCtx.stroke();
    if (face) jeuEmoji(c.e, r.x + r.t / 2, r.y + r.t / 2, r.t * 0.6);
    else { gameCtx.fillStyle = '#fff'; gameCtx.font = 'bold ' + Math.round(r.t * 0.4) + 'px sans-serif'; gameCtx.textAlign = 'center'; gameCtx.textBaseline = 'middle'; gameCtx.fillText('?', r.x + r.t / 2, r.y + r.t / 2); }
  });
  gameCtx.textBaseline = 'alphabetic';
  jeuDessineBulles(); gameDrawScore();
}

// --- Jeu 14 : Ping-Pong contre le robot (fleches haut/bas ou glisse le doigt) ---
let pongGame = null;
function initPongGame() { jeuBulles = []; const H = gameCanvas.height; pongGame = { y: H / 2, ry: H / 2, bx: 0, by: 0, vx: 0, vy: 0, attente: 40, vit: 7, doigt: null }; }
function updatePongGame() {
  const P = pongGame, W = gameCanvas.width, H = gameCanvas.height, PH = 110;
  if (gameKeysPressed.has('ArrowUp')) P.y -= 9;
  if (gameKeysPressed.has('ArrowDown')) P.y += 9;
  if (P.doigt != null) P.y += (P.doigt - P.y) * 0.35;
  P.y = Math.max(PH / 2, Math.min(H - PH / 2, P.y));
  if (P.attente > 0) { P.bx = W / 2; P.by = H / 2; if (--P.attente === 0) { const a = (Math.random() - 0.5) * 0.8; const d = Math.random() < 0.5 ? -1 : 1; P.vx = Math.cos(a) * P.vit * d; P.vy = Math.sin(a) * P.vit; } return; }
  P.ry += Math.max(-5.2, Math.min(5.2, P.by - P.ry)); // le robot n'est pas trop fort
  P.bx += P.vx; P.by += P.vy;
  if (P.by < 10 || P.by > H - 10) { P.vy = -P.vy; P.by = Math.max(10, Math.min(H - 10, P.by)); }
  const tape = (py, cote) => { const k = (P.by - py) / (PH / 2); P.vit = Math.min(15, P.vit + 0.4); const a = k * 0.9; P.vx = Math.cos(a) * P.vit * cote; P.vy = Math.sin(a) * P.vit; };
  if (P.vx < 0 && P.bx < 50 && P.bx > 25 && Math.abs(P.by - P.y) < PH / 2 + 10) { tape(P.y, 1); gagner(1, 60, P.y - 70); }
  if (P.vx > 0 && P.bx > W - 50 && P.bx < W - 25 && Math.abs(P.by - P.ry) < PH / 2 + 10) tape(P.ry, -1);
  if (P.bx < -20) { perdre(2, 80, H / 2); P.vit = 7; P.attente = 50; }
  if (P.bx > W + 20) { gagner(5, W - 80, H / 2); jeuPlus('BUT !', W / 2, H / 2 - 40, '#fff'); P.vit = 7; P.attente = 50; }
}
function drawPongGame() {
  const P = pongGame, W = gameCanvas.width, H = gameCanvas.height, PH = 110;
  gameCtx.fillStyle = '#1e7b4f'; gameCtx.fillRect(0, 0, W, H);
  gameCtx.strokeStyle = 'rgba(255,255,255,.8)'; gameCtx.lineWidth = 4; gameCtx.strokeRect(8, 8, W - 16, H - 16);
  gameCtx.setLineDash([14, 12]); gameCtx.beginPath(); gameCtx.moveTo(W / 2, 8); gameCtx.lineTo(W / 2, H - 8); gameCtx.stroke(); gameCtx.setLineDash([]);
  gameCtx.fillStyle = '#ffd54a'; gameCtx.beginPath(); gameCtx.roundRect(24, P.y - PH / 2, 18, PH, 9); gameCtx.fill();
  gameCtx.fillStyle = '#ff6b6b'; gameCtx.beginPath(); gameCtx.roundRect(W - 42, P.ry - PH / 2, 18, PH, 9); gameCtx.fill();
  jeuEmoji('🤖', W - 33, P.ry - PH / 2 - 22, 30);
  gameCtx.fillStyle = '#fff'; gameCtx.beginPath(); gameCtx.arc(P.bx, P.by, 11, 0, Math.PI * 2); gameCtx.fill();
  jeuDessineBulles(); gameDrawScore();
}

// --- Jeu 15 : Peche (fleches gauche/droite pour le bateau, Espace ou clic pour lancer l'hamecon) ---
let pecheGame = null;
function initPecheGame() { jeuBulles = []; pecheGame = { x: gameCanvas.width / 2, ligne: 0, etat: 'haut', prise: null, poissons: [], appui: false }; }
function lancerLigne() { const P = pecheGame; if (P && !gameOver && P.etat === 'haut') P.etat = 'descend'; }
function updatePecheGame() {
  const P = pecheGame, W = gameCanvas.width, H = gameCanvas.height, eau = 130;
  if (P.etat === 'haut') { if (gameKeysPressed.has('ArrowLeft')) P.x -= 7; if (gameKeysPressed.has('ArrowRight')) P.x += 7; }
  P.x = Math.max(60, Math.min(W - 60, P.x));
  const appui = gameKeysPressed.has(' ') || gameKeysPressed.has('ArrowDown'); if (appui && !P.appui) lancerLigne(); P.appui = appui;
  if (P.etat === 'descend') { P.ligne += 7; if (P.ligne > H - eau - 20) P.etat = 'monte'; }
  if (P.etat === 'monte') { P.ligne -= P.prise ? 6 : 9; if (P.ligne <= 0) { P.ligne = 0; P.etat = 'haut'; if (P.prise) { const v = P.prise.v; if (v < 0) perdre(-v, P.x, eau - 40); else gagner(v, P.x, eau - 40); P.prise = null; } } }
  if (gameFrame % 40 === 0 && P.poissons.length < 9) {
    const r = Math.random(); const d = Math.random() < 0.5 ? 1 : -1;
    const sorte = r < 0.1 ? ['🐙', 5] : r < 0.25 ? ['🐡', 3] : r < 0.4 ? ['👢', -1] : r < 0.7 ? ['🐟', 1] : ['🐠', 2];
    P.poissons.push({ x: d > 0 ? -40 : W + 40, y: eau + 60 + Math.random() * (H - eau - 110), d, v: sorte[1], e: sorte[0], vit: 1.5 + Math.random() * 2.5 });
  }
  const hy = eau + P.ligne;
  P.poissons = P.poissons.filter((f) => {
    f.x += f.d * f.vit;
    if (!P.prise && P.etat !== 'haut' && Math.hypot(f.x - P.x, f.y - hy) < 34) { P.prise = f; P.etat = 'monte'; return false; }
    return f.x > -60 && f.x < W + 60;
  });
}
function drawPecheGame() {
  const P = pecheGame, W = gameCanvas.width, H = gameCanvas.height, eau = 130;
  const ciel = gameCtx.createLinearGradient(0, 0, 0, eau); ciel.addColorStop(0, '#ffcf8b'); ciel.addColorStop(1, '#ffe9c7');
  gameCtx.fillStyle = ciel; gameCtx.fillRect(0, 0, W, eau);
  jeuEmoji('🌅', W - 80, 50, 50);
  const mer = gameCtx.createLinearGradient(0, eau, 0, H); mer.addColorStop(0, '#29a8e0'); mer.addColorStop(1, '#0a3d6b');
  gameCtx.fillStyle = mer; gameCtx.fillRect(0, eau, W, H - eau);
  gameCtx.fillStyle = '#e8c27a'; gameCtx.fillRect(0, H - 25, W, 25);
  for (let x = 20; x < W; x += 110) jeuEmoji(x % 220 ? '🪸' : '🌿', x, H - 30, 34);
  for (const f of P.poissons) jeuEmoji(f.e, f.x, f.y, 44, f.d > 0 && f.e !== '👢');
  const hy = eau + P.ligne;
  gameCtx.strokeStyle = '#333'; gameCtx.lineWidth = 2; gameCtx.beginPath(); gameCtx.moveTo(P.x + 30, eau - 50); gameCtx.lineTo(P.x, hy); gameCtx.stroke();
  if (P.prise) jeuEmoji(P.prise.e, P.x, hy + 16, 44); else jeuEmoji('🪝', P.x, hy + 8, 26);
  jeuEmoji('🚣', P.x, eau - 22, 64);
  jeuDessineBulles(); gameDrawScore();
}

// --- Jeu 16 : Jongle (clique ou touche le ballon pour qu'il ne tombe pas) ---
let jongleGame = null;
function initJongleGame() { jeuBulles = []; jongleGame = { x: gameCanvas.width / 2, y: gameCanvas.height / 3, vx: 0, vy: 0, r: 0, combo: 0 }; }
function taperBallon(x, y) {
  const J = jongleGame; if (!J || gameOver) return;
  if (Math.hypot(x - J.x, y - J.y) > 75) return;
  J.vy = -13 * Math.sqrt(gameCanvas.height / 700); J.vx = (J.x - x) * 0.18 + (Math.random() - 0.5) * 3; J.combo++;
  gagner(J.combo >= 10 ? 2 : 1, J.x, J.y - 50);
}
function updateJongleGame() {
  const J = jongleGame, W = gameCanvas.width, H = gameCanvas.height;
  J.vy += 0.38 * Math.sqrt(H / 700); J.x += J.vx; J.y += J.vy; J.r += J.vx * 0.03;
  if (J.x < 40 || J.x > W - 40) { J.vx = -J.vx; J.x = Math.max(40, Math.min(W - 40, J.x)); }
  if (J.y > H - 45) { J.y = H - 45; J.vy = -6; J.vx *= 0.5; if (J.combo > 0) perdre(2, J.x, J.y - 50); J.combo = 0; }
}
function drawJongleGame() {
  const J = jongleGame, W = gameCanvas.width, H = gameCanvas.height;
  const f = gameCtx.createLinearGradient(0, 0, 0, H); f.addColorStop(0, '#5ec8ff'); f.addColorStop(1, '#bfeaff');
  gameCtx.fillStyle = f; gameCtx.fillRect(0, 0, W, H);
  gameCtx.fillStyle = '#4caf50'; gameCtx.fillRect(0, H - 25, W, 25);
  gameCtx.fillStyle = 'rgba(0,0,0,.18)'; gameCtx.beginPath(); gameCtx.ellipse(J.x, H - 22, 30 * (0.5 + J.y / H), 6, 0, 0, Math.PI * 2); gameCtx.fill();
  gameCtx.save(); gameCtx.translate(J.x, J.y); gameCtx.rotate(J.r); jeuEmoji('⚽', 0, 0, 80); gameCtx.restore();
  gameCtx.fillStyle = '#fff'; gameCtx.font = 'bold 26px sans-serif'; gameCtx.textAlign = 'center';
  gameCtx.fillText(J.combo ? 'Combo : ' + J.combo : 'Touche le ballon !', W / 2, 50);
  jeuDessineBulles(); gameDrawScore();
}

// --- Jeu 17 : Descente a Ski (fleches gauche/droite : passe entre les drapeaux, evite les sapins) ---
let skiGame = null;
function initSkiGame() { jeuBulles = []; skiGame = { x: gameCanvas.width / 2, vx: 0, choses: [], inv: 0, traces: [] }; }
function updateSkiGame() {
  const S = skiGame, W = gameCanvas.width, H = gameCanvas.height, sy = 140;
  if (gameKeysPressed.has('ArrowLeft')) S.vx -= 0.9;
  if (gameKeysPressed.has('ArrowRight')) S.vx += 0.9;
  S.vx *= 0.88; S.x = Math.max(30, Math.min(W - 30, S.x + S.vx));
  if (S.inv > 0) S.inv--;
  const vit = 5 + Math.min(6, gameFrame / 350);
  if (gameFrame % 70 === 0) S.choses.push({ porte: true, x: 120 + Math.random() * (W - 240), y: H + 30, vu: false });
  if (gameFrame % 22 === 0) S.choses.push({ porte: false, x: Math.random() * W, y: H + 30, e: Math.random() < 0.8 ? '🌲' : '🪨' });
  S.traces.push({ x: S.x, y: sy + 20 }); S.traces.forEach((p) => (p.y -= vit)); S.traces = S.traces.filter((p) => p.y > -10);
  S.choses = S.choses.filter((c) => {
    c.y -= vit;
    if (c.porte && !c.vu && c.y < sy) { c.vu = true; if (Math.abs(S.x - c.x) < 70) gagner(2, S.x, sy - 40); }
    if (!c.porte && S.inv === 0 && Math.abs(c.x - S.x) < 28 && Math.abs(c.y - sy) < 30) { perdre(3, S.x, sy - 40); S.inv = 60; }
    return c.y > -50;
  });
}
function drawSkiGame() {
  const S = skiGame, W = gameCanvas.width, H = gameCanvas.height, sy = 140;
  gameCtx.fillStyle = '#f4fbff'; gameCtx.fillRect(0, 0, W, H);
  gameCtx.strokeStyle = 'rgba(120,160,200,.45)'; gameCtx.lineWidth = 3;
  if (S.traces.length > 1) { gameCtx.beginPath(); S.traces.forEach((p, i) => (i ? gameCtx.lineTo(p.x, p.y) : gameCtx.moveTo(p.x, p.y))); gameCtx.stroke(); }
  for (const c of S.choses) {
    if (c.porte) { jeuEmoji('🚩', c.x - 70, c.y, 34); jeuEmoji('🚩', c.x + 70, c.y, 34); if (!c.vu) { gameCtx.strokeStyle = 'rgba(255,80,80,.35)'; gameCtx.setLineDash([6, 6]); gameCtx.beginPath(); gameCtx.moveTo(c.x - 60, c.y + 10); gameCtx.lineTo(c.x + 60, c.y + 10); gameCtx.stroke(); gameCtx.setLineDash([]); } }
    else jeuEmoji(c.e, c.x, c.y, c.e === '🌲' ? 52 : 36);
  }
  if (!(S.inv > 0 && gameFrame % 8 < 4)) { gameCtx.save(); gameCtx.translate(S.x, sy); gameCtx.rotate(-S.vx * 0.05); jeuEmoji('⛷️', 0, 0, 56, S.vx > 0); gameCtx.restore(); }
  gameCtx.fillStyle = '#5a7a99'; gameCtx.font = 'bold 16px sans-serif'; gameCtx.textAlign = 'right'; gameCtx.fillText('Passe entre les 🚩 !', W - 14, 28);
  gameCtx.fillStyle = 'rgba(30,50,80,.75)'; gameCtx.beginPath(); gameCtx.roundRect(6, 8, 110, 34, 17); gameCtx.fill();
  jeuDessineBulles(); gameDrawScore();
}

function gameDrawScore() {
  gameCtx.fillStyle = 'white';
  gameCtx.font = 'bold 18px sans-serif';
  gameCtx.textAlign = 'left';
  gameCtx.fillText(`⭐ ${gameScore}`, 14, 28);
}

// --- Jeu 1 : Attrape les Étoiles (panier a gauche/droite, etoiles qui tombent, dynamite/etoile bleue pieges) ---
let starGame = null;
function randomDynamiteDelay() {
  return (10 + Math.random() * 20) * 60; // entre 10 et 30 secondes, en frames (~60 fps)
}
function initStarGame() {
  starGame = {
    paddleX: gameCanvas.width / 2 - 45, paddleW: 90, items: [],
    nextDynamiteAt: randomDynamiteDelay(),
    regularCaught: 0, blueCaught: 0, giantMilestone: 10,
  };
}
function spawnGiantStars() {
  for (let i = 0; i < 3; i++) {
    starGame.items.push({
      type: 'giant',
      x: 30 + Math.random() * (gameCanvas.width - 60),
      y: -30 - i * 60,
      speed: 2 + Math.random(),
    });
  }
}
function updateStarGame() {
  const speed = 6;
  if (gameKeysPressed.has('ArrowLeft')) starGame.paddleX -= speed;
  if (gameKeysPressed.has('ArrowRight')) starGame.paddleX += speed;
  starGame.paddleX = Math.max(0, Math.min(gameCanvas.width - starGame.paddleW, starGame.paddleX));

  if (gameFrame % 50 === 0) {
    // Une petite partie des etoiles est bleue : un bonus qui rapporte 10 points au lieu d'un seul
    const type = Math.random() < 0.08 ? 'bluestar' : 'star';
    starGame.items.push({ type, x: Math.random() * (gameCanvas.width - 20) + 10, y: -10, speed: 2.5 + Math.random() * 2.5 });
  }

  // De temps en temps (toutes les 10 a 30 secondes), une dynamite tombe parmi les etoiles :
  // l'attraper fait perdre 5 points au lieu d'en rapporter.
  if (gameFrame >= starGame.nextDynamiteAt) {
    starGame.items.push({ type: 'dynamite', x: Math.random() * (gameCanvas.width - 20) + 10, y: -10, speed: 3 + Math.random() * 2 });
    starGame.nextDynamiteAt = gameFrame + randomDynamiteDelay();
  }

  // Tous les 10 etoiles normales recuperees, 3 enormes etoiles bonus tombent d'un coup
  if (starGame.regularCaught >= starGame.giantMilestone) {
    spawnGiantStars();
    starGame.giantMilestone += 10;
  }

  const paddleY = gameCanvas.height - 30;
  starGame.items = starGame.items.filter(it => {
    it.y += it.speed;
    if (it.y >= paddleY - 10 && it.y <= paddleY + 14 && it.x >= starGame.paddleX && it.x <= starGame.paddleX + starGame.paddleW) {
      if (it.type === 'dynamite') {
        gameScore = Math.max(0, gameScore - 5);
      } else if (it.type === 'bluestar') {
        gameScore += 10;
        starGame.blueCaught++;
      } else if (it.type === 'giant') {
        gameScore += 3;
        starGame.regularCaught++;
      } else {
        gameScore++;
        starGame.regularCaught++;
      }
      return false;
    }
    return it.y < gameCanvas.height + 20;
  });
}
// Dessine une etoile a 5 branches (utilise pour l'etoile bleue piegee, sans emoji bleu disponible)
function drawStarShape(cx, cy, radius, color) {
  gameCtx.fillStyle = color;
  gameCtx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? radius : radius * 0.45;
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    const px = cx + Math.cos(angle) * r;
    const py = cy + Math.sin(angle) * r;
    if (i === 0) gameCtx.moveTo(px, py);
    else gameCtx.lineTo(px, py);
  }
  gameCtx.closePath();
  gameCtx.fill();
}

function drawStarGame() {
  if (!jeuFond(1, 'rgba(15,8,40,.6)')) { gameCtx.fillStyle = '#1b1b2f'; gameCtx.fillRect(0, 0, gameCanvas.width, gameCanvas.height); }
  gameCtx.textAlign = 'center';
  starGame.items.forEach(it => {
    if (it.type === 'dynamite') {
      gameCtx.font = '26px sans-serif';
      gameCtx.fillText('🧨', it.x, it.y);
    } else if (it.type === 'bluestar') {
      drawStarShape(it.x, it.y, 13, '#3d7fd6');
    } else if (it.type === 'giant') {
      if (!jeuDessin(5, it.x, it.y - 18, 58)) { gameCtx.font = '52px sans-serif'; gameCtx.fillText('⭐', it.x, it.y); }
    } else if (!jeuDessin(5, it.x, it.y - 9, 30)) {
      gameCtx.font = '26px sans-serif';
      gameCtx.fillText('⭐', it.x, it.y);
    }
  });

  // Panier en osier (trapeze + rebord + quelques traits de tressage), a la place de la simple barre
  const paddleY = gameCanvas.height - 30;
  const bx = starGame.paddleX;
  const bw = starGame.paddleW;
  const topY = paddleY - 6;
  const botY = paddleY + 22;
  const inset = bw * 0.12;

  // panier dessine (sauf si on a choisi une couleur de panier dans la boutique)
  const panierImg = jeuImg(({ '#ff6fae': 'boutique/bo-9.webp', '#3d8bff': 'boutique/bo-10.webp', '#2fb150': 'boutique/bo-11.webp', '#f2c200': 'boutique/bo-12.webp' })[skin('stars', '')] || 6);
  if (panierImg) { const ph = (bw + 8) * panierImg.naturalHeight / panierImg.naturalWidth; gameCtx.drawImage(panierImg, bx - 4, botY + 4 - ph, bw + 8, ph); gameCtx.globalAlpha = 0; }
  gameCtx.fillStyle = skin('stars', '#c98a4b');
  gameCtx.beginPath();
  gameCtx.moveTo(bx, topY);
  gameCtx.lineTo(bx + bw, topY);
  gameCtx.lineTo(bx + bw - inset, botY);
  gameCtx.lineTo(bx + inset, botY);
  gameCtx.closePath();
  gameCtx.fill();

  // Le panier se remplit d'etoiles au fur et a mesure qu'on en attrape (plafonne pour ne pas deborder),
  // avec quelques etoiles bleues melangees si on en a attrape.
  const MAX_FILL = 12;
  const totalCaught = starGame.regularCaught + starGame.blueCaught;
  const filled = Math.min(totalCaught, MAX_FILL);
  const blueInFill = Math.min(starGame.blueCaught, filled);
  const perRow = 4;
  const cellW = (bw - inset * 1.4) / perRow;
  gameCtx.font = '13px sans-serif';
  gameCtx.textAlign = 'center';
  for (let i = 0; i < filled; i++) {
    const row = Math.floor(i / perRow);
    const col = i % perRow;
    const fx = bx + inset * 0.7 + cellW * (col + 0.5);
    const fy = botY - 8 - row * 12;
    if (i < blueInFill) drawStarShape(fx, fy - 4, 7, '#3d7fd6');
    else gameCtx.fillText('⭐', fx, fy);
  }

  gameCtx.strokeStyle = '#8a5a2b';
  gameCtx.lineWidth = 2;
  for (let i = 1; i <= 2; i++) {
    const y = topY + (i * (botY - topY)) / 3;
    const ratio = (y - topY) / (botY - topY);
    const leftX = bx + inset * ratio;
    const rightX = bx + bw - inset * ratio;
    gameCtx.beginPath();
    gameCtx.moveTo(leftX, y);
    gameCtx.lineTo(rightX, y);
    gameCtx.stroke();
  }

  gameCtx.fillStyle = '#7c5cff';
  gameCtx.beginPath();
  gameCtx.roundRect(bx - 4, topY - 6, bw + 8, 8, 4);
  gameCtx.fill();
  gameCtx.globalAlpha = 1;

  gameDrawScore();
}

// --- Jeu 2 : Esquive l'Espace (vaisseau libre, meteorites qui tombent, tir avec Espace) ---
let spaceGame = null;
function initSpaceGame() {
  spaceGame = { x: gameCanvas.width / 2, y: gameCanvas.height - 60, meteors: [], bullets: [], hitFlash: 0, fireCooldown: 0, lives: 3 };
}
function fireSpaceBullet() {
  if (!spaceGame || spaceGame.fireCooldown > 0) return;
  spaceGame.bullets.push({ x: spaceGame.x, y: spaceGame.y - 18 });
  spaceGame.fireCooldown = 10;
}
function updateSpaceGame() {
  const speed = 5;
  if (gameKeysPressed.has('ArrowLeft')) spaceGame.x -= speed;
  if (gameKeysPressed.has('ArrowRight')) spaceGame.x += speed;
  if (gameKeysPressed.has('ArrowUp')) spaceGame.y -= speed;
  if (gameKeysPressed.has('ArrowDown')) spaceGame.y += speed;
  spaceGame.x = Math.max(16, Math.min(gameCanvas.width - 16, spaceGame.x));
  spaceGame.y = Math.max(16, Math.min(gameCanvas.height - 16, spaceGame.y));

  if (spaceGame.fireCooldown > 0) spaceGame.fireCooldown--;
  if (gameKeysPressed.has(' ')) fireSpaceBullet();

  // Plus de meteorites qu'avant : spawn plus frequent, et parfois deux d'un coup
  if (gameFrame % 12 === 0) {
    spaceGame.meteors.push({ x: Math.random() * gameCanvas.width, y: -10, speed: 3 + Math.random() * 3 });
    if (Math.random() < 0.4) {
      spaceGame.meteors.push({ x: Math.random() * gameCanvas.width, y: -10, speed: 3 + Math.random() * 3 });
    }
  }
  if (gameFrame % 30 === 0) gameScore++;
  if (spaceGame.hitFlash > 0) spaceGame.hitFlash--;

  spaceGame.bullets = spaceGame.bullets.filter(b => {
    b.y -= 9;
    return b.y > -10;
  });

  spaceGame.meteors = spaceGame.meteors.filter(m => {
    m.y += m.speed;

    // Un tir qui touche la meteorite la detruit et rapporte des points
    const hitBulletIdx = spaceGame.bullets.findIndex(b => Math.hypot(b.x - m.x, b.y - m.y) < 18);
    if (hitBulletIdx >= 0) {
      spaceGame.bullets.splice(hitBulletIdx, 1);
      gameScore += 2;
      return false;
    }

    const dist = Math.hypot(m.x - spaceGame.x, m.y - spaceGame.y);
    if (dist < 22 && spaceGame.hitFlash === 0) {
      gameScore = Math.max(0, gameScore - 3);
      spaceGame.hitFlash = 30;
      spaceGame.lives--;
      if (spaceGame.lives <= 0) endGame();
    }
    return m.y < gameCanvas.height + 20;
  });
}
function drawSpaceGame() {
  {
    gameCtx.fillStyle = spaceGame.hitFlash > 0 ? '#4a1420' : '#0b0e21';
    gameCtx.fillRect(0, 0, gameCanvas.width, gameCanvas.height);
  }
  gameCtx.font = '24px sans-serif';
  gameCtx.textAlign = 'center';
  spaceGame.meteors.forEach(m => { if (!jeuDessin(8, m.x, m.y - 6, 34)) gameCtx.fillText('☄️', m.x, m.y); });
  const dragonFeu = skin('space', '') === 'boutique/bo-4.webp';
  if (dragonFeu) {
    // boules de feu : coeur jaune, flamme orange, queue rouge qui tremble
    spaceGame.bullets.forEach(b => {
      const tr = Math.sin((gameFrame + b.x) * 0.6) * 2;
      gameCtx.fillStyle = 'rgba(230,40,0,.55)';
      gameCtx.beginPath(); gameCtx.ellipse(b.x + tr, b.y + 10, 5, 12, 0, 0, Math.PI * 2); gameCtx.fill();
      gameCtx.fillStyle = '#ff8a00';
      gameCtx.beginPath(); gameCtx.ellipse(b.x, b.y, 7, 10, 0, 0, Math.PI * 2); gameCtx.fill();
      gameCtx.fillStyle = '#ffe14d';
      gameCtx.beginPath(); gameCtx.arc(b.x, b.y - 2, 4, 0, Math.PI * 2); gameCtx.fill();
    });
  } else {
    gameCtx.fillStyle = '#4dd8ff';
    spaceGame.bullets.forEach(b => gameCtx.fillRect(b.x - 2, b.y - 8, 4, 14));
  }
  gameCtx.save();
  gameCtx.translate(spaceGame.x, spaceGame.y);
  gameCtx.font = '28px sans-serif';
  const vaisseau = skin('space', 7);
  if (!((typeof vaisseau === 'number' || /\.webp$/.test(vaisseau)) && jeuDessin(vaisseau, 0, -8, 54))) gameCtx.fillText(typeof vaisseau === 'string' && !/\.webp$/.test(vaisseau) ? vaisseau : '🚀', 0, 0);
  gameCtx.restore();

  gameCtx.font = '20px sans-serif';
  gameCtx.textAlign = 'right';
  gameCtx.fillText('❤️'.repeat(Math.max(0, spaceGame.lives)), gameCanvas.width - 14, 28);
  gameCtx.textAlign = 'left';

  gameDrawScore();
}

// --- Jeu 3 : Serpent Gourmand (grille fixe style Google Snake, dans un fond neutre) ---
let snakeGame = null;
const GOOGLE_SNAKE_COLS = 17;
const GOOGLE_SNAKE_ROWS = 15;
function initSnakeGame() {
  const cols = GOOGLE_SNAKE_COLS;
  const rows = GOOGLE_SNAKE_ROWS;
  const cell = Math.floor(Math.min(gameCanvas.width / cols, gameCanvas.height / rows));
  const offsetX = Math.round((gameCanvas.width - cell * cols) / 2);
  const offsetY = Math.round((gameCanvas.height - cell * rows) / 2);
  const startX = Math.floor(cols / 2);
  const startY = Math.floor(rows / 2);
  snakeGame = {
    cell, cols, rows, offsetX, offsetY,
    dir: { x: 1, y: 0 },
    nextDir: { x: 1, y: 0 },
    segments: [{ x: startX - 1, y: startY }, { x: startX - 2, y: startY }, { x: startX - 3, y: startY }],
    moveTimer: 0,
    moveInterval: 8,
  };
  snakeGame.segments.unshift({ x: startX, y: startY });
  spawnSnakeApple();
}
function spawnSnakeApple() {
  let pos;
  do {
    pos = { x: Math.floor(Math.random() * snakeGame.cols), y: Math.floor(Math.random() * snakeGame.rows) };
  } while (snakeGame.segments.some(s => s.x === pos.x && s.y === pos.y));
  snakeGame.apple = pos;
}
function updateSnakeGame() {
  const d = snakeGame.dir;
  if (gameKeysPressed.has('ArrowLeft') && d.x === 0) snakeGame.nextDir = { x: -1, y: 0 };
  else if (gameKeysPressed.has('ArrowRight') && d.x === 0) snakeGame.nextDir = { x: 1, y: 0 };
  else if (gameKeysPressed.has('ArrowUp') && d.y === 0) snakeGame.nextDir = { x: 0, y: -1 };
  else if (gameKeysPressed.has('ArrowDown') && d.y === 0) snakeGame.nextDir = { x: 0, y: 1 };

  snakeGame.moveTimer++;
  if (snakeGame.moveTimer < snakeGame.moveInterval) return;
  snakeGame.moveTimer = 0;
  snakeGame.dir = snakeGame.nextDir;

  const head = snakeGame.segments[0];
  const newHead = { x: head.x + snakeGame.dir.x, y: head.y + snakeGame.dir.y };

  if (newHead.x < 0 || newHead.y < 0 || newHead.x >= snakeGame.cols || newHead.y >= snakeGame.rows ||
      snakeGame.segments.some(s => s.x === newHead.x && s.y === newHead.y)) {
    endGame();
    return;
  }

  snakeGame.segments.unshift(newHead);
  if (newHead.x === snakeGame.apple.x && newHead.y === snakeGame.apple.y) {
    gameScore++;
    spawnSnakeApple();
  } else {
    snakeGame.segments.pop();
  }
}
function drawSnakeGame() {
  if (!jeuFond(3, 'rgba(0,40,0,.25)')) { gameCtx.fillStyle = '#1b1b2f'; gameCtx.fillRect(0, 0, gameCanvas.width, gameCanvas.height); }

  const { cell, cols, rows, offsetX, offsetY } = snakeGame;
  gameCtx.save();
  gameCtx.translate(offsetX, offsetY);

  for (let gy = 0; gy < rows; gy++) {
    for (let gx = 0; gx < cols; gx++) {
      gameCtx.fillStyle = (gx + gy) % 2 === 0 ? '#aad751' : '#a2d149';
      gameCtx.fillRect(gx * cell, gy * cell, cell, cell);
    }
  }

  gameCtx.fillStyle = '#4a4ae0';
  snakeGame.segments.forEach((s, i) => {
    const sc = skin('snake', ['#3c9a2f', '#58c043']);
    gameCtx.fillStyle = i === 0 ? sc[0] : sc[1];
    gameCtx.beginPath();
    gameCtx.roundRect(s.x * cell + 1, s.y * cell + 1, cell - 2, cell - 2, 6);
    gameCtx.fill();
  });

  const head = snakeGame.segments[0];
  const cx = head.x * cell + cell / 2;
  const cy = head.y * cell + cell / 2;
  const eyeOffsetX = snakeGame.dir.x * 4;
  const eyeOffsetY = snakeGame.dir.y * 4;
  const perpX = snakeGame.dir.y * 4;
  const perpY = snakeGame.dir.x * 4;
  gameCtx.fillStyle = 'white';
  [-1, 1].forEach(side => {
    gameCtx.beginPath();
    gameCtx.arc(cx + eyeOffsetX + perpX * side, cy + eyeOffsetY + perpY * side, 3, 0, Math.PI * 2);
    gameCtx.fill();
  });

  if (!skin('snake', null) && jeuImg(9)) {
    gameCtx.save(); gameCtx.translate(cx, cy);
    gameCtx.rotate(Math.atan2(snakeGame.dir.y, snakeGame.dir.x) - Math.PI / 2);
    jeuDessin(9, 0, 0, cell * 1.45); gameCtx.restore();
  }
  const ax = snakeGame.apple.x * cell + cell / 2;
  const ay = snakeGame.apple.y * cell + cell / 2;
  if (!jeuDessin(10, ax, ay, cell * 1.05)) {
  gameCtx.fillStyle = '#e0302f';
  gameCtx.beginPath();
  gameCtx.arc(ax, ay + 2, cell * 0.32, 0, Math.PI * 2);
  gameCtx.fill();
  gameCtx.strokeStyle = '#5c3a1e';
  gameCtx.lineWidth = 2;
  gameCtx.beginPath();
  gameCtx.moveTo(ax, ay - cell * 0.28);
  gameCtx.lineTo(ax, ay - cell * 0.42);
  gameCtx.stroke();
  }

  gameCtx.restore();
  gameDrawScore();
}

// --- Jeu 4 : Tir aux Ballons (pistolet qui vise a la souris, tire au clic ou avec Espace) ---
let balloonGame = null;
function initBalloonGame() {
  balloonGame = {
    balloons: [], bullets: [],
    aimX: gameCanvas.width / 2, aimY: gameCanvas.height / 2,
    fireCooldown: 0,
  };
}
function fireBalloonBullet() {
  if (!balloonGame || balloonGame.fireCooldown > 0) return;
  balloonGame.bullets.push({
    x: gameCanvas.width / 2, y: gameCanvas.height - 10,
    targetX: balloonGame.aimX, targetY: balloonGame.aimY,
  });
  balloonGame.fireCooldown = 10;
}
function updateBalloonGame() {
  if (gameFrame % 35 === 0) {
    balloonGame.balloons.push({
      x: 20 + Math.random() * (gameCanvas.width - 40),
      y: gameCanvas.height + 20,
      speed: 1.5 + Math.random() * 1.5,
      radius: 22,
    });
  }
  balloonGame.balloons = balloonGame.balloons.filter(b => {
    b.y -= b.speed;
    return b.y > -30;
  });

  if (balloonGame.fireCooldown > 0) balloonGame.fireCooldown--;
  if (gameKeysPressed.has(' ')) fireBalloonBullet();

  const bulletSpeed = 16;
  balloonGame.bullets = balloonGame.bullets.filter(bullet => {
    const dx = bullet.targetX - bullet.x;
    const dy = bullet.targetY - bullet.y;
    const dist = Math.hypot(dx, dy);
    if (dist < bulletSpeed) {
      bullet.x = bullet.targetX;
      bullet.y = bullet.targetY;
    } else {
      bullet.x += (dx / dist) * bulletSpeed;
      bullet.y += (dy / dist) * bulletSpeed;
    }

    const hitIdx = balloonGame.balloons.findIndex(b => Math.hypot(b.x - bullet.x, b.y - bullet.y) < b.radius);
    if (hitIdx >= 0) {
      balloonGame.balloons.splice(hitIdx, 1);
      gameScore++;
      return false;
    }
    return dist >= bulletSpeed; // le tir disparait une fois arrive a la cible visee, meme sans toucher
  });
}
function drawBalloonGame() {
  const grad = gameCtx.createLinearGradient(0, 0, 0, gameCanvas.height);
  grad.addColorStop(0, '#bfe3ff');
  grad.addColorStop(1, '#eaf6ff');
  if (!jeuFond(4, 'rgba(235,245,255,.72)')) { gameCtx.fillStyle = grad; gameCtx.fillRect(0, 0, gameCanvas.width, gameCanvas.height); }

  gameCtx.font = '36px sans-serif';
  gameCtx.textAlign = 'center';
  balloonGame.balloons.forEach(b => { if (!jeuDessin(11, b.x, b.y + 8, 66)) gameCtx.fillText('🎈', b.x, b.y); });

  gameCtx.fillStyle = '#ff9a3d';
  balloonGame.bullets.forEach(bullet => {
    gameCtx.beginPath();
    gameCtx.arc(bullet.x, bullet.y, 4, 0, Math.PI * 2);
    gameCtx.fill();
  });

  if (!jeuDessin(12, balloonGame.aimX, balloonGame.aimY, 44)) {
  gameCtx.strokeStyle = '#e0245e';
  gameCtx.lineWidth = 2;
  gameCtx.beginPath();
  gameCtx.arc(balloonGame.aimX, balloonGame.aimY, 16, 0, Math.PI * 2);
  gameCtx.moveTo(balloonGame.aimX - 22, balloonGame.aimY);
  gameCtx.lineTo(balloonGame.aimX + 22, balloonGame.aimY);
  gameCtx.moveTo(balloonGame.aimX, balloonGame.aimY - 22);
  gameCtx.lineTo(balloonGame.aimX, balloonGame.aimY + 22);
  gameCtx.stroke();
  }

  gameCtx.save();
  gameCtx.translate(gameCanvas.width / 2, gameCanvas.height - 10);
  const angle = Math.atan2(balloonGame.aimY - (gameCanvas.height - 10), balloonGame.aimX - gameCanvas.width / 2);
  gameCtx.rotate(angle + Math.PI / 2);
  gameCtx.font = '30px sans-serif';
  const arme = skin('balloons', 'boutique/bo-13.webp');
  const pencheArme = { 'boutique/bo-13.webp': -0.55, 'boutique/bo-14.webp': -0.75, 'boutique/bo-15.webp': -1.45, 'boutique/bo-16.webp': -0.7 }[arme];
  if (pencheArme !== undefined && jeuImg(arme)) { gameCtx.rotate(pencheArme); jeuDessin(arme, 0, -26, 66); }
  else gameCtx.fillText(/\.webp$/.test(arme) ? '🔫' : arme, 0, 0);
  gameCtx.restore();

  gameCtx.fillStyle = '#26263a';
  gameCtx.font = 'bold 18px sans-serif';
  gameCtx.fillText(`⭐ ${gameScore}`, gameCanvas.width / 2, 28);
  gameCtx.textAlign = 'left';
}


// Pont pour les autres fichiers (lecons, langues, serie) : ils peuvent donner des etoiles et parler a la mini-IA
window.ProfAide = {
  addStars: (n) => addStars(n),
  adminPost: (url, extra) => adminPost(url, extra),
  saveBrain: () => saveBrain(),
  get miniIA() { return miniIA; },
  get matiere() { return subject && subject.label; },
  get classe() { return grade; },
  get compte() { return villeAccount ? villeAccount.name : null; },
  spendStars: (n) => spendStars(n),
  get estAdmin() { return isAdmin(); },
  // Seulement pour les pages « Outils IA » ouvertes dans l'Espace admin
  adminIdentite: () => (isAdmin() ? { name: villeAccount.name, code: villeAccount.code } : null),
};

})();
