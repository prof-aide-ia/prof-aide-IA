// Serie de jours 🔥 : elle augmente chaque jour ou tu travailles sur le site (question, quiz, fiche, lecon...).
// Protections 🧊 : tous les 7 jours de serie tu en gagnes une (2 max). Si tu rates un jour, une protection sauve ta serie.
(function () {
  const KEY = 'serieJours';
  const jour = (d) => { const x = d || new Date(); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
  const ecart = (a, b) => Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 86400000);
  let s;
  try { s = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { s = null; }
  if (!s) s = { n: 0, dernier: '', gels: 0, record: 0 };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };

  // Au chargement : si des jours ont ete rates, on utilise les protections ou la serie repart a 0
  if (s.dernier) {
    const manques = ecart(s.dernier, jour()) - 1;
    if (manques > 0) {
      if (manques <= s.gels) { s.gels -= manques; s.sauvee = manques; const d = new Date(); d.setDate(d.getDate() - 1); s.dernier = jour(d); }
      else s.n = 0;
      save();
    }
  }

  const badge = document.createElement('span');
  badge.className = 'stars-badge'; badge.id = 'serieBadge'; badge.style.cursor = 'pointer'; badge.style.marginLeft = '6px';
  badge.title = 'Ta série de jours';
  function maj() {
    const fait = s.dernier === jour();
    badge.textContent = '🔥 ' + s.n + (s.gels ? ' 🧊' + s.gels : '');
    badge.style.filter = fait ? '' : 'grayscale(1)';
  }
  window.texteSerie = function () {
    return `🔥 Série : <b>${s.n} jour(s)</b> · record ${s.record} · 🧊 protections : ${s.gels}/2` +
      (s.dernier === jour() ? ' · ✅ fait aujourd\'hui' : ' · ⚠️ travaille aujourd\'hui pour garder ta série') +
      '<br><small>Tous les 7 jours tu gagnes une protection 🧊 : elle sauve ta série si tu oublies un jour.</small>';
  };
  window.marquerSerie = function () {
    const auj = jour();
    if (s.dernier === auj) return;
    s.n = s.dernier && ecart(s.dernier, auj) === 1 ? s.n + 1 : 1;
    s.dernier = auj;
    s.record = Math.max(s.record || 0, s.n);
    if (s.n % 7 === 0 && s.gels < 2) s.gels++;
    save(); maj();
    badge.animate && badge.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.4)' }, { transform: 'scale(1)' }], { duration: 600 });
  };
  badge.onclick = () => {
    const div = document.createElement('div');
    div.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.4);z-index:9500;display:flex;align-items:center;justify-content:center;padding:16px';
    div.innerHTML = `<div style="background:#fff;color:#222;border-radius:18px;padding:20px;max-width:380px;font-size:1.05em;text-align:center"><div style="font-size:3em">🔥</div>${window.texteSerie()}${s.sauvee ? `<p>🧊 Une protection a sauvé ta série !</p>` : ''}<button style="margin-top:12px;border:none;background:#58cc02;color:#fff;border-radius:12px;padding:10px 20px;font:inherit;font-weight:bold;cursor:pointer">OK</button></div>`;
    div.onclick = () => div.remove();
    document.body.appendChild(div);
    s.sauvee = 0; save();
  };
  const stars = document.getElementById('starsBadge');
  if (stars) stars.parentNode.insertBefore(badge, stars.nextSibling);
  maj();

  // Ce qui compte comme "travailler" sur tout le site
  const ACTIONS = ['sendTextBtn', 'launchQuizBtn', 'launchEvalBtn', 'launchEcritBtn', 'openFicheBtn', 'micBtn'];
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('button');
    if (b && (ACTIONS.includes(b.id) || b.classList.contains('quiz-option'))) window.marquerSerie();
  }, true);
  document.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target && e.target.id === 'textInput') window.marquerSerie(); }, true);
})();
