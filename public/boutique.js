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
    const miens = SkinsPool.trier((etat.achetes || []).filter((id) => /^(pe|no)-/.test(id) && !dejaVus.has(id)).map((id) => [id, SkinsPool.emoji(id), 0]));
    const noel = SkinsPool.vitrineNoel();
    const out = [];
    if (noel) out.push({ cat: 'avatar', titre: '🎄 Boutique de Noël : seulement en décembre, elle change chaque jour !', items: noel, sans: true });
    let admin = false; try { admin = Boolean(P() && P().estAdmin); } catch (e) {}
    if (admin) out.push({ cat: 'avatar', titre: '👑 Rien que pour toi (créateur du site)', items: [['ad-admin', 'skins/admin.webp', 0], ['ad-createur', 'icone-prof-aide-ia.png', 0]], sans: true });
    out.push(
      { cat: 'avatar', titre: '⚡ Personnages du jour : rares, ils partent dans ' + heures + ' h !', items: v.jour, sans: true },
      { cat: 'avatar', titre: '📅 Personnages du mois : ils partent dans ' + jours + ' jour(s)', items: v.mois, sans: true },
      { cat: 'avatar', titre: '♾️ Toujours là : ils ne partent jamais', items: v.toujours, sans: true },
    );
    if (miens.length) out.push({ cat: 'avatar', titre: '🎒 Mes personnages (à moi pour toujours)', items: miens, sans: true });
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
      '<div class="cl-info">Dépense tes étoiles pour un personnage ou des skins dans les jeux. La boutique change tous les jours et tous les mois : personne ne sait ce qui va arriver ! Ce que tu achètes est à toi pour toujours.' +
      (connecte() ? '' : '<br><small>👤 Connecte-toi pour garder tes achats sur tous tes appareils et montrer ton avatar sur le tableau d\'honneur.</small>') + '</div>' +
      (msg ? `<div class="cl-msg ${msg[0] === '✅' ? 'ok' : 'ko'}">${esc(msg)}</div>` : '') + blocOeuf();
    for (const c of [...sectionsVitrine(), ...CAT]) {
      html += `<h3 style="margin:18px 0 8px">${esc(c.titre)}</h3><div class="cl-grid">`;
      const defaut = { cat: c.cat, id: '' };
      if (!c.sans) html += `<button class="cl-card bq ${!etat.choix[c.cat] ? 'bq-on' : ''}" data-cat="${c.cat}" data-id=""><span class="big">${c.cat === 'avatar' ? '🙂' : '↩️'}</span><small>${c.cat === 'avatar' ? 'Aucun' : 'Normal'}</small></button>`;
      for (const [id, ic, prix] of c.items) {
        const a = etat.achetes.includes(id); const on = etat.choix[c.cat] === id;
        const ra = window.SkinsPool && SkinsPool.rarete && SkinsPool.rarete(id);
        html += `<button class="cl-card bq ${on ? 'bq-on' : ''}" data-cat="${c.cat}" data-id="${id}" ${ra && !on ? `style="border-color:${ra.couleur}"` : ''}>${ra ? `<span class="bq-rar" style="background:${ra.couleur}">${ra.nom}</span>` : ''}<span class="big">${window.SkinsPool ? SkinsPool.html(ic, 64) : ic}</span><small>${on ? '✅ Choisi' : a ? 'Choisir' : cout(prix) + ' ⭐'}</small></button>`;
      }
      html += '</div>';
    }
    B().innerHTML = html;
    B().querySelector('[data-x]').onclick = () => { box.style.display = 'none'; };
    B().querySelectorAll('.bq').forEach((b) => (b.onclick = () => cliquer(b.dataset.cat, b.dataset.id)));
    const bo = B().querySelector('#bqOeuf'); if (bo) bo.onclick = ouvrirOeuf;
    const bm = B().querySelector('#bqMettre'); if (bm) bm.onclick = () => { etat.choix.avatar = bm.dataset.id; resultat = null; fini('✅ Tu as mis ton nouveau personnage !'); };
  }
  // ---- L'oeuf surprise ----
  const PRIX_OEUF = 150; // x3 = 450 etoiles
  let resultat = null; // le dernier personnage sorti de l'oeuf
  function blocOeuf() {
    if (!window.SkinsPool || !SkinsPool.oeuf) return '';
    const chances = SkinsPool.RARETES.map((r) => `<span class="bq-rar" style="position:static;transform:none;display:inline-block;background:${r.couleur}">${r.nom} ${Math.round(r.chance * 100)} %</span>`).join(' ');
    let h = '<div class="bq-oeuf"><div class="bq-oeuf-ic">🥚</div><div style="flex:1"><b>Œuf surprise</b><br><small>Il contient un personnage <b>secret</b> qu\'on ne trouve <b>jamais dans la boutique</b> ! Plus il est rare, moins tu as de chances de l\'avoir.</small><br><small>🏆 Ta collection de l\'œuf : <b>' + SkinsPool.POOL_OEUF.filter((i) => etat.achetes.includes('pe-' + i)).length + ' / ' + SkinsPool.POOL_OEUF.length + '</b></small><div style="margin-top:6px;display:flex;flex-wrap:wrap;gap:4px">' + chances + '</div></div>' +
      '<button class="cl-go" id="bqOeuf">Ouvrir : ' + cout(PRIX_OEUF) + ' ⭐</button></div>';
    if (resultat) {
      const r = resultat.rarete;
      h += `<div class="bq-sorti" style="border-color:${r.couleur}"><div class="bq-sorti-img">${SkinsPool.html(resultat.img, 110)}</div><div><span class="bq-rar" style="position:static;transform:none;display:inline-block;background:${r.couleur}">${r.nom}</span><br><b>${r.id === 'leg' ? '🤩 INCROYABLE ! Un personnage légendaire !' : r.id === 'epi' ? '😮 Waouh, un personnage épique !' : r.id === 'rar' ? '😃 Bien joué, un personnage rare !' : '🙂 Un nouveau personnage !'}</b><br><button class="cl-go blue" id="bqMettre" data-id="${resultat.id}" style="margin-top:8px">Le mettre</button></div></div>`;
    }
    return h;
  }
  function ouvrirOeuf() {
    const sorti = SkinsPool.oeuf(etat.achetes);
    if (!sorti) return dessiner('✅ Tu as déjà tous les personnages de l\'œuf ! Bravo !');
    if (!(P() && P().spendStars(cout(PRIX_OEUF)))) return dessiner('❌ Il te faut ' + cout(PRIX_OEUF) + ' ⭐ pour ouvrir un œuf. Fais une leçon pour en gagner !');
    etat.achetes.push(sorti.id);
    resultat = sorti;
    put('skinsEtat', etat); syncServeur(true);
    dessiner();
    const s = B().querySelector('.bq-sorti'); if (s) s.scrollIntoView({ block: 'center' });
  }
  function cliquer(cat, id) {
    if (!id) { delete etat.choix[cat]; return fini(); }
    const t = trouver(id); if (!t) return;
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
    '#coursLangues .bq-oeuf{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin:12px 0;padding:12px;border-radius:18px;border:3px solid #ffc800;background:linear-gradient(135deg,#fff8dc,#ffe9a8)}#coursLangues .bq-oeuf>div[style]{min-width:200px}#coursLangues .bq-oeuf .cl-go{flex:none;width:auto;margin:0;padding:12px 18px;white-space:nowrap}#coursLangues .bq-oeuf-ic{font-size:54px;animation:bqBouge 1.6s ease-in-out infinite}@keyframes bqBouge{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(8deg)}}' +
    '#coursLangues .bq-sorti{display:flex;align-items:center;gap:14px;margin:0 0 12px;padding:12px;border-radius:18px;border:4px solid;background:#fff;animation:bqSort .6s ease-out}#coursLangues .bq-sorti-img{animation:bqTourne .8s ease-out}@keyframes bqSort{from{transform:scale(.6);opacity:0}to{transform:scale(1);opacity:1}}@keyframes bqTourne{from{transform:rotate(-200deg) scale(.3)}to{transform:none}}' +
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
