// Les personnages de la boutique qui change : 6 nouveaux chaque mois, 2 rares chaque jour.
// Le tirage depend seulement de la date, donc personne ne peut savoir a l'avance ce qui va arriver.
(function (root) {
  // 100 personnages dessines avec ChatGPT (4 planches de 25, decoupees)
  const POOL = [];
  for (const t of ['metiers', 'animaux', 'magie', 'sports']) for (let i = 1; i <= 25; i++) POOL.push('skins/' + t + '-' + i + '.webp');
  // 29 nouveaux amis (2 planches de plus) : ajoutes a la fin, pour que les anciens gardent leur rarete
  for (let i = 1; i <= 29; i++) POOL.push('skins/amis-' + i + '.webp');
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
  // La rarete de chaque personnage (toujours la meme pour un personnage) : du plus rare au moins rare
  const RARETES = [
    { id: 'leg', nom: 'Légendaire', couleur: '#ff9600', prix: 300, chance: 0.05 },
    { id: 'epi', nom: 'Épique', couleur: '#a560ff', prix: 180, chance: 0.15 },
    { id: 'rar', nom: 'Rare', couleur: '#1cb0f6', prix: 120, chance: 0.3 },
    { id: 'com', nom: 'Commun', couleur: '#58cc02', prix: 60, chance: 0.5 },
  ];
  function rangDe(id) {
    const x = hasard('rarete-' + id)(); let s = 0;
    for (let k = 0; k < RARETES.length; k++) { s += RARETES[k].chance; if (x < s) return k; }
    return RARETES.length - 1;
  }
  function rang(id) { id = String(id || ''); if (/^ad-/.test(id)) return 0; return /^(pe|no)-/.test(id) ? rangDe(id) : -1; }
  function rarete(id) { const k = rang(id); return k < 0 ? null : RARETES[k]; }
  // Les personnages de l'oeuf : tous les legendaires, presque la moitie des epiques et 1 sur 5 des autres. On ne peut PAS les acheter.
  const ANCIENS = 100;
  // les nouveaux amis (a partir du 101e) sont TOUS dans l'oeuf des amis
  const dansOeuf = (i) => { if (i >= ANCIENS) return true; const rg = rangDe('pe-' + i); return rg === 0 || hasard('oeuf-' + i)() < (rg === 1 ? 0.45 : 0.2); };
  // les "toujours la" restent les memes qu'avant l'arrivee des nouveaux amis
  const POOL_OEUF = [...POOL.keys()].filter((i) => i < ANCIENS && dansOeuf(i));
  const POOL_AMIS = [...POOL.keys()].filter((i) => i >= ANCIENS);
  const trier = (items) => items.slice().sort((a, b) => rang(a[0]) - rang(b[0]));
  const avecPrix = (id, img) => [id, img, rarete(id).prix];
  function tirer(graine, n, sauf, filtre, max) {
    const r = hasard(graine); const idx = [...POOL.keys()].filter((i) => !dansOeuf(i) && !sauf.includes(i) && i < (max || POOL.length) && (!filtre || filtre(rangDe('pe-' + i))));
    for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    return idx.slice(0, n);
  }
  function vitrine(date) {
    const d = date || new Date();
    const mois = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
    const jour = mois + '-' + String(d.getDate()).padStart(2, '0');
    // toujours la : 8 personnages rares ou communs qui ne partent jamais (tires comme avant l'arrivee des nouveaux amis)
    const vieuxMois = tirer('mois' + mois, 6, [], null, ANCIENS);
    const vieux = [...vieuxMois, ...tirer('jour' + jour, 2, vieuxMois, (k) => k <= 1, ANCIENS)];
    const tjRares = tirer('toujours-rares', 3, vieux, (k) => k === 2, ANCIENS);
    const toujours = [...tjRares, ...tirer('toujours-communs', 5, vieux, (k) => k === 3, ANCIENS)];
    const duMois = tirer('mois' + mois, 6, toujours);
    // ceux du jour sont toujours rares : epiques ou legendaires
    const duJour = tirer('jour' + jour, 2, [...duMois, ...toujours], (k) => k <= 1);
    const liste = (ids) => trier(ids.map((i) => avecPrix('pe-' + i, POOL[i])));
    return { mois: liste(duMois), jour: liste(duJour), toujours: liste(toujours) };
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
    return trier(idx.slice(0, 10).map((i) => avecPrix('no-' + (i + 1), NOEL[i])));
  }
  const tous = () => [...POOL.map((v, i) => ['pe-' + i, v]), ...NOEL.map((v, i) => ['no-' + (i + 1), v])];
  // L'oeuf surprise : un personnage au hasard, plus il est rare, moins on a de chances de l'avoir
  // Les sortes d'oeufs : chaque oeuf contient une famille de personnages (on choisit lequel ouvrir)
  const plage = (de, a) => () => [...POOL.keys()].filter((i) => i >= de && i < a).map((i) => 'pe-' + i);
  const SORTES = [
    { id: 'amis', nom: 'Œuf des amis', texte: 'Chien, renard, panda, licorne, pirate, fée, ninja…', teinte: 0, ids: plage(100, POOL.length) },
    { id: 'animaux', nom: 'Œuf des animaux', texte: 'Des animaux rigolos de partout dans le monde', teinte: 90, ids: plage(25, 50) },
    { id: 'metiers', nom: 'Œuf des métiers', texte: 'Pompier, docteur, astronaute, cuisinier…', teinte: 180, ids: plage(0, 25) },
    { id: 'magie', nom: 'Œuf de la magie', texte: 'Sorciers, fées, dragons et créatures magiques', teinte: 260, ids: plage(50, 75) },
    { id: 'sports', nom: 'Œuf des sports', texte: 'Foot, basket, natation, ski…', teinte: 320, ids: plage(75, 100) },
    { id: 'noel', nom: 'Œuf de Noël', texte: 'Seulement en décembre : lutins, rennes, bonshommes de neige…', teinte: 140, noel: true, ids: () => NOEL.map((x, k) => 'no-' + (k + 1)) },
  ];
  // l'oeuf de Noel n'existe qu'en decembre
  const sortes = (date) => SORTES.filter((s) => !s.noel || (date || new Date()).getMonth() === 11);
  function oeuf(dejaAchetes, alea, sorte) {
    const S = SORTES.find((x) => x.id === sorte) || SORTES[0];
    const liste = S.ids();
    const r = alea || Math.random; const deja = new Set(dejaAchetes || []);
    const x = r(); let s = 0, k0 = RARETES.length - 1;
    for (let k = 0; k < RARETES.length; k++) { s += RARETES[k].chance; if (x < s) { k0 = k; break; } }
    // si on a deja tous ceux de cette rarete, on prend la rarete d'en dessous (puis au-dessus)
    const ordre = [k0, ...[...RARETES.keys()].filter((k) => k > k0), ...[...RARETES.keys()].filter((k) => k < k0).reverse()];
    for (const k of ordre) {
      const libres = liste.filter((id) => rangDe(id) === k && !deja.has(id));
      if (libres.length) { const id = libres[Math.floor(r() * libres.length)]; return { id, img: emoji(id), rarete: RARETES[k] }; }
    }
    return null;
  }
  const api = { POOL, NOEL, POOL_OEUF, POOL_AMIS, SORTES, sortes, RARETES, vitrine, vitrineNoel, emoji, tous, rarete, trier, oeuf };
  // Affiche un skin : une image si c'est un dessin, sinon l'emoji
  api.html = (v, taille) => (/\.(webp|png)$/.test(v || '') ? '<img src="' + v + '" alt="" width="' + (taille || 48) + '" height="' + (taille || 48) + '" style="object-fit:contain;vertical-align:middle;border-radius:10px">' : String(v || ''));
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.SkinsPool = api;
})(typeof window !== 'undefined' ? window : globalThis);
