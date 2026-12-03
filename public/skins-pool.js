// Les personnages de la boutique qui change : 6 nouveaux chaque mois, 2 rares chaque jour.
// Le tirage depend seulement de la date, donc personne ne peut savoir a l'avance ce qui va arriver.
(function (root) {
  // 100 personnages dessines avec ChatGPT (4 planches de 25, decoupees)
  const POOL = [];
  for (const t of ['metiers', 'animaux', 'magie', 'sports']) for (let i = 1; i <= 25; i++) POOL.push('skins/' + t + '-' + i + '.webp');
  // 50 personnages de Noel : la boutique de Noel n'ouvre qu'en decembre
  const NOEL = []; for (let i = 1; i <= 50; i++) NOEL.push('skins/noel-' + i + '.webp');
  // Le skin du createur du site : personne d'autre ne peut l'avoir
  const CREATEUR = 'icone-prof-aide-ia.png';
  // Petit generateur de hasard qui donne toujours le meme resultat pour la meme graine
  function hasard(graine) {
    let h = 2166136261;
    for (const c of String(graine)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
    return () => { h += 0x6D2B79F5; let t = h; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function tirer(graine, n, sauf) {
    const r = hasard(graine); const idx = [...POOL.keys()].filter((i) => !sauf.includes(i));
    for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    return idx.slice(0, n);
  }
  function vitrine(date) {
    const d = date || new Date();
    const mois = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
    const jour = mois + '-' + String(d.getDate()).padStart(2, '0');
    const duMois = tirer('mois' + mois, 6, []);
    const duJour = tirer('jour' + jour, 2, duMois);
    return { mois: duMois.map((i) => ['pe-' + i, POOL[i], 80]), jour: duJour.map((i) => ['pe-' + i, POOL[i], 120]) };
  }
  function emoji(id) {
    id = String(id || '');
    let m = /^pe-(\d+)$/.exec(id); if (m) return POOL[Number(m[1])] || '';
    m = /^no-(\d+)$/.exec(id); if (m) return NOEL[Number(m[1]) - 1] || '';
    if (id === 'ad-admin') return 'skins/admin.webp';
    return id === 'ad-createur' ? CREATEUR : '';
  }
  // En decembre : 10 skins de Noel par jour (ca change chaque jour)
  function vitrineNoel(date) {
    const d = date || new Date();
    if (d.getMonth() !== 11) return null;
    const r = hasard('noel' + d.getFullYear() + '-' + d.getDate());
    const idx = [...NOEL.keys()];
    for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    return idx.slice(0, 10).map((i) => ['no-' + (i + 1), NOEL[i], 100]);
  }
  const tous = () => [...POOL.map((v, i) => ['pe-' + i, v]), ...NOEL.map((v, i) => ['no-' + (i + 1), v])];
  const api = { POOL, NOEL, vitrine, vitrineNoel, emoji, tous };
  // Affiche un skin : une image si c'est un dessin, sinon l'emoji
  api.html = (v, taille) => (/\.(webp|png)$/.test(v || '') ? '<img src="' + v + '" alt="" width="' + (taille || 48) + '" height="' + (taille || 48) + '" style="object-fit:contain;vertical-align:middle;border-radius:10px">' : String(v || ''));
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.SkinsPool = api;
})(typeof window !== 'undefined' ? window : globalThis);
