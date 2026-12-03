// Mon visage : chaque eleve se fabrique un visage (peau, cheveux, yeux, bouche, accessoire, fond).
// Il s'affiche a cote de son prenom sur le tableau d'honneur.
(function () {
  const PEAU = ['#ffdbc1', '#f5c29b', '#e0a273', '#c68652', '#8d5524', '#5c3a1e'];
  const CHEV_C = ['#2b1a0f', '#5a3214', '#a0522d', '#e6b34d', '#f2e2b1', '#d84a2b', '#3d7bff', '#ff5fb0', '#8b5cf6', '#9aa3ad'];
  const FOND = ['#cfe8ff', '#d7ffb8', '#ffe2a8', '#ffd1e8', '#e6dcff', '#c9f5f0', '#ffd6cc', '#eeeeee'];
  const NOMS = {
    cheveux: ['Aucun', 'Courts', 'Longs', 'Bouclés', 'Couettes', 'Crête', 'Chignon'],
    yeux: ['Ronds', 'Joyeux', 'Clin d\'œil', 'Étoiles', 'Grands'],
    bouche: ['Sourire', 'Grand sourire', 'Oh !', 'Langue', 'Petit sourire'],
    acc: ['Rien', 'Lunettes', 'Casquette', 'Couronne', 'Nœud', 'Taches de rousseur', 'Bandeau'],
  };
  const NB_DESSINS = 340;
  const DEF = { peau: 1, cheveux: 1, chevC: 1, yeux: 0, bouche: 0, acc: 0, fond: 0, dessin: 0 };
  const LIM = { peau: PEAU.length, cheveux: NOMS.cheveux.length, chevC: CHEV_C.length, yeux: NOMS.yeux.length, bouche: NOMS.bouche.length, acc: NOMS.acc.length, fond: FOND.length, dessin: NB_DESSINS + 1 };
  const propre = (v) => { const o = {}; for (const k of Object.keys(DEF)) { const n = Number(v && v[k]); o[k] = Number.isInteger(n) && n >= 0 && n < LIM[k] ? n : DEF[k]; } return o; };

  function svg(v, taille) {
    v = propre(v);
    // un visage dessine (50 visages faits avec ChatGPT)
    if (v.dessin > 0) return `<img src="visages/visage-${v.dessin}.webp" alt="" width="${taille}" height="${taille}" style="border-radius:50%;display:block;object-fit:cover;background:#fff">`;
    const c = CHEV_C[v.chevC]; const p = PEAU[v.peau];
    let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${taille}" height="${taille}" style="border-radius:50%;display:block"><rect width="100" height="100" fill="${FOND[v.fond]}"/>`;
    // cheveux derriere la tete
    if (v.cheveux === 2) s += `<path d="M22 50 Q20 92 30 95 L70 95 Q80 92 78 50 Z" fill="${c}"/>`;
    if (v.cheveux === 4) s += `<circle cx="18" cy="52" r="10" fill="${c}"/><circle cx="82" cy="52" r="10" fill="${c}"/>`;
    if (v.cheveux === 6) s += `<circle cx="50" cy="16" r="11" fill="${c}"/>`;
    // oreilles + tete
    s += `<circle cx="24" cy="54" r="7" fill="${p}"/><circle cx="76" cy="54" r="7" fill="${p}"/><ellipse cx="50" cy="54" rx="27" ry="30" fill="${p}"/>`;
    // cheveux devant
    if (v.cheveux === 1) s += `<path d="M23 48 Q25 22 50 22 Q75 22 77 48 Q66 36 50 37 Q34 36 23 48 Z" fill="${c}"/>`;
    if (v.cheveux === 2 || v.cheveux === 4 || v.cheveux === 6) s += `<path d="M23 50 Q22 22 50 22 Q78 22 77 50 Q70 34 50 34 Q30 34 23 50 Z" fill="${c}"/>`;
    if (v.cheveux === 3) s += [[28, 36], [38, 27], [50, 24], [62, 27], [72, 36], [24, 46], [76, 46]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${c}"/>`).join('');
    if (v.cheveux === 5) s += `<path d="M42 30 L46 8 L50 26 L54 6 L58 30 Z" fill="${c}"/><path d="M28 44 Q50 30 72 44 Q50 36 28 44 Z" fill="${c}"/>`;
    // yeux
    const oeil = (x) => {
      if (v.yeux === 1) return `<path d="M${x - 5} 54 Q${x} 48 ${x + 5} 54" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>`;
      if (v.yeux === 3) return `<text x="${x}" y="58" font-size="12" text-anchor="middle">⭐</text>`;
      if (v.yeux === 4) return `<circle cx="${x}" cy="53" r="6" fill="#fff" stroke="#222" stroke-width="1.5"/><circle cx="${x + 1}" cy="54" r="3.2" fill="#222"/>`;
      return `<circle cx="${x}" cy="53" r="3.6" fill="#222"/><circle cx="${x + 1.2}" cy="51.8" r="1.1" fill="#fff"/>`;
    };
    s += v.yeux === 2 ? oeil(39) + `<path d="M56 53 L66 53" stroke="#222" stroke-width="3" stroke-linecap="round"/>` : oeil(39) + oeil(61);
    // bouche
    const B = ['<path d="M41 68 Q50 76 59 68" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>',
      '<path d="M38 66 Q50 82 62 66 Z" fill="#7a1f1f"/><path d="M41 67 Q50 71 59 67" fill="#fff"/>',
      '<ellipse cx="50" cy="70" rx="5" ry="6" fill="#7a1f1f"/>',
      '<path d="M41 67 Q50 75 59 67" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="50" cy="74" rx="4.5" ry="5" fill="#ff6f91"/>',
      '<path d="M45 69 Q50 72 55 69" stroke="#222" stroke-width="2.5" fill="none" stroke-linecap="round"/>'];
    s += B[v.bouche];
    s += '<circle cx="33" cy="64" r="4" fill="#ff8a8a" opacity=".35"/><circle cx="67" cy="64" r="4" fill="#ff8a8a" opacity=".35"/>';
    // accessoire
    if (v.acc === 1) s += '<g stroke="#222" stroke-width="2.5" fill="none"><circle cx="39" cy="53" r="8"/><circle cx="61" cy="53" r="8"/><path d="M47 53 L53 53"/></g>';
    if (v.acc === 2) s += '<path d="M24 40 Q26 18 50 18 Q74 18 76 40 Z" fill="#e53935"/><path d="M50 38 L88 40 Q86 46 74 44 L50 42 Z" fill="#c62828"/>';
    if (v.acc === 3) s += '<path d="M32 30 L36 12 L44 24 L50 8 L56 24 L64 12 L68 30 Z" fill="#ffc800" stroke="#d9a800" stroke-width="2"/>';
    if (v.acc === 4) s += '<path d="M66 26 L80 18 L80 34 Z M66 26 L52 18 L52 34 Z" fill="#ff4fa3"/><circle cx="66" cy="26" r="4" fill="#e0287f"/>';
    if (v.acc === 5) s += [[34, 60], [38, 63], [31, 63], [66, 60], [62, 63], [69, 63]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.2" fill="#a0522d"/>`).join('');
    if (v.acc === 6) s += '<rect x="23" y="34" width="54" height="8" rx="3" fill="#1cb0f6"/>';
    return s + '</svg>';
  }
  window.Visage = { svg, propre, DEF };

  // ---------- L'editeur ----------
  const box = document.getElementById('coursLangues');
  if (!box) return;
  const B = () => document.getElementById('clBox');
  const get = () => { try { return propre(JSON.parse(localStorage.getItem('monVisage') || 'null') || DEF); } catch (e) { return { ...DEF }; } };
  let v = get();
  const P = () => window.ProfAide;
  // Les accessoires et les visages dessines avec un chapeau s'achetent avec des etoiles
  // visages 41-50 (chapeaux) 50, deguisements 51-150 : 40, avec accessoire 151-240 : 30, les autres gratuits
  const prix = (k, i) => (k === 'acc' && i > 0 ? 30 : k !== 'dessin' ? 0 : i >= 41 && i <= 50 ? 50 : i >= 51 && i <= 150 ? 40 : i >= 151 && i <= 240 ? 30 : 0);
  let achats = []; try { achats = JSON.parse(localStorage.getItem('visageAchats') || '[]') || []; } catch (e) {}
  const aMoi = (k, i) => prix(k, i) === 0 || achats.includes(k + '-' + i);
  const connecte = () => { try { return Boolean(P() && P().compte); } catch (e) { return false; } };

  function ligne(titre, cle, nb, rendu) {
    let h = `<h3 style="margin:16px 0 8px">${titre}</h3><div style="display:flex;flex-wrap:wrap;gap:8px">`;
    for (let i = 0; i < nb; i++) h += `<button class="vs-opt ${v[cle] === i ? 'on' : ''}" data-k="${cle}" data-v="${i}" style="position:relative">${rendu(i)}${aMoi(cle, i) ? '' : `<span class="vs-prix">${prix(cle, i)}⭐</span>`}</button>`;
    return h + '</div>';
  }
  const rond = (col) => `<span style="display:block;width:34px;height:34px;border-radius:50%;background:${col};border:2px solid rgba(0,0,0,.15)"></span>`;
  const mini = (cle, i) => svg({ ...v, dessin: 0, [cle]: i }, 48);

  function dessiner(msg) {
    B().innerHTML = `<div class="cl-top"><h2>😀 Mon visage</h2><button class="cl-close" data-x="1">✖</button></div>` +
      `<div style="display:flex;justify-content:center;margin:6px 0 4px"><div style="border-radius:50%;box-shadow:0 6px 0 #d5dbea">${svg(v, 160)}</div></div>` +
      '<p style="text-align:center"><button class="cl-go blue" id="vsHasard" style="width:auto;padding:10px 18px">🎲 Au hasard</button></p>' +
      (msg ? `<div class="cl-msg ${msg[0] === '❌' ? 'ko' : 'ok'}">${msg}</div>` : '') +
      '<h3 style="margin:16px 0 8px">🖼️ Visages dessinés (' + NB_DESSINS + ' !)</h3><div style="display:flex;flex-wrap:wrap;gap:6px;max-height:260px;overflow:auto">' + Array.from({ length: NB_DESSINS }, (_, k) => `<button class="vs-opt ${v.dessin === k + 1 ? 'on' : ''}" data-k="dessin" data-v="${k + 1}" style="position:relative"><img src="visages/visage-${k + 1}.webp" alt="" width="48" height="48" loading="lazy" style="border-radius:12px">${aMoi('dessin', k + 1) ? '' : `<span class="vs-prix">${prix('dessin', k + 1)}⭐</span>`}</button>`).join('') + '</div>' +
      `<h3 style="margin:16px 0 8px">✏️ Ou fabrique ton visage</h3>` + (v.dessin ? '<p><small>Clique sur une couleur ou une forme pour fabriquer ton propre visage.</small></p>' : '') +
      ligne('🎨 Couleur de peau', 'peau', PEAU.length, (i) => rond(PEAU[i])) +
      ligne('💇 Cheveux', 'cheveux', NOMS.cheveux.length, (i) => mini('cheveux', i)) +
      ligne('🖍️ Couleur des cheveux', 'chevC', CHEV_C.length, (i) => rond(CHEV_C[i])) +
      ligne('👀 Yeux', 'yeux', NOMS.yeux.length, (i) => mini('yeux', i)) +
      ligne('👄 Bouche', 'bouche', NOMS.bouche.length, (i) => mini('bouche', i)) +
      ligne('🎩 Accessoire', 'acc', NOMS.acc.length, (i) => mini('acc', i)) +
      ligne('🖼️ Couleur du fond', 'fond', FOND.length, (i) => rond(FOND[i])) +
      `<button class="cl-go" id="vsSave">💾 Garder mon visage</button>` +
      (connecte() ? '' : '<div class="cl-info">👤 Connecte-toi pour montrer ton visage sur le tableau d\'honneur.</div>');
    B().querySelector('[data-x]').onclick = () => { box.style.display = 'none'; };
    B().querySelectorAll('.vs-opt').forEach((b) => (b.onclick = () => {
      const k = b.dataset.k, i = Number(b.dataset.v);
      if (!aMoi(k, i)) {
        if (!(P() && P().spendStars(prix(k, i)))) return dessiner('❌ Il te faut ' + prix(k, i) + ' ⭐ pour ça. Fais une leçon pour en gagner !');
        achats.push(k + '-' + i); try { localStorage.setItem('visageAchats', JSON.stringify(achats)); } catch (e) {}
      }
      v[b.dataset.k] = Number(b.dataset.v); if (b.dataset.k !== 'dessin') v.dessin = 0; dessiner(); }));
    document.getElementById('vsHasard').onclick = () => { for (const k of Object.keys(LIM)) { const n = Math.floor(Math.random() * LIM[k]); v[k] = aMoi(k, n) ? n : 0; } if (Math.random() < 0.5) v.dessin = 0; dessiner(); };
    document.getElementById('vsSave').onclick = async () => {
      try { localStorage.setItem('monVisage', JSON.stringify(v)); } catch (e) {}
      let txt = '✅ Visage gardé !';
      if (connecte()) { try { const r = await P().adminPost('/api/account/visage', { visage: v }); if (r.ok) txt += ' Il est sur le tableau d\'honneur.'; } catch (e) {} }
      dessiner(txt);
    };
  }
  async function ouvrir() {
    box.style.display = 'block';
    if (connecte()) { try { const r = await P().adminPost('/api/account/visage', {}); if (r.ok && r.data.visage) v = propre(r.data.visage); } catch (e) {} }
    dessiner();
  }
  window.ouvrirVisage = ouvrir;
  const css = document.createElement('style');
  css.textContent = '#coursLangues .vs-opt{border:3px solid #d5dbea;background:#fff;border-radius:16px;padding:4px;cursor:pointer;line-height:0}#coursLangues .vs-opt.on{border-color:#58cc02;box-shadow:0 0 0 3px #d7ffb8}#coursLangues .vs-opt svg{border-radius:12px!important}#coursLangues .vs-prix{position:absolute;bottom:-4px;right:-4px;background:#ffc800;color:#5a3d00;font-size:11px;font-weight:bold;border-radius:8px;padding:2px 4px;line-height:1.2}';
  document.head.appendChild(css);

  const apres = document.getElementById('openBoutiqueBtn') || document.getElementById('openGamesBtn');
  if (apres && !document.getElementById('openVisageBtn')) {
    const b = document.createElement('button');
    b.id = 'openVisageBtn'; b.className = 'extra-btn'; b.textContent = '😀 Mon visage';
    b.onclick = ouvrir;
    apres.parentNode.insertBefore(b, apres.nextSibling);
  }
})();
