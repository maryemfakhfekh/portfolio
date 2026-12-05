// "answer" = index de la bonne réponse (0 = première option), "info" = explication affichée après la réponse
const questions = [
  { q: "Que signifie HTML ?",
    options: ["HyperText Markup Language", "HighText Machine Language", "HyperTool Multi Language", "Home Tool Markup Language"],
    answer: 0, info: "HTML est le langage de balisage qui structure les pages web." },
  { q: "Quelle balise HTML crée un lien ?",
    options: ["<link>", "<a>", "<href>", "<nav>"],
    answer: 1, info: "La balise <a> crée un lien, et son attribut href indique la destination." },
  { q: "Quel attribut donne un texte alternatif à une image ?",
    options: ["title", "src", "alt", "name"],
    answer: 2, info: "L'attribut alt est lu par les lecteurs d'écran et affiché si l'image ne charge pas." },
  { q: "Quelle balise crée une liste numérotée ?",
    options: ["<ul>", "<li>", "<dl>", "<ol>"],
    answer: 3, info: "<ol> crée une liste ordonnée, <ul> une liste à puces." },
  { q: "Quelle propriété CSS change la couleur du texte ?",
    options: ["color", "text-color", "font-color", "background-color"],
    answer: 0, info: "color s'applique au texte, background-color à l'arrière-plan." },
  { q: "Comment sélectionner en CSS l'élément avec id=\"titre\" ?",
    options: [".titre", "#titre", "titre", "*titre"],
    answer: 1, info: "# cible un id, le point cible une classe." },
  { q: "Quelle déclaration CSS active Flexbox ?",
    options: ["position: flex", "flex: on", "display: flex", "layout: flex"],
    answer: 2, info: "display: flex transforme l'élément en conteneur flexible." },
  { q: "Quel mot-clé JavaScript déclare une constante ?",
    options: ["var", "let", "static", "const"],
    answer: 3, info: "Une variable déclarée avec const ne peut pas être réaffectée." },
  { q: "Quelle méthode sélectionne un élément par son id ?",
    options: ["document.getElementById()", "document.getElement()", "document.selectId()", "window.findId()"],
    answer: 0, info: "document.getElementById('titre') retourne l'élément ayant cet id." },
  { q: "Quelle méthode ajoute un élément à la fin d'un tableau ?",
    options: ["pop()", "push()", "shift()", "add()"],
    answer: 1, info: "push() ajoute à la fin, pop() retire le dernier élément." }
];

const lettres = ['A', 'B', 'C', 'D'];
const messagesBon = ["Bravo ! 🎉", "Exact ! 💪", "Parfait ! ⭐", "Tu maîtrises ! 🚀", "Excellent ! 🔥"];
const messagesMauvais = ["Presque ! 😉", "Pas grave, tu apprends ! 📚", "Retiens-la pour la prochaine ! 💡", "Courage, continue ! 💪"];

// Éléments du DOM
const ecranDebut = document.getElementById('ecran-debut');
const form = document.getElementById('quiz-form');
const resultat = document.getElementById('resultat');
const compteur = document.getElementById('compteur');
const scoreLive = document.getElementById('score-live');
const serieEl = document.getElementById('serie');
const barre = document.getElementById('barre');
const enonce = document.getElementById('enonce');
const optionsEl = document.getElementById('options');
const feedback = document.getElementById('feedback');
const btnValider = document.getElementById('btn-valider');

// État du quiz
let ordre, index, score, serie, meilleureSerie, reponses, etat;

// Mélange aléatoire (Fisher-Yates)
function melanger(tableau) {
  const copie = [...tableau];
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copie[i], copie[j]] = [copie[j], copie[i]];
  }
  return copie;
}

// Mélange les réponses et recalcule l'index de la bonne
function melangerOptions(item) {
  const bonneReponse = item.options[item.answer];
  const options = melanger(item.options);
  return { ...item, options, answer: options.indexOf(bonneReponse) };
}

function demarrer() {
  ordre = melanger(questions).map(melangerOptions);
  index = 0;
  score = 0;
  serie = 0;
  meilleureSerie = 0;
  reponses = [];
  ecranDebut.hidden = true;
  resultat.hidden = true;
  form.hidden = false;
  afficherQuestion();
}

function afficherQuestion() {
  const item = ordre[index];
  etat = 'repondre';

  compteur.textContent = 'Question ' + (index + 1) + ' / ' + ordre.length;
  scoreLive.textContent = score;
  serieEl.textContent = serie;
  barre.style.width = (index / ordre.length * 100) + '%';

  enonce.textContent = item.q;
  optionsEl.innerHTML = '';

  item.options.forEach((option, j) => {
    const label = document.createElement('label');
    label.className = 'option';

    const input = document.createElement('input');
    input.type = 'radio';
    input.name = 'reponse';
    input.value = j;
    input.required = true;

    const lettre = document.createElement('span');
    lettre.className = 'option-letter';
    lettre.textContent = lettres[j];

    const texte = document.createElement('span');
    texte.className = 'option-text';
    texte.textContent = option;

    label.append(input, lettre, texte);
    optionsEl.appendChild(label);
  });

  feedback.hidden = true;
  feedback.className = 'feedback';
  btnValider.textContent = 'Valider ma réponse';
}

function valider() {
  const item = ordre[index];
  const choix = Number(form.elements['reponse'].value);
  const bonne = item.answer;
  const juste = choix === bonne;

  reponses.push({ q: item.q, choix: item.options[choix], bonne: item.options[bonne], juste });

  if (juste) {
    score++;
    serie++;
    meilleureSerie = Math.max(meilleureSerie, serie);
  } else {
    serie = 0;
  }

  // Colorer les options
  optionsEl.querySelectorAll('.option').forEach((label, j) => {
    if (j === bonne) label.classList.add('correct');
    else if (j === choix) label.classList.add('incorrect');
    label.querySelector('input').disabled = true;
  });

  // Message d'encouragement
  const phrase = juste
    ? messagesBon[Math.floor(Math.random() * messagesBon.length)]
    : messagesMauvais[Math.floor(Math.random() * messagesMauvais.length)];
  const bonus = juste && serie >= 3 ? ' 🔥 ' + serie + ' bonnes réponses d\'affilée !' : '';
  const correction = juste ? '' : ' La bonne réponse : ' + item.options[bonne] + '.';

  feedback.textContent = phrase + bonus + correction + ' ' + item.info;
  feedback.className = 'feedback ' + (juste ? 'ok' : 'ko');
  feedback.hidden = false;

  scoreLive.textContent = score;
  serieEl.textContent = serie;
  barre.style.width = ((index + 1) / ordre.length * 100) + '%';

  etat = 'suivant';
  btnValider.textContent = index === ordre.length - 1 ? 'Voir mon résultat 🏁' : 'Question suivante →';
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (etat === 'repondre') {
    valider();
  } else if (index < ordre.length - 1) {
    index++;
    afficherQuestion();
  } else {
    afficherResultat();
  }
});

function afficherResultat() {
  form.hidden = true;
  resultat.hidden = false;

  const total = ordre.length;
  const pourcentage = score / total * 100;

  // Badge + message
  let badge, message;
  if (pourcentage >= 85) {
    badge = '🏆 Expert(e) du web';
    message = 'Incroyable, tu maîtrises HTML, CSS et JavaScript !';
  } else if (pourcentage >= 60) {
    badge = '🚀 Bon niveau';
    message = 'Très bon score, encore un petit effort pour le sans-faute !';
  } else if (pourcentage >= 40) {
    badge = '🌱 En progression';
    message = 'Bon début ! Relis les corrections et retente ta chance.';
  } else {
    badge = '📚 À réviser';
    message = 'Revois les bases, puis reviens rejouer !';
  }
  document.getElementById('badge').textContent = badge;
  document.getElementById('message').textContent = message;
  document.getElementById('meilleure-serie').textContent = '🔥 Meilleure série : ' + meilleureSerie;

  // Anneau animé + score qui monte
  const anneau = document.getElementById('anneau');
  const scoreFinal = document.getElementById('score-final');
  const debut = performance.now();
  const duree = 1200;

  function animer(maintenant) {
    const t = Math.min((maintenant - debut) / duree, 1);
    anneau.style.setProperty('--pct', (pourcentage * t) + '%');
    scoreFinal.textContent = Math.round(score * t) + ' / ' + total;
    if (t < 1) requestAnimationFrame(animer);
  }
  requestAnimationFrame(animer);

  // Récapitulatif avec les bonnes réponses
  const recap = document.getElementById('recap');
  recap.innerHTML = '';
  reponses.forEach((r) => {
    const li = document.createElement('li');
    li.className = r.juste ? 'correct' : 'incorrect';
    const titre = document.createElement('strong');
    titre.textContent = r.q;
    const detail = document.createElement('span');
    detail.textContent = r.juste
      ? '✔ ' + r.bonne
      : '✘ Ta réponse : ' + r.choix + ' — ✔ Bonne réponse : ' + r.bonne;
    li.append(titre, detail);
    recap.appendChild(li);
  });

  if (pourcentage >= 60) lancerConfettis();
  resultat.scrollIntoView({ behavior: 'smooth' });
}

function lancerConfettis() {
  const couleurs = ['#8B3A47', '#6E2C37', '#EBCDD1', '#20364B', '#36566F', '#F2C94C'];
  for (let i = 0; i < 60; i++) {
    const c = document.createElement('span');
    c.className = 'confetti';
    c.style.left = Math.random() * 100 + 'vw';
    c.style.background = couleurs[Math.floor(Math.random() * couleurs.length)];
    c.style.animationDuration = (2 + Math.random() * 2.5) + 's';
    c.style.animationDelay = (Math.random() * 0.6) + 's';
    c.style.transform = 'rotate(' + Math.random() * 360 + 'deg)';
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 5500);
  }
}

document.getElementById('btn-commencer').addEventListener('click', demarrer);
document.getElementById('btn-rejouer').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
  demarrer();
});