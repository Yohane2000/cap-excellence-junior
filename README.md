# CAP EXCELLENCE JUNIOR — nouveau projet indépendant
Version 0.1.0 — socle applicatif, distinct de la maquette de présentation validée.

## 1. Démarrer dans VS Code (Windows)

Prérequis : Node.js 24 LTS (ou une version compatible Next.js 16), npm et VS Code.

Extraire le ZIP dans un dossier, ouvrir le dossier `cap-excellence-junior` dans VS Code, puis ouvrir son terminal :

```powershell
npm ci
npm run dev
```

Ouvrir http://localhost:3000. Sans configuration Firebase, le mode démo est actif. Toutes les données de démo sont fictives et locales au navigateur. Le projet ne réutilise pas les bases de données ou les comptes d'Educa Africa.

```powershell
npm run typecheck
npm test
npm run build
npm start
```

## 2. Connecter un nouveau projet Firebase

1. Dans [Firebase Console](https://console.firebase.google.com/), créer un nouveau projet dédié à CAP EXCELLENCE JUNIOR, sur le compte de la cliente ou le compte professionnel qu'elle aura autorisé. Ne pas utiliser un projet Firebase de production existant.
2. Ajouter une application Web. Copier UNIQUEMENT les valeurs de configuration Web (apiKey, authDomain, projectId, storageBucket, messagingSenderId, appId) dans `.env.local` à partir de `.env.example`.
3. Activer le fournisseur **E-mail / Mot de passe** dans Authentication. La connexion par téléphone/SMS n'est pas activée dans ce socle.
4. Créer Cloud Firestore en mode production. Choisir la région après validation des besoins de confidentialité et d'hébergement de la cliente.
5. Installer/utiliser Firebase CLI, puis se connecter avec le compte autorisé. Depuis le dossier du projet, publier les règles fournies AVANT d'utiliser des données réelles :

```powershell
npx firebase-tools login
npx firebase-tools use --add
npx firebase-tools deploy --only firestore:rules,firestore:indexes
```

Sélectionner explicitement le NOUVEAU projet Firebase. Le fichier `storage.rules` refuse toutes les opérations ; activer Storage et déployer ses règles uniquement si cette brique devient nécessaire (`npx firebase-tools deploy --only storage`). Ne jamais ajouter une règle permissive pour débloquer une erreur. Ne jamais placer une clé de compte de service, un token ou des identifiants d'administration dans les variables NEXT_PUBLIC ou Git.

6. Relancer `npm run dev` après avoir créé `.env.local`. Créer un premier compte par e-mail depuis l'application. Si le compte n'a pas encore de profil Firestore, l'assistant d'initialisation le crée. Les données réelles ne sont pas mélangées à celles du mode démo.
7. Pour initialiser le PREMIER administrateur, le propriétaire du projet Firebase, après avoir vérifié l'identité du compte, change le champ `role` du document `users/{uid}` existant de `student` à `admin` dans la console. Se reconnecter. Les autres rôles sont attribués depuis l'espace administrateur. Aucun utilisateur ne peut se promouvoir lui-même par le client.
8. Créer des comptes enseignant/parent de test et attribuer leur rôle. L'administrateur doit vérifier le lien parent-enfant avant d'associer les comptes.
9. Publier un premier cours depuis l'espace enseignant ou administrateur. Les cours officiels ne sont pas importés automatiquement.

## 3. Fonctionnalités implémentées

- Interface réutilisant le logo provisoire, la typographie, les illustrations et les couleurs de la V2 validée.
- Élève : choix pays/classe, matières, cours, exemples, quiz formatifs, corrections, progression, historique, réservation et annulation d'une demande.
- Auth : création e-mail/mot de passe, connexion, déconnexion, réinitialisation (avec Firebase).
- Enseignant : brouillons, édition, publication de cours/questions ; lecture des réservations attribuées.
- Administrateur : comptes existants et rôles, contenus, association/révocation parent-enfant, attribution et confirmation des réservations.
- Parent : consultation des résultats et progression des seuls élèves associés.
- Manifest web et icônes d'application ; pas de fonctionnement hors connexion ni de service worker à ce stade.

## 4. Structure Firestore

- `users/{uid}` : prénom, rôle, pays, classe, onboarding, createdAt (aucune adresse e-mail en double).
- `users/{uid}/learning/state` : leçons terminées, tâches et dernière mise à jour.
- `users/{uid}/attempts/{id}` : résultat d’un exercice formatif.
- `lessons/{id}` : auteur, matière, pays, classe, titre, contenu, exemples et questions.
- `parentLinks/{parentUid}_{studentUid}` : lien validé administrativement et nom d'affichage.
- `bookings/{id}` : demande, élève, créneau, matière, enseignant attribué, statut.

Les scores sont calculés **côté client pour entraînement**, pas pour des examens officiels, une certification ou une décision scolaire : les réponses sont lisibles par le client et ces scores ne constituent pas une preuve inviolable. Pour les évaluations officielles, il faudra un backend autoritaire qui masque les réponses, valide les tentatives et calcule la note.

## 5. Tests et production

`npm test` teste les calculs de score et de progression. `npm run typecheck` contrôle TypeScript. `npm run build` compile le projet.

Les tests de sécurité Firebase nécessitent les émulateurs, incluant Java pour Firestore : voir `tests/firestore.rules.test.mjs`. Exécuter uniquement sur le projet factice local `demo-cap-junior` :

```powershell
npx firebase-tools emulators:exec --only firestore --project demo-cap-junior "npm run test:rules"
```

Ne pas introduire de véritables données d'enfants tant que les tests des règles et des parcours en conditions réelles ne sont pas passés. Établir les conditions d'utilisation, politique de confidentialité, procédure d'autorisation parentale, politique de rétention/suppression, audit des permissions et les procédures de support. Ajouter limitation des abus, App Check, vérification e-mail, journalisation et sauvegardes avant l'ouverture publique. S'assurer que les programmes et contenus ont été validés par les enseignants et la cliente.

La version actuelle n'envoie ni SMS, ni e-mail de tutorat ni paiement. Les demandes sont enregistrées dans la base lorsque Firebase est configuré et doivent être traitées par l’administration.

## 6. Préparer GitHub et Vercel après validation

Créer un dépôt GitHub privé neuf appartenant à la cliente ou à l'agence avec son accord. Importer ce dossier ; `.env.local` et `node_modules` sont exclus par `.gitignore`. Ne pas pousser le dossier vers le dépôt existant Educa Africa. Dans Vercel, importer le nouveau dépôt, sélectionner Next.js, renseigner les six variables Firebase de `.env.example`, désactiver les émulateurs et autoriser le domaine dans Firebase Authentication. Déployer seulement après validation des tests.

Documentation officielle : [Firebase Authentication](https://firebase.google.com/docs/auth/web/password-auth), [Firestore Security Rules](https://firebase.google.com/docs/firestore/security/rules-conditions), [Firebase Emulator Suite](https://firebase.google.com/docs/emulator-suite).
