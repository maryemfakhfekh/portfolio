/* ===== Chargement des pages et formulaire ===== */

// Dans pages/ on remonte d'un dossier
var dansPages = location.pathname.includes('/pages/');
var racine = '';
if (dansPages) {
  racine = '../';
}

// Charge le header ou le footer
function chargerPartial(element) {
  var nom = element.getAttribute('data-partial');

  fetch(racine + 'pages/' + nom + '.html')
    .then(function (reponse) {
      if (!reponse.ok) throw new Error('Fichier introuvable : ' + nom);
      return reponse.text();
    })
    .then(function (html) {
      element.innerHTML = html;
      corrigerLiens(element);
      majLienActif();
    })
    .catch(function (erreur) {
      console.error(erreur);
    });
}

// Adapte les liens au dossier de la page
function corrigerLiens(element) {
  var pageCourante = 'index.html';
  if (dansPages) {
    pageCourante = 'pages/' + location.pathname.split('/').pop();
  }

  var liens = element.querySelectorAll('a[href]');

  for (var i = 0; i < liens.length; i++) {
    var href = liens[i].getAttribute('href');

    // liens externes, mail, téléphone, ancres : on ne change rien
    if (href.startsWith('http') || href.startsWith('mailto:') ||
        href.startsWith('tel:') || href.startsWith('#')) {
      continue;
    }

    if (href === pageCourante) {
      liens[i].classList.add('active');
    }

    liens[i].setAttribute('href', racine + href);
  }
}

// Charge une section dans la page d'accueil
function chargerSection(element) {
  var fichier = element.getAttribute('data-include');

  fetch(fichier)
    .then(function (reponse) {
      if (!reponse.ok) throw new Error('Fichier introuvable : ' + fichier);
      return reponse.text();
    })
    .then(function (html) {
      ajouterSection(element, html);
    })
    .catch(function (erreur) {
      console.error(erreur);
      element.innerHTML = '<p style="text-align:center">Impossible de charger cette section. Ouvre le site avec Live Server.</p>';
    });
}

function ajouterSection(element, html) {
  var page = new DOMParser().parseFromString(html, 'text/html');
  var section = page.querySelector('main .page-section');
  if (!section) return;

  // un seul h1 sur l'accueil : on transforme en h2
  var h1 = section.querySelector('h1');
  if (h1) {
    var h2 = document.createElement('h2');
    h2.id = h1.id;
    h2.innerHTML = h1.innerHTML;
    h1.replaceWith(h2);
  }

  // corrige les chemins des images et vidéos
  var medias = section.querySelectorAll('[src^="../"]');
  for (var i = 0; i < medias.length; i++) {
    medias[i].setAttribute('src', medias[i].getAttribute('src').slice(3));
  }

  element.appendChild(section);

  if (location.hash === '#' + element.id) {
    element.scrollIntoView();
  }
}

// Souligne le lien de la section visible
function majLienActif() {
  if (!document.getElementById('parcours')) return;

  var ids = ['parcours', 'experience', 'projets', 'competences', 'certificats', 'associatif', 'contact'];
  var courant = '';

  for (var i = 0; i < ids.length; i++) {
    var section = document.getElementById(ids[i]);
    if (section && section.getBoundingClientRect().top <= 150) {
      courant = ids[i];
    }
  }

  // tout en bas : Contact
  if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.body.scrollHeight - 5) {
    courant = 'contact';
  }

  var liens = document.querySelectorAll('.main-nav a');

  for (var j = 0; j < liens.length; j++) {
    var href = liens[j].getAttribute('href');

    if (href.includes('#') || href.endsWith('index.html')) {
      var cible = href.split('#')[1] || '';

      if (cible === courant) {
        liens[j].classList.add('active');
      } else {
        liens[j].classList.remove('active');
      }
    }
  }
}

// Formulaire : ouvre le mail avec le message pré-rempli
function envoyerMessage(event) {
  if (event.target.id !== 'contact-form') return;
  event.preventDefault(); // pas de rechargement

  var form = event.target;
  var nom = form.querySelector('#name').value.trim();
  var email = form.querySelector('#email').value.trim();
  var sujet = form.querySelector('#subject').value.trim();
  var message = form.querySelector('#message').value.trim();

  var corps = message + '\n\n---\nNom : ' + nom + '\nEmail : ' + email;

  window.location.href = 'mailto:maryemfakhfekh1@gmail.com' +
    '?subject=' + encodeURIComponent(sujet) +
    '&body=' + encodeURIComponent(corps);

  event.target.reset();
}

// Au chargement de la page
function demarrer() {
  var partials = document.querySelectorAll('[data-partial]');
  for (var i = 0; i < partials.length; i++) {
    chargerPartial(partials[i]);
  }

  var sections = document.querySelectorAll('[data-include]');
  for (var j = 0; j < sections.length; j++) {
    chargerSection(sections[j]);
  }
}

window.addEventListener('scroll', majLienActif);
document.addEventListener('submit', envoyerMessage);
document.addEventListener('DOMContentLoaded', demarrer);