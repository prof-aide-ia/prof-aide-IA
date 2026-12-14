// Page du prototype : demande la leçon, l'affiche joliment et dessine la carte mentale.
(function () {
  const $ = (id) => document.getElementById(id);
  const COULEURS = ['#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899'];
  const echap = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ---------- Demander la leçon ----------
  const MESSAGES = ['🎓 Le prof choisit quoi mettre dans la leçon…', '✍️ L\'IA écrit la leçon au propre…', '🎨 Elle met de jolies couleurs…', '🧠 Elle dessine la carte mentale…', '⏳ Encore un petit peu…'];
  let minuteur = null;

  $('formulaire').addEventListener('submit', async (e) => {
    e.preventDefault();
    const sujet = $('sujet').value.trim();
    if (!sujet) return;
    $('bouton').disabled = true;
    $('erreur').style.display = 'none';
    $('resultat').style.display = 'none';
    $('attente').style.display = 'block';
    let i = 0;
    $('message-attente').textContent = MESSAGES[0];
    minuteur = setInterval(() => { i = Math.min(i + 1, MESSAGES.length - 1); $('message-attente').textContent = MESSAGES[i]; }, 6000);
    try {
      const r = await AccesAdmin.post('/api/admin/ia/lecon', { sujet, classe: $('classe').value });
      const data = await r.json();
      if (!r.ok) throw new Error(data.erreur || 'Erreur');
      afficher(data);
    } catch (err) {
      $('erreur').textContent = '😕 ' + err.message;
      $('erreur').style.display = 'block';
    } finally {
      clearInterval(minuteur);
      $('attente').style.display = 'none';
      $('bouton').disabled = false;
    }
  });

  // ---------- Onglets ----------
  document.querySelectorAll('.onglets button').forEach((b) => b.addEventListener('click', () => montrer(b.dataset.page)));
  function montrer(page) {
    document.querySelectorAll('.onglets button').forEach((b) => b.classList.toggle('actif', b.dataset.page === page));
    $('page-lecon').style.display = page === 'lecon' ? 'block' : 'none';
    $('page-carte').style.display = page === 'carte' ? 'block' : 'none';
  }

  // ---------- La leçon ----------
  function afficher(l) {
    const toto = l.toto && l.toto.connait
      ? `<div class="toto">🎓 <b>Le prof a choisi le contenu</b> : ${l.toto.notions.map(echap).join(', ')}</div>`
      : '<div class="toto pas-toto">🎓 Le prof ne connaissait pas encore ce sujet : l\'IA a fait la leçon seule.</div>';
    $('page-lecon').innerHTML = `
      ${toto}
      <h2>${l.titre.includes(l.carte.emoji) ? '' : echap(l.carte.emoji) + ' '}${echap(l.titre)}</h2>
      <p class="intro">${echap(l.introduction)}</p>
      ${l.parties.map((p, i) => `
        <section class="partie" style="--c:${COULEURS[i % COULEURS.length]}">
          <h3><span class="num">${i + 1}</span> ${echap(p.emoji)} ${echap(p.titre)} ${p.de_toto ? '<span class="badge">🎓 Le prof</span>' : ''}</h3>
          <p>${echap(p.texte)}</p>
          <p class="exemple">💡 <b>Exemple :</b> ${echap(p.exemple)}</p>
        </section>`).join('')}
      <div class="retenir">
        <h3>⭐ À retenir</h3>
        <ul>${l.a_retenir.map((x) => `<li>${echap(x)}</li>`).join('')}</ul>
      </div>`;
    $('carte').innerHTML = dessinerCarte(l.carte);
    $('resultat').style.display = 'block';
    montrer('lecon');
  }

  // ---------- La carte mentale (dessin SVG) ----------
  // Coupe un texte en lignes d'environ `max` lettres
  function lignes(texte, max) {
    const mots = String(texte).split(/\s+/);
    const res = [];
    let ligne = '';
    for (const m of mots) {
      if (ligne && (ligne + ' ' + m).length > max) { res.push(ligne); ligne = m; } else ligne = ligne ? ligne + ' ' + m : m;
    }
    if (ligne) res.push(ligne);
    return res;
  }
  // Une bulle de texte (rectangle arrondi + texte centré)
  function bulle(x, y, texte, { max, taille, fond, bord, couleurTexte, gras, arrondi, epaisseur = 3 }) {
    const ls = lignes(texte, max);
    const larg = Math.max(...ls.map((s) => [...s].length)) * taille * 0.56 + taille * 1.6;
    const haut = ls.length * taille * 1.25 + taille * 0.9;
    const textes = ls.map((s, i) => `<text x="${x}" y="${y + (i - (ls.length - 1) / 2) * taille * 1.25}" font-size="${taille}" fill="${couleurTexte}" font-weight="${gras ? 700 : 500}" text-anchor="middle" dominant-baseline="central">${echap(s)}</text>`).join('');
    return `<rect x="${x - larg / 2}" y="${y - haut / 2}" width="${larg}" height="${haut}" rx="${arrondi}" fill="${fond}" stroke="${bord}" stroke-width="${epaisseur}"/>${textes}`;
  }

  function dessinerCarte(carte) {
    const W = 1200, H = 840, cx = W / 2, cy = H / 2;
    const br = carte.branches.slice(0, 6);
    const n = br.length;
    let traits = '', noeuds = '';
    br.forEach((b, i) => {
      const c = COULEURS[i % COULEURS.length];
      const a = -Math.PI / 2 + (2 * Math.PI * i) / n + (n % 2 === 0 ? Math.PI / n : 0);
      const bx = cx + Math.cos(a) * 270, by = cy + Math.sin(a) * 205;
      // Gros trait courbe du centre vers la branche
      const mx = cx + Math.cos(a) * 130, my = cy + Math.sin(a) * 60;
      traits += `<path class="pousse" style="animation-delay:${i * 0.12}s" d="M${cx},${cy} Q${mx},${my} ${bx},${by}" stroke="${c}" stroke-width="12" fill="none" stroke-linecap="round"/>`;
      // Les idées en éventail
      const idees = b.idees.slice(0, 3);
      const ecart = Math.min(0.42, (Math.PI / n) * 0.62);
      idees.forEach((idee, j) => {
        const aj = a + (j - (idees.length - 1) / 2) * ecart;
        let ix = cx + Math.cos(aj) * 470, iy = cy + Math.sin(aj) * 340;
        ix = Math.max(110, Math.min(W - 110, ix));
        iy = Math.max(45, Math.min(H - 45, iy));
        traits += `<path class="pousse" style="animation-delay:${0.4 + i * 0.12}s" d="M${bx},${by} Q${(bx + ix) / 2 + (iy - by) * 0.12},${(by + iy) / 2 - (ix - bx) * 0.12} ${ix},${iy}" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>`;
        noeuds += `<g class="pousse" style="animation-delay:${0.6 + i * 0.12 + j * 0.06}s">${bulle(ix, iy, idee, { max: 16, taille: 17, fond: '#fff', bord: c, couleurTexte: '#1f2937', arrondi: 14 })}</g>`;
      });
      noeuds += `<g class="pousse" style="animation-delay:${0.2 + i * 0.12}s">${bulle(bx, by, `${b.emoji} ${b.nom}`, { max: 14, taille: 21, fond: c, bord: '#fff', couleurTexte: '#fff', gras: true, arrondi: 22 })}</g>`;
    });
    const centre = bulle(cx, cy, `${carte.emoji} ${carte.centre}`, { max: 14, taille: 30, fond: 'url(#degrade)', bord: '#fff', couleurTexte: '#fff', gras: true, arrondi: 40, epaisseur: 6 });
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" font-family="Segoe UI, Segoe UI Emoji, system-ui, sans-serif">
      <defs>
        <linearGradient id="degrade" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4f46e5"/><stop offset="1" stop-color="#9333ea"/></linearGradient>
        <filter id="ombre" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-opacity=".18"/></filter>
        <pattern id="points" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="#e0e7ff"/></pattern>
      </defs>
      <rect width="${W}" height="${H}" fill="#fbfbff"/><rect width="${W}" height="${H}" fill="url(#points)"/>
      ${traits}
      <g filter="url(#ombre)">${noeuds}<g>${centre}</g></g>
    </svg>`;
  }

  // ---------- Télécharger / imprimer ----------
  $('telecharger').addEventListener('click', () => {
    const svg = $('carte').querySelector('svg');
    if (!svg) return;
    const img = new Image();
    img.onload = () => {
      const can = document.createElement('canvas');
      can.width = 2400; can.height = 1680;
      can.getContext('2d').drawImage(img, 0, 0, can.width, can.height);
      can.toBlob((blob) => {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'carte-mentale.png';
        a.click();
      });
    };
    // Sans les animations, pour que tout soit visible sur l'image
    const brut = new XMLSerializer().serializeToString(svg).replace(/class="pousse"/g, '');
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(brut);
  });
  $('imprimer').addEventListener('click', () => window.print());
})();
