// Classement de la semaine : les eleves qui ont gagne le plus d'etoiles depuis lundi
(function () {
  const box = document.getElementById('coursLangues');
  if (!box) return;
  const B = () => document.getElementById('clBox');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const moi = () => { try { return window.ProfAide && window.ProfAide.compte; } catch (e) { return null; } };

  async function ouvrir() {
    box.style.display = 'block';
    B().innerHTML = '<div class="cl-top"><h2>🏆 Classement</h2><button class="cl-close" data-x="1">✖</button></div><p>Chargement…</p>';
    B().querySelector('[data-x]').onclick = () => { box.style.display = 'none'; };
    let d;
    try { d = await (await fetch('/api/classement')).json(); } catch (e) { d = { joueurs: [] }; }
    const fin = new Date(d.semaine + 'T00:00:00Z'); fin.setUTCDate(fin.getUTCDate() + 7);
    const jours = Math.max(0, Math.ceil((fin - Date.now()) / 86400000));
    const nom = moi();
    const j = d.joueurs || [];
    const podium = [1, 0, 2].map((k) => j[k] ? `<div class="cl-pod cl-pod${k + 1}"><div class="cl-av">${esc(j[k].name[0] || '?').toUpperCase()}</div><b>${esc(j[k].name)}</b><span>${j[k].xp} ⭐</span><div class="cl-socle">${['🥇', '🥈', '🥉'][k]}</div></div>` : '<div class="cl-pod"></div>').join('');
    let html = `<div class="cl-top"><h2>🏆 Classement de la semaine</h2><button class="cl-close" data-x="1">✖</button></div>
      <div class="cl-banner">⏳ Fin de la semaine dans <b>${jours} jour(s)</b> · tout le monde repart à 0 lundi<br><small>Gagne des étoiles (leçons, quiz, vidéos, questions au prof) pour monter !</small></div>`;
    if (!j.length) html += '<p style="text-align:center;font-size:1.2em">Personne encore cette semaine… sois le premier ! 🚀</p>';
    else html += `<div class="cl-podium">${podium}</div><div class="cl-rank">` + j.map((p, i) =>
      `<div class="cl-row ${nom && p.name.toLowerCase() === nom.toLowerCase() ? 'me' : ''} ${i < 10 ? 'up' : ''}"><span class="cl-n">${i + 1}</span><div class="cl-av small">${esc(p.name[0] || '?').toUpperCase()}</div><span class="cl-nm">${esc(p.name)} <small>${esc(p.grade)}</small></span><b>${p.xp} ⭐</b></div>`).join('') + '</div>' +
      (j.length > 10 ? '<p style="text-align:center"><small>🟢 Les 10 premiers sont dans la zone de champions !</small></p>' : '');
    if (!nom) html += '<div class="cl-info">👤 Connecte-toi à ton compte pour entrer dans le classement.</div>';
    else if (!j.some((p) => p.name.toLowerCase() === nom.toLowerCase())) html += '<div class="cl-info">Tu n\'as pas encore d\'étoiles cette semaine. Fais une leçon pour entrer dans le classement !</div>';
    B().innerHTML = html;
    B().querySelector('[data-x]').onclick = () => { box.style.display = 'none'; };
  }
  window.ouvrirClassement = ouvrir;

  const apres = document.getElementById('openLeconsBtn') || document.getElementById('openGamesBtn');
  if (apres && !document.getElementById('openClassementBtn')) {
    const b = document.createElement('button');
    b.id = 'openClassementBtn'; b.className = 'extra-btn'; b.textContent = '🏆 Classement';
    b.onclick = ouvrir;
    apres.parentNode.insertBefore(b, apres.nextSibling);
  }
})();
