// Boutique : on depense ses etoiles pour un avatar (tableau d'honneur) et des skins dans les jeux
(function () {
  const box = document.getElementById('coursLangues');
  if (!box) return;
  const B = () => document.getElementById('clBox');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const get = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || 'null') || d; } catch (e) { return d; } };
  const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

  // Le catalogue (le meme que sur le serveur)
  // Tous les prix de la boutique sont multiplies par 3 (les skins doivent se meriter !)
  const PRIX_FOIS = 3; const cout = (p) => p * PRIX_FOIS;
  const CAT = window.CATALOGUE_SKINS = [
    { cat: 'avatar', titre: '😀 Avatars (à côté de ton prénom)', items: [
      ['av-chat', '🐱', 20], ['av-chien', '🐶', 20], ['av-renard', '🦊', 30], ['av-panda', '🐼', 30], ['av-grenouille', '🐸', 30], ['av-lion', '🦁', 50],
      ['av-licorne', '🦄', 60], ['av-robot', '🤖', 60], ['av-magicien', '🧙', 80], ['av-heros', '🦸', 80], ['av-dragon', '🐲', 100], ['av-couronne', '👑', 150]] },
    { cat: 'space', titre: "🚀 Vaisseau (Esquive l'Espace)", items: [['sp-ovni', 'boutique/bo-1.webp', 50], ['sp-helico', 'boutique/bo-2.webp', 70], ['sp-avion', 'boutique/bo-3.webp', 70], ['sp-dragon', 'boutique/bo-4.webp', 150]] },
    { cat: 'snake', titre: '🐍 Couleur du serpent', items: [['sn-vert', 'boutique/bo-5.webp', 40, ['#1f8a3a', '#2fb150']], ['sn-rouge', 'boutique/bo-6.webp', 40, ['#c62828', '#e53935']], ['sn-violet', 'boutique/bo-7.webp', 40, ['#6a1b9a', '#8e24aa']], ['sn-or', 'boutique/bo-8.webp', 120, ['#c79a00', '#f2c200']]] },
    { cat: 'stars', titre: '🧺 Couleur du panier (Attrape les étoiles)', items: [['pa-rose', 'boutique/bo-9.webp', 30, '#ff6fae'], ['pa-bleu', 'boutique/bo-10.webp', 30, '#3d8bff'], ['pa-vert', 'boutique/bo-11.webp', 30, '#2fb150'], ['pa-or', 'boutique/bo-12.webp', 100, '#f2c200']] },
    { cat: 'balloons', titre: '🎈 Arme (Tir aux ballons)', items: [['ba-crayon', 'boutique/bo-14.webp', 40], ['ba-arc', 'boutique/bo-15.webp', 60], ['ba-baguette', 'boutique/bo-16.webp', 80]] },
  ];
  const trouver = (id) => {
    for (const c of CAT) for (const it of c.items) if (it[0] === id) return { c, it };
    const e = window.SkinsPool && SkinsPool.emoji(id);
    return e ? { c: { cat: 'avatar' }, it: [id, e, /^ad-/.test(id) ? 0 : 80] } : null;
  };
  // La vitrine qui change : 6 personnages du mois, 2 rares du jour (et les miens, pour toujours)
  function sectionsVitrine() {
    if (!window.SkinsPool) return [];
    const v = SkinsPool.vitrine();
    const now = new Date();
    const finMois = new Date(now.getFullYear(), now.getMonth() + 1, 1);
    const jours = Math.ceil((finMois - now) / 86400000);
    const heures = 24 - now.getHours();
    const dejaVus = new Set([...v.mois, ...v.jour, ...v.toujours].map((x) => x[0]));
    const miens = SkinsPool.trier((etat.achetes || []).filter((id) => /^(pe|no)-/.test(id)).map((id) => [id, SkinsPool.emoji(id), 0]));
    const noel = SkinsPool.vitrineNoel();
    const out = [];
    let admin = false; try { admin = Boolean(P() && P().estAdmin); } catch (e) {}
    if (admin) out.push({ cat: 'avatar', titre: '👑 Rien que pour toi (créateur du site)', items: [['ad-admin', 'skins/admin.webp', 0], ['ad-createur', 'icone-prof-aide-ia.png', 0]], sans: true });
    out.push({ cat: 'avatar', titre: '🎒 Mes personnages (à moi pour toujours)', items: miens, sans: false });
    return out;
  }

  let etat = get('skinsEtat', { achetes: [], choix: {} });
  // Ce que les jeux lisent : la valeur du skin choisi pour chaque jeu
  function appliquer() {
    const v = {};
    for (const [cat, id] of Object.entries(etat.choix || {})) {
      const t = trouver(id); if (!t) continue;
      v[cat] = t.it[3] !== undefined ? t.it[3] : t.it[1];
    }
    window.skinsChoisis = v;
  }
  appliquer();
  const P = () => window.ProfAide;
  const connecte = () => { try { return Boolean(P() && P().compte); } catch (e) { return false; } };
  async function syncServeur(envoyer) {
    if (!connecte()) return;
    try {
      const r = await P().adminPost('/api/account/skins', envoyer ? { achetes: etat.achetes, choix: etat.choix } : {});
      if (r.ok && r.data) {
        etat.achetes = [...new Set([...(etat.achetes || []), ...(r.data.achetes || [])])];
        if (!envoyer) etat.choix = { ...(r.data.choix || {}), ...(etat.choix || {}) };
        put('skinsEtat', etat); appliquer();
      }
    } catch (e) {}
  }

  async function ouvrir() {
    box.style.display = 'block';
    await syncServeur(false);
    dessiner();
  }
  function dessiner(msg) {
    let stars = '';
    try { stars = document.getElementById('starsBadge').textContent; } catch (e) {}
    let html = `<div class="cl-top"><h2>🛍️ Boutique</h2><b>${esc(stars)}</b><button class="cl-close" data-x="1">✖</button></div>` +
      '<div class="cl-info">Tous les personnages et les skins des jeux se trouvent <b>dans des œufs</b> ! Choisis ton œuf, ouvre-le avec tes étoiles et découvre qui est dedans. Ce que tu gagnes est à toi pour toujours.' +
      (connecte() ? '' : '<br><small>👤 Connecte-toi pour garder tes achats sur tous tes appareils et montrer ton avatar sur le tableau d\'honneur.</small>') + '</div>' +
      (msg ? `<div class="cl-msg ${msg[0] === '✅' ? 'ok' : 'ko'}">${esc(msg)}</div>` : '') + blocOeuf();
    // les avatars emoji ne se vendent plus (tous les personnages sont dans les oeufs) : on montre seulement ceux deja achetes
    const avatarsMiens = (c) => (c.cat !== 'avatar' ? c : { ...c, titre: '😀 Mes anciens avatars', sans: true, items: c.items.filter((it) => etat.achetes.includes(it[0])) });
    for (const c of [...sectionsVitrine(), ...CAT.map(avatarsMiens).filter((c) => c.items.length)]) {
      html += `<h3 style="margin:18px 0 8px">${esc(c.titre)}</h3><div class="cl-grid">`;
      const defaut = { cat: c.cat, id: '' };
      if (!c.sans) html += `<button class="cl-card bq ${!etat.choix[c.cat] ? 'bq-on' : ''}" data-cat="${c.cat}" data-id=""><span class="big">${c.cat === 'avatar' ? '🙂' : '↩️'}</span><small>${c.cat === 'avatar' ? 'Aucun' : 'Normal'}</small></button>`;
      for (const [id, ic, prix] of c.items) {
        const a = etat.achetes.includes(id); const on = etat.choix[c.cat] === id;
        const ra = rareteDe(id);
        html += `<button class="cl-card bq ${on ? 'bq-on' : ''}" data-cat="${c.cat}" data-id="${id}" ${ra && !on ? `style="border-color:${ra.couleur}"` : ''}>${ra ? `<span class="bq-rar" style="background:${ra.couleur}">${ra.nom}</span>` : ''}<span class="big">${window.SkinsPool ? SkinsPool.html(ic, 64) : ic}</span><small>${on ? '✅ Choisi' : a ? 'Choisir' : estJeu(c.cat) ? '🥚 Dans l\'œuf' : cout(prix) + ' ⭐'}</small></button>`;
      }
      html += '</div>';
    }
    B().innerHTML = html;
    B().querySelector('[data-x]').onclick = () => { box.style.display = 'none'; };
    B().querySelectorAll('.bq').forEach((b) => (b.onclick = () => cliquer(b.dataset.cat, b.dataset.id)));
    B().querySelectorAll('[data-sorte]').forEach((x) => (x.onclick = () => ouvrirOeuf(x.dataset.sorte)));
    const bj = B().querySelector('#bqOeufJeux'); if (bj) bj.onclick = ouvrirOeufJeux;
    const bm = B().querySelector('#bqMettre'); if (bm) bm.onclick = () => { etat.choix[bm.dataset.cat || 'avatar'] = bm.dataset.id; resultat = null; fini(bm.dataset.cat && bm.dataset.cat !== 'avatar' ? '✅ C\'est fait ! Tu l\'auras dans ton prochain jeu.' : '✅ Tu as mis ton nouveau personnage !'); };
  }
  // ---- Les oeufs ----
  // La rarete des skins des jeux (0 legendaire, 1 epique, 2 rare, 3 commun)
  const RARE_JEUX = { 'sp-dragon': 0, 'sp-ovni': 1, 'sp-helico': 2, 'sp-avion': 2, 'sn-or': 1, 'sn-violet': 2, 'sn-rouge': 3, 'sn-vert': 3, 'pa-or': 1, 'pa-bleu': 3, 'pa-rose': 3, 'pa-vert': 3, 'ba-baguette': 1, 'ba-arc': 2, 'ba-crayon': 3 };
  const estJeu = (cat) => cat === 'space' || cat === 'snake' || cat === 'stars' || cat === 'balloons';
  const NOM_JEU = { space: 'vaisseau', snake: 'serpent', stars: 'panier', balloons: 'arme' };
  const rareteDe = (id) => (window.SkinsPool && SkinsPool.rarete && SkinsPool.rarete(id)) || (RARE_JEUX[id] !== undefined && window.SkinsPool ? SkinsPool.RARETES[RARE_JEUX[id]] : null);
  // l'oeuf des jeux : un skin de jeu au hasard que tu n'as pas encore
  function oeufJeux() {
    const R = SkinsPool.RARETES; const x = Math.random(); let s = 0, k0 = R.length - 1;
    for (let k = 0; k < R.length; k++) { s += R[k].chance; if (x < s) { k0 = k; break; } }
    const ordre = [k0, ...[...R.keys()].filter((k) => k > k0), ...[...R.keys()].filter((k) => k < k0).reverse()];
    const tous = CAT.filter((c) => estJeu(c.cat)).flatMap((c) => c.items.map((it) => ({ cat: c.cat, id: it[0], img: it[1] })));
    for (const k of ordre) {
      const libres = tous.filter((x) => RARE_JEUX[x.id] === k && !etat.achetes.includes(x.id));
      if (libres.length) { const p = libres[Math.floor(Math.random() * libres.length)]; return { ...p, rarete: R[k] }; }
    }
    return null;
  }
  const PRIX_OEUF = 150; // x3 = 450 etoiles
  const PRIX_OEUF_JEUX = 100; // x3 = 300 etoiles
  let resultat = null; // le dernier truc sorti d'un oeuf
  function blocOeuf() {
    if (!window.SkinsPool || !SkinsPool.oeuf) return '';
    const chances = '<div style="margin-top:6px;display:flex;flex-wrap:wrap;gap:4px">' + SkinsPool.RARETES.map((r) => `<span class="bq-rar" style="position:static;transform:none;display:inline-block;background:${r.couleur}">${r.nom} ${Math.round(r.chance * 100)} %</span>`).join(' ') + '</div>';
    const jeuxTous = CAT.filter((c) => estJeu(c.cat)).flatMap((c) => c.items.map((it) => it[0]));
    let h = '<h3 style="margin:14px 0 8px">🥚 Choisis ton œuf de personnages</h3><div class="bq-sortes">';
    for (const s of SkinsPool.sortes()) {
      const ids = s.ids(); const a = ids.filter((id) => etat.achetes.includes(id)).length;
      const apercu = ids.filter((id) => etat.achetes.includes(id)).slice(-3);
      h += '<div class="bq-sorte" style="--h:' + s.teinte + 'deg"><img class="bq-sorte-oeuf" src="boutique/oeuf-jeux.webp" alt=""><b>' + s.nom + '</b><small>' + s.texte + '</small>' +
        '<div class="bq-sorte-ap">' + (apercu.length ? apercu.map((id) => SkinsPool.html(SkinsPool.emoji(id), 30)).join('') : '<span>❓❓❓</span>') + '</div>' +
        '<small>🏆 <b>' + a + ' / ' + ids.length + '</b></small>' +
        (a >= ids.length ? '<button class="cl-go" disabled>✅ Complet !</button>' : '<button class="cl-go" data-sorte="' + s.id + '">Ouvrir : ' + cout(PRIX_OEUF) + ' ⭐</button>') + '</div>';
    }
    h += '</div><div style="margin:4px 0 12px">' + chances + '</div>';
    h += '<div class="bq-oeuf jeux"><div class="bq-oeuf-ic"><img src="boutique/oeuf-perso.webp" alt="" style="width:64px;height:64px;object-fit:contain"></div><div style="flex:1"><b>Œuf des jeux vidéo</b><br><small>Les vaisseaux, serpents, paniers et armes des jeux ne s\'achètent pas : on les trouve <b>seulement dans cet œuf</b> !</small><br><small>🏆 Ta collection : <b>' + jeuxTous.filter((id) => etat.achetes.includes(id)).length + ' / ' + jeuxTous.length + '</b></small>' + chances + '</div>' +
      '<button class="cl-go blue" id="bqOeufJeux">Ouvrir : ' + cout(PRIX_OEUF_JEUX) + ' ⭐</button></div>';
    if (resultat) {
      const r = resultat.rarete;
      const quoi = resultat.cat === 'avatar' ? 'personnage' : NOM_JEU[resultat.cat];
      const fem = resultat.cat === 'balloons';
      h += `<div class="bq-sorti" style="border-color:${r.couleur}"><div class="bq-sorti-img">${SkinsPool.html(resultat.img, 110)}</div><div><span class="bq-rar" style="position:static;transform:none;display:inline-block;background:${r.couleur}">${r.nom}</span><br><b>${r.id === 'leg' ? '🤩 INCROYABLE ! ' : r.id === 'epi' ? '😮 Waouh ! ' : r.id === 'rar' ? '😃 Bien joué ! ' : '🙂 '}${fem ? 'Une nouvelle ' : 'Un nouveau '}${quoi} !</b><br><button class="cl-go blue" id="bqMettre" data-id="${resultat.id}" data-cat="${resultat.cat}" style="margin-top:8px">Le mettre</button></div></div>`;
    }
    return h;
  }
  // L'animation : l'oeuf tremble, se fend, puis eclate et le gagnant apparait
  function animOeuf(sorti, jeu, fin) {
    const r = sorti.rarete;
    const ov = document.createElement('div'); ov.className = 'bq-anim';
    ov.innerHTML = '<div class="bq-anim-oeuf' + (jeu ? ' jeu' : '') + '"><div class="h"></div><div class="b"></div></div><div class="bq-anim-txt">Qu\'est-ce qu\'il y a dedans ?</div>';
    document.body.appendChild(ov);
    const oeuf = ov.querySelector('.bq-anim-oeuf');
    setTimeout(() => oeuf.classList.add('fort'), 900);
    setTimeout(() => oeuf.classList.add('fendu'), 1700);
    setTimeout(() => {
      oeuf.classList.add('ouvert');
      let etoiles = ''; for (let i = 0; i < 14; i++) etoiles += '<i style="--a:' + (i * 360 / 14) + 'deg;--d:' + (90 + (i % 3) * 30) + 'px;color:' + r.couleur + '">★</i>';
      ov.insertAdjacentHTML('beforeend', '<div class="bq-anim-eclat" style="background:radial-gradient(circle,' + r.couleur + ' 0%,transparent 65%)"></div><div class="bq-anim-etoiles">' + etoiles + '</div>' +
        '<div class="bq-anim-gagne">' + SkinsPool.html(sorti.img, 150) + '</div>');
      ov.querySelector('.bq-anim-txt').innerHTML = '<span class="bq-rar" style="position:static;transform:none;display:inline-block;font-size:16px;padding:4px 14px;background:' + r.couleur + '">' + r.nom + '</span><br><small>Touche pour continuer</small>';
      ov.onclick = () => { ov.remove(); fin(); };
    }, 2300);
  }
  function apresOeuf(sorti) {
    etat.achetes.push(sorti.id);
    resultat = sorti;
    put('skinsEtat', etat); syncServeur(true);
    animOeuf(sorti, sorti.cat !== 'avatar', () => { dessiner(); const s = B().querySelector('.bq-sorti'); if (s) s.scrollIntoView({ block: 'center' }); });
  }
  function ouvrirOeuf(sorte) {
    const sorti = SkinsPool.oeuf(etat.achetes, null, sorte);
    if (!sorti) return dessiner('✅ Tu as déjà tous les personnages de l\'œuf ! Bravo !');
    if (!(P() && P().spendStars(cout(PRIX_OEUF)))) return dessiner('❌ Il te faut ' + cout(PRIX_OEUF) + ' ⭐ pour ouvrir un œuf. Fais une leçon pour en gagner !');
    apresOeuf({ ...sorti, cat: 'avatar' });
  }
  function ouvrirOeufJeux() {
    const sorti = oeufJeux();
    if (!sorti) return dessiner('✅ Tu as déjà tous les skins des jeux ! Bravo !');
    if (!(P() && P().spendStars(cout(PRIX_OEUF_JEUX)))) return dessiner('❌ Il te faut ' + cout(PRIX_OEUF_JEUX) + ' ⭐ pour ouvrir l\'œuf des jeux. Fais une leçon pour en gagner !');
    apresOeuf(sorti);
  }
  function cliquer(cat, id) {
    if (!id) { delete etat.choix[cat]; return fini(); }
    const t = trouver(id); if (!t) return;
    if (!etat.achetes.includes(id) && estJeu(cat)) return dessiner('🥚 Ce skin ne s\'achète pas : tu peux le trouver dans l\'œuf des jeux vidéo, tout en haut !');
    if (!etat.achetes.includes(id)) {
      const ok = P() && P().spendStars(cout(t.it[2]));
      if (!ok) return dessiner('❌ Pas assez d\'étoiles : il en faut ' + cout(t.it[2]) + '. Fais une leçon pour en gagner !');
      etat.achetes.push(id);
    }
    etat.choix[cat] = id;
    fini(/^(pe|no)-/.test(id) ? '✅ Ce personnage est à toi !' : /.webp$/.test(t.it[1]) ? '✅ C\'est à toi !' : '✅ ' + t.it[1] + ' est à toi !');
  }
  function fini(msg) { put('skinsEtat', etat); appliquer(); syncServeur(true); dessiner(msg); }

  const css = document.createElement('style');
  css.textContent = '#coursLangues .bq{position:relative}#coursLangues .bq-rar{position:absolute;top:-8px;left:50%;transform:translateX(-50%);color:#fff;font-size:10px;font-weight:800;padding:1px 7px;border-radius:10px;white-space:nowrap;box-shadow:0 2px 0 rgba(0,0,0,.2);text-transform:uppercase;letter-spacing:.3px}' +
    '#coursLangues .bq-sortes{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}#coursLangues .bq-sorte{display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center;padding:10px;border-radius:18px;border:3px solid hsl(calc(var(--h) + 300) 80% 70%);background:linear-gradient(180deg,hsl(calc(var(--h) + 300) 90% 96%),#fff)}#coursLangues .bq-sorte small{font-size:12px;color:#555}#coursLangues .bq-sorte .cl-go{margin-top:auto;width:100%;padding:8px}' +
    '#coursLangues .bq-sorte-oeuf{width:70px;height:70px;object-fit:contain;filter:hue-rotate(var(--h));transition:transform .2s}#coursLangues .bq-sorte:hover .bq-sorte-oeuf{transform:rotate(-8deg) scale(1.08)}#coursLangues .bq-sorte-ap{display:flex;gap:2px;min-height:30px;align-items:center}' +
    '#coursLangues .bq-oeuf{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin:12px 0;padding:12px;border-radius:18px;border:3px solid #ffc800;background:linear-gradient(135deg,#fff8dc,#ffe9a8)}#coursLangues .bq-oeuf>div[style]{min-width:200px}#coursLangues .bq-oeuf .cl-go{flex:none;width:auto;margin:0;padding:12px 18px;white-space:nowrap}#coursLangues .bq-oeuf-ic{font-size:54px;animation:bqBouge 1.6s ease-in-out infinite}@keyframes bqBouge{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(8deg)}}' +
    '#coursLangues .bq-sorti{display:flex;align-items:center;gap:14px;margin:0 0 12px;padding:12px;border-radius:18px;border:4px solid;background:#fff;animation:bqSort .6s ease-out}#coursLangues .bq-sorti-img{animation:bqTourne .8s ease-out}@keyframes bqSort{from{transform:scale(.6);opacity:0}to{transform:scale(1);opacity:1}}@keyframes bqTourne{from{transform:rotate(-200deg) scale(.3)}to{transform:none}}' +
    '#coursLangues .bq-oeuf.jeux{border-color:#1cb0f6;background:linear-gradient(135deg,#e8f7ff,#c9ecff)}' +
    '.bq-anim{position:fixed;inset:0;z-index:99999;background:rgba(20,10,40,.88);display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;overflow:hidden}' +
    '.bq-anim-oeuf{position:relative;width:150px;height:190px;animation:bqTremble .5s ease-in-out infinite}.bq-anim-oeuf.fort{animation-duration:.18s}' +
    '.bq-anim-oeuf .h,.bq-anim-oeuf .b{position:absolute;left:0;width:150px;height:190px;border-radius:50% 50% 46% 46%/60% 60% 40% 40%;background:radial-gradient(circle at 35% 30%,#fffdf5,#f3dfb0 60%,#d9b977);border:5px solid #222;box-sizing:border-box;transition:transform .5s ease-in,opacity .5s}' +
    '.bq-anim-oeuf.jeu .h,.bq-anim-oeuf.jeu .b{background:radial-gradient(circle at 35% 30%,#f4fbff,#9fdcff 60%,#3d8bff)}' +
    '.bq-anim-oeuf .h{clip-path:polygon(0 0,100% 0,100% 48%,82% 40%,64% 52%,46% 40%,28% 52%,12% 42%,0 50%)}' +
    '.bq-anim-oeuf .b{clip-path:polygon(0 50%,12% 42%,28% 52%,46% 40%,64% 52%,82% 40%,100% 48%,100% 100%,0 100%)}' +
    '.bq-anim-oeuf.fendu .h{transform:translateY(-6px) rotate(-3deg)}' +
    '.bq-anim-oeuf.ouvert{animation:none}.bq-anim-oeuf.ouvert .h{transform:translate(-60px,-160px) rotate(-50deg);opacity:0}.bq-anim-oeuf.ouvert .b{transform:translate(40px,160px) rotate(30deg);opacity:0}' +
    '@keyframes bqTremble{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}' +
    '.bq-anim-eclat{position:absolute;width:520px;height:520px;border-radius:50%;opacity:.7;animation:bqEclat 1s ease-out forwards}@keyframes bqEclat{from{transform:scale(0)}to{transform:scale(1)}}' +
    '.bq-anim-etoiles{position:absolute;width:0;height:0}.bq-anim-etoiles i{position:absolute;font-style:normal;font-size:26px;animation:bqEtoile 1s ease-out forwards;transform:rotate(var(--a)) translateY(0)}@keyframes bqEtoile{to{transform:rotate(var(--a)) translateY(calc(-1 * var(--d) - 60px));opacity:0}}' +
    '.bq-anim-gagne{position:absolute;animation:bqGagne .7s cubic-bezier(.2,1.6,.4,1) forwards}@keyframes bqGagne{from{transform:scale(0) rotate(-30deg)}to{transform:scale(1) rotate(0)}}' +
    '.bq-anim-txt{position:absolute;bottom:18%;color:#fff;font-weight:800;font-size:20px;text-align:center}.bq-anim-txt small{display:block;margin-top:10px;font-size:13px;opacity:.75;font-weight:600}' +
    '#coursLangues .bq small{display:block;margin-top:4px}#coursLangues .bq-on{border-color:#58cc02;background:#eaffd9;box-shadow:0 4px 0 #58cc02}';
  document.head.appendChild(css);
  window.ouvrirBoutique = ouvrir;

  // Espace admin : donner un skin a un joueur
  window.chargerAdminSkins = function () {
    const zone = document.getElementById('adminDonnerSkin');
    if (!zone || !window.SkinsPool) return;
    let choisi = null;
    zone.innerHTML = '<input id="adSkinNom" class="ville-username-input" placeholder="Prénom du joueur" maxlength="30"><div id="adSkinGrille" style="display:flex;flex-wrap:wrap;gap:4px;max-height:220px;overflow:auto;margin:8px 0"></div><button class="admin-small-btn" id="adSkinGo">🎁 Donner ce skin</button><p class="account-text" id="adSkinMsg"></p>';
    const g = zone.querySelector('#adSkinGrille');
    for (const [id, v] of SkinsPool.tous()) {
      const bt = document.createElement('button'); bt.type = 'button'; bt.style.cssText = 'border:2px solid #ddd;border-radius:10px;background:#fff;padding:2px;cursor:pointer;line-height:0';
      bt.innerHTML = SkinsPool.html(v, 40);
      bt.onclick = () => { g.querySelectorAll('button').forEach((x) => (x.style.borderColor = '#ddd')); bt.style.borderColor = '#58cc02'; choisi = id; };
      g.appendChild(bt);
    }
    zone.querySelector('#adSkinGo').onclick = async () => {
      const msg = zone.querySelector('#adSkinMsg'); const nom = zone.querySelector('#adSkinNom').value.trim();
      if (!nom || !choisi) { msg.textContent = 'Écris un prénom et choisis un skin.'; return; }
      const res = await P().adminPost('/api/admin/donner-skin', { target: nom, skin: choisi });
      msg.textContent = res.ok ? '✅ Skin donné à ' + nom + ' !' : '❌ ' + (res.data.error || 'Erreur');
    };
  };
  setTimeout(() => syncServeur(false), 3000);

  const apres = document.getElementById('openClassementBtn') || document.getElementById('openGamesBtn');
  if (apres && !document.getElementById('openBoutiqueBtn')) {
    const b = document.createElement('button');
    b.id = 'openBoutiqueBtn'; b.className = 'extra-btn'; b.textContent = '🛍️ Boutique';
    b.onclick = ouvrir;
    apres.parentNode.insertBefore(b, apres.nextSibling);
  }
})();
