// Transforme les données brutes en objets. Toutes les pages partent d'ici.
import { evenements } from "../data/evenements.js";
import { scenes as donneesScenes } from "../data/scenes.js";
import { Scene } from "./Scene.js";
import { Concert, Atelier } from "./Evenement.js";

export const scenes = donneesScenes.map((s) => new Scene(s.nom, s.capacite, s.description));

export const programme = evenements.map((d) => {
  // Une seule scène partagée : deux concerts au Grand Four
  // pointent vers le MÊME objet.
  const scene = scenes.find((s) => s.nom === d.scene);
  return d.type === "atelier" ? new Atelier(d, scene) : new Concert(d, scene);
});

// Un élément au hasard. Math.floor et pas Math.round, sinon on sort du tableau.
export function auHasard(liste) {
  return liste[Math.floor(Math.random() * liste.length)];
}
