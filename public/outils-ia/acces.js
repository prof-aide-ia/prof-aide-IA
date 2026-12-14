// Outils IA : SEULEMENT pour le compte admin. La page s'ouvre dans l'Espace admin du site,
// qui lui donne le nom et le code du compte (jamais enregistres ailleurs).
(function () {
  let moi = null;
  try { moi = window.parent !== window && window.parent.ProfAide && window.parent.ProfAide.adminIdentite(); } catch { moi = null; }
  if (!moi) {
    document.addEventListener('DOMContentLoaded', () => {
      document.body.innerHTML = '<p style="font:1.2rem system-ui;text-align:center;margin-top:20vh">🔒 Réservé au compte admin.<br>Ouvre cette page depuis l\'Espace admin du site.</p>';
    });
  }
  window.AccesAdmin = {
    async post(url, corps) {
      if (!moi) throw new Error('Réservé au compte admin.');
      const r = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...corps, name: moi.name, code: moi.code }) });
      if (r.status === 403 || (r.status === 429 && (r.headers.get('content-type') || '').includes('json'))) {
        const d = await r.clone().json().catch(() => ({}));
        if (d.error) return new Response(JSON.stringify({ erreur: r.status === 403 ? 'Réservé au compte admin.' : 'Trop de demandes, attends une minute.' }), { status: r.status, headers: { 'content-type': 'application/json' } });
      }
      return r;
    },
  };
})();
