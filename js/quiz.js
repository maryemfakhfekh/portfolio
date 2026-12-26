// Tableau d'objets ("answer" = index de la bonne réponse)
var questions = [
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

var lettres = ["A", "B", "C", "D"];
var index, score, serie, meilleureSerie, choixDonnes, repondu;

function ecrire(id, texte) {
    document.getElementById(id).textContent = texte;
}

// "none" cache, "" remet l'affichage prévu par le CSS
function afficher(id, valeur) {
    document.getElementById(id).style.display = valeur;
}

function demarrer() {
    index = 0;
    score = 0;
    serie = 0;
    meilleureSerie = 0;
    choixDonnes = [];
    afficher("ecran-debut", "none");
    afficher("resultat", "none");
    afficher("quiz-form", "");
    afficherQuestion();
}

function afficherQuestion() {
    var item = questions[index];
    repondu = false;

    ecrire("compteur", "Question " + (index + 1) + " / " + questions.length);
    ecrire("score-live", score);
    ecrire("serie", serie);
    ecrire("enonce", item.q);
    document.getElementById("barre").style.width = (index / questions.length * 100) + "%";

    var html = "";
    for (var i = 0; i < item.options.length; i++) {
        html += '<label class="option" id="option' + i + '">' +
                '<input type="radio" name="reponse" value="' + i + '">' +
                '<span class="option-letter">' + lettres[i] + '</span>' +
                '<span class="option-text" id="texte' + i + '"></span>' +
                '</label>';
    }
    document.getElementById("options").innerHTML = html;

    for (var j = 0; j < item.options.length; j++) {
        ecrire("texte" + j, item.options[j]);
    }

    afficher("feedback", "none");
    ecrire("btn-valider", "Valider ma réponse");
}

function valider() {
    var item = questions[index];
    var boutons = document.getElementById("quiz-form").reponse;
    var choix;

    for (var i = 0; i < boutons.length; i++) {
        if (boutons[i].checked) {
            choix = i;
        }
    }

    if (choix === undefined) {
        alert("Choisis une réponse !");
        return;
    }

    choixDonnes.push(choix);
    document.getElementById("option" + item.answer).style.border = "2px solid green";

    var message;
    if (choix === item.answer) {
        score++;
        serie++;
        if (serie > meilleureSerie) {
            meilleureSerie = serie;
        }
        message = "Bravo ! 🎉 " + item.info;
        document.getElementById("feedback").style.color = "green";
    } else {
        serie = 0;
        document.getElementById("option" + choix).style.border = "2px solid red";
        message = "Presque ! La bonne réponse : " + item.options[item.answer] + ". " + item.info;
        document.getElementById("feedback").style.color = "red";
    }

    ecrire("feedback", message);
    afficher("feedback", "");
    ecrire("score-live", score);
    ecrire("serie", serie);
    document.getElementById("barre").style.width = ((index + 1) / questions.length * 100) + "%";

    repondu = true;
    if (index === questions.length - 1) {
        ecrire("btn-valider", "Voir mon résultat 🏁");
    } else {
        ecrire("btn-valider", "Question suivante →");
    }
}

function afficherResultat() {
    afficher("quiz-form", "none");
    afficher("resultat", "");

    var pourcentage = score / questions.length * 100;
    var badge, message;

    if (pourcentage >= 85) {
        badge = "🏆 Expert(e) du web";
        message = "Incroyable, tu maîtrises HTML, CSS et JavaScript !";
    } else if (pourcentage >= 60) {
        badge = "🚀 Bon niveau";
        message = "Très bon score, encore un petit effort !";
    } else if (pourcentage >= 40) {
        badge = "🌱 En progression";
        message = "Bon début ! Relis les corrections et retente ta chance.";
    } else {
        badge = "📚 À réviser";
        message = "Revois les bases, puis reviens rejouer !";
    }

    ecrire("badge", badge);
    ecrire("message", message);
    ecrire("score-final", score + " / " + questions.length);
    ecrire("meilleure-serie", "🔥 Meilleure série : " + meilleureSerie);
    document.getElementById("anneau").style.border = "10px solid green";

    var recap = document.getElementById("recap");
    recap.innerHTML = "";
    for (var i = 0; i < questions.length; i++) {
        var item = questions[i];
        var juste = choixDonnes[i] === item.answer;
        var classe;
        if (juste) {
            classe = "correct";
        } else {
            classe = "incorrect";
        }

        recap.innerHTML += '<li class="' + classe + '"><strong id="recap-q' + i + '"></strong>' +
                           '<span id="recap-r' + i + '"></span></li>';
        ecrire("recap-q" + i, item.q);

        if (juste) {
            ecrire("recap-r" + i, "✔ " + item.options[item.answer]);
        } else {
            ecrire("recap-r" + i, "✘ Ta réponse : " + item.options[choixDonnes[i]] +
                   " — ✔ Bonne réponse : " + item.options[item.answer]);
        }
    }
}

function clicValider() {
    if (repondu === false) {
        valider();
    } else if (index < questions.length - 1) {
        index++;
        afficherQuestion();
    } else {
        afficherResultat();
    }
}

document.getElementById("btn-commencer").addEventListener("click", demarrer);
document.getElementById("btn-rejouer").addEventListener("click", demarrer);
document.getElementById("btn-valider").addEventListener("click", clicValider);