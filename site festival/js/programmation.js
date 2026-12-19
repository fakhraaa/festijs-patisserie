// =============================================================
//  Page Programmation : jour + recherche + tri, et le planning
// =============================================================
import { programme } from "./programme.js";
import { planning, brancherPlanning, majBoutons } from "./planning-page.js";

const liste = document.querySelector("#programme");
const compteur = document.querySelector("#compteur");
const recherche = document.querySelector("#recherche");
const tri = document.querySelector("#tri");

// Les choix du visiteur, retenus en mémoire
let jourChoisi = "tout";
let motCherche = "";
let ordre = "";

// Minuscules ET sans accents : « cloture » trouve « clôture ».
// normalize("NFD") sépare la lettre de son accent, replace enlève l'accent.
function simplifier(texte) {
  return texte.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}

// Affiche exactement la liste qu'on lui donne, et la compte
function afficher(evenements) {
  liste.innerHTML = evenements.map((ev) => ev.carte()).join("");
  if (evenements.length === 0) {
    compteur.textContent = "Aucun événement ne correspond. Essaie un autre mot ou un autre jour.";
  } else if (evenements.length === 1) {
    compteur.textContent = "1 événement";
  } else {
    compteur.textContent = evenements.length + " événements";
  }
  majBoutons();
}

// Chaque écouteur change SA variable puis appelle mettreAJour() :
// les trois réglages se combinent au lieu de s'effacer.
function mettreAJour() {
  let resultat = programme;

  if (jourChoisi !== "tout") {
    resultat = resultat.filter((ev) => ev.jour === jourChoisi);
  }

  // filter renvoie une NOUVELLE liste : le sort plus bas ne dérange pas programme
  resultat = resultat.filter((ev) => simplifier(ev.titre + " " + ev.artiste).includes(motCherche));

  if (ordre === "nom") {
    resultat.sort((a, b) => a.titre.localeCompare(b.titre));
  } else if (ordre === "heure") {
    resultat.sort((a, b) => a.heureDebut.localeCompare(b.heureDebut));
  } else if (ordre === "duree") {
    resultat.sort((a, b) => a.duree - b.duree);
  }

  afficher(resultat);
}

// --- Filtres par jour ---
const boutons = document.querySelectorAll(".filtres button");

function activer(bouton) {
  boutons.forEach((b) => {
    b.classList.remove("actif");
    b.setAttribute("aria-pressed", "false");
  });
  bouton.classList.add("actif");
  bouton.setAttribute("aria-pressed", "true");
}

boutons.forEach((bouton) => {
  bouton.addEventListener("click", () => {
    jourChoisi = bouton.dataset.jour;
    activer(bouton);
    mettreAJour();
  });
});

// --- Recherche et tri ---
recherche.addEventListener("input", () => {
  motCherche = simplifier(recherche.value);
  mettreAJour();
});

// La touche Entrée enverrait le formulaire et rechargerait la page
document.querySelector(".barre-filtres").addEventListener("submit", (event) => {
  event.preventDefault();
});

tri.addEventListener("change", () => {
  ordre = tri.value;
  mettreAJour();
});

// --- Mon planning ---
const listePlanning = document.querySelector("#mon-planning");
const messagePlanning = document.querySelector("#message-planning");

function afficherPlanning(message = "") {
  const choisis = planning.evenements;
  listePlanning.innerHTML = choisis.map((ev) => `
    <li data-jour="${ev.jour}">
      <span class="planning-heure">${ev.jour} ${ev.heureDebut}</span>
      <span class="planning-titre">${ev.titre}${
        planning.conflits(ev).length > 0 ? " <strong>(chevauchement)</strong>" : ""}</span>
      <button type="button" class="bouton-planning bouton-retirer" data-id="${ev.id}"></button>
    </li>`).join("");
  majBoutons();
  listePlanning.querySelectorAll(".bouton-retirer").forEach((b) => { b.textContent = "Retirer"; });
  messagePlanning.textContent = message ||
    (choisis.length === 0 ? "Ton planning est vide. Ajoute des événements depuis les cartes." : "");
}

brancherPlanning(liste, afficherPlanning);
brancherPlanning(listePlanning, (message) => {
  afficherPlanning(message);
  messagePlanning.focus(); // le bouton touché a disparu : on garde le clavier ici
});

mettreAJour();
afficherPlanning();
