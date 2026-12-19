// Séance 6 : une scène est une CHOSE (nom, capacité), pas juste un mot.
export class Scene {
  constructor(nom, capacite, description) {
    this.nom = nom;
    this.capacite = capacite;
    this.description = description;
  }

  fiche() {
    return `${this.nom} (${this.capacite} places)`;
  }
}
