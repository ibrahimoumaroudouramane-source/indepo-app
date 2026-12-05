# Indépo

Indépo est une landing page pour un projet de facturation destiné aux freelances tunisiens. L'application actuelle comprend la landing page, les animations et l'inscription à la liste d'attente via Supabase. Firebase Authentication et Firestore sont configurés dans le projet pour les prochaines fonctionnalités.

## Prérequis

- Node.js 22
- npm
- Un projet Firebase avec Authentication (Email/Password) et Cloud Firestore activés
- Un projet Supabase avec la table `waitlist` et une contrainte unique sur `email`

## Installation et lancement local

Créer les fichiers locaux d'environnement (ils ne doivent pas être commités), puis installer et lancer le projet :

```sh
npm ci
npm run dev
```

Vérifications disponibles :

```sh
npm run typecheck
npm run lint
npm run build
```

## Configuration des variables

Dans `.env.local`, définir les variables Firebase utilisées par `src/lib/firebase.ts` :

```dotenv
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

Dans `.env`, définir les variables Supabase utilisées par la liste d'attente :

```dotenv
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

Ne pas modifier les valeurs existantes de l'environnement sans raison. Les variables `VITE_*` sont incluses au bundle client et ne sont donc pas des secrets. Ne jamais placer un compte de service ou une clé privée dans une variable client.

## Firestore

Les règles et index du dépôt sont :

- `firestore.rules` : accès restreint à la session propriétaire.
- `firestore.indexes.json` : index pour filtrer les factures par propriétaire et les trier par date de création.

Collections prévues :

- `users/{uid}` : profil personnel, ID égal au UID Firebase.
- `clients/{clientId}` : client associé à `ownerUid`.
- `invoices/{invoiceId}` : facture associée à `ownerUid`.

Toute requête de liste sur des données privées doit inclure son filtre `ownerUid == auth.uid`; les règles Firestore ne filtrent pas les résultats.

## GitHub Actions

Le workflow `.github/workflows/firebase-hosting.yml` s'exécute sur chaque push vers `main`. Il installe Node.js, exécute `npm ci`, `npm run typecheck`, `npm run lint`, `npm run build`, puis déploie les règles/index Firestore et le site Hosting.

Configurer les secrets suivants dans les paramètres GitHub du dépôt :

- `FIREBASE_SERVICE_ACCOUNT` : JSON du compte de service, stocké uniquement dans les secrets GitHub.
- `FIREBASE_PROJECT_ID` : ID du projet Firebase.
- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Le workflow vérifie que le project ID de déploiement et celui du build Firebase correspondent. Le compte de service doit avoir les permissions de déploiement nécessaires pour Hosting et Firestore.

## Déploiement manuel Firebase

Activer Firebase Hosting dans Firebase Console si ce n'est pas déjà fait. Installer la CLI et ouvrir une session :

```sh
npm install -g firebase-tools
firebase login
```

Le fichier `.firebaserc` référence le projet Firebase configuré dans l'application. Vérifier la cible avant tout déploiement, puis exécuter selon le besoin :

```sh
firebase use
firebase deploy --only firestore:rules,firestore:indexes
npm run build
firebase deploy --only hosting
```

Le Hosting publie `dist` et réécrit les routes SPA vers `index.html`. Ne pas lancer de déploiement de production sans autorisation explicite.
