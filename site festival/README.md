# Festi'JS : Millefeuille

## Le binôme

| Prénom NOM | Identifiant Git | Groupe |
|------------|-----------------|--------|
| Fakhra JAVED | fakhraaa | Créa 1 |
| Lina EL BARDHDADI | _à compléter_ | Créa 1 |

### Répartition du travail

**Fakhra et Lina, ensemble :** choix du thème, idées (dont les jeux), tests du site.

**Fakhra :** création du dépôt GitHub et mise en ligne.

**Prévu d'ici le rendu final :** Lina s'occupe des événements et des textes (`data/`), Fakhra des couleurs et de la mise en page (`css/`). Relecture du JavaScript à deux.

## Le festival

- **Thème :** la pâtisserie
- **En une phrase :** trois jours d'ateliers de pâtisserie et de concerts dans une ancienne biscuiterie, une couche par jour
- **Blind test envisagé :** remplacé par le mini-jeu « L'affiche mystère » (séance 14)

## Lancer le projet

Ouvrir `index.html` avec un serveur local (extension Live Server de VS Code).
Un double-clic sur le fichier ne suffit pas : le navigateur bloque les modules ES sans serveur.

## Arborescence

```
index.html            accueil : à la carte, plan des trois jours, tirage au hasard
programmation.html    cartes, filtres par jour, recherche, tri, planning
jeu.html              mini-jeu « L'affiche mystère »
a-propos.html         le lieu et les scènes
css/style.css         styles communs (mobile first)
css/programmation.css, css/jeu.css, css/a-propos.css
data/evenements.js    les événements (format imposé)
data/scenes.js        les scènes
js/Scene.js           classe Scene
js/Evenement.js       classe Evenement, et Concert / Atelier qui en héritent
js/Planning.js        classe Planning (liste privée, conflits d'horaires)
js/programme.js       données → objets, utilisé par toutes les pages
js/planning-page.js   boutons « Ajouter à mon planning »
js/main.js            accueil
js/programmation.js   filtres, recherche, tri
js/jeu.js             mini-jeu
js/a-propos.js        liste des scènes
assets/affiches/      une affiche SVG par événement (nom = id)
assets/polices/       police Overpass (licence OFL)
```

## Où sont les notions du cours

| Notion | Où |
|--------|----|
| Classe, constructeur, méthodes | `js/Evenement.js`, `js/Scene.js` |
| Héritage et polymorphisme | `Concert` et `Atelier` redéfinissent `etiquette()` |
| Composition | un `Evenement` a une `Scene` ; un `Planning` a des événements |
| Attribut privé `#` | `#choisis` dans `js/Planning.js` |
| `map`, `join`, `innerHTML` | `afficher()` dans `js/programmation.js` |
| `filter`, `sort`, `includes` | `mettreAJour()` dans `js/programmation.js` |
| `click`, `input`, `change` | `js/programmation.js` |
| `Math.random`, `while` | `js/main.js`, `js/jeu.js` |
| Grid sans media query | `.cartes` dans `css/style.css` |
| Flexbox | `.barre-filtres`, `.carte`, `.site-entete` |
| `data-jour` lu par le CSS | `.carte-jour`, `.ligne` |
| Accessibilité | `aria-live`, `aria-pressed`, `label`, `prefers-reduced-motion` |

## Journal de bord

| Séance | Ce qu'on a fait | Ce qui bloque |
|--------|-----------------|---------------|
|        |                 |               |
