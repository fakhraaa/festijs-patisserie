// Branche les boutons « Ajouter à mon planning » d'une liste de cartes.
// Utilisé par l'accueil et par la page programmation.
import { programme } from "./programme.js";
import { Planning } from "./Planning.js";

export const planning = new Planning();
planning.charger(programme);

// Met les boutons dans le bon état (après chaque affichage et chaque clic)
export function majBoutons() {
  document.querySelectorAll(".bouton-planning").forEach((bouton) => {
    const ev = programme.find((e) => e.id === Number(bouton.dataset.id));
    const choisi = planning.contient(ev);
    bouton.setAttribute("aria-pressed", String(choisi));
    bouton.textContent = choisi ? "Dans mon planning" : "Ajouter à mon planning";
    bouton.setAttribute("aria-label", `${bouton.textContent} : ${ev.titre}`);
  });
}

// Les cartes sont refabriquées à chaque filtre : un écouteur posé sur un
// bouton disparaîtrait avec lui. On écoute donc la LISTE, qui ne bouge pas,
// et on regarde sur quel bouton le clic est tombé.
export function brancherPlanning(liste, auChangement = () => {}) {
  liste.addEventListener("click", (event) => {
    const bouton = event.target.closest(".bouton-planning");
    if (!bouton) return;
    const ev = programme.find((e) => e.id === Number(bouton.dataset.id));
    let message;
    if (planning.contient(ev)) {
      planning.retirer(ev);
      message = `${ev.titre} est retiré de ton planning.`;
    } else {
      const conflits = planning.conflits(ev);
      planning.ajouter(ev);
      message = conflits.length === 0
        ? `${ev.titre} est dans ton planning.`
        : `${ev.titre} est ajouté, mais en même temps que : ${conflits.map((c) => c.titre).join(", ")}.`;
    }
    majBoutons();
    auChangement(message);
  });
}
