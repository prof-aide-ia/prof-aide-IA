// Les echecs : contre l'ordinateur (3 niveaux) ou a 2 joueurs sur le meme ecran.
// Toutes les regles : echec, echec et mat, pat, roque, prise en passant, promotion.
(function () {
  const box = document.getElementById('coursLangues');
  if (!box) return;
  const B = () => document.getElementById('clBox');
  const P = () => window.ProfAide;
  const SYM = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' };
  const NUM = { k: 1, q: 2, r: 3, b: 4, n: 5, p: 6 };
  const piece = (x) => '<img class="ec-img" src="echecs/piece-' + (NUM[x.toLowerCase()] + (blanc(x) ? 0 : 6)) + '.webp" alt="' + SYM[x.toLowerCase()] + '" draggable="false">';
  const NOM = { k: 'Roi', q: 'Dame', r: 'Tour', b: 'Fou', n: 'Cavalier', p: 'Pion' };
  const VAL = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };
  const blanc = (x) => x && x === x.toUpperCase();
  const coul = (x) => (x ? (blanc(x) ? 'w' : 'b') : null);
  const col = (i) => i % 8, lig = (i) => Math.floor(i / 8);

  function depart() {
    const b = Array(64).fill('');
    'rnbqkbnr'.split('').forEach((x, i) => { b[i] = x; b[56 + i] = x.toUpperCase(); b[8 + i] = 'p'; b[48 + i] = 'P'; });
    return { b, tour: 'w', roque: { K: 1, Q: 1, k: 1, q: 1 }, ep: -1 };
  }
  // La case sq est-elle attaquee par la couleur c ?
  function attaquee(b, sq, c) {
    const r = lig(sq), f = col(sq);
    const a = (rr, ff) => (rr >= 0 && rr < 8 && ff >= 0 && ff < 8 ? b[rr * 8 + ff] : null);
    const est = (x, t) => x && coul(x) === c && x.toLowerCase() === t;
    const dp = c === 'w' ? 1 : -1;
    if (est(a(r + dp, f - 1), 'p') || est(a(r + dp, f + 1), 'p')) return true;
    for (const [dr, df] of [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]]) if (est(a(r + dr, f + df), 'n')) return true;
    for (let dr = -1; dr <= 1; dr++) for (let df = -1; df <= 1; df++) if ((dr || df) && est(a(r + dr, f + df), 'k')) return true;
    for (const [dr, df, t] of [[1, 0, 'r'], [-1, 0, 'r'], [0, 1, 'r'], [0, -1, 'r'], [1, 1, 'b'], [1, -1, 'b'], [-1, 1, 'b'], [-1, -1, 'b']]) {
      let rr = r + dr, ff = f + df;
      while (rr >= 0 && rr < 8 && ff >= 0 && ff < 8) {
        const x = b[rr * 8 + ff];
        if (x) { if (coul(x) === c && (x.toLowerCase() === t || x.toLowerCase() === 'q')) return true; break; }
        rr += dr; ff += df;
      }
    }
    return false;
  }
  const roiDe = (b, c) => b.indexOf(c === 'w' ? 'K' : 'k');
  const enEchec = (s, c) => attaquee(s.b, roiDe(s.b, c), c === 'w' ? 'b' : 'w');

  function coupsBruts(s) {
    const { b, tour } = s; const out = [];
    const adv = tour === 'w' ? 'b' : 'w';
    for (let i = 0; i < 64; i++) {
      const x = b[i]; if (!x || coul(x) !== tour) continue;
      const t = x.toLowerCase(), r = lig(i), f = col(i);
      const ajout = (j) => out.push({ de: i, a: j });
      const glisse = (dirs, loin) => {
        for (const [dr, df] of dirs) {
          let rr = r + dr, ff = f + df;
          while (rr >= 0 && rr < 8 && ff >= 0 && ff < 8) {
            const j = rr * 8 + ff;
            if (b[j]) { if (coul(b[j]) === adv) ajout(j); break; }
            ajout(j); if (!loin) break; rr += dr; ff += df;
          }
        }
      };
      if (t === 'p') {
        const d = tour === 'w' ? -1 : 1, debut = tour === 'w' ? 6 : 1;
        const j = i + d * 8;
        if (j >= 0 && j < 64 && !b[j]) { ajout(j); if (r === debut && !b[j + d * 8]) ajout(j + d * 8); }
        for (const df of [-1, 1]) {
          const ff = f + df, rr = r + d; if (ff < 0 || ff > 7 || rr < 0 || rr > 7) continue;
          const k = rr * 8 + ff;
          if ((b[k] && coul(b[k]) === adv) || k === s.ep) ajout(k);
        }
      } else if (t === 'n') glisse([[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]], false);
      else if (t === 'b') glisse([[1, 1], [1, -1], [-1, 1], [-1, -1]], true);
      else if (t === 'r') glisse([[1, 0], [-1, 0], [0, 1], [0, -1]], true);
      else if (t === 'q') glisse([[1, 1], [1, -1], [-1, 1], [-1, -1], [1, 0], [-1, 0], [0, 1], [0, -1]], true);
      else if (t === 'k') {
        glisse([[1, 1], [1, -1], [-1, 1], [-1, -1], [1, 0], [-1, 0], [0, 1], [0, -1]], false);
        // roque
        const R = tour === 'w' ? ['K', 'Q', 60] : ['k', 'q', 4];
        if (i === R[2] && !attaquee(b, i, adv)) {
          if (s.roque[R[0]] && !b[i + 1] && !b[i + 2] && b[i + 3] && b[i + 3].toLowerCase() === 'r' && !attaquee(b, i + 1, adv) && !attaquee(b, i + 2, adv)) out.push({ de: i, a: i + 2, roque: 1 });
          if (s.roque[R[1]] && !b[i - 1] && !b[i - 2] && !b[i - 3] && b[i - 4] && b[i - 4].toLowerCase() === 'r' && !attaquee(b, i - 1, adv) && !attaquee(b, i - 2, adv)) out.push({ de: i, a: i - 2, roque: 1 });
        }
      }
    }
    return out;
  }
  function jouer(s, m) {
    const b = s.b.slice(); const x = b[m.de]; const t = x.toLowerCase();
    const n = { b, tour: s.tour === 'w' ? 'b' : 'w', roque: { ...s.roque }, ep: -1 };
    let pris = b[m.a];
    if (t === 'p' && m.a === s.ep) { const k = m.a + (s.tour === 'w' ? 8 : -8); pris = b[k]; b[k] = ''; }
    b[m.a] = x; b[m.de] = '';
    if (t === 'p' && (lig(m.a) === 0 || lig(m.a) === 7)) b[m.a] = s.tour === 'w' ? 'Q' : 'q';
    if (t === 'p' && Math.abs(m.a - m.de) === 16) n.ep = (m.a + m.de) / 2;
    if (m.roque) { if (m.a > m.de) { b[m.a - 1] = b[m.a + 1]; b[m.a + 1] = ''; } else { b[m.a + 1] = b[m.a - 2]; b[m.a - 2] = ''; } }
    if (t === 'k') { if (s.tour === 'w') n.roque.K = n.roque.Q = 0; else n.roque.k = n.roque.q = 0; }
    for (const [sq, k] of [[63, 'K'], [56, 'Q'], [7, 'k'], [0, 'q']]) if (m.de === sq || m.a === sq) n.roque[k] = 0;
    n.pris = pris;
    return n;
  }
  const coupsLegaux = (s) => coupsBruts(s).filter((m) => !enEchec(jouer(s, m), s.tour));

  // ---- l'ordinateur
  const CENTRE = (i) => 3.5 - Math.max(Math.abs(col(i) - 3.5), Math.abs(lig(i) - 3.5));
  function note(s) { // du point de vue du joueur qui doit jouer
    let v = 0;
    for (let i = 0; i < 64; i++) {
      const x = s.b[i]; if (!x) continue;
      const t = x.toLowerCase();
      let pts = VAL[t] + (t === 'n' || t === 'b' || t === 'p' ? CENTRE(i) * 8 : 0);
      if (t === 'p') pts += (blanc(x) ? 6 - lig(i) : lig(i) - 1) * 6;
      v += coul(x) === s.tour ? pts : -pts;
    }
    return v;
  }
  function chercher(s, prof, al, be) {
    const coups = coupsLegaux(s);
    if (!coups.length) return enEchec(s, s.tour) ? -100000 - prof : 0;
    if (prof === 0) return note(s);
    coups.sort((x, y) => (s.b[y.a] ? VAL[s.b[y.a].toLowerCase()] : 0) - (s.b[x.a] ? VAL[s.b[x.a].toLowerCase()] : 0));
    for (const m of coups) {
      const v = -chercher(jouer(s, m), prof - 1, -be, -al);
      if (v >= be) return be;
      if (v > al) al = v;
    }
    return al;
  }
  function coupOrdi(s, niveau) {
    const coups = coupsLegaux(s);
    if (niveau === 0 && Math.random() < 0.5) return coups[Math.floor(Math.random() * coups.length)];
    const prof = niveau === 2 ? 3 : niveau === 1 ? 2 : 1;
    let best = null, bv = -Infinity;
    for (const m of coups.sort(() => Math.random() - 0.5)) {
      const v = -chercher(jouer(s, m), prof - 1, -Infinity, -bv);
      if (v > bv) { bv = v; best = m; }
    }
    return best;
  }

  // ---- l'ecran
  const NIVEAUX = [['🟢 Facile', 10], ['🟡 Moyen', 25], ['🔴 Difficile', 50]];
  let s, mode, niveau, choix = null, dernier = null, fini = false, pense = false, msg = '';

  function menu() {
    B().innerHTML = `<div class="cl-top"><h2>♟️ Échecs</h2><button class="cl-close" data-x="1">✖</button></div>
      <p>Joue contre l'ordinateur pour gagner des étoiles, ou contre un copain sur le même écran !</p>` +
      NIVEAUX.map(([t, e], i) => `<button class="cl-go ${i === 2 ? 'blue' : ''}" data-n="${i}" style="margin-bottom:8px">🤖 Contre l'ordi : ${t} · gagne ${e} ⭐</button>`).join('') +
      '<button class="cl-go blue" data-n="2j">👫 À 2 joueurs</button>' +
      '<details style="margin-top:14px"><summary><b>📖 Les règles en bref</b></summary><p>♟ Pion : avance tout droit, mange en diagonale (2 cases au premier coup).<br>♞ Cavalier : saute en « L ».<br>♝ Fou : en diagonale.<br>♜ Tour : en ligne droite.<br>♛ Dame : comme la tour + le fou.<br>♚ Roi : 1 case. Il ne doit jamais être mangé !<br>👑 <b>Échec et mat</b> : le roi est attaqué et ne peut plus s\'échapper → tu as gagné.</p></details>';
    B().querySelector('[data-x]').onclick = () => { box.style.display = 'none'; };
    B().querySelectorAll('[data-n]').forEach((b) => (b.onclick = () => { mode = b.dataset.n === '2j' ? '2j' : 'ordi'; niveau = Number(b.dataset.n) || 0; s = depart(); choix = null; dernier = null; fini = false; msg = 'Tu as les blancs, à toi de commencer !'; if (mode === '2j') msg = 'Les blancs commencent !'; dessiner(); }));
  }
  function finPartie() {
    const coups = coupsLegaux(s);
    if (coups.length) { if (enEchec(s, s.tour)) msg = '⚠️ Échec au roi ' + (s.tour === 'w' ? 'blanc' : 'noir') + ' !'; return false; }
    fini = true;
    if (!enEchec(s, s.tour)) { msg = '🤝 Pat : match nul !'; return true; }
    const gagnant = s.tour === 'w' ? 'noirs' : 'blancs';
    if (mode === 'ordi') {
      if (s.tour === 'b') { const e = NIVEAUX[niveau][1]; msg = '🏆 Échec et mat ! Tu as battu l\'ordinateur : +' + e + ' ⭐'; try { const v = JSON.parse(localStorage.getItem('echecsVictoires') || '{}'); v.total = (v.total || 0) + 1; if (niveau === 2) v.difficile = (v.difficile || 0) + 1; localStorage.setItem('echecsVictoires', JSON.stringify(v)); } catch (er) {}
        try { P().addStars(e); if (window.marquerSerie) window.marquerSerie(); } catch (er) {} }
      else msg = '😅 Échec et mat… l\'ordinateur a gagné. Réessaie !';
    } else msg = '🏆 Échec et mat ! Les ' + gagnant + ' ont gagné !';
    return true;
  }
  function dessiner() {
    const cibles = choix !== null ? coupsLegaux(s).filter((m) => m.de === choix).map((m) => m.a) : [];
    const roiEchec = enEchec(s, s.tour) ? roiDe(s.b, s.tour) : -1;
    let h = `<div class="cl-top"><h2>♟️ Échecs</h2><button class="cl-close" data-x="1">✖</button></div>` +
      `<div class="ec-info">${mode === 'ordi' ? '🤖 ' + NIVEAUX[niveau][0] : '👫 À 2 joueurs'} · Au tour des <b>${s.tour === 'w' ? 'blancs' : 'violets'}</b></div>` +
      `<div class="ec-msg">${pense ? '🤔 L\'ordinateur réfléchit…' : msg}</div><div class="ec-plateau">`;
    for (let i = 0; i < 64; i++) {
      const x = s.b[i]; const clair = (lig(i) + col(i)) % 2 === 0;
      const cls = ['ec-case', clair ? 'c' : 'f', i === choix ? 'sel' : '', dernier && (i === dernier.de || i === dernier.a) ? 'der' : '', i === roiEchec ? 'echec' : ''].join(' ');
      h += `<button class="${cls}" data-i="${i}">${x ? piece(x) : ''}${cibles.includes(i) ? `<span class="${x ? 'ec-prise' : 'ec-pt'}"></span>` : ''}</button>`;
    }
    h += '</div><div style="display:flex;gap:8px;margin-top:10px"><button class="cl-go blue" id="ecMenu">↩️ Menu</button><button class="cl-go" id="ecNouv">🔄 Nouvelle partie</button></div>';
    B().innerHTML = h;
    B().querySelector('[data-x]').onclick = () => { box.style.display = 'none'; };
    document.getElementById('ecMenu').onclick = menu;
    document.getElementById('ecNouv').onclick = () => { s = depart(); choix = null; dernier = null; fini = false; msg = 'Nouvelle partie !'; dessiner(); };
    B().querySelectorAll('.ec-case').forEach((c) => (c.onclick = () => clic(Number(c.dataset.i))));
  }
  function clic(i) {
    if (fini || pense) return;
    if (mode === 'ordi' && s.tour !== 'w') return;
    const x = s.b[i];
    if (choix !== null) {
      const m = coupsLegaux(s).find((k) => k.de === choix && k.a === i);
      if (m) {
        const mange = s.b[m.a] || (s.b[m.de].toLowerCase() === 'p' && m.a === s.ep);
        s = jouer(s, m); dernier = m; choix = null; msg = mange ? '😋 Miam, une pièce mangée !' : '';
        if (!finPartie() && mode === 'ordi') { pense = true; dessiner(); setTimeout(tourOrdi, 250); return; }
        return dessiner();
      }
    }
    if (x && coul(x) === s.tour) { choix = i; msg = NOM[x.toLowerCase()] + ' choisi(e) : clique où aller.'; } else choix = null;
    dessiner();
  }
  function tourOrdi() {
    const m = coupOrdi(s, niveau);
    pense = false;
    if (m) { const p = s.b[m.a]; s = jouer(s, m); dernier = m; msg = p ? '😬 L\'ordinateur a mangé ton ' + NOM[p.toLowerCase()] + ' !' : 'À toi !'; }
    finPartie(); dessiner();
  }
  function ouvrir() { box.style.display = 'block'; menu(); }
  window.ouvrirEchecs = ouvrir;
  window.Echecs = { depart, coupsLegaux, jouer, enEchec, coupOrdi };

  const css = document.createElement('style');
  css.textContent = `#coursLangues .ec-info{text-align:center;font-weight:bold;margin:6px 0}
#coursLangues .ec-msg{text-align:center;min-height:22px;margin-bottom:8px;color:#5a3d00}
#coursLangues .ec-plateau{display:grid;grid-template-columns:repeat(8,1fr);width:min(100%,440px);aspect-ratio:1;margin:0 auto;border:6px solid #7a4f2a;border-radius:10px;overflow:hidden;box-shadow:0 6px 0 #5a3a1e}
#coursLangues .ec-case{position:relative;border:0;padding:0;cursor:pointer;display:flex;align-items:center;justify-content:center;aspect-ratio:1}
#coursLangues .ec-case.c{background:#f3dfb8}#coursLangues .ec-case.f{background:#b07c4f}
#coursLangues .ec-case.der{box-shadow:inset 0 0 0 100px rgba(255,215,0,.35)}
#coursLangues .ec-case.sel{box-shadow:inset 0 0 0 4px #58cc02}
#coursLangues .ec-case.echec{background:radial-gradient(#ff5a5a,#c62828)}
#coursLangues .ec-p{font-size:min(9vw,40px);line-height:1;font-family:'Segoe UI Symbol','DejaVu Sans',serif;font-variant-emoji:text}
#coursLangues .ec-p.w{color:#fff;text-shadow:0 0 2px #000,0 0 2px #000,1px 1px 0 #000}
#coursLangues .ec-p.b{color:#1d1d1d;text-shadow:0 0 2px #fff8}
#coursLangues .ec-img{width:100%;height:100%;transform:scale(1.12);object-fit:contain;pointer-events:none;filter:drop-shadow(0 2px 1px rgba(0,0,0,.35))}
#coursLangues .ec-pt{position:absolute;width:28%;height:28%;border-radius:50%;background:rgba(40,120,0,.45)}
#coursLangues .ec-prise{position:absolute;inset:6%;border-radius:50%;border:4px solid rgba(200,30,30,.6)}`;
  document.head.appendChild(css);

  const apres = document.getElementById('openZooBtn') || document.getElementById('openVisageBtn') || document.getElementById('openGamesBtn');
  if (apres && !document.getElementById('openEchecsBtn')) {
    const b = document.createElement('button');
    b.id = 'openEchecsBtn'; b.className = 'extra-btn'; b.textContent = '♟️ Échecs';
    b.onclick = ouvrir;
    apres.parentNode.insertBefore(b, apres.nextSibling);
  }
  // seulementEchecs : les echecs sont une matiere ; la tuile n'apparait que quand on a choisi la matiere Echecs (et elle passe en premier)
  const lbl = document.getElementById('subjectLabel');
  function montrer() {
    const b = document.getElementById('openEchecsBtn'); if (!b) return;
    const oui = /échecs|echecs|chess/i.test(lbl ? lbl.textContent : '');
    b.style.display = oui ? '' : 'none';
    if (oui && b.parentNode.firstElementChild !== b) b.parentNode.insertBefore(b, b.parentNode.firstElementChild);
  }
  montrer();
  if (lbl) new MutationObserver(montrer).observe(lbl, { childList: true, characterData: true, subtree: true });
})();
