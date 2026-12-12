// Dans pages/ on remonte d'un dossier, à la racine non
const dansPages = location.pathname.includes('/pages/');
const racine = dansPages ? '../' : '';

// Charge le header / footer partagés dans un élément [data-partial]
async function chargerPartial(el) {
  try {
    const res = await fetch(racine + 'pages/' + el.dataset.partial + '.html');
    if (!res.ok) throw new Error('Fichier introuvable : ' + el.dataset.partial);
    el.innerHTML = await res.text();

    // Page courante, au même format que les liens du partial
    const fichier = location.pathname.split('/').pop();
    const pageCourante = dansPages ? 'pages/' + fichier : 'index.html';

    el.querySelectorAll('a[href]').forEach((a) => {
      const href = a.getAttribute('href');
      if (/^(https?:|mailto:|tel:|#)/.test(href)) return;

      // Lien actif (sans ancre) = page courante
      if (href === pageCourante) a.classList.add('active');

      // Préfixe selon le dossier de la page
      a.setAttribute('href', racine + href);
    });
  } catch (erreur) {
    console.error('Erreur de chargement :', erreur);
  }
}

// Charge le contenu d'une autre page dans un élément [data-include]
async function chargerSection(el) {
  try {
    const res = await fetch(el.dataset.include);
    if (!res.ok) throw new Error('Fichier introuvable : ' + el.dataset.include);

    const html = await res.text();
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const section = doc.querySelector('main .page-section');
    if (!section) return;

    // h1 -> h2 : un seul h1 sur la page d'accueil (on garde le <span> coloré)
    const h1 = section.querySelector('h1');
    if (h1) {
      const h2 = document.createElement('h2');
      h2.id = h1.id;
      h2.innerHTML = h1.innerHTML;
      h1.replaceWith(h2);
    }

    // Corrige les chemins des images et vidéos sur l'accueil
    section.querySelectorAll('[src^="../"]').forEach((media) => {
      media.setAttribute('src', media.getAttribute('src').slice(3));
    });

    el.appendChild(section);

    // Si on arrive avec index.html#section, on descend une fois le contenu chargé
    if (location.hash === '#' + el.id) {
      el.scrollIntoView();
    }
  } catch (erreur) {
    console.error('Erreur de chargement :', erreur);
    el.innerHTML = '<p style="text-align:center;padding:2rem">Impossible de charger cette section. Ouvre le site avec Live Server.</p>';
  }
}

// Formulaire de contact : ouvre le logiciel de mail avec le message pré-rempli
// (fonctionne sur contact.html ET sur l'accueil)
document.addEventListener('submit', (e) => {
  if (e.target.id !== 'contact-form') return;
  e.preventDefault();

  const form = e.target;
  const nom = form.querySelector('#name').value.trim();
  const email = form.querySelector('#email').value.trim();
  const sujet = form.querySelector('#subject').value.trim();
  const message = form.querySelector('#message').value.trim();

  const corps = message + '\n\n---\nNom : ' + nom + '\nEmail : ' + email;

  const lien =
    'mailto:maryemfakhfekh1@gmail.com' +
    '?subject=' + encodeURIComponent(sujet) +
    '&body=' + encodeURIComponent(corps);

  window.location.href = lien;
  form.reset();
});

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-partial]').forEach(chargerPartial);
  document.querySelectorAll('[data-include]').forEach(chargerSection);
});

// Texte animé sur la page d'accueil
document.addEventListener('DOMContentLoaded', () => {
  const zone = document.getElementById('texte-anime');
  if (!zone) return;

  const phrases = [
    'Élève ingénieure en informatique',
    "Passionnée par l'IA et la data",
    'Développeuse web et mobile'
  ];
  let numero = 0;

  setInterval(() => {
    zone.classList.add('sortie'); // la phrase disparaît

    setTimeout(() => {
      numero = (numero + 1) % phrases.length;
      zone.textContent = phrases[numero];
      zone.classList.remove('sortie'); // la nouvelle apparaît
      zone.classList.add('entree');

      zone.offsetHeight; // force le navigateur à appliquer la position de départ
      zone.classList.remove('entree');
    }, 400);
  }, 2500);
});