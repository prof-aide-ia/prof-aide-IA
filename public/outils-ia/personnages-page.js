// Page « Créateur de personnages » du prototype.
(function () {
  const $ = (id) => document.getElementById(id);
  const MESSAGES = ['✏️ L\'IA prend ses crayons…', '🎨 Elle choisit les couleurs…', '👀 Elle dessine les grands yeux…', '✨ Elle ajoute les reflets…', '⏳ Encore un petit peu…'];
  let actuel = null; // { nom, description, svg }
  let galerie = JSON.parse(localStorage.getItem('mes-personnages') || '[]');

  const versImage = (svg) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);

  async function demander(corps) {
    document.querySelectorAll('button').forEach((b) => (b.disabled = true));
    $('erreur').style.display = 'none';
    $('attente').style.display = 'block';
    let i = 0;
    $('message-attente').textContent = MESSAGES[0];
    const minuteur = setInterval(() => { i = Math.min(i + 1, MESSAGES.length - 1); $('message-attente').textContent = MESSAGES[i]; }, 7000);
    try {
      const r = await AccesAdmin.post('/api/admin/ia/personnage', corps);
      const data = await r.json();
      if (!r.ok) throw new Error(data.erreur || 'Erreur');
      montrer(data);
      // 2e passe : l'IA regarde son dessin et le rend plus joli
      clearInterval(minuteur);
      $('message-attente').textContent = '🔍 Premier dessin fini ! L\'IA le regarde et le rend plus joli…';
      try {
        const png = await enPngBlanc(data.svg);
        const r2 = await AccesAdmin.post('/api/admin/ia/personnage/ameliorer', { idee: corps.idee || data.nom, svg: data.svg, png });
        const mieux = await r2.json();
        if (r2.ok) { data.premier = data.svg; data.svg = mieux.svg; data.defauts = mieux.defauts; montrer(data); }
      } catch { /* on garde le premier dessin */ }
      galerie.unshift(data);
      galerie = galerie.slice(0, 40);
      try { localStorage.setItem('mes-personnages', JSON.stringify(galerie)); } catch { galerie.pop(); }
      dessinerGalerie();
    } catch (err) {
      $('erreur').textContent = '😕 ' + err.message;
      $('erreur').style.display = 'block';
    } finally {
      clearInterval(minuteur);
      $('attente').style.display = 'none';
      document.querySelectorAll('button').forEach((b) => (b.disabled = false));
    }
  }

  // Le dessin en image PNG sur fond blanc (pour que l'IA puisse le regarder)
  function enPngBlanc(svg) {
    return new Promise((ok, ko) => {
      const img = new Image();
      img.onload = () => {
        const can = document.createElement('canvas');
        can.width = can.height = 512;
        const ctx = can.getContext('2d');
        ctx.fillStyle = '#fff';
        ctx.fillRect(0, 0, 512, 512);
        ctx.drawImage(img, 0, 0, 512, 512);
        ok(can.toDataURL('image/png'));
      };
      img.onerror = ko;
      img.src = versImage(svg);
    });
  }

  function montrer(p) {
    actuel = p;
    $('corrige').innerHTML = p.defauts && p.defauts.length
      ? '<b>🔍 Ce que l\'IA a corrigé :</b><ul>' + p.defauts.map((d) => `<li>${d.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]))}</li>`).join('') + '</ul>'
      : '';
    const src = versImage(p.svg);
    $('dessin').src = $('petit1').src = $('petit2').src = src;
    $('nom').textContent = p.nom;
    $('description').textContent = p.description;
    $('changement').value = '';
    $('resultat').style.display = 'block';
  }

  function dessinerGalerie() {
    $('galerie').innerHTML = '';
    if (!galerie.length) { $('galerie').innerHTML = '<p style="color:#6b7280">Tes personnages apparaîtront ici.</p>'; return; }
    galerie.forEach((p) => {
      const f = document.createElement('figure');
      const img = document.createElement('img');
      img.src = versImage(p.svg);
      img.alt = p.nom;
      const c = document.createElement('figcaption');
      c.textContent = p.nom;
      f.append(img, c);
      f.addEventListener('click', () => { montrer(p); window.scrollTo({ top: 0, behavior: 'smooth' }); });
      $('galerie').append(f);
    });
  }

  $('formulaire').addEventListener('submit', (e) => {
    e.preventDefault();
    const idee = $('idee').value.trim();
    if (idee) demander({ idee });
  });
  document.querySelectorAll('.idees button').forEach((b) => b.addEventListener('click', () => {
    $('idee').value = b.textContent.replace(/^\S+\s/, '');
    demander({ idee: $('idee').value });
  }));
  $('form-changer').addEventListener('submit', (e) => {
    e.preventDefault();
    const changement = $('changement').value.trim();
    if (actuel && changement) demander({ avant: actuel.svg, changement, idee: actuel.nom });
  });

  // ---------- Téléchargements ----------
  const nomFichier = () => (actuel ? actuel.nom : 'personnage').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'personnage';
  function telecharger(url, nom) {
    const a = document.createElement('a');
    a.href = url; a.download = nom; a.click();
  }
  function enImage(taille, type, ext) {
    if (!actuel) return;
    const img = new Image();
    img.onload = () => {
      const can = document.createElement('canvas');
      can.width = can.height = taille;
      can.getContext('2d').drawImage(img, 0, 0, taille, taille);
      can.toBlob((blob) => telecharger(URL.createObjectURL(blob), `${nomFichier()}.${ext}`), type, 0.92);
    };
    img.src = versImage(actuel.svg);
  }
  $('png').addEventListener('click', () => enImage(1024, 'image/png', 'png'));
  $('webp').addEventListener('click', () => enImage(160, 'image/webp', 'webp'));
  $('svg').addEventListener('click', () => actuel && telecharger(URL.createObjectURL(new Blob([actuel.svg], { type: 'image/svg+xml' })), `${nomFichier()}.svg`));

  dessinerGalerie();
})();
