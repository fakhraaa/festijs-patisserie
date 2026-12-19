// =============================================================
//  Données du festival Millefeuille
//  Format imposé : on ne change PAS les noms de propriétés.
//  heureDebut est toujours sur 5 caractères ("09:00", pas "9:00"),
//  sinon le tri par heure se trompe. duree est un NOMBRE de minutes.
// =============================================================

export const evenements = [
  {
    id: 1, titre: "Réussir sa pâte à choux", type: "atelier",
    jour: "vendredi", heureDebut: "17:00", duree: 90,
    scene: "Le Laboratoire", artiste: "Maud Terrier",
    description: "Casserole, œufs, coup de main : tes choux gonflent et ne retombent pas.",
  },
  {
    id: 2, titre: "Fanfare à la crème", type: "concert",
    jour: "vendredi", heureDebut: "18:30", duree: 60,
    scene: "La Cour", artiste: "Les Fouets",
    description: "Onze cuivres en tablier ouvrent le festival en traversant la cour.",
  },
  {
    id: 3, titre: "Dresser une tartelette", type: "atelier",
    jour: "vendredi", heureDebut: "20:00", duree: 75,
    scene: "Le Salon", artiste: "Inès Passavent",
    description: "Poche à douille en main, tu montes une tartelette au citron de la pâte au décor.",
  },
  {
    id: 4, titre: "Sucre glace", type: "concert",
    jour: "vendredi", heureDebut: "22:30", duree: 120,
    scene: "Le Grand Four", artiste: "DJ Praline",
    description: "Un set électro qui commence tout doux et finit très haut.",
  },
  {
    id: 5, titre: "Monter un millefeuille", type: "atelier",
    jour: "samedi", heureDebut: "14:00", duree: 120,
    scene: "Le Laboratoire", artiste: "Collectif Feuilletage",
    description: "Trois pâtes, deux crèmes, un glaçage marbré. Tu repars avec ta part.",
  },
  {
    id: 6, titre: "Décorer un cupcake", type: "atelier",
    jour: "samedi", heureDebut: "15:00", duree: 90,
    scene: "Le Salon", artiste: "Inès Passavent",
    description: "Glaçage, couleurs et vermicelles. Accessible dès 6 ans.",
  },
  {
    id: 7, titre: "Batterie de cuisine", type: "concert",
    jour: "samedi", heureDebut: "18:00", duree: 60,
    scene: "La Cour", artiste: "Les Casseroles",
    description: "Quatre percussionnistes jouent sur des moules, des poêles et des saladiers.",
  },
  {
    id: 8, titre: "Pièce montée", type: "concert",
    jour: "samedi", heureDebut: "20:30", duree: 90,
    scene: "Le Grand Four", artiste: "Kassia Mor",
    description: "La tête d'affiche : des chansons empilées, du piano seul au grand orchestre.",
  },
  {
    id: 9, titre: "Bal des croissants", type: "concert",
    jour: "samedi", heureDebut: "23:45", duree: 90,
    scene: "La Cour", artiste: "Orso et les Viennois",
    description: "On danse une partie de la nuit, et la première fournée sort à la fin.",
  },
  {
    id: 10, titre: "Tempérer le chocolat", type: "atelier",
    jour: "dimanche", heureDebut: "11:00", duree: 90,
    scene: "Le Laboratoire", artiste: "Maud Terrier",
    description: "La bonne température, la bonne brillance, et une tablette qui casse net.",
  },
  {
    id: 11, titre: "Goûter acoustique", type: "concert",
    jour: "dimanche", heureDebut: "14:30", duree: 60,
    scene: "Le Salon", artiste: "Trio Madeleine",
    description: "Guitare, voix et contrebasse, avec un thé et une madeleine.",
  },
  {
    id: 12, titre: "La dernière part", type: "concert",
    jour: "dimanche", heureDebut: "18:00", duree: 90,
    scene: "Le Grand Four", artiste: "Tous les artistes",
    description: "Le concert de clôture, pendant qu'on partage un gâteau de trois mètres.",
  },
];
