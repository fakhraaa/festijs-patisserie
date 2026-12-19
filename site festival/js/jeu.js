// =============================================================
//  Mini-jeu : l'affiche mystère
//  L'affiche est floue. Chaque erreur enlève 5 px de flou,
//  mais fait perdre un point.
// =============================================================
import { programme, auHasard } from "./programme.js";

const affiche = document.querySelector("#affiche");
const choix = document.querySelector("#choix");
const message = document.querySelector("#message");
const texteScore = document.querySelector("#score");
const suivante = document.querySelector("#suivante");

const FLOU_DEPART = 20;
let mystere = null;
let flou = FLOU_DEPART;
let score = 0;

function appliquerFlou() {
  affiche.style.filter = "blur(" + flou + "px)";
}

// Trois événements différents, dont la bonne réponse
function tirerReponses() {
  const reponses = [mystere];
  while (reponses.length < 3) {
    const ev = auHasard(programme);
    if (!reponses.includes(ev)) reponses.push(ev);
  }
  // Rangées par titre : la bonne réponse n'est pas toujours la première
  return reponses.sort((a, b) => a.titre.localeCompare(b.titre));
}

function nouvelleAffiche() {
  const precedente = mystere;
  while (mystere === precedente) {
    mystere = auHasard(programme);
  }
  flou = FLOU_DEPART;
  appliquerFlou();
  affiche.src = mystere.affiche();
  affiche.alt = "Affiche floutée à deviner";
  choix.innerHTML = tirerReponses()
    .map((ev) => `<button type="button" class="bouton" data-id="${ev.id}">${ev.titre}</button>`)
    .join("");
  message.textContent = "Quel événement se cache derrière le flou ?";
  suivante.hidden = true;
}

function repondre(bouton) {
  if (Number(bouton.dataset.id) === mystere.id) {
    const points = flou / 5; // 4 points du premier coup, puis 3, puis 2
    score = score + points;
    texteScore.textContent = score;
    flou = 0;
    affiche.alt = `Affiche de ${mystere.titre}`;
    message.textContent = `Trouvé ! C'est ${mystere.titre}, par ${mystere.artiste}. Tu gagnes ${points} points.`;
    choix.querySelectorAll("button").forEach((b) => { b.disabled = true; });
    bouton.classList.add("juste");
    suivante.hidden = false;
    suivante.focus();
  } else {
    flou = flou - 5;
    bouton.disabled = true;
    message.textContent = `Non, ce n'est pas ${bouton.textContent}. Regarde mieux, le flou se dissipe.`;
    choix.querySelector("button:not(:disabled)").focus();
  }
  appliquerFlou();
}

choix.addEventListener("click", (event) => {
  const bouton = event.target.closest("button");
  if (bouton) repondre(bouton);
});
suivante.addEventListener("click", () => {
  nouvelleAffiche();
  choix.querySelector("button").focus();
});

nouvelleAffiche();
