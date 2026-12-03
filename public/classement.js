// Le tableau d'honneur de la semaine, en style "ligue" : les trophees des niveaux en haut,
// puis la liste des eleves avec medailles, visage, niveau et etoiles de la semaine.
// Les 3 premiers recoivent les mentions de l'ecole : Felicitations, Compliments, Encouragements.
(function () {
  const box = document.getElementById('coursLangues');
  if (!box) return;
  const B = () => document.getElementById('clBox');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const moi = () => { try { return window.ProfAide && window.ProfAide.compte; } catch (e) { return null; } };
  // une couleur par niveau (15 niveaux)
  const COUL = ['#cd7f32', '#b8c2cc', '#ffc800', '#58cc02', '#1cb0f6', '#7b5cff', '#ff4b8b', '#ff7a00', '#00c2a8', '#e53935', '#3d5afe', '#9c27b0', '#00bcd4', '#ffd54a', '#9b4dff'];
  const NOMS = ['Apprenti', 'Élève', 'Bon élève', 'Très bon élève', 'Excellent', 'Expert', 'Champion', 'Maître', 'Grand maître', 'Savant', 'Génie', 'Super génie', 'Prodige', 'Légende', 'Prof Aide IA'];
  const ADMIN = '<span class="lg-admin">👑 ADMIN</span>';

  const css = document.createElement('style');
  css.textContent = `
  #coursLangues .lg{background:linear-gradient(180deg,#1f2a44,#141c2f);color:#fff;border-radius:22px;padding:16px 12px 12px;box-shadow:0 6px 0 #0b1020}
  #coursLangues .lg-trophees{display:flex;justify-content:center;align-items:flex-end;gap:8px;margin:4px 0 10px}
  #coursLangues .lg-tr{width:46px;height:52px;border-radius:12px 12px 22px 22px;display:flex;align-items:center;justify-content:center;font-size:22px;opacity:.9;position:relative}
  #coursLangues .lg-tr.lock{background:#3a4560!important;filter:grayscale(1);opacity:.55}
  #coursLangues .lg-tr.big{width:74px;height:84px;font-size:38px;animation:lgBrille 1.6s ease-in-out infinite alternate}
  #coursLangues .lg-tr span{position:absolute;bottom:-6px;right:-6px;background:#141c2f;border-radius:10px;padding:0 4px;font-size:11px;font-weight:900}
  #coursLangues .lg-titre{display:flex;justify-content:space-between;align-items:center;padding:0 6px 10px;border-bottom:2px solid #2c3858}
  #coursLangues .lg-titre b{font-size:1.35em}
  #coursLangues .lg-titre .temps{color:#ffc800;font-weight:bold}
  #coursLangues .lg-jours{display:flex;gap:5px;margin:10px 6px 4px}
  #coursLangues .lg-jours span{flex:1;text-align:center;background:#2c3858;border-radius:9px;padding:5px 0;font-size:.78em}
  #coursLangues .lg-jours span.ok{background:#ffc800;color:#5a3d00;font-weight:bold}
  #coursLangues .lg-info{margin:0 6px 10px;font-size:.85em;opacity:.85}
  #coursLangues .lg-ligne{display:flex;align-items:center;gap:10px;padding:9px 8px;border-radius:14px}
  #coursLangues .lg-ligne.me{background:#2b5a1f;box-shadow:inset 0 0 0 2px #58cc02}
  #coursLangues .lg-rang{width:30px;text-align:center;font-weight:900;color:#9fb0d0;flex:none}
  #coursLangues .lg-med{width:30px;height:34px;border-radius:8px 8px 15px 15px;display:flex;align-items:center;justify-content:center;font-weight:900;color:#fff;text-shadow:0 1px 0 rgba(0,0,0,.3);flex:none}
  #coursLangues .lg-av{width:44px;height:44px;border-radius:50%;overflow:hidden;flex:none;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:20px;background:#3a4560}
  #coursLangues .lg-av img,#coursLangues .lg-av svg{width:44px!important;height:44px!important;object-fit:cover}
  #coursLangues .lg-nom{flex:1;min-width:0}
  #coursLangues .lg-nom b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  #coursLangues .lg-nom small{color:#9fb0d0}
  #coursLangues .lg-nom .men{color:#ffd54a;font-size:.8em;font-weight:bold}
  #coursLangues .lg-xp{font-weight:900;white-space:nowrap}
  #coursLangues .lg-zone{display:flex;align-items:center;gap:8px;color:#58cc02;font-weight:900;font-size:.8em;margin:4px 8px}
  #coursLangues .lg-zone::before,#coursLangues .lg-zone::after{content:'';flex:1;height:2px;background:#58cc02;opacity:.5}
  #coursLangues .lg-createur{background:linear-gradient(90deg,#3b1677,#6a1bd1);border-radius:14px;margin-bottom:8px}
  #coursLangues .lg-admin{display:inline-block;margin-left:6px;padding:1px 7px;border-radius:8px;background:linear-gradient(90deg,#6a1bd1,#9b4dff);color:#ffd54a;font-size:11px;font-weight:900;letter-spacing:1px;vertical-align:middle;box-shadow:0 0 6px #9b4dff}
  #coursLangues .lg-go{display:block;width:100%;margin-top:12px;border:0;border-radius:14px;padding:13px;background:#1cb0f6;color:#fff;font-weight:900;font-size:1em;letter-spacing:1px;box-shadow:0 4px 0 #1287c2;cursor:pointer}
  @keyframes lgBrille{from{box-shadow:0 0 8px rgba(255,255,255,.2)}to{box-shadow:0 0 22px rgba(255,255,255,.55)}}
  `;
  document.head.appendChild(css);

  const trophee = (n, cls) => `<div class="lg-tr ${cls}" style="background:linear-gradient(160deg,${COUL[n - 1]},${COUL[n - 1]}99)" title="Niveau ${n} : ${NOMS[n - 1]}"><img src="icones/tr-${cls === 'lock' ? 25 : 29}.webp" alt="" style="width:70%;height:70%;object-fit:contain"><span>${n}</span></div>`;
  const couleurNom = (s) => { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) % 360; return `hsl(${h},65%,55%)`; };
  function avatar(p) {
    if (p.visage && window.Visage) return `<div class="lg-av">${Visage.svg(p.visage, 44)}</div>`;
    if (p.avatar && window.SkinsPool) { const v = /^(pe|no|ad)-/.test(p.avatar) ? SkinsPool.emoji(p.avatar) : p.avatar; const h = SkinsPool.html(v, 44); return `<div class="lg-av" style="background:#fff">${h}</div>`; }
    return `<div class="lg-av" style="background:${couleurNom(p.name)}">${esc(String(p.name).charAt(0).toUpperCase())}</div>`;
  }

  async function ouvrir() {
    box.style.display = 'block';
    B().innerHTML = '<div class="cl-top"><h2>🏆 Tableau d\'honneur</h2><button class="cl-close" data-x="1">✖</button></div><p>Je cherche les champions…</p>';
    B().querySelector('[data-x]').onclick = () => { box.style.display = 'none'; };
    let d;
    try { d = await (await fetch('/api/classement')).json(); } catch (e) { d = { joueurs: [] }; }
    const fin = new Date(d.semaine + 'T00:00:00Z'); fin.setUTCDate(fin.getUTCDate() + 7);
    const jours = Math.max(0, Math.ceil((fin - Date.now()) / 86400000));
    const nom = (moi() || '').toLowerCase();
    const j = d.joueurs || [];
    const estMoi = (p) => nom && p.name.toLowerCase() === nom;
    let niv = null;
    if (nom) { try { niv = await (await fetch('/api/niveau', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ nom: moi() }) })).json(); } catch (e) {} }
    const n = niv ? niv.niveau : 1;
    // les trophees : 2 niveaux avant, le mien en grand, 2 apres (bloques)
    let debut = Math.max(1, Math.min(15 - 4, n - 2));
    let tr = '';
    for (let k = debut; k < debut + 5 && k <= 15; k++) tr += trophee(k, k === n ? 'big' : k > n ? 'lock' : '');
    const J = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
    let html = '<div class="cl-top"><h2>🏆 Tableau d\'honneur</h2><button class="cl-close" data-x="1">✖</button></div><div class="lg">' +
      `<div class="lg-trophees">${tr}</div>` +
      `<div class="lg-titre"><b>Ligue ${esc(niv ? niv.nom : NOMS[0])}</b><span class="temps">⏳ ${jours} jour${jours > 1 ? 's' : ''}</span></div>`;
    if (niv) {
      html += `<div class="lg-jours">${J.map((x, k) => `<span class="${k < niv.jours ? 'ok' : ''}">${k < niv.jours ? '✅' : x}</span>`).join('')}</div>` +
        `<div class="lg-info">${niv.niveau >= 15 ? '🏆 Tu es tout en haut : niveau maximum !' : niv.jours >= 7 ? '🎉 Semaine parfaite ! Tu montes au niveau ' + (niv.niveau + 1) + ' lundi.' : 'Travaille 7 jours sur 7 pour monter au niveau ' + (niv.niveau + 1) + ' (' + NOMS[niv.niveau] + ') lundi. Encore ' + (7 - niv.jours) + ' jour(s) !'}</div>`;
    }
    // le createur du site, toujours en haut
    (d.admins || []).forEach((p) => {
      html += `<div class="lg-ligne lg-createur ${estMoi(p) ? 'me' : ''}"><div class="lg-rang">👑</div>${avatar(p)}<div class="lg-nom"><b>${esc(p.name)}${ADMIN}</b><small>Créateur du site</small></div><span class="lg-xp">∞ ⭐</span></div>`;
    });
    if (!j.length) html += '<p style="text-align:center;padding:16px 6px">Personne n\'a encore gagné d\'étoiles cette semaine…<br>Sois le premier ! ⭐</p>';
    const MED = [['#ffc800', 'Félicitations du prof'], ['#b8c2cc', 'Compliments'], ['#cd7f32', 'Encouragements']];
    j.forEach((p, i) => {
      if (i === 3) html += '<div class="lg-zone">⬆️ MENTIONS DE LA SEMAINE ⬆️</div>';
      const rang = i < 3 ? `<div class="lg-rang"><img src="icones/tr-${26 + i}.webp" alt="${i + 1}" width="34" height="34" style="object-fit:contain;display:block;margin:auto"></div>` : `<div class="lg-rang">${i + 1}</div>`;
      html += `<div class="lg-ligne ${estMoi(p) ? 'me' : ''}">${rang}${avatar(p)}<div class="lg-nom"><b>${esc(p.name)}${p.admin ? ADMIN : ''}</b><small>🎓 niv. ${p.niveau || 1}${p.grade ? ' · ' + esc(p.grade) : ''}</small>${i < 3 ? `<div class="men">${MED[i][1]}</div>` : ''}</div><span class="lg-xp">${p.xp} ⭐</span></div>`;
    });
    html += '<button class="lg-go" id="lgOk">CONTINUER</button></div>';
    html += '<div class="cl-info">⭐ Toutes les étoiles de la semaine comptent : leçons, quiz, jeux, questions au prof. Le lundi, tout le monde repart à 0. 🎓 Et chacun peut monter de niveau en travaillant 7 jours sur 7 !</div>';
    if (!nom) html += '<div class="cl-info">👤 Connecte-toi à ton compte pour être dans le classement.</div>';
    else if (!j.some(estMoi) && !(d.admins || []).some(estMoi)) html += '<div class="cl-info">Tu n\'es pas encore dans le classement cette semaine. Fais une leçon pour y entrer !</div>';
    B().innerHTML = html;
    B().querySelector('[data-x]').onclick = () => { box.style.display = 'none'; };
    document.getElementById('lgOk').onclick = () => { box.style.display = 'none'; };
  }
  window.ouvrirClassement = ouvrir;

  const apres = document.getElementById('openLeconsBtn') || document.getElementById('openGamesBtn');
  if (apres && !document.getElementById('openClassementBtn')) {
    const b = document.createElement('button');
    b.id = 'openClassementBtn'; b.className = 'extra-btn'; b.textContent = '🏆 Tableau d\'honneur';
    b.onclick = ouvrir;
    apres.parentNode.insertBefore(b, apres.nextSibling);
  }
})();
