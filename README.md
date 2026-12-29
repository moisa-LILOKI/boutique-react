# Mini-boutique React

Mini-boutique réalisée avec React, TypeScript, HTML et CSS dans le cadre de l’Atelier 2.

Installation et lancement

npm install
npm run dev

Vérification

npm run build

Comparaison avec l’Atelier 1

1. Dans l’Atelier 1, les fonctions afficherPanier() et afficherCatalogue() étaient appelées pour actualiser l’affichage après les changements. Dans l’Atelier 2, React met automatiquement l’interface à jour lorsque l’état change.
2. Les fichiers types.ts, catalogue.ts, outils.ts et panier.ts sont conservés sans modification. Ils contiennent les types, les données et les fonctions de calcul indépendantes de l’affichage.
3. Un avantage de React est la mise à jour automatique de l’interface. Une difficulté rencontrée est la compréhension des composants, des props et de la gestion de l’état.

Gestion du panier

Le panier permet d’ajouter et de retirer des produits. Le total et le nombre d’articles sont calculés automatiquement.

Mini-boutique réalisée avec React, TypeScript, HTML et CSS dans le cadre de l'Atelier 2.

## Installation et lancement

```bash
npm install
npm run dev
```

## Vérification

```bash
npm run build
```

## Comparaison avec l'atelier 1

1. Dans l'atelier 1, il fallait appeler `afficherPanier()` et `afficherCatalogue()` après les changements. Dans l'atelier 2, React met automatiquement l'affichage à jour quand l'état change.
2. Les fichiers `types.ts`, `catalogue.ts`, `outils.ts` et `panier.ts` gardent le même rôle : ils contiennent les types, les données et les calculs indépendants de l'affichage.
3. Un avantage de React est la mise à jour automatique de l'interface à partir de l'état. Une difficulté est de bien comprendre le passage des props et des fonctions entre les composants.

## Note sur le catalogue

Les six produits de démonstration sont présents pour que le projet fonctionne immédiatement. Comparez les prix, les stocks et les identifiants avec le catalogue exact fourni par votre enseignant si celui-ci est différent.
La gestion du panier permet d'ajouter et de retirer des produits du panier.