# Candide Portfolio (V2)

Portfolio frontend en React + Vite avec direction artistique neo-brutaliste colorée.

## Stack

- React
- Vite
- Tailwind CSS
- Framer Motion
- Web3Forms (formulaire de contact sans backend)

## Fonctionnalités

- Interface bilingue FR / EN (i18n côté frontend)
- Theme switcher Jour / Nuit
- Navbar responsive avec menu burger mobile
- Formulaire de contact fonctionnel
- Bouton CV relié à un PDF local

## Lancer le projet en local

```bash
npm install
npm run dev
```

## Variables d'environnement

Créer un fichier `.env` à la racine:

```env
VITE_WEB3FORMS_ACCESS_KEY=ta_cle_web3forms
```

## Build production

```bash
npm run build
npm run preview
```

## Déploiement GitHub Pages

Le projet est déjà configuré pour ce repository (`/cndd_portfolio/`).

```bash
npm run deploy
```

Cela publie automatiquement le contenu du dossier `dist`.

## CV

Déposer le fichier PDF dans:

- `public/cv/`

Le lien actuel pointe vers:

- `public/cv/CV_2026-05-29_Candide_Kihumba.pdf`
