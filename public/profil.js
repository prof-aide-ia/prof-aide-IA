// Mon profil : un rond en haut a droite (avec mon visage) ouvre un panneau sur le cote.
// Dedans : mon personnage en grand, ma flamme + "ajouter un ami", mes amis, mes skins, mes trophees.
// Et sur l'ecran du prof : la flamme au-dessus du prof, le niveau juste en dessous.
(function () {
  const P = () => window.ProfAide;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const get = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || 'null') || d; } catch (e) { return d; } };
  const compte = () => { try { return P() && P().compte; } catch (e) { return null; } };
  const NOMS = ['Apprenti', 'Élève', 'Bon élève', 'Très bon élève', 'Excellent', 'Expert', 'Champion', 'Maître', 'Grand maître', 'Savant', 'Génie', 'Super génie', 'Prodige', 'Légende', 'Prof Aide IA'];
  let niveau = null;

  const css = document.createElement('style');
  css.textContent = `
  #accountOpenBtn{right:68px!important}#adminTopBtn{margin-right:54px}
  #profilBtn{position:fixed;top:8px;right:12px;z-index:60;width:48px;height:48px;border-radius:50%;border:3px solid #fff;background:#7b5cff;color:#fff;font-weight:900;font-size:22px;cursor:pointer;box-shadow:0 4px 0 #5b3fd1,0 6px 14px rgba(0,0,0,.2);overflow:hidden;padding:0;display:flex;align-items:center;justify-content:center}
  #profilBtn svg,#profilBtn img{width:100%!important;height:100%!important;object-fit:cover}
  #profilFond{position:fixed;inset:0;background:rgba(10,20,40,.4);z-index:9600;display:none}
  #profilPanneau{position:fixed;top:0;right:0;bottom:0;width:min(390px,100%);background:#f7f8fc;color:#222;z-index:9601;transform:translateX(105%);transition:transform .25s ease-out;overflow:auto;box-shadow:-8px 0 30px rgba(0,0,0,.2);padding:16px}
  #profilPanneau.ouvert{transform:none}
  #profilPanneau h3{margin:18px 0 8px;font-size:1.05em}
  .pf-top{display:flex;justify-content:space-between;align-items:center}
  .pf-x{border:0;background:#e9edf5;border-radius:10px;width:36px;height:36px;font-size:16px;cursor:pointer}
  .pf-perso{text-align:center;background:linear-gradient(160deg,#7b5cff,#1cb0f6);border-radius:22px;padding:18px 12px 14px;color:#fff;box-shadow:0 5px 0 #4a63c9}
  .pf-perso .tete{width:128px;height:128px;margin:0 auto 8px;border-radius:50%;background:#fff;border:4px solid #fff;overflow:hidden;display:flex;align-items:center;justify-content:center;font-size:60px}
  .pf-perso .tete svg,.pf-perso .tete img{width:100%!important;height:100%!important;object-fit:cover}
  .pf-perso b{font-size:1.4em;display:block}
  .pf-ligne{display:flex;gap:10px;margin-top:12px}
  .pf-flamme{flex:1;background:#fff;border-radius:18px;padding:10px;display:flex;align-items:center;gap:8px;box-shadow:0 4px 0 #e3e7f0}
  .pf-flamme .f{font-size:36px}
  .pf-flamme b{font-size:1.4em;color:#ff7a00}
  .pf-ami-btn{border:0;border-radius:18px;background:#58cc02;color:#fff;font-weight:900;padding:10px;width:110px;cursor:pointer;box-shadow:0 4px 0 #46a302;font-size:.9em}
  .pf-carte{background:#fff;border-radius:16px;padding:10px;box-shadow:0 4px 0 #e3e7f0}
  .pf-ami{display:flex;align-items:center;gap:10px;padding:6px 2px;border-bottom:1px solid #eef0f5}
  .pf-ami:last-child{border:0}
  .pf-ami .av{width:40px;height:40px;border-radius:50%;overflow:hidden;background:#dfe4ef;display:flex;align-items:center;justify-content:center;font-weight:900;flex:none}
  .pf-ami .av svg,.pf-ami .av img{width:100%!important;height:100%!important;object-fit:cover}
  .pf-ami .n{flex:1;min-width:0}.pf-ami .n small{color:#778}
  .pf-ami button{border:0;background:none;cursor:pointer;opacity:.5;font-size:14px}
  .pf-skins{display:grid;grid-template-columns:repeat(auto-fill,minmax(54px,1fr));gap:6px}
  .pf-skins span{background:#f0f2f8;border-radius:12px;height:54px;display:flex;align-items:center;justify-content:center;font-size:28px;overflow:hidden}
  .pf-btn{border:0;border-radius:12px;background:#1cb0f6;color:#fff;font-weight:800;padding:8px 12px;cursor:pointer;margin-top:8px;box-shadow:0 3px 0 #1287c2}
  .pf-trophees{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
  .pf-tr{background:#fff;border-radius:16px;padding:8px 4px;text-align:center;box-shadow:0 4px 0 #e3e7f0;font-size:.72em;line-height:1.2}
  .pf-tr .i{font-size:30px;display:block;margin-bottom:3px}
  .pf-tr.non{filter:grayscale(1);opacity:.45}
  .pf-tr .barre{height:5px;background:#e9edf5;border-radius:4px;margin-top:4px;overflow:hidden}.pf-tr .barre i{display:block;height:100%;background:#ffc800}
  .pf-msg{font-size:.85em;margin-top:6px}
  .pf-input{width:100%;box-sizing:border-box;margin-top:8px;border:2px solid #d5dbea;border-radius:12px;padding:10px;font:inherit;font-size:1em}
  .pf-input:focus{outline:none;border-color:#58cc02}
  .pf-sug{border:2px solid #1cb0f6;background:#e8f6fe;color:#0b6fa4;border-radius:10px;padding:3px 9px;font-weight:800;cursor:pointer;margin:3px 2px}
  .pf-ami button.pf-oui,.pf-ami button.pf-non{opacity:1;font-size:20px;background:#f0f2f8;border-radius:10px;width:38px;height:38px}
  #profilPoint{position:fixed;top:6px;right:8px;z-index:61;min-width:20px;height:20px;border-radius:10px;background:#ff3b3b;color:#fff;font-size:12px;font-weight:900;display:none;align-items:center;justify-content:center;border:2px solid #fff;pointer-events:none}
  #serieBadge{display:none!important}
  #flammeProf{display:block;width:fit-content;margin:0 auto 8px;background:linear-gradient(90deg,#ff7a00,#ffb300);color:#fff;font-weight:900;border-radius:999px;padding:4px 12px;font-size:.9em;box-shadow:0 3px 0 #c75f00;cursor:pointer}
  #flammeProf.gris{background:#9aa3ad;box-shadow:0 3px 0 #6f7780}
  #niveauProf{margin:8px 0 4px;background:linear-gradient(90deg,#7b5cff,#1cb0f6);color:#fff;border-radius:14px;padding:8px 12px;font-weight:800;font-size:.85em;cursor:pointer;box-shadow:0 3px 0 #4a63c9}
  #niveauProf .j{display:flex;gap:4px;margin-top:5px}
  #niveauProf .j i{flex:1;height:7px;border-radius:4px;background:rgba(255,255,255,.3)}#niveauProf .j i.ok{background:#ffd54a}
  `;
  document.head.appendChild(css);

  // ---------- le visage / personnage d'un joueur ----------
  function tete(p, t) {
    if (p && p.visage && window.Visage) return Visage.svg(p.visage, t);
    if (p && p.avatar && window.SkinsPool) return SkinsPool.html(/^(pe|no|ad)-/.test(p.avatar) ? SkinsPool.emoji(p.avatar) : p.avatar, t);
    return esc(String((p && p.name) || '?').charAt(0).toUpperCase());
  }
  function monPerso() {
    const v = get('monVisage', null);
    const sk = get('skinsEtat', { choix: {} });
    return { name: compte() || 'Invité', visage: v, avatar: sk.choix && sk.choix.avatar };
  }

  // ---------- les trophees (calcules avec ce que le site sait deja) ----------
  function trophees() {
    const serie = get('serieJours', { n: 0, record: 0 });
    const record = Math.max(serie.record || 0, serie.n || 0);
    const somme = (o) => Object.values(o || {}).reduce((a, b) => a + (Number(b) || 0), 0);
    const lecons = somme(get('coursMatieresProgres', {}));
    const langues = somme(get('coursLanguesProgres', {}));
    const zoo = get('monZoo', []).length;
    const ech = get('echecsVictoires', { total: 0, difficile: 0 });
    const skins = (get('skinsEtat', { achetes: [] }).achetes || []).length + get('visageAchats', []).length;
    const visage = get('monVisage', null) ? 1 : 0;
    return [
      ['🔥', 'Série de 3 jours', record, 3], ['🔥', 'Série de 7 jours', record, 7], ['☄️', 'Série de 30 jours', record, 30],
      ['📘', 'Première leçon', lecons, 1], ['📚', '10 leçons', lecons, 10], ['🎓', '50 leçons', lecons, 50],
      ['🦜', 'Première leçon de langue', langues, 1], ['🌍', '10 leçons de langue', langues, 10],
      ['😀', 'Mon visage', visage, 1], ['🛍️', 'Collectionneur (5 achats)', skins, 5],
      ['🐣', '5 animaux au zoo', zoo, 5], ['🦁', '20 animaux au zoo', zoo, 20], ['🏰', 'Zoo légendaire', zoo, 43],
      ['♟️', 'Première victoire aux échecs', ech.total || 0, 1], ['👑', 'Battre l\'ordi difficile', ech.difficile || 0, 1],
    ];
  }

  // ---------- le panneau ----------
  const fond = document.createElement('div'); fond.id = 'profilFond';
  const pan = document.createElement('div'); pan.id = 'profilPanneau';
  document.body.append(fond, pan);
  fond.onclick = fermer;
  function fermer() { pan.classList.remove('ouvert'); setTimeout(() => (fond.style.display = 'none'), 200); }

  async function amis(action) {
    if (!compte()) return null;
    try { const r = await P().adminPost('/api/amis', action || {}); return r.ok ? r.data : { error: (r.data && r.data.error) || 'Erreur' }; } catch (e) { return null; }
  }

  async function ouvrir() {
    fond.style.display = 'block';
    requestAnimationFrame(() => pan.classList.add('ouvert'));
    dessiner(null, '');
    const d = await amis();
    if (d && !d.error) { demandesEnAttente = (d.demandes || []).length; majBtn(); }
    dessiner(d, '');
  }
  function dessiner(d, msg) {
    const moi = monPerso(); const serie = get('serieJours', { n: 0, record: 0, gels: 0 });
    const tr = trophees(); const gagnes = tr.filter((t) => t[2] >= t[3]).length;
    const sk = get('skinsEtat', { achetes: [] }).achetes || [];
    let h = `<div class="pf-top"><h2 style="margin:0">👤 Mon profil</h2><button class="pf-x" id="pfX">✖</button></div>
      <div class="pf-perso" style="margin-top:12px"><div class="tete">${tete(moi, 128)}</div><b>${esc(moi.name)}</b>
      <small>🎓 ${niveau ? 'Niveau ' + niveau.niveau + ' · ' + esc(niveau.nom) : 'Niveau 1 · Apprenti'}</small></div>
      <div class="pf-ligne"><div class="pf-flamme"><span class="f"><img src="icones/tr-2.webp" alt="🔥" width="44" height="44" style="object-fit:contain"></span><div><b>${serie.n || 0}</b> jour${(serie.n || 0) > 1 ? 's' : ''}<br><small>record ${serie.record || 0} · 🧊 ${serie.gels || 0}/2</small></div></div>
      <button class="pf-ami-btn" id="pfAjout">➕<br>Ajouter un ami</button></div>`;
    // chercher un ami (on voit tout de suite si le compte existe)
    if (recherche && compte()) h += `<div class="pf-carte" style="margin-top:10px"><b>🔎 Le prénom de ton ami</b><input id="pfCherche" class="pf-input" maxlength="30" placeholder="Écris son nom de compte…" value="${esc(rechTxt)}" autocomplete="off"><div id="pfResultat" class="pf-msg"></div></div>`;
    // demandes recues
    if (d && (d.demandes || []).length) {
      h += `<h3>📩 Demandes d'amis (${d.demandes.length})</h3><div class="pf-carte">` + d.demandes.map((a) => `<div class="pf-ami"><div class="av">${tete(a, 40)}</div><div class="n"><b>${esc(a.name)}</b><br><small>veut être ton ami</small></div><button class="pf-oui" data-accepte="${esc(a.name)}">✅</button><button class="pf-non" data-refuse="${esc(a.name)}">❌</button></div>`).join('') + '</div>';
    }
    // amis
    h += '<h3>👫 Mes amis</h3><div class="pf-carte">';
    if (!compte()) h += '<div class="pf-msg">👤 Connecte-toi à ton compte pour ajouter des amis.</div>';
    else if (!d) h += '<div class="pf-msg">Je cherche tes amis…</div>';
    else if (!(d.amis || []).length) h += '<div class="pf-msg">Tu n\'as pas encore d\'amis ici. Clique sur « Ajouter un ami » et écris son prénom !</div>';
    else h += d.amis.map((a) => `<div class="pf-ami"><div class="av">${tete(a, 40)}</div><div class="n"><b>${esc(a.name)}</b><br><small>🎓 niv. ${a.niveau} · ${a.xp} ⭐ cette semaine</small></div><button data-retire="${esc(a.name)}" title="Retirer">✖</button></div>`).join('');
    if (d && (d.enAttente || []).length) h += `<div class="pf-msg">⏳ En attente de réponse : ${d.enAttente.map(esc).join(', ')}</div>`;
    if (msg) h += `<div class="pf-msg"><b>${msg}</b></div>`;
    h += '</div>';
    // skins
    h += '<h3>🎨 Mes skins</h3><div class="pf-carte">';
    const vus = sk.map((id) => (window.SkinsPool && SkinsPool.emoji(id)) || (window.CATALOGUE_SKINS ? ((window.CATALOGUE_SKINS.flatMap((c) => c.items || [])).find((x) => x[0] === id) || [])[1] : '') || '').filter(Boolean);
    h += vus.length ? '<div class="pf-skins">' + vus.slice(0, 40).map((v) => `<span>${window.SkinsPool ? SkinsPool.html(v, 50) : esc(v)}</span>`).join('') + '</div>' : '<div class="pf-msg">Tu n\'as pas encore de skin. Gagne des étoiles et va à la boutique !</div>';
    h += '<button class="pf-btn" id="pfBoutique">🛍️ Boutique</button> <button class="pf-btn" id="pfVisage" style="background:#ff8a65;box-shadow:0 3px 0 #d0654a">😀 Mon visage</button></div>';
    // trophees
    h += `<h3>🏆 Mes trophées (${gagnes}/${tr.length})</h3><div class="pf-trophees">` +
      tr.map(([i, n, v, max], k) => `<div class="pf-tr ${v >= max ? '' : 'non'}"><span class="i"><img src="icones/tr-${k + 1}.webp" alt="${i}" width="44" height="44" style="object-fit:contain"></span>${esc(n)}${v >= max ? '' : `<div class="barre"><i style="width:${Math.round(Math.min(1, v / max) * 100)}%"></i></div>`}</div>`).join('') + '</div>';
    pan.innerHTML = h;
    pan.querySelector('#pfX').onclick = fermer;
    pan.querySelector('#pfBoutique').onclick = () => { fermer(); window.ouvrirBoutique && window.ouvrirBoutique(); };
    pan.querySelector('#pfVisage').onclick = () => { fermer(); window.ouvrirVisage && window.ouvrirVisage(); };
    pan.querySelector('#pfAjout').onclick = () => {
      if (!compte()) return dessiner(d, '👤 Connecte-toi d\'abord à ton compte.');
      recherche = !recherche; rechTxt = ''; dessiner(d, '');
      const i = pan.querySelector('#pfCherche'); if (i) i.focus();
    };
    const envoyer = async (nom) => {
      const r = await amis({ ajouter: nom });
      if (r && !r.error) { recherche = false; dessiner(r, esc(r.message || '📨 Demande envoyée !')); } else dessiner(d, '❌ ' + esc((r && r.error) || 'Impossible pour le moment.'));
    };
    const champ = pan.querySelector('#pfCherche');
    if (champ) {
      const zone = pan.querySelector('#pfResultat');
      let minuteur = null, numero = 0;
      const verifier = async () => {
        const q = champ.value.trim(); rechTxt = q; const n = ++numero;
        if (q.length < 2) { zone.innerHTML = 'Écris au moins 2 lettres.'; return; }
        zone.innerHTML = '🔎 Je cherche…';
        const r = await amis({ chercher: q });
        if (n !== numero || !r || r.error) return;
        let t = r.existe
          ? `✅ <b>${esc(r.nom)}</b> existe ! <button class="pf-btn" data-envoie="${esc(r.nom)}">📨 Envoyer une demande</button>`
          : `❌ « ${esc(q)} » n'existe pas.`;
        if (r.suggestions && r.suggestions.length) t += `<br>${r.existe ? 'Ou peut-être' : 'Tu voulais dire'} : ` + r.suggestions.map((s) => `<button class="pf-sug" data-envoie="${esc(s)}">${esc(s)}</button>`).join(' ') + ' ?';
        zone.innerHTML = t;
        zone.querySelectorAll('[data-envoie]').forEach((b) => (b.onclick = () => envoyer(b.dataset.envoie)));
      };
      champ.oninput = () => { clearTimeout(minuteur); minuteur = setTimeout(verifier, 350); };
      champ.onkeydown = (e) => { if (e.key === 'Enter') { clearTimeout(minuteur); verifier(); } };
      if (champ.value) verifier();
    }
    pan.querySelectorAll('[data-accepte]').forEach((b) => (b.onclick = async () => { const r = await amis({ accepter: b.dataset.accepte }); if (r && !r.error) { demandesEnAttente = (r.demandes || []).length; dessiner(r, esc(r.message || '')); majBtn(); } }));
    pan.querySelectorAll('[data-refuse]').forEach((b) => (b.onclick = async () => { const r = await amis({ refuser: b.dataset.refuse }); if (r && !r.error) { demandesEnAttente = (r.demandes || []).length; dessiner(r, ''); majBtn(); } }));
    pan.querySelectorAll('[data-retire]').forEach((b) => (b.onclick = async () => { if (!confirm('Retirer ' + b.dataset.retire + ' de tes amis ?')) return; const r = await amis({ retirer: b.dataset.retire }); if (r && !r.error) dessiner(r, ''); }));
  }
  let recherche = false, rechTxt = '', demandesEnAttente = 0;
  window.ouvrirProfil = ouvrir;

  // ---------- le rond "P" en haut a droite ----------
  const btn = document.createElement('button'); btn.id = 'profilBtn'; btn.title = 'Mon profil';
  btn.onclick = ouvrir;
  document.body.appendChild(btn);
  const point = document.createElement('span'); point.id = 'profilPoint'; document.body.appendChild(point);
  function majBtn() { const m = monPerso(); btn.innerHTML = (m.visage || m.avatar) ? tete(m, 52) : 'P'; point.textContent = demandesEnAttente; point.style.display = demandesEnAttente && compte() ? 'flex' : 'none'; btn.title = demandesEnAttente ? 'Mon profil · ' + demandesEnAttente + ' demande(s) d\'ami' : 'Mon profil'; }

  // ---------- la flamme au-dessus du prof, le niveau en dessous ----------
  const cadre = document.querySelector('.video-frame');
  let flamme = null, niv = null;
  if (cadre) {
    flamme = document.createElement('div'); flamme.id = 'flammeProf'; flamme.title = 'Ta série de jours';
    flamme.onclick = () => { const b = document.getElementById('serieBadge'); if (b) b.click(); };
    cadre.parentNode.insertBefore(flamme, cadre);
    niv = document.createElement('div'); niv.id = 'niveauProf'; niv.onclick = () => window.ouvrirClassement && window.ouvrirClassement();
    cadre.parentNode.insertBefore(niv, cadre.nextSibling);
  }
  async function majNiveau() {
    const nom = compte();
    if (!nom) { niveau = null; return; }
    try { niveau = await (await fetch('/api/niveau', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ nom }) })).json(); } catch (e) {}
  }
  function majProf() {
    const s = get('serieJours', { n: 0, dernier: '' });
    const d = new Date(); const auj = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    if (flamme) { flamme.innerHTML = '<img src="icones/tr-1.webp" alt="🔥" width="22" height="22" style="vertical-align:-5px;object-fit:contain"> ' + (s.n || 0) + ' jour' + ((s.n || 0) > 1 ? 's' : ''); flamme.classList.toggle('gris', s.dernier !== auj); }
    if (niv) {
      if (!niveau) niv.innerHTML = '🎓 Niveau 1 · Apprenti <small style="opacity:.85">· connecte-toi pour monter de niveau</small>';
      else niv.innerHTML = `🎓 Niveau ${niveau.niveau} · ${esc(niveau.nom)}${niveau.niveau < 15 ? ` <small style="opacity:.85">→ ${esc(NOMS[niveau.niveau])} : ${niveau.jours}/7 jours</small>` : ' 🏆'}<div class="j">${[0, 1, 2, 3, 4, 5, 6].map((k) => `<i class="${k < niveau.jours ? 'ok' : ''}"></i>`).join('')}</div>`;
    }
    majBtn();
  }
  let dernierCompte = undefined;
  async function boucle() {
    if (compte() !== dernierCompte) { dernierCompte = compte(); await majNiveau(); }
    majProf();
  }
  boucle(); setInterval(boucle, 5000);
  // les demandes d'amis : on regarde toutes les minutes
  async function verifierDemandes() { if (!compte()) { demandesEnAttente = 0; return majBtn(); } const d = await amis(); if (d && !d.error) { demandesEnAttente = (d.demandes || []).length; majBtn(); } }
  setTimeout(verifierDemandes, 3000); setInterval(verifierDemandes, 60000);
  setInterval(async () => { await majNiveau(); majProf(); }, 120000);
})();
