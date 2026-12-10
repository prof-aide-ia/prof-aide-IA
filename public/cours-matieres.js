// Lecons pour toutes les matieres : un chemin de 30 lecons pour ta classe,
// chaque lecon = un petit cours + 6 questions, au niveau choisi par la mini-IA.
(function () {
  const box = document.getElementById('coursLangues');
  if (!box) return;
  const B = () => document.getElementById('clBox');
  const get = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || 'null') || d; } catch (e) { return d; } };
  const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffleIdx = (n) => { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  let prog = get('coursMatieresProgres', {});
  const post = async (url, body) => { const r = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }); const d = await r.json(); if (!r.ok) throw new Error(d.error || 'Erreur'); return d; };
  const close = () => { box.style.display = 'none'; try { speechSynthesis.cancel(); } catch (e) {} };
  function top(title, back) {
    return `<div class="cl-top">${back ? '<button class="cl-close" data-back="1">⬅</button>' : ''}<h2>${title}</h2><button class="cl-close" data-x="1">✖</button></div>`;
  }
  function wire(backFn) {
    B().querySelectorAll('[data-x]').forEach((b) => (b.onclick = close));
    B().querySelectorAll('[data-back]').forEach((b) => (b.onclick = backFn));
  }
  function attente(txt, back) { B().innerHTML = top('⏳ ' + txt) + '<p>Le prof prépare ça, quelques secondes…</p>'; wire(back); }
  function erreur(e, retry) {
    B().innerHTML = top('😕 Oups') + `<p>${esc(e.message || 'Erreur')}</p><button class="cl-go" id="cmRe">Réessayer</button>`;
    wire(); document.getElementById('cmRe').onclick = retry;
  }
  // Ce que le site sait de l'eleve (variables de app.js)
  const ctx = () => {
    let m = null, c = null;
    try { m = window.ProfAide.matiere; } catch (e) {}
    try { c = window.ProfAide.classe; } catch (e) {}
    return { m, c };
  };
  const niveau = (m) => { try { return MiniIA.chooseLevel(window.ProfAide.miniIA, m); } catch (e) { return 'normal'; } };
  const NIV = { facile: '🟢 facile', normal: '🟡 normal', difficile: '🔴 difficile' };

  async function ouvrir() {
    box.style.display = 'block';
    const { m, c } = ctx();
    if (!m || !c || /devoirs/i.test(m)) {
      B().innerHTML = top('📘 Leçons') + '<p>Choisis d\'abord ta classe et une matière (pas « Mes devoirs »), puis reviens ici !</p>';
      return wire();
    }
    attente('Je prépare tes leçons de ' + esc(m));
    try { chemin(m, c, await chargerPlan(m, c)); } catch (e) { erreur(e, ouvrir); }
  }
  // 500 lecons en 10 chapitres de 50 : on fabrique le chapitre suivant quand il reste 5 lecons
  async function chargerPlan(m, c) {
    const n = prog[m + '|' + c] || 0;
    const besoin = Math.min(9, Math.floor((n + 5) / 50));
    const titres = [];
    for (let ch = 0; ch <= besoin; ch++) titres.push(...(await post('/api/cours/plan', { matiere: m, classe: c, chapitre: ch })).titres);
    return { titres };
  }

  function chemin(m, c, plan) {
    const k = m + '|' + c; const n = prog[k] || 0; const niv = niveau(m);
    let html = top('📘 ' + esc(m) + ' · ' + esc(c)) +
      `<div class="cl-info">📚 ${n} / 500 leçons réussies · chapitre ${Math.floor(n / 50) + 1} / 10 · 🧠 La mini-IA a choisi le niveau <b>${NIV[niv] || niv}</b> pour toi` +
      (window.texteSerie ? '<br>' + window.texteSerie() : '') + '</div><div class="cl-path">';
    plan.titres.forEach((t, i) => {
      const cls = i < n ? 'done' : i === n ? '' : 'lock';
      if (i % 50 === 0) html += `<div class="cl-banner b2"><b>📗 Chapitre ${i / 50 + 1} / 10</b></div>`;
      else if (i % 10 === 0) html += `<div class="cl-banner ${['', 'b3'][(i / 10) % 2]}"><b>Unité ${i / 10 + 1}</b> · leçons ${i + 1} à ${i + 10}</div>`;
      html += `<div class="cl-node" style="transform:translateX(${Math.round(Math.sin(i * 0.9) * 70)}px)">${cls === '' ? '<div class="cl-start">COMMENCER</div>' : ''}<button class="cl-step ${cls} ${cls === '' ? 'cur' : ''}" data-i="${i}" ${cls === 'lock' ? 'disabled' : ''}>${cls === 'done' ? '⭐' : cls === 'lock' ? '🔒' : esc(t.emoji)}</button><div class="cl-lbl">${i + 1}. ${esc(t.titre)}</div></div>`;
    });
    B().innerHTML = html + '</div>';
    wire();
    B().querySelectorAll('.cl-step:not(.lock)').forEach((b) => (b.onclick = () => charger(m, c, plan, Number(b.dataset.i))));
    const cur = B().querySelector(`.cl-step[data-i="${Math.max(0, n - 1)}"]`); if (cur) cur.scrollIntoView({ block: 'center' });
  }

  async function charger(m, c, plan, i) {
    const niv = niveau(m);
    attente('Leçon ' + (i + 1) + ' : ' + esc(plan.titres[i].titre), () => chemin(m, c, plan));
    try { lecon(m, c, plan, i, await post('/api/cours/lecon', { matiere: m, classe: c, n: i + 1, niveau: niv })); } catch (e) { erreur(e, () => charger(m, c, plan, i)); }
  }

  function lecon(m, c, plan, idx, L) {
    const retour = () => chemin(m, c, plan);
    // 1) La lecon : on choisit entre la lecon a lire et la carte mentale
    let vue = get('coursVue', 'lecon');
    const COUL = ['#ff7043', '#1cb0f6', '#58cc02', '#a560ff', '#ffb300', '#ff4b8b'];
    function texteLecon() {
      if (!L.parties || !L.parties.length) return '<p>' + esc(L.cours) + '</p>';
      return (L.accroche ? '<p class="cm-accroche">' + esc(L.accroche) + '</p>' : '') +
        L.parties.map((p, k) => '<div class="cm-partie" style="--c:' + COUL[k % COUL.length] + '"><b>' + (k + 1) + '. ' + esc(p.titre) + '</b><p>' + esc(p.texte) + '</p></div>').join('');
    }
    // la carte mentale : l'idee au centre, les branches autour (si la lecon n'en a pas, on la fabrique avec les parties)
    function carteMentale() {
      const C = L.carte && L.carte.branches && L.carte.branches.length ? L.carte : {
        centre: L.titre,
        branches: [...(L.parties || []).map((p) => ({ titre: p.titre, idees: p.texte.split(/(?<=[.!?])\s+/).slice(0, 2).map((x) => x.slice(0, 60)) })),
          ...(L.exemple ? [{ titre: 'Exemple', idees: [L.exemple.slice(0, 70)] }] : []), ...(L.astuce ? [{ titre: 'Astuce', idees: [L.astuce.slice(0, 70)] }] : [])],
      };
      const br = C.branches.slice(0, 6);
      const moitie = Math.ceil(br.length / 2);
      const branche = (x, k) => '<div class="cm-br" style="--c:' + COUL[k % COUL.length] + '"><b>' + esc(x.titre) + '</b>' + (x.idees || []).map((i) => '<span>' + esc(i) + '</span>').join('') + '</div>';
      return '<div class="cm-carte"><div class="cm-col">' + br.slice(0, moitie).map((x, k) => branche(x, k)).join('') + '</div>' +
        '<div class="cm-centre"><span>' + esc(C.centre || L.titre) + '</span></div>' +
        '<div class="cm-col">' + br.slice(moitie).map((x, k) => branche(x, k + moitie)).join('') + '</div></div>';
    }
    function afficher() {
      const corps = vue === 'carte' ? carteMentale() :
        '<div class="cl-info cm-lecon">' + texteLecon() +
        (L.exemple ? '<div class="cm-boite ex"><b>✏️ Exemple</b><p>' + esc(L.exemple) + '</p></div>' : '') +
        (L.erreur ? '<div class="cm-boite err"><b>⚠️ Attention au piège</b><p>' + esc(L.erreur) + '</p></div>' : '') +
        (L.astuce ? '<div class="cm-boite ast"><b>💡 Astuce</b><p>' + esc(L.astuce) + '</p></div>' : '') +
        (L.resume && L.resume.length ? '<div class="cm-boite res"><b>📌 À retenir</b><ul>' + L.resume.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul></div>' : '') + '</div>';
      B().innerHTML = top(esc(plan.titres[idx].emoji) + ' ' + esc(L.titre), true) +
        '<div class="cm-choix"><button class="' + (vue === 'lecon' ? 'on' : '') + '" data-vue="lecon">📖 Leçon</button><button class="' + (vue === 'carte' ? 'on' : '') + '" data-vue="carte">🧠 Carte mentale</button></div>' + corps +
        '<p><small>Niveau : ' + (NIV[L.niveau] || L.niveau) + '</small></p><button class="cl-go blue" id="cmLire">🔊 Écouter le cours</button><button class="cl-go" id="cmGo">J\'ai compris, je m\'entraîne !</button>';
      wire(retour);
      B().querySelectorAll('[data-vue]').forEach((x) => (x.onclick = () => { vue = x.dataset.vue; put('coursVue', vue); afficher(); }));
      document.getElementById('cmLire').onclick = () => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance([L.cours, L.exemple, L.erreur, L.astuce].filter(Boolean).join(' ')); u.lang = 'fr-FR'; speechSynthesis.speak(u); } catch (e) {} };
      document.getElementById('cmGo').onclick = () => { try { speechSynthesis.cancel(); } catch (e) {} quiz(); };
    }
    afficher();

    // 2) Les questions, avec 3 coeurs
    function quiz() {
      let i = 0, coeurs = 3, bonnes = 0;
      const Q = L.questions;
      function show() {
        const q = Q[i]; const ordre = shuffleIdx(q.choix.length);
        B().innerHTML = `<div class="cl-top"><button class="cl-close" data-back="1">✖</button><div class="cl-bar"><i style="width:${(i / Q.length) * 100}%"></i></div><b>${'❤️'.repeat(coeurs)}${'🤍'.repeat(3 - coeurs)}</b></div>` +
          `<div class="cl-q">${esc(q.q)}</div><div class="cl-opts">` + ordre.map((k) => `<button class="cl-opt" data-k="${k}">${esc(q.choix[k])}</button>`).join('') + '</div>';
        wire(retour);
        B().querySelectorAll('.cl-opt').forEach((b) => (b.onclick = () => {
          const ok = Number(b.dataset.k) === q.bonne;
          b.classList.add(ok ? 'ok' : 'ko');
          if (!ok) { coeurs--; const bon = B().querySelector(`.cl-opt[data-k="${q.bonne}"]`); if (bon) bon.classList.add('ok'); } else bonnes++;
          try { MiniIA.record(window.ProfAide.miniIA, m, { level: L.niveau, index: i, total: Q.length, guess: 0.25 }, ok); } catch (e) {}
          B().querySelectorAll('.cl-opt').forEach((x) => { x.disabled = true; });
          const msg = document.createElement('div');
          msg.className = 'cl-msg ' + (ok ? 'ok' : 'ko');
          msg.textContent = (ok ? '✅ Bravo ! ' : '❌ Pas tout à fait. ') + (q.pourquoi || '');
          const go = document.createElement('button'); go.className = 'cl-go'; go.textContent = 'Continuer';
          go.onclick = () => { i++; if (coeurs <= 0) return fin(false); if (i >= Q.length) return fin(true); show(); };
          const sheet = document.createElement('div'); sheet.className = 'cl-sheet ' + (ok ? 'ok' : 'ko'); const inner = document.createElement('div'); inner.append(msg, go); sheet.appendChild(inner); B().appendChild(sheet);
        }));
      }
      function fin(reussi) {
        try { MiniIA.endQuiz(window.ProfAide.miniIA, m, bonnes, Q.length); window.ProfAide.saveBrain(); } catch (e) {}
        if (!reussi) {
          B().innerHTML = top('💔 Plus de cœurs') + '<p class="cl-q" style="text-align:center">Pas grave ! Relis le cours et réessaie. La mini-IA va adapter le niveau.</p><button class="cl-go" id="cmRe">Revoir le cours</button>';
          wire(); document.getElementById('cmRe').onclick = () => charger(m, c, plan, idx); return;
        }
        const gain = coeurs === 3 ? 5 : 3;
        const k = m + '|' + c;
        if ((prog[k] || 0) <= idx) { prog[k] = idx + 1; put('coursMatieresProgres', prog); }
        try { if (window.ProfAide) window.ProfAide.addStars(gain); } catch (e) {}
        try { if (window.marquerSerie) window.marquerSerie(); } catch (e) {}
        B().innerHTML = top('🎉 Leçon réussie !') + '<div style="text-align:center"><img src="images/trophee-lecon.webp" alt="" style="width:140px;height:140px;object-fit:contain;mix-blend-mode:multiply"></div>' + `<p class="cl-q" style="text-align:center">${bonnes} / ${Q.length} bonnes réponses<br>+${gain} ⭐</p>` +
          (window.texteSerie ? `<div class="cl-info">${window.texteSerie()}</div>` : '') + '<button class="cl-go" id="cmNext">Continuer</button>';
        wire(); document.getElementById('cmNext').onclick = async () => { attente('Je prépare la suite'); try { chemin(m, c, await chargerPlan(m, c)); } catch (e) { erreur(e, retour); } };
      }
      show();
    }
  }

  const css = document.createElement('style');
  css.textContent = '#coursLangues .cm-choix{display:flex;gap:6px;background:#eef1f8;border-radius:16px;padding:5px;margin:8px 0 12px}#coursLangues .cm-choix button{flex:1;border:0;border-radius:12px;padding:10px;font-weight:800;font-size:15px;background:transparent;color:#56607a;cursor:pointer}#coursLangues .cm-choix button.on{background:#fff;color:#1cb0f6;box-shadow:0 2px 0 #d5dbe8}' +
    '#coursLangues .cm-lecon p{margin:6px 0;line-height:1.5}#coursLangues .cm-accroche{font-size:16px;font-weight:700;color:#3c2a8a}#coursLangues .cm-partie{border-left:5px solid var(--c);padding:4px 0 4px 10px;margin:10px 0}#coursLangues .cm-partie b{color:var(--c)}' +
    '#coursLangues .cm-boite{border-radius:14px;padding:8px 12px;margin:10px 0}#coursLangues .cm-boite p,#coursLangues .cm-boite ul{margin:4px 0}#coursLangues .cm-boite.ex{background:#eaf6ff}#coursLangues .cm-boite.err{background:#fff0ef}#coursLangues .cm-boite.ast{background:#fff8dc}#coursLangues .cm-boite.res{background:#eaffd9}' +
    '#coursLangues .cm-carte{display:grid;grid-template-columns:1fr auto 1fr;gap:10px;align-items:center;margin:10px 0;padding:14px 8px;border-radius:20px;background:radial-gradient(circle at center,#f3eaff,#fff 70%)}#coursLangues .cm-col{display:flex;flex-direction:column;gap:10px}' +
    '#coursLangues .cm-centre{display:flex;align-items:center;justify-content:center;width:120px;height:120px;border-radius:50%;background:linear-gradient(135deg,#7b5cff,#1cb0f6);color:#fff;font-weight:800;text-align:center;padding:10px;box-sizing:border-box;box-shadow:0 6px 0 #4b3fd6;font-size:14px}' +
    '#coursLangues .cm-br{position:relative;border:3px solid var(--c);border-radius:16px;background:#fff;padding:6px 8px;display:flex;flex-direction:column;gap:3px}#coursLangues .cm-br b{color:var(--c);font-size:14px}#coursLangues .cm-br span{font-size:12px;background:color-mix(in srgb,var(--c) 14%,#fff);border-radius:8px;padding:2px 6px}' +
    '#coursLangues .cm-col:first-child .cm-br::after,#coursLangues .cm-col:last-child .cm-br::before{content:"";position:absolute;top:50%;width:10px;height:3px;background:var(--c)}#coursLangues .cm-col:first-child .cm-br::after{right:-13px}#coursLangues .cm-col:last-child .cm-br::before{left:-13px}' +
    '@media (max-width:520px){#coursLangues .cm-carte{grid-template-columns:1fr}#coursLangues .cm-centre{margin:0 auto;order:-1}#coursLangues .cm-br::after,#coursLangues .cm-br::before{display:none}}';
  document.head.appendChild(css);

  window.ouvrirCoursMatieres = ouvrir;
  const apres = document.getElementById('openLanguesBtn') || document.getElementById('openGamesBtn');
  if (apres && !document.getElementById('openLeconsBtn')) {
    const b = document.createElement('button');
    b.id = 'openLeconsBtn'; b.className = 'extra-btn'; b.textContent = '📘 Leçons';
    b.onclick = ouvrir;
    apres.parentNode.insertBefore(b, apres);
  }
})();
