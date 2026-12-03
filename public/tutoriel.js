// Tutoriel : s'affiche la premiere fois qu'on vient sur le site. On peut le passer.
// Le bouton ❓ en bas a gauche le relance.
(function () {
  const ETAPES = [
    ['👋', 'Bienvenue sur Prof Aide IA !', 'Ici, un prof virtuel t\'aide à comprendre tes devoirs… sans te donner la réponse. Je te montre tout en 1 minute !'],
    ['👩‍🏫', 'Choisis ton prof', 'Madame Virtuelle ou Monsieur Virtuel. Ensuite tu choisis ta classe (du CP à la Terminale) et ta matière.', 'selectScreen'],
    ['💬', 'Pose ta question', 'Écris ta question, parle avec le 🎤 micro, ou prends ton exercice en 📷 photo. Le prof t\'explique pas à pas.', 'textInput'],
    ['📝', 'Quiz et fiches', 'Entraîne-toi avec des quiz, et télécharge des fiches de révision.', 'launchQuizBtn'],
    ['📘', 'Leçons', '500 leçons dans chaque matière, adaptées à ta classe et à ton niveau. La mini-IA choisit si c\'est facile, normal ou difficile.', 'openLeconsBtn'],
    ['🦜', 'Langues', 'Apprends l\'anglais, l\'espagnol, le chinois… avec des exercices où tu écoutes et tu parles.', 'openLanguesBtn'],
    ['⭐', 'Gagne des étoiles', 'Chaque bonne réponse te donne des étoiles ⭐. Ta 🔥 série monte si tu travailles tous les jours.', 'starsBadge'],
    ['🛍️', 'Dépense tes étoiles', 'Achète des personnages dans la 🛍️ Boutique, des visages dans 😀 Mon visage, et des animaux pour ton 🦁 Zoo !', 'openBoutiqueBtn'],
    ['🎮', 'Joue', 'Des mini-jeux et des ♟️ échecs contre l\'ordinateur.', 'openGamesBtn'],
    ['🏫', 'Tableau d\'honneur', 'Les meilleurs élèves de la semaine. Travaille 7 jours sur 7 pour monter de niveau (il y a 15 niveaux) !', 'openClassementBtn'],
    ['🚀', 'C\'est parti !', 'Tu peux revoir ce tutoriel quand tu veux avec le bouton ❓ en bas à gauche. Bon travail !'],
  ];
  let k = 0, lumiere = null;
  const fond = document.createElement('div');
  fond.id = 'tutoFond';
  document.body.appendChild(fond);

  function eteindre() { if (lumiere) { lumiere.classList.remove('tuto-lumiere'); lumiere = null; } }
  function fermer() {
    eteindre(); fond.style.display = 'none';
    try { localStorage.setItem('tutoVu', '1'); } catch (e) {}
  }
  function montrer() {
    eteindre();
    const [em, titre, txt, cible] = ETAPES[k];
    const el = cible && document.getElementById(cible);
    if (el && el.offsetParent !== null) { lumiere = el; el.classList.add('tuto-lumiere'); try { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {} }
    fond.innerHTML = `<div class="tuto-carte"><div class="tuto-em">${em}</div><h3>${titre}</h3><p>${txt}</p>` +
      `<div class="tuto-points">${ETAPES.map((_, i) => `<span class="${i === k ? 'on' : ''}"></span>`).join('')}</div>` +
      `<div class="tuto-btns">${k > 0 ? '<button id="tutoAvant">⬅️</button>' : ''}<button id="tutoPasser">⏭️ Passer</button><button id="tutoSuite" class="go">${k === ETAPES.length - 1 ? '✅ C\'est parti !' : 'Suivant ➡️'}</button></div></div>`;
    fond.style.display = 'flex';
    document.getElementById('tutoPasser').onclick = fermer;
    document.getElementById('tutoSuite').onclick = () => { if (k >= ETAPES.length - 1) return fermer(); k++; montrer(); };
    const av = document.getElementById('tutoAvant'); if (av) av.onclick = () => { k--; montrer(); };
  }
  function lancer() { k = 0; montrer(); }
  window.lancerTutoriel = lancer;

  const css = document.createElement('style');
  css.textContent = `#tutoFond{position:fixed;inset:0;z-index:99999;display:none;align-items:flex-end;justify-content:center;background:rgba(10,20,40,.45);padding:16px;pointer-events:auto}
#tutoFond .tuto-carte{background:#fff;color:#222;border-radius:24px;max-width:420px;width:100%;padding:20px;text-align:center;box-shadow:0 8px 0 #d5dbea,0 10px 40px rgba(0,0,0,.3);animation:tutoMonte .35s ease-out;margin-bottom:4vh}
#tutoFond .tuto-em{font-size:56px;line-height:1}
#tutoFond h3{margin:8px 0;font-size:22px}
#tutoFond p{margin:0 0 12px;line-height:1.4}
#tutoFond .tuto-points{display:flex;gap:5px;justify-content:center;margin-bottom:12px}
#tutoFond .tuto-points span{width:8px;height:8px;border-radius:50%;background:#d5dbea}#tutoFond .tuto-points span.on{background:#58cc02;width:20px;border-radius:4px}
#tutoFond .tuto-btns{display:flex;gap:8px;justify-content:center}
#tutoFond button{border:0;border-radius:14px;padding:10px 14px;font-size:16px;font-weight:bold;cursor:pointer;background:#e9edf5;color:#445}
#tutoFond button.go{background:#58cc02;color:#fff;box-shadow:0 4px 0 #46a302;flex:1}
.tuto-lumiere{position:relative;z-index:100000!important;outline:4px solid #ffc800!important;outline-offset:3px;border-radius:12px;animation:tutoBrille 1s infinite alternate}
#tutoAide{position:fixed;left:12px;bottom:12px;z-index:9000;width:42px;height:42px;border-radius:50%;border:0;background:#1cb0f6;color:#fff;font-size:20px;box-shadow:0 4px 0 #1287c2;cursor:pointer}
@keyframes tutoMonte{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}
@keyframes tutoBrille{from{outline-color:#ffc800}to{outline-color:#ff7a00}}`;
  document.head.appendChild(css);

  const aide = document.createElement('button');
  aide.id = 'tutoAide'; aide.title = 'Revoir le tutoriel'; aide.textContent = '❓';
  aide.onclick = lancer;
  document.body.appendChild(aide);

  let vu = false; try { vu = localStorage.getItem('tutoVu') === '1'; } catch (e) {}
  if (!vu) setTimeout(lancer, 900);
})();
