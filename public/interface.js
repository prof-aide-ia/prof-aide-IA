// Les boutons d'activites en tuiles de couleur, rangees sur plusieurs lignes (plus rien ne depasse).
(function () {
  const zone = document.querySelector('.extra-buttons');
  if (!zone) return;
  const COUL = {
    monIABtn: '#7b5cff', interroBtn: '#ff7a00', openVideoBtn: '#e53935', openFicheBtn: '#1cb0f6', openGamesBtn: '#58cc02',
    openLeconsBtn: '#3d5afe', openClassementBtn: '#ffb300', openBoutiqueBtn: '#ff4b8b', openVisageBtn: '#ff8a65',
    openZooBtn: '#43a047', openEchecsBtn: '#455a64', openLanguesBtn: '#00bfa5', tuileQcm: '#8e24aa', tuileEval: '#00897b', tuileEcrit: '#f4511e',
  };
  // les icones dessinees avec ChatGPT (icones/act-N.webp)
  const ICONES = { monIABtn: 1, interroBtn: 2, openVideoBtn: 3, openFicheBtn: 4, openGamesBtn: 5, openLeconsBtn: 6, openClassementBtn: 7, openBoutiqueBtn: 8, openVisageBtn: 9, openZooBtn: 10, openEchecsBtn: 11, openLanguesBtn: 12 };
  const css = document.createElement('style');
  css.textContent = `
  .extra-buttons{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(86px,1fr));gap:10px;margin-top:14px}
  .extra-buttons .extra-btn{flex:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;min-height:80px;padding:8px 4px;border:0!important;border-radius:18px;background:var(--eb,#7b5cff)!important;color:#fff!important;font-weight:800;font-size:.76em;line-height:1.15;text-align:center;box-shadow:0 5px 0 rgba(0,0,0,.22);transition:transform .1s,box-shadow .1s;word-break:break-word}
  .extra-buttons .extra-btn:hover{transform:translateY(-2px);filter:brightness(1.07)}
  .extra-buttons .extra-btn:active{transform:translateY(4px);box-shadow:0 1px 0 rgba(0,0,0,.22)}
  .extra-buttons .extra-btn.active{outline:3px solid #ffd54a;outline-offset:2px}
  .extra-buttons .eb-ic img{width:48px;height:48px;object-fit:contain;display:block;filter:drop-shadow(0 2px 0 rgba(0,0,0,.25)) drop-shadow(0 0 1px #fff)}
  .extra-buttons .eb-ic{font-size:2.1em;line-height:1;filter:drop-shadow(0 2px 0 rgba(0,0,0,.15))}
  .activites-large{max-width:1076px;margin:16px auto 24px;background:var(--panel,#fff);border-radius:16px;box-shadow:0 8px 24px rgba(90,63,214,.12);padding:14px 16px 18px;box-sizing:border-box}
  .activites-large .extra-buttons{grid-template-columns:repeat(auto-fill,minmax(112px,1fr));margin-top:10px}
  .activites-large .extra-titre{margin-top:0!important}
  .extra-titre{margin:16px 0 0;font-weight:900;color:var(--accent-dark,#5b3fd1);font-size:.95em}`;
  document.head.appendChild(css);
  if (!document.querySelector('.extra-titre')) {
    const t = document.createElement('div'); t.className = 'extra-titre'; t.textContent = '✨ Toutes les activités';
    // les tuiles vont sous le prof ET le tableau, sur toute la largeur
    const espace = document.querySelector('#mainApp .workspace');
    if (espace) {
      const large = document.createElement('div'); large.className = 'activites-large';
      large.append(t, zone);
      espace.parentNode.insertBefore(large, espace.nextSibling);
    } else zone.parentNode.insertBefore(t, zone);
  }
  // met l'emoji en grand au-dessus du texte
  const emo = /^(\p{Extended_Pictographic}(️|‍\p{Extended_Pictographic})*)\s*/u;
  function arranger() {
    for (const b of zone.querySelectorAll('.extra-btn')) {
      if (COUL[b.id]) b.style.setProperty('--eb', COUL[b.id]);
      if (b.querySelector('.eb-ic')) continue;
      const txt = b.textContent.trim(); const m = emo.exec(txt);
      if (!m) continue;
      b.innerHTML = '';
      const ic = document.createElement('span'); ic.className = 'eb-ic';
      if (ICONES[b.id]) { const im = document.createElement('img'); im.src = 'icones/act-' + ICONES[b.id] + '.webp'; im.alt = ''; im.width = 48; im.height = 48; im.draggable = false; ic.appendChild(im); } else ic.textContent = m[1];
      const lb = document.createElement('span'); lb.textContent = txt.slice(m[0].length);
      b.append(ic, lb);
    }
  }
  // Les questions : avant elles etaient cachees dans un onglet, maintenant ce sont des tuiles
  const QUESTIONS = [['tuileQcm', '🎯 QCM', 'launchQuizBtn'], ['tuileEval', '📋 Évaluation', 'launchEvalBtn'], ['tuileEcrit', '✍️ Réponses écrites', 'launchEcritBtn']];
  let apres = document.getElementById('openVideoBtn');
  for (const [id, txt, cible] of QUESTIONS) {
    if (document.getElementById(id) || !document.getElementById(cible)) continue;
    const b = document.createElement('button'); b.id = id; b.className = 'extra-btn'; b.textContent = txt;
    b.title = document.getElementById(cible).textContent.trim();
    b.onclick = () => document.getElementById(cible).click();
    if (apres && apres.parentNode === zone) { zone.insertBefore(b, apres.nextSibling); apres = b; } else zone.appendChild(b);
  }
  // l'onglet "Questions" n'est plus utile
  const ongletQ = document.getElementById('modeQuestionsTab'); if (ongletQ) ongletQ.style.display = 'none';
  arranger();
  new MutationObserver(arranger).observe(zone, { childList: true, subtree: true, characterData: true });
})();
