// Bonus séance 14 : le planning du visiteur.
// COMPOSITION : un planning A des événements, rangés dans un tableau.
const CLE = "millefeuille-planning";

export class Planning {
  #choisis = []; // privé : on passe obligatoirement par ajouter() et retirer()

  get evenements() {
    // Une copie, rangée par jour puis par heure
    const jours = ["vendredi", "samedi", "dimanche"];
    return [...this.#choisis].sort(
      (a, b) => jours.indexOf(a.jour) - jours.indexOf(b.jour) || a.heureDebut.localeCompare(b.heureDebut)
    );
  }

  contient(ev) {
    return this.#choisis.includes(ev);
  }

  // Les événements déjà choisis qui tombent en même temps que ev
  conflits(ev) {
    return this.#choisis.filter((autre) => autre !== ev && autre.chevauche(ev));
  }

  ajouter(ev) {
    if (!this.contient(ev)) this.#choisis.push(ev);
    this.enregistrer();
  }

  retirer(ev) {
    this.#choisis = this.#choisis.filter((autre) => autre !== ev);
    this.enregistrer();
  }

  // On garde seulement les id dans le navigateur, pour retrouver
  // le planning en changeant de page. try/catch : le stockage peut être bloqué.
  enregistrer() {
    try {
      localStorage.setItem(CLE, JSON.stringify(this.#choisis.map((ev) => ev.id)));
    } catch { /* tant pis, le planning vivra le temps de la page */ }
  }

  charger(programme) {
    try {
      const ids = JSON.parse(localStorage.getItem(CLE)) || [];
      this.#choisis = programme.filter((ev) => ids.includes(ev.id));
    } catch {
      this.#choisis = [];
    }
  }
}
