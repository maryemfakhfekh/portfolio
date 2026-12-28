/* ===== Chargement des pages et formulaire ===== */
history.scrollRestoration = 'manual';
var navigation = performance.getEntriesByType('navigation')[0];
if (navigation && navigation.type === 'reload') {
  history.replaceState(null, '', location.pathname);
}

// Dans pages/ on remonte d'un dossier
var dansPages = location.pathname.includes('/pages/');
var racine = '';
if (dansPages) {
  racine = '../';
}

// Charge le header ou le footer
function chargerPartial(element) {
  var nom = element.getAttribute('data-partial');//header ou footer

  fetch(racine + 'pages/' + nom + '.html')   // pour chercher le fichier dans page 
    .then(function (reponse) {//il va lire la reponse
      return reponse.text();
    })
    .then(function (html) {
      // dans pages/, on corrige les liens
      if (dansPages) {
        html = html.replaceAll('href="index.html', 'href="../index.html');
        html = html.replaceAll('href="pages/', 'href="../pages/');
      }
      element.innerHTML = html;
    });
}

// Charge une section dans la page d'accueil
function chargerSection(element) {
  fetch(element.getAttribute('data-include'))   
    .then(function (reponse) {
      return reponse.text();
    })
    .then(function (html) {
      // on garde seulement la partie <section> ... </section>
      var debut = html.indexOf('<section');
      var fin = html.lastIndexOf('</section>') + 10;
      var section = html.substring(debut, fin);

      // on corrige les chemins et le titre
      section = section.replaceAll('../', '');
      section = section.replace('<h1', '<h2');
      section = section.replace('</h1>', '</h2>');

      element.innerHTML = section;

      if (location.hash === '#' + element.id) {
        element.scrollIntoView();
      }
    });
}

// Formulaire : ouvre le mail avec le message pré-rempli
function envoyerMessage(event) {
  if (event.target.id !== 'contact-form') return;
  event.preventDefault();

  var nom = document.getElementById('name').value;
  var email = document.getElementById('email').value;
  var sujet = document.getElementById('subject').value;
  var message = document.getElementById('message').value;

  var corps = message + '\n\nNom : ' + nom + '\nEmail : ' + email;

  window.location.href = 'mailto:maryemfakhfekh1@gmail.com' +
    '?subject=' + encodeURIComponent(sujet) +
    '&body=' + encodeURIComponent(corps);
}
  document.addEventListener('submit', envoyerMessage);
  chargerSite();
// Au chargement de la page
  function chargerSite() {
    var partials = document.querySelectorAll('[data-partial]');
    for (var i = 0; i < partials.length; i++) {
      chargerPartial(partials[i]);
  }

  var sections = document.querySelectorAll('[data-include]');
  for (var j = 0; j < sections.length; j++) {
    chargerSection(sections[j]);
  }
}

