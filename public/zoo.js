// Mon zoo : on achete des animaux avec ses etoiles. Plus on a d'animaux, plus le zoo grandit
// (nouveaux decors, plus de visiteurs) et chaque jour les visiteurs donnent des etoiles.
(function () {
  // [emoji, nom, prix, enclos, cri]
  const ANIMAUX = [
    ['🐔', 'Poule', 20, 0, 'Cot cot !'], ['🐷', 'Cochon', 25, 0, 'Groin groin !'], ['🐮', 'Vache', 30, 0, 'Meuh !'], ['🐑', 'Mouton', 25, 0, 'Bêêê !'],
    ['🐴', 'Cheval', 40, 0, 'Hiii !'], ['🐐', 'Chèvre', 25, 0, 'Mêêê !'], ['🦆', 'Canard', 20, 0, 'Coin coin !'], ['🐰', 'Lapin', 20, 0, '*grignote une carotte*'],
    ['🦊', 'Renard', 45, 1, 'Wouhou !'], ['🦌', 'Cerf', 50, 1, 'Brâme !'], ['🦔', 'Hérisson', 35, 1, 'Pfff pfff !'], ['🐿️', 'Écureuil', 30, 1, 'Couic !'],
    ['🦉', 'Hibou', 40, 1, 'Hou hou !'], ['🐻', 'Ours', 70, 1, 'Grrrr !'], ['🦡', 'Blaireau', 40, 1, '*creuse un trou*'],
    ['🦁', 'Lion', 100, 2, 'ROAAAR !'], ['🐘', 'Éléphant', 110, 2, 'Pouuuuu !'], ['🦒', 'Girafe', 90, 2, '*mange une feuille tout en haut*'], ['🦓', 'Zèbre', 70, 2, 'Hiii !'],
    ['🦏', 'Rhinocéros', 100, 2, 'Grouf !'], ['🦛', 'Hippopotame', 90, 2, '*fait des bulles*'], ['🐆', 'Guépard', 90, 2, '*court très vite*'],
    ['🐒', 'Singe', 60, 3, 'Ouh ouh ah ah !'], ['🦍', 'Gorille', 100, 3, '*tape sur sa poitrine*'], ['🦜', 'Perroquet', 50, 3, 'Bonjour ! Bonjour !'], ['🐍', 'Serpent', 60, 3, 'Ssssss !'],
    ['🐊', 'Crocodile', 90, 3, 'Clac clac !'], ['🦥', 'Paresseux', 70, 3, 'Zzzz...'], ['🐸', 'Grenouille', 30, 3, 'Croâ !'],
    ['🐧', 'Manchot', 60, 4, '*glisse sur le ventre*'], ['🐻‍❄️', 'Ours polaire', 110, 4, 'Grrr (il fait froid) !'], ['🦭', 'Phoque', 70, 4, 'Ow ow !'], ['🦦', 'Loutre', 60, 4, '*joue avec un caillou*'],
    ['🐬', 'Dauphin', 90, 5, 'Kikiki !'], ['🐳', 'Baleine', 150, 5, '*fait un jet d\'eau*'], ['🐙', 'Pieuvre', 70, 5, '*fait de l\'encre*'], ['🦈', 'Requin', 120, 5, '*montre ses dents*'],
    ['🐢', 'Tortue', 50, 5, '...'], ['🦀', 'Crabe', 35, 5, 'Clic clic !'],
    ['🦄', 'Licorne', 250, 6, '✨ Magie ! ✨'], ['🐉', 'Dragon', 300, 6, '🔥 FFFFFF !'], ['🦖', 'T-Rex', 250, 6, 'RRRAAAAH !'], ['🦕', 'Diplodocus', 200, 6, '*mange un arbre entier*'],
  ];
  const ENCLOS = [
    ['🚜 La ferme', '#d7ffb8', '#b6e88f'], ['🌲 La forêt', '#c8e6c9', '#8fc993'], ['🌾 La savane', '#ffe9a8', '#f2d27a'], ['🌴 La jungle', '#b9f0c4', '#6fcf88'],
    ['❄️ La banquise', '#e3f4ff', '#bfe3fb'], ['🌊 L\'aquarium', '#bfe6ff', '#7cc8f5'], ['✨ Le coin magique', '#eadcff', '#c9b0ff'],
  ];
  // Les niveaux du zoo : nombre d'animaux a avoir, nom, decor gagne
  const NIVEAUX = [
    [0, 'Terrain vide', ''], [1, 'Petit enclos', '🌷'], [4, 'Mini zoo', '🌳'], [8, 'Zoo du quartier', '🍦'], [13, 'Beau zoo', '⛲'],
    [19, 'Grand zoo', '🎠'], [26, 'Zoo géant', '🚂'], [34, 'Zoo fabuleux', '🎡'], [ANIMAUX.length, 'Zoo légendaire', '🏰'],
  ];
  const box = document.getElementById('coursLangues');
  if (!box) return;
  const B = () => document.getElementById('clBox');
  const P = () => window.ProfAide;
  const connecte = () => { try { return Boolean(P() && P().compte); } catch (e) { return false; } };
  const propre = (l) => [...new Set((Array.isArray(l) ? l : []).map(Number).filter((n) => Number.isInteger(n) && n >= 0 && n < ANIMAUX.length))].sort((a, b) => a - b);
  let mes = []; try { mes = propre(JSON.parse(localStorage.getItem('monZoo') || '[]')); } catch (e) {}
  const garder = () => { try { localStorage.setItem('monZoo', JSON.stringify(mes)); } catch (e) {} };
  const niveau = () => { let n = 0; NIVEAUX.forEach((x, i) => { if (mes.length >= x[0]) n = i; }); return n; };
  const aujourdhui = () => new Date().toISOString().slice(0, 10);
  const billets = () => (mes.length ? Math.min(40, 2 + mes.length) : 0);
  let filtre = -1;
  // L'animal du createur du site (rien que pour l'admin)
  const estAdmin = () => { try { return Boolean(P() && P().estAdmin); } catch (e) { return false; } };
  const LEMURIEN = '<button class="zo-ani zo-roi" data-roi="1" title="Lémurien royal" style="animation-delay:.2s"><img src="zoo/lemurien-royal.webp" alt="" width="62" height="62" style="object-fit:contain;display:block" draggable="false"></button>';
  // Les dessins (faits avec ChatGPT) : zoo/animal-N.webp, et les decors dans icones/tr-N.webp
  const dessin = (i, t) => '<img src="zoo/animal-' + (i + 1) + '.webp" alt="" width="' + t + '" height="' + t + '" style="object-fit:contain;display:block" draggable="false">';
  const DECO_IMG = { '🌷': 16, '🌳': 17, '🍦': 18, '⛲': 19, '🎠': 20, '🚂': 21, '🎡': 22, '🏰': 13 };
  const decoImg = (e) => (DECO_IMG[e] ? '<img src="icones/tr-' + DECO_IMG[e] + '.webp" alt="' + e + '" width="40" height="40" style="object-fit:contain">' : e);
  // Les prix sont multiplies par 3
  const PRIX_FOIS = 3; const cout = (p) => p * PRIX_FOIS;
  // Ces animaux ne s'achetent pas : on les gagne en reussissant une quete
  const lire = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || 'null') || d; } catch (e) { return d; } };
  const somme = (o) => Object.values(o || {}).reduce((a, b) => a + (Number(b) || 0), 0);
  const QUETES = {
    39: ['Réussis 10 leçons', () => [somme(lire('coursMatieresProgres', {})), 10]],
    40: ['Bats l\'ordinateur aux échecs en difficile', () => [lire('echecsVictoires', {}).difficile || 0, 1]],
    41: ['Fais une série de 7 jours 🔥', () => { const s = lire('serieJours', {}); return [Math.max(s.n || 0, s.record || 0), 7]; }],
    42: ['Réussis 5 leçons de langue', () => [somme(lire('coursLanguesProgres', {})), 5]],
    34: ['Aie 25 animaux dans ton zoo', () => [mes.length, 25]],
  };

  function dessiner(msg) {
    const nv = niveau(), suivant = NIVEAUX[nv + 1];
    const deco = NIVEAUX.slice(1, nv + 1).map((x) => decoImg(x[2])).join(' ');
    let dejaPaye = false; try { dejaPaye = localStorage.getItem('zooBillets') === aujourdhui(); } catch (e) {}
    let h = `<div class="cl-top"><h2>🦁 Mon zoo</h2><button class="cl-close" data-x="1">✖</button></div>` +
      `<div class="zo-tete"><div class="zo-nom">${NIVEAUX[nv][1]}</div><div>🐾 ${mes.length} / ${ANIMAUX.length} animaux · 👨‍👩‍👧 ${mes.length * 7} visiteurs par jour</div>` +
      (suivant ? `<div class="zo-barre"><span style="width:${Math.round(((mes.length - NIVEAUX[nv][0]) / (suivant[0] - NIVEAUX[nv][0])) * 100)}%"></span></div><small>Encore ${suivant[0] - mes.length} animal(aux) pour devenir « ${suivant[1]} » et gagner ${decoImg(suivant[2])}</small>` : '<small>🏆 Tu as TOUS les animaux, bravo !</small>') +
      (deco ? `<div class="zo-deco">${deco}</div>` : '') + '</div>' +
      (msg ? `<div class="cl-msg ${msg[0] === '❌' ? 'ko' : 'ok'}">${msg}</div>` : '') +
      (mes.length ? `<button class="cl-go ${dejaPaye ? 'gris' : ''}" id="zoBillets">${dejaPaye ? '🎟️ Billets déjà ramassés aujourd\'hui. Reviens demain !' : '🎟️ Ramasser les billets des visiteurs : +' + billets() + ' ⭐'}</button>` : '<div class="cl-info">Ton zoo est vide ! Achète ton premier animal plus bas 👇</div>');
    // les enclos
    h += '<div class="zo-enclos">';
    ENCLOS.forEach(([nom, c1, c2], e) => {
      const ici = mes.filter((i) => ANIMAUX[i][3] === e);
      const roi = e === 6 && estAdmin();
      h += `<div class="zo-zone" style="background:linear-gradient(${c1},${c2})"><b>${nom}</b><div class="zo-sol">` + (roi ? LEMURIEN : '') +
        (ici.length ? ici.map((i, k) => `<button class="zo-ani" data-a="${i}" title="${ANIMAUX[i][1]}" style="animation-delay:${(k % 5) * 0.3}s">${dessin(i, 46)}</button>`).join('') : (roi ? '' : '<span class="zo-vide">🔒 vide</span>')) +
        '</div></div>';
    });
    h += '</div>';
    // la boutique d'animaux
    h += '<h3 style="margin:18px 0 8px">🛒 Acheter des animaux</h3><div class="zo-filtres">' +
      [['Tous', -1], ...ENCLOS.map((x, i) => [x[0].split(' ')[0], i])].map(([t, i]) => `<button class="zo-f ${filtre === i ? 'on' : ''}" data-f="${i}">${t}</button>`).join('') + '</div><div class="zo-shop">';
    if (estAdmin() && (filtre < 0 || filtre === 6)) h += '<button class="zo-item a zo-roi-item"><span class="zo-em"><img src="zoo/lemurien-royal.webp" alt="" width="56" height="56" style="object-fit:contain"></span><span>Lémurien royal</span><span class="zo-p">👑 Rien que pour toi</span></button>';
    ANIMAUX.forEach(([em, nom, prix, e], i) => {
      if (filtre >= 0 && e !== filtre) return;
      const a = mes.includes(i);
      const q = QUETES[i]; let bas;
      if (a) bas = '✅ À toi';
      else if (q) { const [v, max] = q[1](); bas = v >= max ? '🎁 Récupérer !' : '🎯 ' + Math.min(v, max) + '/' + max; }
      else bas = cout(prix) + ' ⭐';
      h += `<button class="zo-item ${a ? 'a' : ''} ${q && !a ? 'quete' : ''}" data-b="${i}" title="${q && !a ? q[0] : ''}"><span class="zo-em">${dessin(i, 56)}</span><span>${nom}</span>${q && !a ? '<small class="zo-q">' + q[0] + '</small>' : ''}<span class="zo-p">${bas}</span></button>`;
    });
    h += '</div>' + (connecte() ? '' : '<div class="cl-info">👤 Connecte-toi pour garder ton zoo sur tous tes appareils.</div>');
    B().innerHTML = h;
    B().querySelector('[data-x]').onclick = () => { box.style.display = 'none'; };
    B().querySelectorAll('.zo-ani').forEach((b) => (b.onclick = () => {
      const [em, nom, , , cri] = b.dataset.roi ? ['👑', 'Lémurien royal', 0, 6, 'Je suis le roi de ce zoo !'] : ANIMAUX[Number(b.dataset.a)];
      b.classList.remove('saute'); void b.offsetWidth; b.classList.add('saute');
      const bulle = document.createElement('span'); bulle.className = 'zo-bulle'; bulle.textContent = nom + ' : ' + cri;
      b.appendChild(bulle); setTimeout(() => bulle.remove(), 1800);
      try { const u = new SpeechSynthesisUtterance(cri.replace(/[*✨🔥]/g, '')); u.lang = 'fr-FR'; u.rate = 1.1; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {}
    }));
    B().querySelectorAll('.zo-f').forEach((b) => (b.onclick = () => { filtre = Number(b.dataset.f); dessiner(); }));
    B().querySelectorAll('.zo-item:not(.a)').forEach((b) => (b.onclick = async () => {
      const i = Number(b.dataset.b); const [em, nom, prix] = ANIMAUX[i];
      const q = QUETES[i];
      if (q) { const [v, max] = q[1](); if (v < max) return dessiner('🎯 ' + nom + ' ne s\'achète pas : pour l\'avoir, ' + q[0].charAt(0).toLowerCase() + q[0].slice(1) + ' (' + Math.min(v, max) + '/' + max + ').'); }
      else if (!(P() && P().spendStars(cout(prix)))) return dessiner('❌ Il te faut ' + cout(prix) + ' ⭐ pour le ' + nom + '. Fais une leçon ou un quiz pour en gagner !');
      const avant = niveau();
      mes = propre([...mes, i]); garder(); envoyer();
      const apres = niveau();
      dessiner(apres > avant ? `🎉 ${em} ${nom} arrive dans ton zoo ! Ton zoo devient « ${NIVEAUX[apres][1]} » et gagne ${decoImg(NIVEAUX[apres][2])} !` : `✅ ${em} ${nom} arrive dans ton zoo !`);
    }));
    const bb = document.getElementById('zoBillets');
    if (bb) bb.onclick = () => {
      let deja = false; try { deja = localStorage.getItem('zooBillets') === aujourdhui(); } catch (e) {}
      if (deja) return;
      try { localStorage.setItem('zooBillets', aujourdhui()); } catch (e) {}
      if (P()) P().addStars(billets());
      dessiner('🎟️ Les visiteurs ont payé leurs billets : +' + billets() + ' ⭐ !');
    };
  }
  async function envoyer() {
    if (!connecte()) return;
    try { await P().adminPost('/api/account/zoo', { zoo: mes }); } catch (e) {}
  }
  async function ouvrir() {
    box.style.display = 'block';
    B().innerHTML = '<p style="text-align:center;padding:40px">🦁 On ouvre les portes du zoo…</p>';
    if (connecte()) {
      try { const r = await P().adminPost('/api/account/zoo', {}); if (r.ok) { const avant = mes.length; mes = propre([...mes, ...(r.data.zoo || [])]); garder(); if (mes.length !== (r.data.zoo || []).length) envoyer(); void avant; } } catch (e) {}
    }
    dessiner();
  }
  window.ouvrirZoo = ouvrir;
  window.Zoo = { ANIMAUX, NIVEAUX };

  const css = document.createElement('style');
  css.textContent = `#coursLangues .zo-tete{background:linear-gradient(#fff6d6,#ffe9a8);border:3px solid #f2d27a;border-radius:20px;padding:12px;text-align:center;margin:8px 0}
#coursLangues .zo-nom{font-size:22px;font-weight:900;color:#7a4f00}
#coursLangues .zo-barre{height:12px;background:#fff;border-radius:8px;margin:8px 0 4px;overflow:hidden}#coursLangues .zo-barre span{display:block;height:100%;background:#58cc02;border-radius:8px}
#coursLangues .zo-deco{font-size:26px;margin-top:6px;display:flex;flex-wrap:wrap;justify-content:center;gap:4px}
#coursLangues .cl-go.gris{background:#c9ced8;box-shadow:0 4px 0 #a3a9b5;cursor:default}
#coursLangues .zo-enclos{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin-top:12px}
#coursLangues .zo-zone{border-radius:18px;padding:8px;border:3px solid rgba(0,0,0,.08);min-height:110px}
#coursLangues .zo-zone b{font-size:13px}
#coursLangues .zo-sol{display:flex;flex-wrap:wrap;gap:2px;margin-top:6px;justify-content:center}
#coursLangues .zo-ani{position:relative;font-size:32px;background:none;border:0;cursor:pointer;animation:zoBouge 2.4s ease-in-out infinite;padding:0 2px;line-height:1.1}
#coursLangues .zo-ani.saute{animation:zoSaute .6s}
#coursLangues .zo-bulle{position:absolute;bottom:105%;left:50%;transform:translateX(-50%);background:#fff;border:2px solid #333;border-radius:12px;padding:3px 8px;font-size:12px;white-space:nowrap;z-index:5;font-weight:bold}
#coursLangues .zo-vide{opacity:.5;font-size:13px;padding:20px 0}
#coursLangues .zo-filtres{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}
#coursLangues .zo-f{border:2px solid #d5dbea;background:#fff;border-radius:12px;padding:4px 10px;cursor:pointer;font-size:16px}#coursLangues .zo-f.on{border-color:#58cc02;background:#d7ffb8}
#coursLangues .zo-shop{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px}
#coursLangues .zo-item{display:flex;flex-direction:column;align-items:center;gap:2px;border:3px solid #d5dbea;border-radius:16px;background:#fff;padding:6px;cursor:pointer;font-size:12px;box-shadow:0 4px 0 #d5dbea}
#coursLangues .zo-item.a{background:#f0fff0;border-color:#b6e88f;box-shadow:none;cursor:default}
#coursLangues .zo-em{font-size:34px;line-height:0}#coursLangues .zo-roi img{filter:drop-shadow(0 0 6px #9b4dff)}#coursLangues .zo-roi-item{border-color:#9b4dff!important;background:linear-gradient(#f3eaff,#e6d6ff)!important}#coursLangues .zo-item.quete{border-color:#ffc800;background:#fffbea}#coursLangues .zo-q{font-size:10px;color:#7a5a00;text-align:center;line-height:1.1}#coursLangues .zo-p{font-weight:bold;color:#a26b00}
@keyframes zoBouge{0%,100%{transform:translateX(0)}25%{transform:translateX(-3px) rotate(-4deg)}75%{transform:translateX(3px) rotate(4deg)}}
@keyframes zoSaute{0%,100%{transform:translateY(0)}40%{transform:translateY(-18px) scale(1.2)}}`;
  document.head.appendChild(css);

  const apres = document.getElementById('openVisageBtn') || document.getElementById('openBoutiqueBtn') || document.getElementById('openGamesBtn');
  if (apres && !document.getElementById('openZooBtn')) {
    const b = document.createElement('button');
    b.id = 'openZooBtn'; b.className = 'extra-btn'; b.textContent = '🦁 Mon zoo';
    b.onclick = ouvrir;
    apres.parentNode.insertBefore(b, apres.nextSibling);
  }
})();
