// Ecran "Apprendre une langue" : 100 lecons (50 ouvertes au debut, toujours 5 d'avance),
// mots + phrases a construire + ecoute, 3 coeurs, etoiles, et la mini-IA refait les mots rates.
(function () {
  const STATIC = window.COURS_LANGUES || {};
  const TOTAL = 100;
  let LANGUES = {};
  for (const k of Object.keys(STATIC)) LANGUES[k] = { nom: STATIC[k].nom, drapeau: STATIC[k].drapeau, voix: STATIC[k].voix };
  let THEMES = [];
  const get = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || 'null') || d; } catch (e) { return d; } };
  const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  let prog = get('coursLanguesProgres', {});
  let fautes = get('coursLanguesFautes', {}); // mots rates par langue (la mini-IA les refait)
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[.,!?¿¡;:'"«»。、？！]/g, '').replace(/\s+/g, ' ').trim();
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const serie = () => { try { if (window.marquerSerie) window.marquerSerie(); } catch (e) {} };

  fetch('/api/langues').then((r) => r.json()).then((d) => { if (d && d.langues) LANGUES = { ...LANGUES, ...d.langues }; if (d && d.themes) THEMES = d.themes; }).catch(() => {});

  const css = document.createElement('style');
  css.textContent = `
  #coursLangues{position:fixed;inset:0;z-index:9000;background:#f4f7ff;color:#222;overflow:auto;display:none;font-family:inherit}
  #coursLangues .cl-box{max-width:560px;margin:0 auto;padding:16px}
  #coursLangues .cl-top{display:flex;align-items:center;gap:10px;margin-bottom:14px}
  #coursLangues .cl-top h2{flex:1;margin:0;font-size:1.3em}
  #coursLangues button{font:inherit;cursor:pointer}
  #coursLangues .cl-close{border:none;background:#e0e4f0;border-radius:10px;padding:8px 12px;color:#222}
  #coursLangues .cl-grid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px}
  #coursLangues .cl-card{border:2px solid #d5dbea;background:#fff;color:#222;border-radius:16px;padding:12px 6px;font-size:1em;box-shadow:0 4px 0 #d5dbea}
  #coursLangues .cl-card .big{font-size:2em;display:block}
  #coursLangues .cl-path{display:flex;flex-direction:column;align-items:center;gap:14px}
  #coursLangues .cl-step{width:78px;height:78px;border-radius:50%;border:none;font-size:1.6em;background:#58cc02;color:#fff;box-shadow:0 6px 0 #46a302}
  #coursLangues .cl-step.lock{background:#cfd4de;box-shadow:0 6px 0 #aab1bf;cursor:not-allowed}
  #coursLangues .cl-step.done{background:#ffc800;box-shadow:0 6px 0 #d9a800}
  #coursLangues .cl-step.soon{background:#eceff5;box-shadow:0 6px 0 #d5dbea;color:#999;cursor:not-allowed}
  #coursLangues .cl-lbl{margin-top:-8px;font-weight:bold;text-align:center}
  #coursLangues .cl-bar{flex:1;height:14px;background:#e0e4f0;border-radius:8px;overflow:hidden}
  #coursLangues .cl-bar i{display:block;height:100%;background:#58cc02;transition:width .3s}
  #coursLangues .cl-q{font-size:1.3em;font-weight:bold;margin:18px 0}
  #coursLangues .cl-pron{color:#777;font-size:.8em;font-weight:normal}
  #coursLangues .cl-opts{display:grid;gap:10px}
  #coursLangues .cl-opt{border:2px solid #d5dbea;background:#fff;color:#222;border-radius:14px;padding:14px;font-size:1.1em;box-shadow:0 4px 0 #d5dbea}
  #coursLangues .cl-opt.ok{background:#d7ffb8;border-color:#58cc02}
  #coursLangues .cl-opt.ko{background:#ffdfe0;border-color:#ff4b4b}
  #coursLangues .cl-opt.sel{border-color:#1cb0f6;background:#ddf4ff}
  #coursLangues .cl-opt.gone{visibility:hidden}
  #coursLangues .cl-pairs{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  #coursLangues .cl-tiles{display:flex;flex-wrap:wrap;gap:8px;min-height:52px;padding:8px 0}
  #coursLangues .cl-ans{border-bottom:2px solid #d5dbea;margin-bottom:16px}
  #coursLangues .cl-tile{border:2px solid #d5dbea;background:#fff;color:#222;border-radius:12px;padding:8px 12px;box-shadow:0 3px 0 #d5dbea}
  #coursLangues input.cl-in{width:100%;box-sizing:border-box;font-size:1.2em;padding:12px;border-radius:12px;border:2px solid #d5dbea}
  #coursLangues .cl-go{width:100%;margin-top:16px;border:none;border-radius:14px;padding:14px;font-size:1.1em;font-weight:bold;background:#58cc02;color:#fff;box-shadow:0 4px 0 #46a302}
  #coursLangues .cl-go.blue{background:#1cb0f6;box-shadow:0 4px 0 #1899d6}
  #coursLangues .cl-msg{margin-top:12px;padding:12px;border-radius:12px;font-weight:bold}
  #coursLangues .cl-msg.ok{background:#d7ffb8;color:#2b7000}
  #coursLangues .cl-msg.ko{background:#ffdfe0;color:#b00}
  #coursLangues .cl-speak{font-size:2.5em;border:none;background:#1cb0f6;color:#fff;border-radius:20px;padding:14px 26px;box-shadow:0 5px 0 #1899d6}
  #coursLangues .cl-info{background:#fff;border-radius:14px;padding:12px;margin:10px 0;border:2px solid #d5dbea}
  body.dark-mode #coursLangues{background:#131f24;color:#eee}
  /* ---- Style facon appli ---- */
  #coursLangues{background:linear-gradient(180deg,#eef6ff 0%,#f7fbff 100%)}
  #coursLangues .cl-top h2{font-weight:800;letter-spacing:.3px}
  #coursLangues .cl-node{display:flex;flex-direction:column;align-items:center}
  #coursLangues .cl-node .cl-lbl{margin-top:12px;background:rgba(255,255,255,.8);padding:2px 10px;border-radius:10px}
  body.dark-mode #coursLangues .cl-node .cl-lbl{background:rgba(0,0,0,.3)}
  #coursLangues .cl-step{transition:transform .12s,box-shadow .12s;position:relative}
  #coursLangues .cl-step:not(.lock):not(.soon):hover{transform:translateY(-3px)}
  #coursLangues .cl-step:not(.lock):not(.soon):active{transform:translateY(4px);box-shadow:0 2px 0 #46a302}
  #coursLangues .cl-step.cur{animation:clPulse 1.6s infinite;width:92px;height:92px;font-size:2em}
  #coursLangues .cl-start{background:#fff;color:#58cc02;font-weight:900;border:2px solid #d5dbea;border-radius:12px;padding:6px 12px;margin-bottom:8px;animation:clBob 1.4s ease-in-out infinite;font-size:.85em;letter-spacing:1px}
  @keyframes clPulse{0%,100%{box-shadow:0 6px 0 #46a302,0 0 0 0 rgba(88,204,2,.5)}50%{box-shadow:0 6px 0 #46a302,0 0 0 14px rgba(88,204,2,0)}}
  @keyframes clBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
  #coursLangues .cl-banner{width:100%;box-sizing:border-box;background:linear-gradient(135deg,#58cc02,#2fa84f);color:#fff;border-radius:18px;padding:14px 16px;margin:10px 0;box-shadow:0 5px 0 #3a9a1a;font-size:1.05em}
  #coursLangues .cl-banner.b2{background:linear-gradient(135deg,#1cb0f6,#7b5cff);box-shadow:0 5px 0 #4a63c9}
  #coursLangues .cl-banner.b3{background:linear-gradient(135deg,#ff9600,#ff4b4b);box-shadow:0 5px 0 #c9542b}
  #coursLangues .cl-bar{height:16px;box-shadow:inset 0 2px 0 rgba(0,0,0,.06)}
  #coursLangues .cl-bar i{background:linear-gradient(180deg,#7be03a,#58cc02);border-radius:8px;position:relative}
  #coursLangues .cl-bar i::after{content:'';position:absolute;left:8px;right:8px;top:3px;height:4px;border-radius:4px;background:rgba(255,255,255,.45)}
  #coursLangues .cl-q{font-size:1.45em;font-weight:800}
  #coursLangues .cl-opt{transition:transform .1s,border-color .1s,background .1s}
  #coursLangues .cl-opt:hover:not(:disabled){border-color:#1cb0f6;background:#f2fbff}
  #coursLangues .cl-opt:active:not(:disabled){transform:translateY(3px);box-shadow:0 1px 0 #d5dbea}
  #coursLangues .cl-opt.ok{animation:clPop .35s}
  #coursLangues .cl-opt.ko{animation:clShake .35s}
  @keyframes clPop{50%{transform:scale(1.06)}}
  @keyframes clShake{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
  #coursLangues .cl-sheet{position:fixed;left:0;right:0;bottom:0;z-index:9100;padding:16px 16px 22px;animation:clUp .25s ease-out;box-shadow:0 -4px 20px rgba(0,0,0,.12)}
  #coursLangues .cl-sheet.ok{background:#d7ffb8}
  #coursLangues .cl-sheet.ko{background:#ffdfe0}
  #coursLangues .cl-sheet > div{max-width:560px;margin:0 auto}
  #coursLangues .cl-sheet .cl-msg{margin:0;padding:0;background:none;font-size:1.15em}
  #coursLangues .cl-sheet.ko .cl-go{background:#ff4b4b;box-shadow:0 4px 0 #d33131}
  #coursLangues .cl-box{padding-bottom:170px}
  @keyframes clUp{from{transform:translateY(100%)}to{transform:translateY(0)}}
  #coursLangues .cl-card{transition:transform .12s}
  #coursLangues .cl-card:hover{transform:translateY(-3px);border-color:#58cc02}
  #coursLangues .cl-go:active{transform:translateY(3px);box-shadow:none}
  #coursLangues .cl-podium{display:flex;align-items:flex-end;justify-content:center;gap:8px;margin:18px 0}
  #coursLangues .cl-pod{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center;font-size:.95em}
  #coursLangues .cl-socle{width:100%;border-radius:12px 12px 0 0;background:#ffc800;color:#fff;font-size:2em;display:flex;align-items:center;justify-content:center;box-shadow:0 5px 0 #d9a800}
  #coursLangues .cl-pod1 .cl-socle{height:110px}
  #coursLangues .cl-pod2 .cl-socle{height:80px;background:#c0c8d6;box-shadow:0 5px 0 #9aa3b3}
  #coursLangues .cl-pod3 .cl-socle{height:60px;background:#e0a06a;box-shadow:0 5px 0 #b57a45}
  #coursLangues .cl-av{width:52px;height:52px;border-radius:50%;background:linear-gradient(135deg,#1cb0f6,#7b5cff);color:#fff;font-weight:900;font-size:1.4em;display:flex;align-items:center;justify-content:center;border:3px solid #fff;box-shadow:0 3px 8px rgba(0,0,0,.15)}
  #coursLangues .cl-av.small{width:36px;height:36px;font-size:1em}
  #coursLangues .cl-rank{background:#fff;border-radius:18px;border:2px solid #d5dbea;overflow:hidden}
  #coursLangues .cl-row{display:flex;align-items:center;gap:10px;padding:10px 14px;border-bottom:1px solid #eef1f7}
  #coursLangues .cl-row.up .cl-n{color:#58cc02}
  #coursLangues .cl-row.me{background:#ddf4ff;font-weight:bold}
  #coursLangues .cl-n{width:26px;font-weight:900;text-align:center}
  #coursLangues .cl-nm{flex:1}
  body.dark-mode #coursLangues{background:#131f24}
  body.dark-mode #coursLangues .cl-rank,body.dark-mode #coursLangues .cl-info{background:#1d2b33;color:#eee;border-color:#37464f}
  `;
  document.head.appendChild(css);

  const box = document.createElement('div');
  box.id = 'coursLangues';
  box.innerHTML = '<div class="cl-box" id="clBox"></div>';
  document.body.appendChild(box);
  const B = () => document.getElementById('clBox');

  function speak(txt, lang) {
    try { if (!lang) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(txt); u.lang = lang; u.rate = 0.85; speechSynthesis.speak(u); } catch (e) {}
  }
  function close() { box.style.display = 'none'; try { speechSynthesis.cancel(); } catch (e) {} }
  function top(title, back) {
    return `<div class="cl-top">${back ? '<button class="cl-close" data-back="1">⬅</button>' : ''}<h2>${title}</h2><button class="cl-close" data-x="1">✖</button></div>`;
  }
  function wire(backFn) {
    B().querySelectorAll('[data-x]').forEach((b) => (b.onclick = close));
    B().querySelectorAll('[data-back]').forEach((b) => (b.onclick = backFn));
  }
  const ouvertes = (l) => Math.min(TOTAL, Math.max(50, (prog[l] || 0) + 5));
  const titre = (l, i) => (STATIC[l] && STATIC[l].lecons[i] ? STATIC[l].lecons[i].titre : THEMES[i] || 'Leçon ' + (i + 1));

  function menu() {
    const serieTxt = window.texteSerie ? window.texteSerie() : '';
    B().innerHTML = top('🦜 Apprendre une langue') + '<div style="text-align:center"><img src="images/perroquet-langues.webp" alt="Le perroquet des langues" style="width:150px;height:150px;object-fit:contain;mix-blend-mode:multiply"></div>' + (serieTxt ? `<div class="cl-info">${serieTxt}</div>` : '') +
      '<p>Choisis ta langue. Chaque leçon réussie débloque la suivante et te donne des étoiles !</p><div class="cl-grid">' +
      Object.keys(LANGUES).map((k) => `<button class="cl-card" data-l="${esc(k)}"><span class="big">${LANGUES[k].drapeau}</span>${esc(LANGUES[k].nom)}<br><small>${prog[k] || 0} / ${TOTAL}</small></button>`).join('') +
      '</div><button class="cl-go blue" id="clAutre">🌍 Ma langue n\'est pas là</button>';
    wire();
    B().querySelectorAll('[data-l]').forEach((b) => (b.onclick = () => chemin(b.dataset.l)));
    document.getElementById('clAutre').onclick = demande;
  }

  function demande() {
    B().innerHTML = top('🌍 Demander une langue', true) + '<p>Écris la langue que tu veux apprendre. Le responsable du site dira oui ou non.</p><input class="cl-in" id="clLg" maxlength="40" placeholder="Ex : portugais du Brésil"><button class="cl-go" id="clEnv">Envoyer</button><div id="clRep"></div>';
    wire(menu);
    document.getElementById('clEnv').onclick = async () => {
      const v = document.getElementById('clLg').value.trim();
      if (v.length < 2) return;
      let msg = '✅ Demande envoyée ! Reviens bientôt voir si ta langue est arrivée.';
      try { const r = await fetch('/api/langues/demande', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ langue: v }) }); if (!r.ok) msg = '❌ ' + ((await r.json()).error || 'Erreur'); } catch (e) { msg = '❌ Pas de connexion.'; }
      document.getElementById('clRep').innerHTML = `<div class="cl-msg ${msg[0] === '✅' ? 'ok' : 'ko'}">${esc(msg)}</div>`;
    };
  }

  function chemin(l) {
    const L = LANGUES[l]; const n = prog[l] || 0; const ouv = ouvertes(l);
    let html = top(L.drapeau + ' ' + esc(L.nom), true) + `<div class="cl-info">📚 ${n} / ${TOTAL} leçons réussies${(fautes[l] || []).length ? ' · 🧠 La mini-IA te fera revoir ' + fautes[l].length + ' mot(s)' : ''}</div><div class="cl-path">`;
    for (let i = 0; i < TOTAL; i++) {
      const cls = i < n ? 'done' : i === n ? '' : i < ouv ? 'lock' : 'soon';
      const ic = cls === 'done' ? '⭐' : cls === '' ? ((STATIC[l] && STATIC[l].lecons[i] && STATIC[l].lecons[i].emoji) || '▶') : cls === 'lock' ? '🔒' : '⏳';
      if (i % 10 === 0) html += `<div class="cl-banner ${['', 'b2', 'b3'][(i / 10) % 3]}"><b>Unité ${i / 10 + 1}</b> · leçons ${i + 1} à ${i + 10}</div>`;
      html += `<div class="cl-node" style="transform:translateX(${Math.round(Math.sin(i * 0.9) * 70)}px)">${cls === '' ? '<div class="cl-start">COMMENCER</div>' : ''}<button class="cl-step ${cls} ${cls === '' ? 'cur' : ''}" data-i="${i}" ${cls === 'lock' || cls === 'soon' ? 'disabled' : ''}>${ic}</button><div class="cl-lbl">${i + 1}. ${esc(titre(l, i))}${cls === 'soon' ? '<br><small>bientôt</small>' : ''}</div></div>`;
    }
    B().innerHTML = html + '</div>';
    wire(menu);
    B().querySelectorAll('.cl-step.done, .cl-step:not(.lock):not(.soon)').forEach((b) => (b.onclick = () => charger(l, Number(b.dataset.i))));
    const cur = B().querySelector(`.cl-step[data-i="${Math.max(0, n - 1)}"]`); if (cur) cur.scrollIntoView({ block: 'center' });
  }

  async function charger(l, idx) {
    if (STATIC[l] && STATIC[l].lecons[idx]) return lecon(l, idx, { voix: STATIC[l].voix, mots: STATIC[l].lecons[idx].mots.map((m) => [m[0], m[1], '']), phrases: [] });
    B().innerHTML = top('⏳ Je prépare ta leçon…', true) + '<p>Le prof fabrique ta leçon, ça prend quelques secondes.</p>';
    wire(() => chemin(l));
    try {
      const r = await fetch('/api/langues/lecon', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ langue: l, n: idx + 1 }) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || 'Erreur');
      if (box.style.display !== 'none') lecon(l, idx, d);
    } catch (e) {
      B().innerHTML = top('😕 Oups', true) + `<p>${esc(e.message || 'Erreur')}</p><button class="cl-go" id="clRe">Réessayer</button>`;
      wire(() => chemin(l)); document.getElementById('clRe').onclick = () => charger(l, idx);
    }
  }

  function lecon(l, idx, data) {
    const L = LANGUES[l]; const voix = data.voix || L.voix; const mots = data.mots; const phrases = data.phrases || [];
    const espaces = phrases.every((p) => /\s/.test(p[1]));
    const pron = (m) => (m[2] ? ` <span class="cl-pron">(${esc(m[2])})</span>` : '');
    const pick = () => mots[Math.floor(Math.random() * mots.length)];
    // Plan de la lecon (comme une appli de langues : mots, ecoute, paires, phrases)
    const plan = ['choix', 'ecoute', 'inverse', 'paires', 'choix', 'ecrire', 'ecoute', 'inverse', 'ecrire', 'choix'];
    if (phrases.length) plan.splice(4, 0, 'phrase', 'phraseFr'), plan.push('phrase', 'ecoutePhrase');
    const Reco = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (Reco) plan.splice(3, 0, 'parler'), plan.push('parler');
    let exos = plan.map((t) => ({ t, m: t.startsWith('phrase') || t === 'ecoutePhrase' ? phrases[Math.floor(Math.random() * phrases.length)] : pick() }));
    // La mini-IA ajoute les mots que tu as rates avant (revision personnalisee)
    const rev = shuffle(fautes[l] || []).slice(0, 3);
    rev.forEach((m, k) => exos.splice(2 + k * 4, 0, { t: 'revision', m }));
    let i = 0, coeurs = 3, nbFautes = 0;

    function head() {
      return `<div class="cl-top"><button class="cl-close" data-back="1">✖</button><div class="cl-bar"><i style="width:${(i / exos.length) * 100}%"></i></div><b>${'❤️'.repeat(coeurs)}${'🤍'.repeat(3 - coeurs)}</b></div>`;
    }
    const autres = (bon, champ, liste) => shuffle((liste || mots).filter((m) => m[champ] !== bon[champ])).slice(0, 3).map((m) => m[champ]);
    function noter(m, ok) {
      if (!m || !m[0]) return;
      const f = (fautes[l] || []).filter((x) => x[0] !== m[0]);
      if (!ok) f.push(m);
      fautes[l] = f.slice(-30); put('coursLanguesFautes', fautes);
    }
    function suite(ok, bonne, m, dire) {
      if (!ok) { coeurs--; nbFautes++; }
      noter(m, ok);
      const msg = document.createElement('div');
      msg.className = 'cl-msg ' + (ok ? 'ok' : 'ko');
      msg.innerHTML = ok ? '✅ Bravo !' : '❌ La bonne réponse : ' + esc(bonne);
      const go = document.createElement('button');
      go.className = 'cl-go'; go.textContent = 'Continuer';
      go.onclick = () => { i++; if (coeurs <= 0) return perdu(); if (i >= exos.length) return gagne(); show(); };
      B().querySelectorAll('.cl-opt, .cl-in, .cl-go, .cl-tile').forEach((e) => { e.disabled = true; });
      const sheet = document.createElement('div'); sheet.className = 'cl-sheet ' + (ok ? 'ok' : 'ko'); const inner = document.createElement('div'); inner.append(msg, go); sheet.appendChild(inner); B().appendChild(sheet);
      if (dire !== false) speak(dire || bonne, voix);
    }
    function qcm(question, bonne, choix, m, extra, dire) {
      B().innerHTML = head() + `<div class="cl-q">${question}</div>${extra || ''}<div class="cl-opts">` +
        shuffle(choix).map((c) => `<button class="cl-opt">${esc(c)}</button>`).join('') + '</div>';
      wire(() => chemin(l));
      B().querySelectorAll('.cl-opt').forEach((b) => (b.onclick = () => {
        const ok = b.textContent === bonne;
        b.classList.add(ok ? 'ok' : 'ko');
        suite(ok, bonne, m, dire);
      }));
    }
    function construire(question, bonne, intrus, m, dire, extra) {
      const sep = /\s/.test(bonne) ? ' ' : '';
      const morceaux = sep ? bonne.split(/\s+/) : [...bonne];
      const tuiles = shuffle([...morceaux, ...intrus.filter((x) => !morceaux.includes(x)).slice(0, 2)]);
      B().innerHTML = head() + `<div class="cl-q">${question}</div>${extra || ''}<div class="cl-tiles cl-ans" id="clAns"></div><div class="cl-tiles" id="clBank">` +
        tuiles.map((t) => `<button class="cl-tile">${esc(t)}</button>`).join('') + '</div><button class="cl-go" id="clOk">Vérifier</button>';
      wire(() => chemin(l));
      const ans = document.getElementById('clAns'), bank = document.getElementById('clBank');
      B().querySelectorAll('.cl-tile').forEach((t) => (t.onclick = () => { (t.parentNode === bank ? ans : bank).appendChild(t); }));
      document.getElementById('clOk').onclick = () => {
        const rep = [...ans.children].map((t) => t.textContent).join(sep);
        if (!rep) return;
        document.getElementById('clOk').remove();
        suite(norm(rep) === norm(bonne), bonne, null, dire);
      };
    }
    function show() {
      const e = exos[i]; const m = e.m; const [fr, ci] = m;
      const nom = esc(L.nom.toLowerCase());
      if (e.t === 'choix') qcm(`Comment dit-on « ${esc(fr)} » en ${nom} ?`, ci, [ci, ...autres(m, 1)], m);
      else if (e.t === 'revision') qcm(`🧠 Révision de la mini-IA : comment dit-on « ${esc(fr)} » ?`, ci, [ci, ...autres(m, 1)], m);
      else if (e.t === 'inverse') qcm(`Que veut dire « ${esc(ci)} »${pron(m)} ?`, fr, [fr, ...autres(m, 0)], m);
      else if (e.t === 'parler') {
        // Dis le mot a voix haute : le micro ecoute et verifie
        B().innerHTML = head() + `<div class="cl-q">🎤 Dis à voix haute : « ${esc(ci)} »${pron(m)}</div><p>(ça veut dire « ${esc(fr)} »)</p>` +
          '<p style="text-align:center"><button class="cl-speak" id="clSpk">🔊</button> <button class="cl-speak" id="clMic" style="background:#58cc02;box-shadow:0 5px 0 #46a302">🎤</button></p><p id="clEnt" style="text-align:center"></p><button class="cl-go blue" id="clPasse">Je ne peux pas parler maintenant</button>';
        wire(() => chemin(l));
        document.getElementById('clSpk').onclick = () => speak(ci, voix);
        document.getElementById('clPasse').onclick = () => { i++; if (i >= exos.length) return gagne(); show(); };
        let essais = 0;
        document.getElementById('clMic').onclick = () => {
          const rec = new Reco(); rec.lang = voix || 'en-GB'; rec.maxAlternatives = 5;
          const ent = document.getElementById('clEnt'); ent.textContent = "👂 Je t'écoute…";
          rec.onresult = (ev) => {
            const alts = [...ev.results[0]].map((a) => a.transcript);
            const ok = alts.some((a) => norm(a).includes(norm(ci)) || norm(ci).includes(norm(a)) && norm(a).length > 1);
            ent.textContent = "J'ai entendu : « " + alts[0] + ' »';
            essais++;
            if (ok || essais >= 3) { document.getElementById('clPasse').remove(); document.getElementById('clMic').disabled = true; suite(ok, ci, m); }
            else ent.textContent += ' — réessaie !';
          };
          rec.onerror = () => { ent.textContent = '🎤 Le micro ne marche pas. Clique sur « Je ne peux pas parler maintenant ».'; };
          try { rec.start(); } catch (err) {}
        };
      } else if (e.t === 'ecoute') {
        qcm('Écoute et choisis le mot que tu entends', ci, [ci, ...autres(m, 1)], m, '<p style="text-align:center"><button class="cl-speak" id="clSpk">🔊</button></p>');
        document.getElementById('clSpk').onclick = () => speak(ci, voix);
        setTimeout(() => speak(ci, voix), 300);
      } else if (e.t === 'ecoutePhrase') {
        construire('Écoute et écris ce que tu entends (en français)', fr, shuffle(phrases.flatMap((p) => p[0].split(/\s+/))), m, ci,
          '<p style="text-align:center"><button class="cl-speak" id="clSpk">🔊</button></p>');
        document.getElementById('clSpk').onclick = () => speak(ci, voix);
        setTimeout(() => speak(ci, voix), 300);
      } else if (e.t === 'phrase') {
        if (espaces) construire(`Traduis : « ${esc(fr)} »`, ci, shuffle(phrases.flatMap((p) => p[1].split(/\s+/))), m);
        else qcm(`Traduis : « ${esc(fr)} »`, ci, [ci, ...autres(m, 1, phrases)], m);
      } else if (e.t === 'phraseFr') {
        construire(`Traduis en français : « ${esc(ci)} »${pron(m)}`, fr, shuffle(phrases.flatMap((p) => p[0].split(/\s+/))), m, ci);
      } else if (e.t === 'ecrire') {
        const latin = /^[\p{Script=Latin}\s'’-]+$/u.test(ci);
        if (!latin) return qcm(`Comment dit-on « ${esc(fr)} » ?`, ci, [ci, ...autres(m, 1)], m);
        B().innerHTML = head() + `<div class="cl-q">Écris « ${esc(fr)} » en ${nom}</div><input class="cl-in" id="clIn" autocomplete="off"><button class="cl-go" id="clOk">Vérifier</button>`;
        wire(() => chemin(l));
        const inp = document.getElementById('clIn'); inp.focus();
        const check = () => { if (!inp.value.trim()) return; document.getElementById('clOk').remove(); suite(norm(inp.value) === norm(ci), ci, m); };
        document.getElementById('clOk').onclick = check;
        inp.onkeydown = (ev) => { if (ev.key === 'Enter') check(); };
      } else if (e.t === 'paires') {
        const pk = shuffle(mots).slice(0, 4);
        const left = shuffle(pk.map((x) => x[0])), right = shuffle(pk.map((x) => x[1]));
        B().innerHTML = head() + '<div class="cl-q">Relie les paires</div><div class="cl-pairs">' +
          left.map((w, k) => `<button class="cl-opt" data-s="0" data-w="${esc(w)}">${esc(w)}</button><button class="cl-opt" data-s="1" data-w="${esc(right[k])}">${esc(right[k])}</button>`).join('') + '</div>';
        wire(() => chemin(l));
        let sel = null, trouve = 0, rate = false;
        B().querySelectorAll('.cl-pairs .cl-opt').forEach((b) => (b.onclick = () => {
          if (!sel || sel.dataset.s === b.dataset.s) { if (sel) sel.classList.remove('sel'); sel = b; b.classList.add('sel'); return; }
          const a1 = sel.dataset.s === '0' ? sel.dataset.w : b.dataset.w;
          const a2 = sel.dataset.s === '1' ? sel.dataset.w : b.dataset.w;
          const ok = pk.some((x) => x[0] === a1 && x[1] === a2);
          if (ok) {
            speak(a2, voix);
            [sel, b].forEach((x) => { x.classList.remove('sel'); x.classList.add('gone'); });
            if (++trouve === 4) suite(!rate, 'toutes les paires', null, false);
          } else {
            rate = true; sel.classList.remove('sel');
            [sel, b].forEach((x) => { x.classList.add('ko'); setTimeout(() => x.classList.remove('ko'), 500); });
          }
          sel = null;
        }));
      }
    }
    function gagne() {
      const gain = nbFautes === 0 ? 5 : 3;
      if ((prog[l] || 0) <= idx) { prog[l] = idx + 1; put('coursLanguesProgres', prog); }
      try { if (window.ProfAide) window.ProfAide.addStars(gain); } catch (e) {}
      serie();
      B().innerHTML = top('🎉 Leçon réussie !') + '<div style="text-align:center"><img src="images/trophee-lecon.webp" alt="" style="width:140px;height:140px;object-fit:contain;mix-blend-mode:multiply"></div>' + `<p class="cl-q" style="text-align:center">${nbFautes === 0 ? 'Parfait, aucune faute !' : 'Bien joué !'}<br>+${gain} ⭐</p>` +
        (window.texteSerie ? `<div class="cl-info">${window.texteSerie()}</div>` : '') +
        (idx + 1 < TOTAL ? '<p style="text-align:center">🔓 Leçon suivante débloquée</p>' : '<p style="text-align:center">🏆 Tu as fini les 100 leçons !</p>') +
        '<button class="cl-go" id="clNext">Continuer</button>';
      wire(); document.getElementById('clNext').onclick = () => chemin(l);
    }
    function perdu() {
      B().innerHTML = top('💔 Plus de cœurs') + '<p class="cl-q" style="text-align:center">Pas grave, on apprend en se trompant ! La mini-IA a noté les mots à revoir.</p><button class="cl-go" id="clRe">Réessayer</button>';
      wire(); document.getElementById('clRe').onclick = () => lecon(l, idx, data);
    }
    show();
  }

  function open() { box.style.display = 'block'; menu(); }
  window.ouvrirCoursLangues = open;

  // Espace admin : les langues demandees par les eleves (oui / non)
  window.chargerAdminLangues = async function () {
    const zone = document.getElementById('adminLangues');
    if (!zone || !window.ProfAide) return;
    const r = await window.ProfAide.adminPost('/api/admin/langues', {});
    zone.innerHTML = '';
    if (!r.ok) { zone.textContent = r.data.error || 'Erreur'; return; }
    if (!r.data.demandes.length) zone.textContent = 'Pas de demande de langue.';
    for (const d of r.data.demandes) {
      const p = document.createElement('p'); p.className = 'account-text admin-stat';
      p.append(document.createTextNode(`🌍 ${d.nom} (${d.date}) `));
      for (const [txt, champ] of [['✅ Oui', 'accepter'], ['❌ Non', 'refuser']]) {
        const b = document.createElement('button'); b.className = 'admin-small-btn'; b.textContent = txt;
        b.onclick = async () => { await window.ProfAide.adminPost('/api/admin/langues', { [champ]: d.nom }); window.chargerAdminLangues(); };
        p.appendChild(b);
      }
      zone.appendChild(p);
    }
    if (r.data.ajoutees.length) { const p = document.createElement('p'); p.className = 'account-text admin-stat'; p.textContent = 'Langues ajoutées : ' + r.data.ajoutees.map((x) => x.nom).join(', '); zone.appendChild(p); }
  };

  // Bouton a cote de "Jeux video"
  const jeux = document.getElementById('openGamesBtn');
  if (jeux && !document.getElementById('openLanguesBtn')) {
    const b = document.createElement('button');
    b.id = 'openLanguesBtn'; b.className = 'extra-btn'; b.textContent = '🦜 Langues';
    b.onclick = open;
    jeux.parentNode.insertBefore(b, jeux.nextSibling);
  }
})();
