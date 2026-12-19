// Séances 3 à 7 : le moule d'un événement, puis ses deux variantes.

// "18:30" devient 1110 : plus facile à additionner et à comparer.
function enMinutes(heure) {
  const heures = Number(heure.slice(0, 2));
  const minutes = Number(heure.slice(3, 5));
  return heures * 60 + minutes;
}

export class Evenement {
  // d = un objet de data/evenements.js
  // scene = une instance de Scene (COMPOSITION : un événement A une scène)
  constructor(d, scene) {
    this.id = d.id;
    this.titre = d.titre;
    this.jour = d.jour;
    this.heureDebut = d.heureDebut;
    this.duree = d.duree;
    this.artiste = d.artiste;
    this.description = d.description;
    this.scene = scene;
  }

  // Redéfini dans les classes enfants
  etiquette() {
    return "Événement";
  }

  affiche() {
    return `assets/affiches/${this.id}.svg`;
  }

  heureFin() {
    const total = enMinutes(this.heureDebut) + this.duree;
    let h = Math.floor(total / 60) % 24; // % 24 : après minuit, on repart à 00
    let m = total % 60;
    if (h < 10) h = "0" + h;
    if (m < 10) m = "0" + m;
    return h + ":" + m;
  }

  // Vrai si les deux événements ont lieu en même temps, même en partie
  chevauche(autre) {
    if (this.jour !== autre.jour) return false;
    const debutA = enMinutes(this.heureDebut);
    const debutB = enMinutes(autre.heureDebut);
    return debutA < debutB + autre.duree && debutB < debutA + this.duree;
  }

  // Le gabarit d'une carte. data-jour est l'étiquette que lit le CSS.
  carte() {
    return `
      <li class="carte" data-jour="${this.jour}">
        <img class="carte-affiche" src="${this.affiche()}" alt="" width="400" height="300">
        <div class="carte-corps">
          <p class="carte-type">${this.etiquette()}</p>
          <h3>${this.titre}</h3>
          <p class="carte-artiste">${this.artiste}</p>
          <p>${this.description}</p>
          <div class="carte-pied">
            <p class="carte-horaire">
              <span class="carte-jour">${this.jour}</span>
              ${this.heureDebut} à ${this.heureFin()}
            </p>
            <p>${this.scene.nom}</p>
          </div>
        </div>
        <button type="button" class="bouton-planning" data-id="${this.id}" aria-pressed="false"
          aria-label="Ajouter ${this.titre} à mon planning">Ajouter à mon planning</button>
      </li>`;
  }
}

// HÉRITAGE : un concert EST UN événement, un atelier aussi.
// Le constructeur du parent suffit, on ne réécrit que ce qui change.
export class Concert extends Evenement {
  etiquette() {
    return "Concert";
  }
}

export class Atelier extends Evenement {
  etiquette() {
    return `Atelier, ${this.scene.capacite} places`;
  }
}
