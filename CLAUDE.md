# Indépo

## Présentation

Indépo est une landing page pour un projet de facturation destiné aux freelances tunisiens. L'application actuellement présente propose la page d'accueil et une liste d'attente.

## Stack technique

- React 18, TypeScript et Vite
- Tailwind CSS
- GSAP et ScrollTrigger
- Firebase Authentication et Cloud Firestore initialisés dans le projet
- Supabase pour la liste d'attente

## Structure actuelle

- `src/App.tsx` : navigation SPA existante par hash (`home` et `waitlist`).
- `src/pages/Home.tsx` : landing page.
- `src/pages/Waitlist.tsx` : formulaire Supabase d'inscription à la liste.
- `src/components/` : navigation, pied de page, curseur et composants d'interaction.
- `src/lib/gsap.ts` : hooks d'animation et gestion ScrollTrigger.
- `src/lib/firebase.ts` : configuration Firebase; exporte Auth et Firestore.
- `src/lib/supabase.ts` : client Supabase.

Préserver la navigation existante, la landing page, les animations et la liste d'attente lorsque de nouvelles fonctionnalités sont ajoutées.

## Développement

Installer les dépendances avec `npm ci`, puis lancer `npm run dev`.

Avant de proposer une modification, exécuter :

```sh
npm run typecheck
npm run lint
npm run build
```

Les alias TypeScript `@/*` pointent vers `src/*`. Les variables accessibles au client doivent porter le préfixe `VITE_`.

## Services et données

Les variables Firebase consommées sont `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_STORAGE_BUCKET`, `VITE_FIREBASE_MESSAGING_SENDER_ID` et `VITE_FIREBASE_APP_ID`.

Supabase utilise `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY` pour écrire dans la table `waitlist`. Ne pas supprimer ni remplacer ce flux lors du développement des fonctions Firebase.

Les règles Firestore définissent les collections `users/{uid}`, `clients/{clientId}` et `invoices/{invoiceId}`. Les documents clients et factures doivent porter `ownerUid`, identique au UID de la session. Les lectures de listes doivent filtrer sur ce UID; les règles n'appliquent pas de filtre aux requêtes.

## Secrets et déploiement

Ne jamais commiter les fichiers `.env*`, les comptes de service Firebase ou des clés privées. Les variables `VITE_*` sont intégrées au bundle navigateur au build; elles ne doivent pas être considérées comme des secrets d'accès. Appliquer les règles Firebase/Supabase et limiter les clés côté Console.

Firebase Hosting publie le dossier `dist` et réécrit les URLs SPA vers `index.html`. Le workflow GitHub Actions vérifie types, lint et build, puis déploie sur les pushes vers `main`. Aucun déploiement manuel ne doit être lancé sans autorisation.
