// Ecran "Apprendre une langue" facon Duolingo : lecons a debloquer, 3 coeurs, etoiles a gagner
(function () {
  const C = window.COURS_LANGUES;
  if (!C) return;
  const KEY = 'coursLanguesProgres';
  let prog = {};
  try { prog = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { prog = {}; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(prog)); } catch (e) {} };
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9ß ]/g, '').replace(/\s+/g, ' ').trim();
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const css = document.createElement('style');
  css.textContent = `
  #coursLangues{position:fixed;inset:0;z-index:9000;background:var(--bg,#f4f7ff);color:var(--text,#222);overflow:auto;display:none;font-family:inherit}
  #coursLangues .cl-box{max-width:560px;margin:0 auto;padding:16px}
  #coursLangues .cl-top{display:flex;align-items:center;gap:10px;margin-bottom:14px}
  #coursLangues .cl-top h2{flex:1;margin:0;font-size:1.3em}
  #coursLangues button{font:inherit;cursor:pointer}
  #coursLangues .cl-close{border:none;background:#e0e4f0;border-radius:10px;padding:8px 12px}
  #coursLangues .cl-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
  #coursLangues .cl-card{border:2px solid #d5dbea;background:#fff;color:#222;border-radius:16px;padding:16px;font-size:1.1em;box-shadow:0 4px 0 #d5dbea}
  #coursLangues .cl-card .big{font-size:2em;display:block}
  #coursLangues .cl-path{display:flex;flex-direction:column;align-items:center;gap:14px}
  #coursLangues .cl-step{width:84px;height:84px;border-radius:50%;border:none;font-size:2em;background:#58cc02;color:#fff;box-shadow:0 6px 0 #46a302}
  #coursLangues .cl-step.lock{background:#cfd4de;box-shadow:0 6px 0 #aab1bf;cursor:not-allowed}
  #coursLangues .cl-step.done{background:#ffc800;box-shadow:0 6px 0 #d9a800}
  #coursLangues .cl-lbl{margin-top:-8px;font-weight:bold}
  #coursLangues .cl-bar{flex:1;height:14px;background:#e0e4f0;border-radius:8px;overflow:hidden}
  #coursLangues .cl-bar i{display:block;height:100%;background:#58cc02;transition:width .3s}
  #coursLangues .cl-q{font-size:1.3em;font-weight:bold;margin:18px 0}
  #coursLangues .cl-opts{display:grid;gap:10px}
  #coursLangues .cl-opt{border:2px solid #d5dbea;background:#fff;color:#222;border-radius:14px;padding:14px;font-size:1.1em;box-shadow:0 4px 0 #d5dbea}
  #coursLangues .cl-opt.ok{background:#d7ffb8;border-color:#58cc02}
  #coursLangues .cl-opt.ko{background:#ffdfe0;border-color:#ff4b4b}
  #coursLangues .cl-opt.sel{border-color:#1cb0f6;background:#ddf4ff}
  #coursLangues .cl-opt.gone{visibility:hidden}
  #coursLangues .cl-pairs{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  #coursLangues input.cl-in{width:100%;box-sizing:border-box;font-size:1.2em;padding:12px;border-radius:12px;border:2px solid #d5dbea}
  #coursLangues .cl-go{width:100%;margin-top:16px;border:none;border-radius:14px;padding:14px;font-size:1.1em;font-weight:bold;background:#58cc02;color:#fff;box-shadow:0 4px 0 #46a302}
  #coursLangues .cl-msg{margin-top:12px;padding:12px;border-radius:12px;font-weight:bold}
  #coursLangues .cl-msg.ok{background:#d7ffb8;color:#2b7000}
  #coursLangues .cl-msg.ko{background:#ffdfe0;color:#b00}
  #coursLangues .cl-speak{font-size:2.5em;border:none;background:#1cb0f6;color:#fff;border-radius:20px;padding:14px 26px;box-shadow:0 5px 0 #1899d6}
  body.dark-mode #coursLangues, body.dark #coursLangues{background:#131f24;color:#eee}
  `;
  document.head.appendChild(css);

  const box = document.createElement('div');
  box.id = 'coursLangues';
  box.innerHTML = '<div class="cl-box" id="clBox"></div>';
  document.body.appendChild(box);
  const B = () => document.getElementById('clBox');

  function speak(txt, lang) {
    try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(txt); u.lang = lang; u.rate = 0.85; speechSynthesis.speak(u); } catch (e) {}
  }
  function close() { box.style.display = 'none'; try { speechSynthesis.cancel(); } catch (e) {} }
  function top(title, back) {
    return `<div class="cl-top">${back ? '<button class="cl-close" data-back="1">⬅</button>' : ''}<h2>${title}</h2><button class="cl-close" data-x="1">✖</button></div>`;
  }
  function wire(backFn) {
    B().querySelectorAll('[data-x]').forEach((b) => (b.onclick = close));
    B().querySelectorAll('[data-back]').forEach((b) => (b.onclick = backFn));
  }

  function menu() {
    B().innerHTML = top('🦜 Apprendre une langue') +
      '<p>Choisis ta langue. Chaque leçon réussie débloque la suivante et te donne des étoiles !</p><div class="cl-grid">' +
      Object.keys(C).map((k) => {
        const n = (prog[k] || 0);
        return `<button class="cl-card" data-l="${k}"><span class="big">${C[k].drapeau}</span>${C[k].nom}<br><small>${n} / ${C[k].lecons.length} leçons</small></button>`;
      }).join('') + '</div>';
    wire();
    B().querySelectorAll('[data-l]').forEach((b) => (b.onclick = () => chemin(b.dataset.l)));
  }

  function chemin(l) {
    const L = C[l]; const n = prog[l] || 0;
    B().innerHTML = top(L.drapeau + ' ' + L.nom, true) + '<div class="cl-path">' +
      L.lecons.map((le, i) => {
        const cls = i < n ? 'done' : i === n ? '' : 'lock';
        return `<button class="cl-step ${cls}" data-i="${i}" ${cls === 'lock' ? 'disabled' : ''}>${cls === 'lock' ? '🔒' : le.emoji}</button><div class="cl-lbl">${esc(le.titre)}</div>`;
      }).join('') + '</div>';
    wire(menu);
    B().querySelectorAll('.cl-step:not(.lock)').forEach((b) => (b.onclick = () => lecon(l, Number(b.dataset.i))));
  }

  function lecon(l, idx) {
    const L = C[l]; const mots = L.lecons[idx].mots;
    const types = ['choix', 'ecoute', 'choix', 'inverse', 'ecrire', 'paires', 'ecoute', 'choix', 'ecrire', 'inverse'];
    const exos = types.map((t) => ({ t, m: mots[Math.floor(Math.random() * mots.length)] }));
    let i = 0, coeurs = 3, fautes = 0;

    function head() {
      return `<div class="cl-top"><button class="cl-close" data-back="1">✖</button><div class="cl-bar"><i style="width:${(i / exos.length) * 100}%"></i></div><b>${'❤️'.repeat(coeurs)}${'🤍'.repeat(3 - coeurs)}</b></div>`;
    }
    function autres(bon, champ) {
      return shuffle(mots.filter((m) => m !== bon)).slice(0, 3).map((m) => m[champ]);
    }
    function suite(ok, bonne) {
      if (!ok) { coeurs--; fautes++; }
      const msg = document.createElement('div');
      msg.className = 'cl-msg ' + (ok ? 'ok' : 'ko');
      msg.innerHTML = ok ? '✅ Bravo !' : '❌ La bonne réponse : ' + esc(bonne);
      const go = document.createElement('button');
      go.className = 'cl-go'; go.textContent = 'Continuer';
      go.onclick = () => { i++; if (coeurs <= 0) return perdu(); if (i >= exos.length) return gagne(); show(); };
      B().querySelectorAll('.cl-opt, .cl-in, .cl-go').forEach((e) => { e.disabled = true; });
      B().appendChild(msg); B().appendChild(go);
      if (ok) speak(bonne, L.voix);
    }
    function qcm(question, bonne, choix, extra) {
      B().innerHTML = head() + `<div class="cl-q">${question}</div>${extra || ''}<div class="cl-opts">` +
        shuffle(choix).map((c) => `<button class="cl-opt">${esc(c)}</button>`).join('') + '</div>';
      wire(() => chemin(l));
      B().querySelectorAll('.cl-opt').forEach((b) => (b.onclick = () => {
        const ok = b.textContent === bonne;
        b.classList.add(ok ? 'ok' : 'ko');
        suite(ok, bonne);
      }));
    }
    function show() {
      const e = exos[i]; const [fr, ci] = e.m;
      if (e.t === 'choix') qcm(`Comment dit-on « ${esc(fr)} » en ${L.nom.toLowerCase()} ?`, ci, [ci, ...autres(e.m, 1)]);
      else if (e.t === 'inverse') qcm(`Que veut dire « ${esc(ci)} » ?`, fr, [fr, ...autres(e.m, 0)]);
      else if (e.t === 'ecoute') {
        qcm('Écoute et choisis le mot que tu entends', ci, [ci, ...autres(e.m, 1)], '<p style="text-align:center"><button class="cl-speak" id="clSpk">🔊</button></p>');
        document.getElementById('clSpk').onclick = () => speak(ci, L.voix);
        setTimeout(() => speak(ci, L.voix), 300);
      } else if (e.t === 'ecrire') {
        B().innerHTML = head() + `<div class="cl-q">Écris « ${esc(fr)} » en ${L.nom.toLowerCase()}</div><input class="cl-in" id="clIn" autocomplete="off"><button class="cl-go" id="clOk">Vérifier</button>`;
        wire(() => chemin(l));
        const inp = document.getElementById('clIn'); inp.focus();
        const check = () => { if (!inp.value.trim()) return; document.getElementById('clOk').remove(); suite(norm(inp.value) === norm(ci), ci); };
        document.getElementById('clOk').onclick = check;
        inp.onkeydown = (ev) => { if (ev.key === 'Enter') check(); };
      } else if (e.t === 'paires') {
        const pick = shuffle(mots).slice(0, 4);
        const left = shuffle(pick.map((m) => m[0])), right = shuffle(pick.map((m) => m[1]));
        B().innerHTML = head() + '<div class="cl-q">Relie les paires</div><div class="cl-pairs">' +
          left.map((w, k) => `<button class="cl-opt" data-s="0" data-w="${esc(w)}">${esc(w)}</button><button class="cl-opt" data-s="1" data-w="${esc(right[k])}">${esc(right[k])}</button>`).join('') + '</div>';
        wire(() => chemin(l));
        let sel = null, trouve = 0, rate = false;
        B().querySelectorAll('.cl-pairs .cl-opt').forEach((b) => (b.onclick = () => {
          if (!sel || sel.dataset.s === b.dataset.s) { if (sel) sel.classList.remove('sel'); sel = b; b.classList.add('sel'); return; }
          const fr2 = sel.dataset.s === '0' ? sel.dataset.w : b.dataset.w;
          const ci2 = sel.dataset.s === '1' ? sel.dataset.w : b.dataset.w;
          const ok = pick.some((m) => m[0] === fr2 && m[1] === ci2);
          if (ok) {
            speak(ci2, L.voix);
            [sel, b].forEach((x) => { x.classList.remove('sel'); x.classList.add('gone'); });
            trouve++;
            if (trouve === 4) suite(!rate, 'toutes les paires');
          } else {
            rate = true; sel.classList.remove('sel');
            [sel, b].forEach((x) => { x.classList.add('ko'); setTimeout(() => x.classList.remove('ko'), 500); });
          }
          sel = null;
        }));
      }
    }
    function gagne() {
      const gain = fautes === 0 ? 5 : 3;
      if ((prog[l] || 0) <= idx) { prog[l] = idx + 1; save(); }
      try { if (typeof addStars === 'function') addStars(gain); } catch (e) {}
      B().innerHTML = top('🎉 Leçon réussie !') + `<p class="cl-q" style="text-align:center">${fautes === 0 ? 'Parfait, aucune faute !' : 'Bien joué !'}<br>+${gain} ⭐</p>` +
        (idx + 1 < L.lecons.length ? '<p style="text-align:center">🔓 Leçon suivante débloquée</p>' : '<p style="text-align:center">🏆 Tu as fini toutes les leçons !</p>') +
        '<button class="cl-go" id="clNext">Continuer</button>';
      wire(); document.getElementById('clNext').onclick = () => chemin(l);
    }
    function perdu() {
      B().innerHTML = top('💔 Plus de cœurs') + '<p class="cl-q" style="text-align:center">Pas grave, on apprend en se trompant !</p><button class="cl-go" id="clRe">Réessayer</button>';
      wire(); document.getElementById('clRe').onclick = () => lecon(l, idx);
    }
    show();
  }

  function open() { box.style.display = 'block'; menu(); }
  window.ouvrirCoursLangues = open;

  // Bouton a cote de "Jeux video"
  const jeux = document.getElementById('openGamesBtn');
  if (jeux && !document.getElementById('openLanguesBtn')) {
    const b = document.createElement('button');
    b.id = 'openLanguesBtn'; b.className = 'extra-btn'; b.textContent = '🦜 Langues';
    b.onclick = open;
    jeux.parentNode.insertBefore(b, jeux.nextSibling);
  }
})();
