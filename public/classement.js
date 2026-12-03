// Le tableau d'honneur de la semaine (style Prof Aide IA : un tableau d'ecole a la craie)
// Les 3 premiers recoivent les mentions de l'ecole : Felicitations, Compliments, Encouragements.
(function () {
  const box = document.getElementById('coursLangues');
  if (!box) return;
  const B = () => document.getElementById('clBox');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const moi = () => { try { return window.ProfAide && window.ProfAide.compte; } catch (e) { return null; } };

  const css = document.createElement('style');
  css.textContent = `
  #coursLangues .th-board{background:radial-gradient(ellipse at 30% 20%,#3d6b4f 0%,#2b4d39 60%,#223e2e 100%);border:14px solid #8b5a2b;border-radius:10px;box-shadow:inset 0 0 40px rgba(0,0,0,.45),0 8px 0 #5e3a17,0 12px 24px rgba(0,0,0,.25);padding:18px 16px 26px;color:#f4f1e8;font-family:'Comic Sans MS','Chalkboard SE','Segoe Print',cursive;position:relative}
  #coursLangues .th-board::after{content:'';position:absolute;left:30px;right:30px;bottom:-14px;height:10px;background:#a7713c;border-radius:0 0 6px 6px}
  #coursLangues .th-title{text-align:center;font-size:1.7em;margin:0 0 4px;letter-spacing:1px;text-shadow:0 0 2px rgba(255,255,255,.4)}
  #coursLangues .th-date{text-align:center;opacity:.85;margin-bottom:16px}
  #coursLangues .th-mention{display:flex;align-items:center;gap:12px;background:rgba(255,255,255,.07);border:2px dashed rgba(255,255,255,.35);border-radius:14px;padding:10px 12px;margin:8px 0}
  #coursLangues .th-mention .ic{font-size:2.2em}
  #coursLangues .th-mention b{font-size:1.25em}
  #coursLangues .th-mention .m{color:#ffe27a;font-size:.95em}
  #coursLangues .th-mention .xp{margin-left:auto;font-size:1.2em;white-space:nowrap}
  #coursLangues .th-line{display:flex;gap:10px;align-items:center;padding:7px 6px;border-bottom:1px solid rgba(255,255,255,.15)}
  #coursLangues .th-line .n{width:28px;text-align:center;opacity:.9}
  #coursLangues .th-line .nm{flex:1}
  #coursLangues .th-line.me,#coursLangues .th-mention.me{background:rgba(255,226,122,.18);border-radius:10px}
  #coursLangues .th-niv{background:linear-gradient(135deg,#7b5cff,#1cb0f6);color:#fff;border-radius:18px;padding:14px 16px;margin-bottom:14px;box-shadow:0 5px 0 #4a63c9}
  #coursLangues .th-niv .big{font-size:1.4em;font-weight:900}
  #coursLangues .th-days{display:flex;gap:6px;margin:10px 0 4px}
  #coursLangues .th-days span{flex:1;text-align:center;background:rgba(255,255,255,.25);border-radius:10px;padding:6px 0;font-size:.8em}
  #coursLangues .th-days span.ok{background:#ffc800;color:#5a3d00;font-weight:bold}
  #coursLangues .th-badge{font-size:.75em;background:rgba(255,226,122,.25);color:#ffe27a;border-radius:8px;padding:1px 6px;margin-left:4px}
  #coursLangues .th-chalk{display:flex;gap:6px;justify-content:flex-end;margin-top:6px;font-size:1.3em}
  `;
  document.head.appendChild(css);

  async function ouvrir() {
    box.style.display = 'block';
    B().innerHTML = '<div class="cl-top"><h2>🏫 Tableau d\'honneur</h2><button class="cl-close" data-x="1">✖</button></div><p>Le prof écrit au tableau…</p>';
    B().querySelector('[data-x]').onclick = () => { box.style.display = 'none'; };
    let d;
    try { d = await (await fetch('/api/classement')).json(); } catch (e) { d = { joueurs: [] }; }
    const fin = new Date(d.semaine + 'T00:00:00Z'); fin.setUTCDate(fin.getUTCDate() + 7);
    const jours = Math.max(0, Math.ceil((fin - Date.now()) / 86400000));
    const debut = new Date(d.semaine + 'T00:00:00Z').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' });
    const nom = (moi() || '').toLowerCase();
    const j = d.joueurs || [];
    const tete = (p, t) => (p.visage && window.Visage ? `<span style="display:inline-block;vertical-align:middle;margin-right:6px">${Visage.svg(p.visage, t)}</span>` : '');
    const estMoi = (p) => nom && p.name.toLowerCase() === nom;
    let niv = null;
    if (nom) { try { niv = await (await fetch('/api/niveau', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ nom: moi() }) })).json(); } catch (e) {} }
    const J = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
    const nivHtml = niv ? `<div class="th-niv"><div class="big">🎓 Niveau ${niv.niveau} · ${esc(niv.nom)}</div><div class="th-days">${J.map((x, k) => `<span class="${k < niv.jours ? 'ok' : ''}">${k < niv.jours ? '✅' : x}</span>`).join('')}</div><small>${niv.niveau >= 15 ? '🏆 Niveau maximum : tu es tout en haut, bravo !' : niv.jours >= 7 ? '🎉 Semaine parfaite ! Tu monteras au niveau ' + (niv.niveau + 1) + ' lundi.' : 'Gagne des étoiles 7 jours sur 7 pour monter au niveau ' + (niv.niveau + 1) + ' lundi. Encore ' + (7 - niv.jours) + ' jour(s) !'}</small></div>` : '';
    const MENTIONS = [['🎖️', 'Félicitations du prof'], ['🏅', 'Compliments'], ['🎗️', 'Encouragements']];
    let html = '<div class="cl-top"><h2>🏫 Tableau d\'honneur</h2><button class="cl-close" data-x="1">✖</button></div>' + nivHtml + '<div class="th-board">' +
      `<div class="th-title">Tableau d'honneur</div><div class="th-date">Semaine du ${esc(debut)} · on efface le tableau dans ${jours} jour(s)</div>`;
    if (!j.length) html += '<p style="text-align:center;font-size:1.2em">Le tableau est encore vide…<br>Gagne des étoiles pour y écrire ton prénom ! ✏️</p>';
    j.slice(0, 3).forEach((p, i) => {
      html += `<div class="th-mention ${estMoi(p) ? 'me' : ''}"><span class="ic">${MENTIONS[i][0]}</span>${tete(p, 44)}<div><b>${p.avatar ? (window.SkinsPool ? SkinsPool.html(p.avatar, 30) : esc(p.avatar)) + ' ' : ''}${esc(p.name)}${p.admin ? '<span style="display:inline-block;margin-left:6px;padding:1px 7px;border-radius:8px;background:linear-gradient(90deg,#6a1bd1,#9b4dff);color:#ffd54a;font-size:11px;font-weight:900;letter-spacing:1px;vertical-align:middle;box-shadow:0 0 6px #9b4dff">👑 ADMIN</span>' : ''}</b> <small>${esc(p.grade)}</small>${p.niveau ? `<span class="th-badge">niv. ${p.niveau}</span>` : ''}<div class="m">${MENTIONS[i][1]}</div></div><span class="xp">${p.xp} ⭐</span></div>`;
    });
    j.slice(3).forEach((p, i) => {
      html += `<div class="th-line ${estMoi(p) ? 'me' : ''}"><span class="n">${i + 4}.</span>${tete(p, 30)}<span class="nm">${p.avatar ? (window.SkinsPool ? SkinsPool.html(p.avatar, 30) : esc(p.avatar)) + ' ' : ''}${esc(p.name)}${p.admin ? '<span style="display:inline-block;margin-left:6px;padding:1px 7px;border-radius:8px;background:linear-gradient(90deg,#6a1bd1,#9b4dff);color:#ffd54a;font-size:11px;font-weight:900;letter-spacing:1px;vertical-align:middle;box-shadow:0 0 6px #9b4dff">👑 ADMIN</span>' : ''} <small>${esc(p.grade)}</small>${p.niveau ? `<span class="th-badge">niv. ${p.niveau}</span>` : ''}</span><span>${p.xp} ⭐</span></div>`;
    });
    html += '<div class="th-chalk">🧽 ✏️</div></div>';
    html += '<div class="cl-info">⭐ Toutes les étoiles gagnées cette semaine comptent : leçons, quiz, vidéos, questions au prof. Le lundi, le tableau est effacé et tout le monde repart à 0. 🎓 Et tout le monde peut monter de niveau : il suffit de travailler 7 jours sur 7 !</div>';
    if (!nom) html += '<div class="cl-info">👤 Connecte-toi à ton compte pour être sur le tableau d\'honneur.</div>';
    else if (!j.some(estMoi)) html += '<div class="cl-info">Tu n\'es pas encore sur le tableau cette semaine. Fais une leçon pour y écrire ton prénom !</div>';
    B().innerHTML = html;
    B().querySelector('[data-x]').onclick = () => { box.style.display = 'none'; };
  }
  window.ouvrirClassement = ouvrir;

  const apres = document.getElementById('openLeconsBtn') || document.getElementById('openGamesBtn');
  if (apres && !document.getElementById('openClassementBtn')) {
    const b = document.createElement('button');
    b.id = 'openClassementBtn'; b.className = 'extra-btn'; b.textContent = '🏫 Tableau d\'honneur';
    b.onclick = ouvrir;
    apres.parentNode.insertBefore(b, apres.nextSibling);
  }
})();
