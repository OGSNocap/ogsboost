# OGS BOOST — version Android / PWA

Application web progressive pour suivre les séances, les charges et la surcharge progressive.

## Structure
Le code React/TypeScript se trouve dans `src/`. Les éléments PWA sont dans `public/`.

## Déploiement gratuit depuis Android
1. Téléverse **tout le contenu** de cette archive dans la racine d'un dépôt GitHub (pas le dossier parent).
2. Sur Vercel, importe le dépôt GitHub.
3. Framework Preset : **Vite**.
4. Build Command : `npm run build`.
5. Output Directory : `dist`.
6. Root Directory : `./`.
7. Clique sur Deploy.

Aucune variable d'environnement n'est nécessaire pour cette version.

## Utilisation
Les séances sont enregistrées localement dans le navigateur du téléphone (localStorage). Les données ne sont pas synchronisées entre appareils et peuvent être perdues si les données du navigateur sont effacées. Cette version ne contient pas encore de compte utilisateur ni de synchronisation cloud.

## Installation Android
Après le déploiement HTTPS, ouvre l'adresse Vercel dans Chrome Android, puis menu ⋮ > Installer l'application (ou Ajouter à l'écran d'accueil).

## Développement
- `npm install`
- `npm run dev`
- `npm run build`

Les séries de démonstration sont des exemples à remplacer par tes vraies séances.
