// ============ Le dessinateur : une IA qui dessine des personnages GRATUITEMENT ============
// Pas de Claude, pas de clé API, pas d'internet : tout se calcule dans le navigateur.
// Elle assemble des morceaux (tête, oreilles, yeux, habits…) dans le style « autocollant mignon »
// du site, comprend ta phrase (« un chat roux avec un bonnet de Noël »),
// et APPREND tes goûts : quand tu mets ❤️ à un personnage, elle refait plus souvent ce que tu aimes.
(function (root) {
  const CONTOUR = '#3b2a20';
  const T = `stroke="${CONTOUR}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"`;
  const T5 = `stroke="${CONTOUR}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;

  // ---------- Couleurs ----------
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const versHex = (rgb) => '#' + rgb.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
  const melange = (a, b, t) => versHex(hex(a).map((v, i) => v + (hex(b)[i] - v) * t));
  const clair = (c, t = 0.35) => melange(c, '#ffffff', t);
  const fonce = (c, t = 0.25) => melange(c, '#000000', t);

  const COULEURS = {
    rouge: '#ef4444', bleu: '#3b82f6', vert: '#22c55e', jaune: '#facc15', rose: '#f9a8d4', violet: '#a78bfa',
    orange: '#fb923c', roux: '#f59e42', gris: '#a8b0bd', noir: '#4b5563', blanc: '#f8fafc', marron: '#a16207', beige: '#e7c9a0', turquoise: '#2dd4bf',
  };

  // Les couleurs au féminin (« une souris grise »)
  const FEMININ = { bleu: 'bleue', vert: 'verte', violet: 'violette', roux: 'rousse', gris: 'grise', noir: 'noire', blanc: 'blanche' };

  // ---------- Les espèces ----------
  // oreilles : forme des oreilles ; couleurs : couleurs possibles ; ventre : un ventre plus clair ; museau : museau clair
  const ESPECES = {
    chat: { noms: ['Minou', 'Moustache', 'Pistache', 'Caramel', 'Filou'], oreilles: 'pointues', couleurs: ['roux', 'gris', 'noir', 'blanc', 'orange'], ventre: true, nez: 'rose', bouche: 'w', moustaches: true, queue: 'fine', rayures: true },
    lapin: { noms: ['Pompon', 'Carotte', 'Flocon', 'Câlin'], oreilles: 'longues', couleurs: ['blanc', 'beige', 'gris', 'rose'], ventre: true, nez: 'rose', bouche: 'ouverte' },
    ours: { noms: ['Nounours', 'Miel', 'Brioche', 'Cookie'], oreilles: 'rondes', couleurs: ['marron', 'beige', 'blanc'], ventre: true, museau: true, nez: 'noir', bouche: 'sourire' },
    panda: { noms: ['Bambou', 'Panpan', 'Mochi'], oreilles: 'rondes-noires', couleurs: ['blanc'], ventre: false, panda: true, nez: 'noir', bouche: 'sourire' },
    renard: { noms: ['Roussi', 'Filou', 'Cannelle', 'Éclair'], oreilles: 'pointues', couleurs: ['orange', 'roux'], ventre: true, joues: true, nez: 'noir', bouche: 'ouverte', queue: 'touffue' },
    grenouille: { fem: true, noms: ['Crapouille', 'Kiwi', 'Nénuphar'], oreilles: 'grenouille', couleurs: ['vert', 'turquoise'], ventre: true, nez: null, bouche: 'grande' },
    pingouin: { noms: ['Glaçon', 'Pingou', 'Banquise'], oreilles: null, couleurs: ['noir', 'bleu'], ventre: true, masque: true, nez: 'bec', bouche: null, piedsOrange: true },
    robot: { noms: ['Bip', 'Robi', 'Pixel', 'Gizmo'], oreilles: 'antenne', couleurs: ['bleu', 'gris', 'turquoise', 'violet'], ventre: false, robot: true },
    lutin: { noms: ['Grelot', 'Lutinou', 'Sapinet', 'Pirouette'], oreilles: 'pointues-peau', couleurs: ['vert', 'rouge', 'bleu'], ventre: false, peau: true, nez: 'peau', bouche: 'ouverte' },
    dragon: { noms: ['Flamèche', 'Dragounet', 'Braise'], oreilles: 'cornes', couleurs: ['vert', 'violet', 'rouge', 'bleu'], ventre: true, nez: 'narines', bouche: 'ouverte', queue: 'dragon', ailes: true },
    souris: { fem: true, noms: ['Fromage', 'Trottinette', 'Mimi'], oreilles: 'souris', couleurs: ['gris', 'beige', 'blanc'], ventre: true, nez: 'rose', bouche: 'sourire', moustaches: true, queue: 'fine' },
    lion: { noms: ['Crinou', 'Rugi', 'Soleil', 'Caramel'], oreilles: 'rondes', couleurs: ['jaune', 'orange'], ventre: true, museau: true, nez: 'noir', bouche: 'sourire', criniere: true, queue: 'touffe' },
    tigre: { noms: ['Rayé', 'Flash', 'Zébulon'], oreilles: 'rondes', couleurs: ['orange'], ventre: true, joues: true, nez: 'rose', bouche: 'w', rayures: true, motifForce: 'rayures', moustaches: true, queue: 'fine' },
    elephant: { mot: 'éléphant', noms: ['Trompinette', 'Pachy', 'Gaston'], oreilles: 'elephant', couleurs: ['gris', 'bleu', 'rose', 'violet'], ventre: false, trompe: true, nez: null, bouche: null },
    girafe: { fem: true, noms: ['Grandcou', 'Savane', 'Tachette'], oreilles: 'girafe', couleurs: ['jaune', 'orange'], ventre: true, museau: true, nez: 'narines', bouche: 'sourire', motifForce: 'taches', tachesTete: true },
    singe: { noms: ['Banane', 'Coco', 'Malice'], oreilles: 'singe', couleurs: ['marron', 'beige'], ventre: true, visageSinge: true, nez: 'narines', bouche: 'ouverte', queue: 'fine' },
    licorne: { fem: true, noms: ['Paillette', 'Étoile', 'Arc-en-ciel'], oreilles: 'pointues', couleurs: ['blanc', 'rose', 'violet'], ventre: true, licorne: true, nez: 'narines', bouche: 'sourire' },
    cochon: { noms: ['Rosette', 'Truffe', 'Groin-Groin'], oreilles: 'cochon', couleurs: ['rose'], ventre: true, groin: true, nez: null, bouche: 'sourire', queue: 'tirebouchon' },
    vache: { fem: true, noms: ['Marguerite', 'Meuh', 'Clochette'], oreilles: 'vache', couleurs: ['blanc'], ventre: false, motifForce: 'taches', tachesNoires: true, tachesTete: true, museauVache: true, nez: null, bouche: 'sourire' },
    mouton: { noms: ['Coton', 'Bouclette', 'Laineux'], oreilles: 'tombantes', couleurs: ['blanc', 'beige', 'gris'], ventre: false, laine: true, nez: 'rose', bouche: 'w' },
    poussin: { noms: ['Piou', 'Pioupiou', 'Plume'], oreilles: 'houppe', couleurs: ['jaune'], ventre: true, nez: 'bec', bouche: null, piedsOrange: true },
    hibou: { noms: ['Hulotte', 'Sage', 'Plumeau'], oreilles: 'hibou', couleurs: ['marron', 'gris', 'violet'], ventre: true, yeuxHibou: true, nez: 'bec', bouche: null },
    dinosaure: { noms: ['Dino', 'Croc', 'Rexou'], oreilles: 'pics', couleurs: ['vert', 'bleu', 'orange', 'violet'], ventre: true, nez: 'narines', bouche: 'ouverte', queue: 'dragon' },
    abeille: { fem: true, noms: ['Bzz', 'Butine', 'Miel'], oreilles: 'antennes', couleurs: ['jaune'], ventre: false, abeille: true, nez: null, bouche: 'sourire' },
    papi: { mot: 'papi', noms: ['Papi Jo', 'Papi Lucien', 'Papi Marcel', 'Papi René'], humain: 'chauve', vieux: true, oreilles: 'humain', couleurs: ['rouge', 'bleu', 'vert', 'jaune', 'rose', 'violet', 'orange', 'turquoise'], ventre: false, peau: true, nez: 'peau', bouche: 'sourire' },
    mamie: { mot: 'mamie', fem: true, noms: ['Mamie Jo', 'Mamie Odette', 'Mamie Lili', 'Mamie Suzanne'], humain: 'chignon', vieux: true, oreilles: 'humain', couleurs: ['rouge', 'bleu', 'vert', 'jaune', 'rose', 'violet', 'orange', 'turquoise'], ventre: false, peau: true, nez: 'peau', bouche: 'sourire' },
    garcon: { mot: 'garçon', noms: ['Léo', 'Tom', 'Noé', 'Sacha', 'Hugo'], humain: 'court', oreilles: 'humain', couleurs: ['rouge', 'bleu', 'vert', 'jaune', 'rose', 'violet', 'orange', 'turquoise'], ventre: false, peau: true, nez: 'peau', bouche: 'sourire' },
    fille: { mot: 'fille', fem: true, noms: ['Lina', 'Jade', 'Zoé', 'Mila', 'Inès'], humain: 'couettes', oreilles: 'humain', couleurs: ['rouge', 'bleu', 'vert', 'jaune', 'rose', 'violet', 'orange', 'turquoise'], ventre: false, peau: true, nez: 'peau', bouche: 'sourire' },
    homme: { mot: 'homme', noms: ['Monsieur Paul', 'Papi Jo', 'Tonton Max', 'Monsieur Sam'], humain: 'raie', oreilles: 'humain', couleurs: ['rouge', 'bleu', 'vert', 'jaune', 'rose', 'violet', 'orange', 'turquoise'], ventre: false, peau: true, nez: 'peau', bouche: 'sourire' },
    femme: { mot: 'femme', fem: true, noms: ['Madame Rose', 'Tata Lou', 'Mamie Jo', 'Madame Iris'], humain: 'long', oreilles: 'humain', couleurs: ['rouge', 'bleu', 'vert', 'jaune', 'rose', 'violet', 'orange', 'turquoise'], ventre: false, peau: true, nez: 'peau', bouche: 'sourire' },
    chien: { noms: ['Biscuit', 'Toufou', 'Rex', 'Noisette'], oreilles: 'tombantes', couleurs: ['marron', 'beige', 'blanc', 'roux'], ventre: true, museau: true, nez: 'noir', bouche: 'langue' },
  };
  const CHAPEAUX = ['bonnet_noel', 'diplome', 'couronne'];
  const TENUS = ['cadeau', 'livre'];
  const AUTRES = ['lunettes', 'echarpe', 'noeud'];
  const NOMS_ACCESSOIRES = { bonnet_noel: 'un bonnet de Noël', diplome: 'un chapeau de diplômé', couronne: 'une couronne', cadeau: 'un cadeau', livre: 'un livre', lunettes: 'des lunettes', echarpe: 'une écharpe', noeud: 'un nœud papillon' };

  // ---------- Comprendre la phrase ----------
  const simple = (s) => String(s || '').toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae').normalize('NFD').replace(/[̀-ͯ]/g, '');
  const MOTS_ESPECES = [
    [/\b(chat|chats|chaton|minou)\b/, 'chat'], [/\blapin/, 'lapin'], [/\b(ours|nounours|ourson)\b/, 'ours'], [/\bpanda/, 'panda'], [/\brenard/, 'renard'],
    [/\b(grenouille|crapaud)/, 'grenouille'], [/\b(pingouin|manchot)/, 'pingouin'], [/\brobot/, 'robot'], [/\b(lutin|elfe)/, 'lutin'], [/\bdragon/, 'dragon'],
    [/\b(souris|souriceau)\b/, 'souris'], [/\b(chien|chiot|toutou)/, 'chien'],
    [/\b(lion|lionne|lions)\b/, 'lion'], [/\btigre/, 'tigre'], [/\b(elephant|elephants)\b/, 'elephant'], [/\bgirafe/, 'girafe'], [/\b(singe|singes|macaque|gorille|ouistiti)\b/, 'singe'],
    [/\blicorne/, 'licorne'], [/\b(cochon|porc|cochonnet)/, 'cochon'], [/\b(vache|taureau|veau)/, 'vache'], [/\b(mouton|agneau|brebis)/, 'mouton'],
    [/\b(poussin|poule|canard|oiseau|caneton)/, 'poussin'], [/\b(hibou|chouette)/, 'hibou'], [/\b(dinosaure|dino|t-rex|trex)/, 'dinosaure'], [/\b(abeille|guepe)/, 'abeille'],
    [/\b(papi|papy|papie|pepe|grand-pere|grand pere|grandpere|vieux|vieil homme|grand-papa)\b/, 'papi'], [/\b(mamie|mamy|mami|meme|grand-mere|grand mere|grandmere|vieille|grand-maman)\b/, 'mamie'],
    [/\b(homme|hommes|monsieur|papa|tonton|oncle|roi)\b/, 'homme'], [/\b(femme|femmes|dame|madame|maman|tata|tante|reine)\b/, 'femme'],
    [/\b(garcon|garcons|gars|prince|frere)\b/, 'garcon'], [/\b(fille|filles|fillette|princesse|soeur)\b/, 'fille'], [/\b(enfant|enfants|eleve|humain|personne|bebe)\b/, 'enfant'],
  ];
  const MOTS_ACCESSOIRES = [
    [/\b(noel|bonnet|pere noel)\b/, 'bonnet_noel'], [/\b(diplome|prof|professeur|ecole|savant)\b/, 'diplome'], [/\b(couronne|roi|reine|prince|princesse)\b/, 'couronne'],
    [/\bcadeau/, 'cadeau'], [/\b(livre|lire|lecture|bibliotheque)\b/, 'livre'], [/\b(lunettes|intelligent|malin)\b/, 'lunettes'],
    [/\b(echarpe|hiver|froid|neige)\b/, 'echarpe'], [/\b(noeud|elegant|chic)\b/, 'noeud'],
  ];
  function comprendre(phrase) {
    const s = simple(phrase);
    const demande = { espece: null, couleur: null, accessoires: [] };
    for (const [re, e] of MOTS_ESPECES) if (re.test(s)) { demande.espece = e; break; }
    for (const c of Object.keys(COULEURS)) {
      const formes = [simple(c), simple(FEMININ[c] || c)].join('|');
      if (new RegExp(`\\b(${formes})e?s?\\b`).test(s)) { demande.couleur = c; break; }
    }
    for (const [re, a] of MOTS_ACCESSOIRES) if (re.test(s) && !demande.accessoires.includes(a)) demande.accessoires.push(a);
    if (demande.espece === 'enfant') demande.espece = Math.random() < 0.5 ? 'garcon' : 'fille';
    for (const [re, h] of [[/\bblond/, 'blond'], [/\bbrun/, 'brun'], [/\bchatain/, 'chatain'], [/\b(roux|rousse)\b/, 'roux']]) if (re.test(s)) demande.cheveux = h;
    // « roux » chez un humain, ce sont les cheveux, pas les habits
    if (demande.espece && ESPECES[demande.espece].humain && demande.couleur === 'roux') demande.couleur = null;
    // Un mot qu'elle ne connaît pas : elle invente une créature qui porte ce nom
    if (!demande.espece) {
      const PETITS = new Set(['un', 'une', 'des', 'le', 'la', 'les', 'l', 'mon', 'ma', 'ton', 'ta', 'avec', 'et', 'de', 'du', 'd', 'en', 'qui', 'a', 'au', 'tres', 'petit', 'petite', 'gros', 'grosse', 'grand', 'grande', 'mignon', 'mignonne', 'joli', 'jolie', 'super', 'dessine', 'moi', 'fais', 'fait']);
      const mots = String(phrase || '').toLowerCase().split(/[^a-zà-ÿœ'-]+/).map((m) => m.replace(/^[ld]'/, '')).filter(Boolean);
      const connus = (m) => PETITS.has(simple(m)) || Object.keys(COULEURS).some((c) => simple(m).startsWith(simple(c))) || MOTS_ACCESSOIRES.some(([re]) => re.test(simple(m))) || /^(bonnet|chapeau|papillon|noel)$/.test(simple(m));
      demande.inconnu = mots.find((m) => m.length > 2 && !connus(m)) || null;
    }
    // A-t-elle compris de quoi tu parles ?
    demande.compris = !s.trim() || Boolean(demande.espece || demande.accessoires.length || demande.inconnu);
    return demande;
  }

  // ---------- Ce qu'elle a appris de tes ❤️ ----------
  const CLE = 'dessinateur-gouts';
  const lireGouts = () => { try { return JSON.parse(root.localStorage.getItem(CLE)) || {}; } catch { return {}; } };
  function aimer(perso) {
    const g = lireGouts();
    for (const k of [perso.espece, perso.couleur, ...perso.accessoires]) g[k] = (g[k] || 0) + 1;
    try { root.localStorage.setItem(CLE, JSON.stringify(g)); } catch { /* pas grave */ }
  }
  // Tirage au sort, mais ce que tu as aimé a plus de chances de sortir
  function choisir(liste, gouts) {
    const poids = liste.map((x) => 1 + 2 * (gouts[x] || 0));
    let r = Math.random() * poids.reduce((a, b) => a + b, 0);
    for (let i = 0; i < liste.length; i++) { r -= poids[i]; if (r < 0) return liste[i]; }
    return liste[liste.length - 1];
  }

  function creature(mot) {
    const r = Math.random;
    const un = (liste) => liste[Math.floor(r() * liste.length)];
    return {
      mot, creature: true, noms: [mot.charAt(0).toUpperCase() + mot.slice(1)],
      oreilles: un(['pointues', 'rondes', 'longues', 'souris', 'tombantes', 'cornes', 'antennes', 'girafe', 'hibou', 'pics', 'houppe', 'elephant']),
      couleurs: Object.keys(COULEURS).filter((c) => c !== 'noir'),
      ventre: r() < 0.7, nez: un(['rose', 'noir', 'narines', null]), bouche: un(['sourire', 'ouverte', 'w']),
      queue: un(['fine', 'touffue', 'dragon', 'touffe', null]), ailes: r() < 0.3, criniere: r() < 0.15, museau: r() < 0.3,
      motifForce: un([null, null, 'taches', 'rayures']), moustaches: r() < 0.25,
    };
  }

  // Invente un personnage à partir de la phrase (ce qui n'est pas dit est choisi au hasard, selon tes goûts)
  function inventer(phrase) {
    const gouts = lireGouts();
    const d = comprendre(phrase);
    const especePerso = !d.espece && d.inconnu ? creature(d.inconnu) : null;
    const espece = especePerso ? 'creature' : d.espece || choisir(Object.keys(ESPECES), gouts);
    const E = especePerso || ESPECES[espece];
    const couleur = (d.couleur && (!E.humain || E.couleurs.includes(d.couleur))) ? d.couleur : choisir(E.couleurs, gouts);
    let accessoires = d.accessoires.slice();
    // Accessoire surprise seulement si la phrase ne dit pas quoi dessiner
    if (!d.espece && !d.inconnu && !d.accessoires.length) {
      // On ajoute 1 ou 2 accessoires surprise
      const tirage = choisir([...CHAPEAUX, ...TENUS, ...AUTRES, 'rien', 'rien'], gouts);
      if (tirage !== 'rien' && !accessoires.includes(tirage)) accessoires.push(tirage);
    }
    // Un seul chapeau et un seul objet dans les mains
    const garde1 = (groupe) => { const pris = accessoires.filter((a) => groupe.includes(a)); accessoires = accessoires.filter((a) => !groupe.includes(a) || a === pris[0]); };
    garde1(CHAPEAUX); garde1(TENUS);
    const nom = E.noms[Math.floor(Math.random() * E.noms.length)];
    // Ce que la phrase ne dit pas change à chaque fois : c'est ce qui rend chaque dessin unique
    const hasard = (liste) => liste[Math.floor(Math.random() * liste.length)];
    const variation = {
      yeux: hasard(['ronds', 'ronds', 'grands', 'etoiles', 'heureux', 'clin']),
      bouche: (E.robot || E.nez === 'bec' || E.trompe) ? null : hasard([E.bouche, E.bouche, 'sourire', 'ouverte', 'w', 'langue']),
      teinte: hasard([-0.15, -0.08, 0, 0, 0.08, 0.15]),
      motif: E.robot || E.panda ? 'aucun' : hasard(['aucun', 'aucun', 'taches', 'coeur', 'rayures']),
      bras: hasard(['normal', 'normal', 'salut']),
      penche: hasard([-7, -4, 0, 0, 4, 7]),
      deco: hasard(['aucune', 'aucune', 'etincelles', 'coeurs', 'etoiles']),
      joues: hasard(['#fb7185', '#f472b6', '#fda4af']),
    };
    if (E.motifForce) variation.motif = E.motifForce;
    if (E.humain) {
      variation.motif = hasard(['aucun', 'aucun', 'rayures', 'coeur']);
      variation.peauTon = hasard(['#ffe0c4', '#f8d3b0', '#eab38a', '#c68642', '#8d5524']);
      variation.cheveux = d.cheveux || (E.vieux ? hasard(['blanc', 'gris']) : hasard(['brun', 'noir', 'blond', 'chatain', 'roux']));
      if (E.vieux) { variation.moustache = espece === 'papi' && Math.random() < 0.6; if (Math.random() < 0.6 && !accessoires.includes('lunettes')) accessoires.push('lunettes'); }
    }
    return { espece, especePerso, couleur, accessoires, nom, ...variation, pasCompris: !d.compris };
  }

  function decrire(p) {
    const E0 = p.especePerso || ESPECES[p.espece];
    if (E0.creature) {
      const acc0 = p.accessoires.map((a) => NOMS_ACCESSOIRES[a]);
      return `Je ne connais pas encore « ${E0.mot} », alors j'en ai inventé un imaginaire : ${p.nom}, tout ${p.couleur}${acc0.length ? ' avec ' + acc0.join(' et ') : ''}.`;
    }
    const acc = p.accessoires.map((a) => NOMS_ACCESSOIRES[a]);
    const avec = acc.length ? ' avec ' + (acc.length > 1 ? acc.slice(0, -1).join(', ') + ' et ' + acc[acc.length - 1] : acc[0]) : '';
    const E = E0;
    const debut = p.pasCompris ? "Je ne sais pas encore dessiner ça, alors voici une surprise : " : '';
    if (E.humain) {
      const fem = E.fem;
      const cheveux = { blanc: 'aux cheveux blancs', gris: 'aux cheveux gris', brun: fem ? 'brune' : 'brun', noir: 'aux cheveux noirs', blond: fem ? 'blonde' : 'blond', chatain: fem ? 'châtain' : 'châtain', roux: fem ? 'rousse' : 'roux' }[p.cheveux] || '';
      return `${debut}${p.nom} est ${fem ? 'une' : 'un'} ${E.mot} ${cheveux}, habillé${fem ? 'e' : ''} en ${p.couleur}${avec}.`;
    }
    const fem = E.fem;
    return `${debut}${p.nom} est ${fem ? 'une' : 'un'} ${E.mot || p.espece} ${fem ? (FEMININ[p.couleur] || p.couleur) : p.couleur}${avec}.`;
  }

  // ---------- Le dessin ----------
  const miroir = (s) => `${s}<g transform="translate(512 0) scale(-1 1)">${s}</g>`;

  function dessiner(p) {
    const E = p.especePerso || ESPECES[p.espece];
    const base = COULEURS[p.couleur];
    const c = p.teinte > 0 ? clair(base, p.teinte) : p.teinte < 0 ? fonce(base, -p.teinte) : base;
    const peau = p.peauTon || '#f8d3b0';
    const CHEVEUX = { brun: '#5b3a29', noir: '#2a211c', blond: '#f2c14e', chatain: '#8b5a2b', roux: '#c2502a', blanc: '#f1f5f9', gris: '#b8bec8' };
    const ch = CHEVEUX[p.cheveux] || '#5b3a29';
    const tient = p.accessoires.find((a) => TENUS.includes(a));
    const a = (x) => p.accessoires.includes(x);
    const ventre = p.couleur === 'blanc' ? '#fde7ef' : clair(c, 0.6);
    const corpsCouleur = E.peau ? c : (E.panda ? '#374151' : c);
    let s = '';

    // --- Derrière : ailes, queue ---
    if (E.ailes) s += miroir(`<path d="M170,330 Q60,250 80,190 Q120,240 150,230 Q130,280 185,300 Z" fill="${clair(c, 0.2)}" ${T5}/>`);
    if (E.queue === 'fine') s += `<path d="M330,420 Q430,420 420,330 Q415,300 440,290" fill="none" stroke="${CONTOUR}" stroke-width="20" stroke-linecap="round"/><path d="M330,420 Q430,420 420,330 Q415,300 440,290" fill="none" stroke="${p.espece === 'souris' ? '#f9a8d4' : c}" stroke-width="9" stroke-linecap="round"/>`;
    if (E.queue === 'touffue') s += `<path d="M320,420 Q440,450 450,330 Q430,380 380,370 Q340,370 320,400 Z" fill="${c}" ${T5}/><path d="M440,350 Q450,335 450,330 Q445,370 420,385 Q435,365 440,350 Z" fill="#fff"/>`;
    if (E.abeille) s += miroir(`<ellipse cx="150" cy="300" rx="62" ry="40" fill="#e0f2fe" ${T5} transform="rotate(-30 150 300)"/><ellipse cx="140" cy="292" rx="28" ry="12" fill="#fff" transform="rotate(-30 140 292)"/>`);
    if (E.queue === 'touffe') s += `<path d="M330,420 Q430,420 420,330" fill="none" stroke="${CONTOUR}" stroke-width="20" stroke-linecap="round"/><path d="M330,420 Q430,420 420,330" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round"/><circle cx="420" cy="318" r="22" fill="${fonce(c, 0.35)}" ${T5}/>`;
    if (E.queue === 'tirebouchon') s += `<path d="M345,410 q30,-10 25,-30 q-5,-15 -18,-5 q-10,15 10,20 q25,5 30,-20" fill="none" stroke="${CONTOUR}" stroke-width="18" stroke-linecap="round"/><path d="M345,410 q30,-10 25,-30 q-5,-15 -18,-5 q-10,15 10,20 q25,5 30,-20" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/>`;
    if (E.laine) s += [[170, 330], [150, 380], [180, 430], [340, 330], [362, 380], [332, 430], [256, 300]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="40" fill="${clair(c, 0.5)}" ${T5}/>`).join('');
    if (E.queue === 'dragon') s += `<path d="M320,410 Q420,450 440,370 L470,350 L445,395 Q420,460 320,440 Z" fill="${c}" ${T5}/>`;

    // --- Corps ---
    s += `<ellipse cx="256" cy="448" rx="44" ry="26" fill="${E.piedsOrange ? '#fb923c' : fonce(corpsCouleur, 0.15)}" ${T} transform="translate(-50 0)"/>`;
    s += `<ellipse cx="256" cy="448" rx="44" ry="26" fill="${E.piedsOrange ? '#fb923c' : fonce(corpsCouleur, 0.15)}" ${T} transform="translate(50 0)"/>`;
    if (E.robot) s += `<rect x="156" y="290" width="200" height="160" rx="50" fill="url(#g-corps)" ${T}/><rect x="216" y="335" width="80" height="60" rx="16" fill="#1e293b" ${T5}/><circle cx="240" cy="365" r="10" fill="#22d3ee"/><circle cx="272" cy="365" r="10" fill="#facc15"/>`;
    else s += `<ellipse cx="256" cy="375" rx="108" ry="90" fill="url(#g-corps)" ${T}/>`;
    if (E.ventre) s += `<ellipse cx="256" cy="392" rx="64" ry="56" fill="${E.masque ? '#f8fafc' : ventre}"/>`;
    const tc = E.tachesNoires ? '#374151' : fonce(c, 0.3);
    if (E.abeille) s += `<path d="M162,345 Q256,372 350,345 M152,400 Q256,428 360,400" fill="none" stroke="#2b1d16" stroke-width="24"/>`;
    if (p.motif === 'taches' && !E.humain) s += `<circle cx="205" cy="350" r="14" fill="${tc}" opacity=".7"/><circle cx="318" cy="400" r="18" fill="${tc}" opacity=".7"/><circle cx="300" cy="338" r="9" fill="${tc}" opacity=".7"/>`;
    if (p.motif === 'rayures') s += `<path d="M160,350 Q185,345 200,330 M152,385 Q180,382 196,368 M352,350 Q327,345 312,330 M360,385 Q332,382 316,368" fill="none" stroke="${fonce(c, 0.25)}" stroke-width="8" stroke-linecap="round"/>`;
    if (p.motif === 'coeur' && !p.accessoires.some((x) => TENUS.includes(x))) s += `<path d="M256,420 C220,395 224,365 244,365 C252,365 256,372 256,378 C256,372 260,365 268,365 C288,365 292,395 256,420 Z" fill="#fb7185" ${T5}/>`;
    if (E.peau) s += `<path d="M190,330 L256,400 L322,330" fill="none" stroke="${fonce(c, 0.3)}" stroke-width="6" stroke-linecap="round"/><circle cx="256" cy="420" r="9" fill="#facc15" ${T5}/>`;

    // --- Bras (ou mains qui tiennent un objet) ---
    if (tient === 'cadeau') {
      s += `<rect x="178" y="330" width="156" height="118" rx="16" fill="url(#g-cadeau)" ${T}/><rect x="243" y="330" width="26" height="118" fill="#facc15" ${T5}/><rect x="178" y="370" width="156" height="24" fill="#facc15" ${T5}/>`;
      s += `<path d="M256,332 Q215,290 222,320 Q228,340 256,332 Q297,290 290,320 Q284,340 256,332 Z" fill="#facc15" ${T5}/><circle cx="256" cy="332" r="11" fill="#eab308" ${T5}/>`;
      s += `<circle cx="212" cy="350" r="5" fill="#fff" opacity=".7"/><circle cx="300" cy="420" r="5" fill="#fff" opacity=".7"/><circle cx="205" cy="425" r="5" fill="#fff" opacity=".7"/>`;
    } else if (tient === 'livre') {
      s += `<path d="M176,350 Q216,335 256,352 Q296,335 336,350 L336,438 Q296,423 256,440 Q216,423 176,438 Z" fill="#fff" ${T}/><path d="M256,352 L256,440" ${T5}/>`;
      s += `<path d="M196,370 L236,366 M196,390 L236,386 M276,366 L316,370 M276,386 L316,390" stroke-width="4" stroke="#94a3b8" stroke-linecap="round"/><path d="M172,440 Q216,425 256,444 Q296,425 340,440" fill="none" stroke="#3b82f6" stroke-width="9" stroke-linecap="round"/>`;
    } else {
      const brasCouleur = E.peau ? c : (E.panda ? '#374151' : c);
      const bras = `<ellipse cx="160" cy="365" rx="27" ry="42" fill="${brasCouleur}" ${T} transform="rotate(28 160 365)"/>`;
      if (p.bras === 'salut') s += bras + `<ellipse cx="362" cy="300" rx="27" ry="44" fill="${brasCouleur}" ${T} transform="rotate(-145 362 300)"/>`;
      else s += miroir(bras);
      // Les mains (pour les humains et le lutin)
      if (E.peau) s += `<circle cx="138" cy="400" r="17" fill="${peau}" ${T5}/>` + (p.bras === 'salut' ? `<circle cx="388" cy="264" r="17" fill="${peau}" ${T5}/>` : `<circle cx="374" cy="400" r="17" fill="${peau}" ${T5}/>`);
    }
    if (tient) s += miroir(`<circle cx="176" cy="392" r="24" fill="${E.peau ? peau : (E.panda ? '#374151' : clair(c, 0.15))}" ${T}/>`);

    // --- Écharpe / nœud ---
    if (a('echarpe')) s += `<path d="M300,318 L292,410 Q310,418 330,410 L330,320 Z" fill="#ef4444" ${T5}/><path d="M296,350 L330,350 M294,378 L330,378" stroke="#fff" stroke-width="8"/><rect x="150" y="292" width="212" height="44" rx="22" fill="#ef4444" ${T}/><path d="M190,296 L190,332 M226,296 L226,332 M290,296 L290,332 M326,296 L326,332" stroke="#fff" stroke-width="8" opacity=".9"/>`;
    if (a('noeud')) s += `<path d="M256,318 L206,292 L206,344 Z M256,318 L306,292 L306,344 Z" fill="#8b5cf6" ${T5}/><circle cx="256" cy="318" r="13" fill="#a78bfa" ${T5}/>`;

    // --- Oreilles (derrière la tête) ---
    const oc = E.peau ? peau : (E.panda ? '#374151' : c);
    const interieur = '#f9a8d4';
    const o = E.oreilles;
    // Cheveux de derrière (cheveux longs, couettes)
    if (E.humain === 'long') s += `<path d="M110,215 Q100,90 256,72 Q412,90 402,215 L412,330 Q330,350 256,330 Q182,350 100,330 Z" fill="${ch}" ${T}/>`;
    if (E.humain === 'couettes') s += miroir(`<ellipse cx="96" cy="215" rx="40" ry="62" fill="${ch}" ${T} transform="rotate(20 96 215)"/><circle cx="122" cy="168" r="14" fill="#f472b6" ${T5}/>`);
    if (E.humain === 'chignon') s += `<circle cx="256" cy="70" r="46" fill="${ch}" ${T}/><path d="M226,58 Q256,44 286,58" fill="none" stroke="${fonce(ch, 0.15)}" stroke-width="5" stroke-linecap="round"/>`;
    if (E.humain === 'chauve') s += miroir(`<path d="M118,236 Q100,170 140,130 Q150,170 168,186 Z" fill="${ch}" ${T5}/>`);
    if (o === 'humain') s += miroir(`<circle cx="118" cy="226" r="24" fill="${peau}" ${T}/><circle cx="120" cy="226" r="11" fill="${fonce(peau, 0.1)}"/>`);
    if (o === 'pointues') s += miroir(`<path d="M138,150 L128,42 L228,96 Z" fill="${o === 'pointues-peau' ? peau : oc}" ${T}/><path d="M150,128 L146,70 L200,100 Z" fill="${p.espece === 'renard' ? '#fff' : interieur}"/>`);
    if (o === 'pointues-peau') s += miroir(`<path d="M126,215 L40,150 L130,170 Z" fill="${peau}" ${T}/>`);
    if (o === 'longues') s += miroir(`<ellipse cx="196" cy="70" rx="34" ry="92" fill="${oc}" ${T} transform="rotate(-12 196 70)"/><ellipse cx="196" cy="78" rx="16" ry="64" fill="${interieur}" transform="rotate(-12 196 78)"/>`);
    if (o === 'rondes' || o === 'rondes-noires') s += miroir(`<circle cx="150" cy="105" r="44" fill="${o === 'rondes-noires' ? '#374151' : oc}" ${T}/><circle cx="150" cy="105" r="22" fill="${o === 'rondes-noires' ? '#4b5563' : clair(c, 0.45)}"/>`);
    if (o === 'souris') s += miroir(`<circle cx="130" cy="110" r="66" fill="${oc}" ${T}/><circle cx="130" cy="110" r="40" fill="${interieur}"/>`);
    if (o === 'tombantes') s += miroir(`<ellipse cx="122" cy="215" rx="40" ry="78" fill="${fonce(c, 0.2)}" ${T} transform="rotate(18 122 215)"/>`);
    if (o === 'cornes') s += miroir(`<path d="M180,110 Q150,40 200,55 Q190,80 215,100 Z" fill="#fde68a" ${T5}/>`);
    if (E.criniere) s += Array.from({ length: 16 }, (_, i) => { const an = (i / 16) * Math.PI * 2; return `<circle cx="${256 + Math.cos(an) * 150}" cy="${210 + Math.sin(an) * 132}" r="44" fill="${fonce(c, 0.3)}" ${T5}/>`; }).join('');
    if (E.laine) s += Array.from({ length: 12 }, (_, i) => { const an = (i / 12) * Math.PI * 2; return `<circle cx="${256 + Math.cos(an) * 138}" cy="${200 + Math.sin(an) * 118}" r="40" fill="${clair(c, 0.5)}" ${T5}/>`; }).join('');
    if (o === 'elephant') s += miroir(`<ellipse cx="108" cy="220" rx="74" ry="92" fill="${c}" ${T}/><ellipse cx="112" cy="222" rx="46" ry="62" fill="${clair('#f9a8d4', 0.2)}"/>`);
    if (o === 'girafe') s += miroir(`<path d="M212,104 L202,44" stroke="${CONTOUR}" stroke-width="24" stroke-linecap="round"/><path d="M212,104 L202,44" stroke="${c}" stroke-width="12" stroke-linecap="round"/><circle cx="202" cy="40" r="17" fill="${fonce(c, 0.35)}" ${T5}/><ellipse cx="118" cy="150" rx="40" ry="20" fill="${c}" ${T5} transform="rotate(-30 118 150)"/>`);
    if (o === 'singe') s += miroir(`<circle cx="112" cy="212" r="42" fill="${c}" ${T}/><circle cx="114" cy="212" r="24" fill="${clair(c, 0.55)}"/>`);
    if (o === 'cochon') s += miroir(`<path d="M150,140 L136,64 L214,104 Z" fill="${c}" ${T}/><path d="M156,124 L150,84 L196,108 Z" fill="${fonce(c, 0.12)}"/>`);
    if (o === 'vache') s += miroir(`<path d="M176,104 Q160,50 196,60 Q196,82 206,98 Z" fill="#fef3c7" ${T5}/><ellipse cx="104" cy="170" rx="46" ry="22" fill="${c}" ${T5} transform="rotate(-20 104 170)"/><ellipse cx="108" cy="170" rx="26" ry="11" fill="#f9a8d4" transform="rotate(-20 108 170)"/>`);
    if (o === 'houppe') s += `<path d="M236,92 Q226,46 254,58 Q260,30 280,58 Q300,48 290,94 Z" fill="${c}" ${T5}/>`;
    if (o === 'hibou') s += miroir(`<path d="M148,126 L118,46 L214,98 Z" fill="${fonce(c, 0.2)}" ${T}/>`);
    if (o === 'pics') s += `<path d="M206,94 L224,44 L246,88 Z M242,86 L262,32 L284,86 Z M280,88 L302,44 L318,98 Z" fill="${fonce(c, 0.2)}" ${T5}/>`;
    if (o === 'antennes') s += miroir(`<path d="M222,96 Q206,46 176,40" fill="none" ${T}/><circle cx="174" cy="38" r="15" fill="#2b1d16"/>`);
    if (o === 'antenne') s += `<path d="M256,92 L256,42" ${T}/><circle cx="256" cy="36" r="16" fill="#ef4444" ${T5}/><circle cx="251" cy="31" r="5" fill="#fff"/>`;
    if (o === 'grenouille') s += miroir(`<circle cx="186" cy="108" r="54" fill="url(#g-tete)" ${T}/>`);

    // --- Tête ---
    if (E.robot) s += `<rect x="118" y="88" width="276" height="228" rx="80" fill="url(#g-tete)" ${T}/><rect x="152" y="138" width="208" height="140" rx="50" fill="#1e293b" ${T5}/>`;
    else s += `<ellipse cx="256" cy="205" rx="140" ry="122" fill="url(#g-tete)" ${T}/>`;
    if (o === 'grenouille') s += miroir(`<path d="M150,128 A54,54 0 0 1 222,118" fill="none" ${T}/>`);
    // Reflet sur la tête
    s += `<ellipse cx="190" cy="140" rx="40" ry="20" fill="#fff" opacity=".35" transform="rotate(-25 190 140)"/>`;
    if (E.masque) s += `<path d="M256,300 Q150,300 150,220 Q150,150 215,160 Q256,175 297,160 Q362,150 362,220 Q362,300 256,300 Z" fill="#f8fafc"/>`;
    if (E.rayures && !a('bonnet_noel') && !a('diplome') && !a('couronne')) s += `<path d="M236,92 L240,120 M256,88 L256,122 M276,92 L272,120" stroke="${fonce(c, 0.25)}" stroke-width="9" stroke-linecap="round"/>`;
    if (E.humain === 'court') s += `<path d="M116,200 Q108,76 256,72 Q404,76 396,200 Q384,150 352,132 L340,158 L314,126 L290,154 L262,120 L236,152 L210,124 L190,156 L166,132 Q132,150 116,200 Z" fill="${ch}" ${T5}/>`;
    else if (E.humain === 'raie') s += `<path d="M116,196 Q110,74 256,72 Q402,74 396,196 Q380,140 330,128 Q250,124 200,150 Q150,160 116,196 Z" fill="${ch}" ${T5}/><path d="M210,92 Q230,112 200,150" fill="none" stroke="${clair(ch, 0.3)}" stroke-width="6" stroke-linecap="round"/>`;
    else if (E.humain === 'chauve') s += `<path d="M200,96 Q256,84 312,96" fill="none" stroke="${fonce(peau, 0.12)}" stroke-width="5" stroke-linecap="round"/>` + miroir(`<path d="M118,252 Q98,196 130,146 Q138,176 158,190 Q140,204 146,226 Q132,236 136,258 Z" fill="${ch}" ${T5}/>`);
    else if (E.humain === 'chignon') s += `<path d="M116,206 Q108,84 256,86 Q404,84 396,206 Q380,150 340,132 Q300,150 256,122 Q212,150 172,132 Q132,150 116,206 Z" fill="${ch}" ${T5}/>`;
    else if (E.humain) s += `<path d="M116,206 Q108,74 256,72 Q404,74 396,206 Q380,150 340,132 Q300,160 256,128 Q212,160 172,132 Q132,150 116,206 Z" fill="${ch}" ${T5}/>`;
    else if (E.peau) s += `<path d="M140,150 Q180,112 256,106 Q332,112 372,150 Q340,140 316,152 Q300,130 280,150 Q262,128 240,150 Q222,130 200,152 Q176,140 140,150 Z" fill="#a0522d" ${T5}/>`;
    if (E.tachesTete && !a('bonnet_noel') && !a('diplome')) s += `<circle cx="182" cy="140" r="22" fill="${E.tachesNoires ? '#374151' : fonce(c, 0.3)}" opacity=".75"/><circle cx="340" cy="160" r="16" fill="${E.tachesNoires ? '#374151' : fonce(c, 0.3)}" opacity=".75"/><circle cx="362" cy="222" r="10" fill="${E.tachesNoires ? '#374151' : fonce(c, 0.3)}" opacity=".75"/>`;
    if (E.visageSinge) s += `<path d="M256,312 Q150,312 150,240 Q150,150 212,152 Q244,152 256,176 Q268,152 300,152 Q362,150 362,240 Q362,312 256,312 Z" fill="${clair(c, 0.55)}"/>`;
    if (E.museauVache) s += `<ellipse cx="256" cy="272" rx="74" ry="44" fill="#f9a8d4" ${T5}/><ellipse cx="230" cy="266" rx="8" ry="11" fill="${CONTOUR}"/><ellipse cx="282" cy="266" rx="8" ry="11" fill="${CONTOUR}"/>`;
    if (E.yeuxHibou) s += miroir(`<circle cx="204" cy="218" r="46" fill="${clair(c, 0.6)}" ${T5}/>`);
    if (E.joues) s += miroir(`<path d="M128,230 Q170,300 256,300 L256,260 Q200,262 128,230 Z" fill="#fff"/>`);
    if (E.museau) s += `<ellipse cx="256" cy="262" rx="56" ry="40" fill="${clair(c, 0.6)}" ${T5}/>`;

    // --- Visage ---
    const yeuxY = o === 'grenouille' ? 110 : 218, yeuxX = o === 'grenouille' ? 70 : 52;
    if (E.panda) s += miroir(`<ellipse cx="${256 - yeuxX}" cy="${yeuxY}" rx="40" ry="48" fill="#374151" transform="rotate(25 ${256 - yeuxX} ${yeuxY})"/>`);
    if (E.robot) {
      s += miroir(`<ellipse cx="204" cy="200" rx="26" ry="30" fill="#22d3ee"/><circle cx="196" cy="190" r="9" fill="#fff"/>`);
      s += `<path d="M226,240 Q256,262 286,240" fill="none" stroke="#22d3ee" stroke-width="9" stroke-linecap="round"/>`;
      s += miroir(`<circle cx="118" cy="200" r="20" fill="${fonce(c, 0.2)}" ${T5}/>`);
    } else {
      const g = p.yeux === 'grands' ? 1.2 : 1;
      const etoile = (x, y, r) => `<path d="M${x},${y - r} L${x + r * 0.3},${y - r * 0.3} L${x + r},${y} L${x + r * 0.3},${y + r * 0.3} L${x},${y + r} L${x - r * 0.3},${y + r * 0.3} L${x - r},${y} L${x - r * 0.3},${y - r * 0.3} Z" fill="#fff"/>`;
      const oeil = (x, droit) => (p.yeux === 'heureux' || (p.yeux === 'clin' && droit))
        ? `<path d="M${x - 22},${yeuxY + 4} Q${x},${yeuxY - 18} ${x + 22},${yeuxY + 4}" fill="none" ${T}/>`
        : p.yeux === 'etoiles'
        ? (o === 'grenouille' ? `<circle cx="${x}" cy="${yeuxY}" r="32" fill="#fff" ${T5}/>` : '') + `<ellipse cx="${x}" cy="${yeuxY}" rx="25" ry="29" fill="url(#g-oeil)"/>${etoile(x - 6, yeuxY - 8, 12)}<circle cx="${x + 9}" cy="${yeuxY + 11}" r="4" fill="#fff"/>`
        : (o === 'grenouille' ? `<circle cx="${x}" cy="${yeuxY}" r="32" fill="#fff" ${T5}/>` : '') +
          `<ellipse cx="${x}" cy="${yeuxY}" rx="${25 * g}" ry="${29 * g}" fill="url(#g-oeil)"/><circle cx="${x - 8 * g}" cy="${yeuxY - 10 * g}" r="${10 * g}" fill="#fff"/><circle cx="${x + 9 * g}" cy="${yeuxY + 10 * g}" r="4.5" fill="#fff"/>`
      s += oeil(256 - yeuxX, false) + oeil(256 + yeuxX, true);
      s += miroir(`<ellipse cx="166" cy="262" rx="24" ry="14" fill="${p.joues || '#fb7185'}" opacity=".5"/>`);
    }
    // Nez
    if (E.groin) s += `<ellipse cx="256" cy="262" rx="38" ry="27" fill="${fonce(c, 0.12)}" ${T5}/><ellipse cx="243" cy="262" rx="7" ry="10" fill="${fonce(c, 0.45)}"/><ellipse cx="269" cy="262" rx="7" ry="10" fill="${fonce(c, 0.45)}"/>`;
    if (E.nez === 'rose') s += `<path d="M246,246 L266,246 L256,258 Z" fill="#f472b6" stroke="${CONTOUR}" stroke-width="4" stroke-linejoin="round"/>`;
    if (E.nez === 'noir') s += `<ellipse cx="256" cy="248" rx="16" ry="11" fill="#2b1d16"/><ellipse cx="251" cy="245" rx="5" ry="3" fill="#fff" opacity=".7"/>`;
    if (E.nez === 'peau') s += `<ellipse cx="256" cy="250" rx="9" ry="7" fill="#f4a582"/>`;
    if (E.nez === 'narines') s += `<circle cx="246" cy="245" r="4" fill="${CONTOUR}"/><circle cx="266" cy="245" r="4" fill="${CONTOUR}"/>`;
    if (E.nez === 'bec') s += `<path d="M232,240 Q256,225 280,240 Q256,272 232,240 Z" fill="#fb923c" ${T5}/>`;
    // Bouche
    const by = E.groin ? 300 : E.museauVache ? 286 : E.museau ? 272 : 268;
    const bouche = p.bouche !== undefined ? p.bouche : E.bouche;
    if (bouche === 'w') s += `<path d="M234,${by - 4} Q245,${by + 8} 256,${by - 4} Q267,${by + 8} 278,${by - 4}" fill="none" ${T5}/>`;
    if (bouche === 'sourire') s += `<path d="M238,${by} Q256,${by + 16} 274,${by}" fill="none" ${T5}/>`;
    if (bouche === 'ouverte' || bouche === 'langue') s += `<path d="M236,${by - 2} Q256,${by + 34} 276,${by - 2} Z" fill="#9f1239" ${T5}/><ellipse cx="256" cy="${by + 16}" rx="11" ry="7" fill="#fb7185"/>`;
    if (bouche === 'grande') s += `<path d="M196,250 Q256,300 316,250" fill="none" ${T}/>`;
    if (p.moustache) s += `<path d="M256,262 Q236,250 214,262 Q222,280 256,268 Q290,280 298,262 Q276,250 256,262 Z" fill="${CHEVEUX[p.cheveux] || '#f1f5f9'}" ${T5}/>`;
    if (E.vieux) s += miroir(`<path d="M168,186 Q176,180 186,184" fill="none" stroke="${fonce(peau, 0.25)}" stroke-width="4" stroke-linecap="round"/>`);
    if (E.moustaches) s += miroir(`<path d="M196,258 L140,248 M196,270 L142,276" stroke="${CONTOUR}" stroke-width="4" stroke-linecap="round"/>`);

    if (E.trompe) s += `<path d="M256,236 Q252,300 296,318" fill="none" stroke="${CONTOUR}" stroke-width="52" stroke-linecap="round"/><path d="M256,236 Q252,300 296,318" fill="none" stroke="${c}" stroke-width="38" stroke-linecap="round"/><path d="M238,270 L272,268 M242,292 L274,284" stroke="${fonce(c, 0.25)}" stroke-width="5" stroke-linecap="round"/><path d="M220,300 Q232,312 244,302" fill="none" ${T5}/>`;
    if (E.licorne && !a('bonnet_noel') && !a('diplome') && !a('couronne')) s += `<circle cx="196" cy="96" r="30" fill="#f9a8d4" ${T5}/><circle cx="160" cy="124" r="26" fill="#a78bfa" ${T5}/><circle cx="140" cy="164" r="22" fill="#93c5fd" ${T5}/><path d="M256,6 L232,98 L280,98 Z" fill="url(#g-or)" ${T5}/><path d="M246,40 L266,48 M240,64 L272,74" stroke="${CONTOUR}" stroke-width="4" stroke-linecap="round"/>`;

    // --- Lunettes ---
    if (a('lunettes')) s += miroir(`<circle cx="${256 - yeuxX}" cy="${yeuxY}" r="38" fill="#fff" fill-opacity=".15" stroke="#7c3aed" stroke-width="8"/>`) + `<path d="M${256 - yeuxX + 38},${yeuxY} Q256,${yeuxY - 12} ${256 + yeuxX - 38},${yeuxY}" fill="none" stroke="#7c3aed" stroke-width="8"/>`;

    // --- Chapeaux --- (la grenouille a les yeux sur le dessus : le chapeau monte un peu)
    const debutChapeau = s.length;
    if (a('bonnet_noel')) s += `<path d="M138,138 C150,40 330,10 400,92 L372,140 Z" fill="url(#g-bonnet)" ${T}/><path d="M190,80 Q240,50 300,52" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".45"/><rect x="122" y="118" width="268" height="44" rx="22" fill="#f8fafc" ${T}/><circle cx="404" cy="94" r="28" fill="#f8fafc" ${T}/><circle cx="396" cy="86" r="8" fill="#fff"/>`;
    if (a('diplome')) s += `<path d="M190,88 L190,128 Q256,150 322,128 L322,88 Z" fill="#312e81" ${T}/><polygon points="256,40 392,82 256,124 120,82" fill="#4338ca" ${T}/><path d="M256,82 L370,100 L370,150" fill="none" stroke="#facc15" stroke-width="6" stroke-linecap="round"/><rect x="358" y="148" width="24" height="30" rx="6" fill="#facc15" ${T5}/>`;
    if (a('couronne')) s += `<path d="M176,110 L168,40 L214,78 L256,28 L298,78 L344,40 L336,110 Z" fill="url(#g-or)" ${T}/><circle cx="256" cy="86" r="12" fill="#ef4444" ${T5}/><circle cx="208" cy="96" r="8" fill="#3b82f6"/><circle cx="304" cy="96" r="8" fill="#22c55e"/>`;

    if (o === 'grenouille') s = s.slice(0, debutChapeau) + `<g transform="translate(0 -48)">${s.slice(debutChapeau)}</g>`;

    const tete = E.peau ? peau : E.panda ? '#f8fafc' : (E.masque ? c : c);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
<defs>
  <radialGradient id="g-tete" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="${clair(tete, 0.45)}"/><stop offset=".55" stop-color="${tete}"/><stop offset="1" stop-color="${fonce(tete, 0.18)}"/></radialGradient>
  <radialGradient id="g-corps" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="${clair(corpsCouleur, 0.4)}"/><stop offset=".6" stop-color="${corpsCouleur}"/><stop offset="1" stop-color="${fonce(corpsCouleur, 0.2)}"/></radialGradient>
  <radialGradient id="g-oeil" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#6b4a33"/><stop offset=".6" stop-color="#2b1d16"/><stop offset="1" stop-color="#150e0a"/></radialGradient>
  <linearGradient id="g-bonnet" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f87171"/><stop offset="1" stop-color="#b91c1c"/></linearGradient>
  <linearGradient id="g-cadeau" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f87171"/><stop offset="1" stop-color="#dc2626"/></linearGradient>
  <linearGradient id="g-or" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fde68a"/><stop offset="1" stop-color="#f59e0b"/></linearGradient>
  <filter id="autocollant" x="-20%" y="-20%" width="140%" height="140%">
    <feMorphology in="SourceAlpha" operator="dilate" radius="11" result="gros"/>
    <feFlood flood-color="#ffffff"/><feComposite in2="gros" operator="in" result="blanc"/>
    <feGaussianBlur in="gros" stdDeviation="5" result="flou"/><feOffset in="flou" dy="4" result="ombre1"/>
    <feFlood flood-color="#000" flood-opacity=".22"/><feComposite in2="ombre1" operator="in" result="ombre"/>
    <feMerge><feMergeNode in="ombre"/><feMergeNode in="blanc"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
</defs>
<g filter="url(#autocollant)" transform="translate(26 30) scale(.9) rotate(${p.penche || 0} 256 300)">${s}</g>${decor(p.deco)}
</svg>`;
  }

  // Petites décorations autour du personnage
  function decor(type) {
    const places = [[60, 90], [450, 70], [40, 300], [470, 260], [80, 470], [445, 455]];
    if (type === 'etincelles') return places.map(([x, y], i) => i % 2 ? '' : `<path d="M${x},${y - 22} Q${x + 3},${y - 3} ${x + 22},${y} Q${x + 3},${y + 3} ${x},${y + 22} Q${x - 3},${y + 3} ${x - 22},${y} Q${x - 3},${y - 3} ${x},${y - 22} Z" fill="#facc15" stroke="#fff" stroke-width="3"/>`).join('');
    if (type === 'coeurs') return places.map(([x, y], i) => i % 2 ? `<path d="M${x},${y + 14} C${x - 22},${y} ${x - 16},${y - 16} ${x - 6},${y - 14} C${x - 2},${y - 13} ${x},${y - 9} ${x},${y - 6} C${x},${y - 9} ${x + 2},${y - 13} ${x + 6},${y - 14} C${x + 16},${y - 16} ${x + 22},${y} ${x},${y + 14} Z" fill="#fb7185" stroke="#fff" stroke-width="3"/>` : '').join('');
    if (type === 'etoiles') return places.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#fde68a" stroke="#fff" stroke-width="2"/>`).join('');
    return '';
  }

  // Tout en un : phrase -> personnage dessiné
  // Elle ne refait jamais 2 fois exactement le même dessin
  const dejaFaits = new Set(); // rien n'est enregistré : juste pour ne pas refaire 2 fois le même pendant que la page est ouverte
  const signature = (p) => [p.espece, p.especePerso ? p.especePerso.mot : '', p.couleur, p.accessoires.slice().sort().join('+'), p.yeux, p.bouche, p.teinte, p.motif, p.bras, p.penche, p.deco, p.joues, p.peauTon, p.cheveux, p.moustache].join('|');

  function creer(phrase) {
    let p = inventer(phrase);
    for (let essai = 0; essai < 50 && dejaFaits.has(signature(p)); essai++) p = inventer(phrase);
    dejaFaits.add(signature(p));
    return { ...p, description: decrire(p), svg: dessiner(p) };
  }

  // Invente une phrase au hasard (« une souris grise avec une couronne »), selon tes goûts
  function phraseAuHasard() {
    const gouts = lireGouts();
    const espece = choisir(Object.keys(ESPECES), gouts);
    const E = ESPECES[espece];
    const couleur = choisir(E.couleurs, gouts);
    const fem = E.fem;
    let acc = [];
    const n = Math.random() < 0.3 ? 1 : 2;
    for (let i = 0; i < n; i++) {
      const groupe = i === 0 ? CHAPEAUX : [...TENUS, ...AUTRES];
      const a = choisir(groupe, gouts);
      if (!acc.includes(a)) acc.push(a);
    }
    const accTexte = acc.map((a) => NOMS_ACCESSOIRES[a]);
    if (E.humain) return `${fem ? 'une' : 'un'} ${E.mot} habillé${fem ? 'e' : ''} en ${couleur} avec ${accTexte.join(' et ')}`;
    return `${fem ? 'une' : 'un'} ${E.mot || espece} ${fem ? (FEMININ[couleur] || couleur) : couleur} avec ${accTexte.join(' et ')}`;
  }

  const Dessinateur = { creer, inventer, dessiner, decrire, comprendre, aimer, lireGouts, phraseAuHasard, ESPECES };
  root.Dessinateur = Dessinateur;
  if (typeof module !== 'undefined' && module.exports) module.exports = Dessinateur;
})(typeof window !== 'undefined' ? window : globalThis);
