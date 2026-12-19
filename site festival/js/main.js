// =============================================================
//  Accueil : à la carte, plan des trois jours, tirage au hasard
// =============================================================
import { programme, auHasard } from "./programme.js";
import { brancherPlanning, majBoutons } from "./planning-page.js";

// --- À la carte : trois événements choisis par leur id ---
const aLaUne = [5, 8, 12].map((id) => programme.find((ev) => ev.id === id));
const liste = document.querySelector("#liste-evenements");
liste.innerHTML = aLaUne.map((ev) => ev.carte()).join("");

// --- Le plan : une ligne par jour, un point par événement ---
function ligne(jour) {
  const etapes = programme
    .filter((ev) => ev.jour === jour)
    .sort((a, b) => a.heureDebut.localeCompare(b.heureDebut));
  return `
    <section class="ligne" data-jour="${jour}">
      <h3>${jour}</h3>
      <ol>${etapes.map((ev) => `
        <li><time>${ev.heureDebut}</time> <span>${ev.titre}</span></li>`).join("")}
      </ol>
    </section>`;
}
document.querySelector("#plan").innerHTML = ["vendredi", "samedi", "dimanche"].map(ligne).join("");

// --- Que voir ce soir ? ---
const resultat = document.querySelector("#resultat-tirage");
const annonce = document.querySelector("#message-tirage");
let dernier = null;

document.querySelector("#tirage").addEventListener("click", () => {
  let ev = auHasard(programme);
  // Jamais deux fois de suite le même
  while (ev === dernier) {
    ev = auHasard(programme);
  }
  dernier = ev;
  resultat.innerHTML = ev.carte(); // carte neuve : l'animation CSS se rejoue
  majBoutons();
  annonce.textContent = `Va voir ${ev.titre}, ${ev.jour} à ${ev.heureDebut}.`;
});

brancherPlanning(liste);
brancherPlanning(resultat, (message) => { annonce.textContent = message; });
majBoutons();
