# 10 — Projet fil rouge : cahier des charges « Atelier Angular »

> 🎯 **Objectif** — Disposer d'un cahier des charges complet, testable et réaliste pour construire l'application **Atelier Angular** : vision, personas, user stories, sitemap, spécification de chaque page, modèle de données, états UI, accessibilité, sécurité et Definition of Done. C'est le document de référence des Phases 1 à 7.

---

## 1. Vision du produit

**Atelier Angular** est une application web de démonstration **open source** qui sert de vitrine et de terrain de pratique pour apprendre Angular 22 + Tailwind CSS 4. Elle simule un parcours d'apprentissage :

1. Un visiteur découvre le projet sur une **landing page** claire et attrayante.
2. Il crée un **compte fictif**, reçoit un **code OTP de démonstration** (affiché dans l'interface), vérifie son e-mail.
3. Il se **connecte**, explore un **dashboard** avec sa progression, ses modules, son activité, son profil et ses paramètres.
4. Il peut **se déconnecter**, **modifier son mot de passe** (mot de passe oublié → réinitialisation) et **changer de thème**.
5. Tout est **simulé côté navigateur** : aucun serveur applicatif, aucune donnée réelle, aucun e-mail envoyé.

**Signature** : « Apprendre Angular en construisant, comprendre en expliquant, maîtriser sans dépendre de l'IA. »

### 1.1 Objectifs

| # | Objectif | Indicateur de réussite |
| --- | --- | --- |
| O1 | Pédagogie | Un débutant peut refaire le parcours en lisant `docs/` et le code |
| O2 | Qualité UI/UX | Interface cohérente, responsive 375→1440 px, thème clair/sombre, accessible WCAG AA |
| O3 | Modernité Angular | Standalone, signals, zoneless, Signal Forms, lazy routes, guards, resource, SSR/prerender |
| O4 | Fiabilité | Parcours d'auth complet, validé, avec états d'erreur et cas limites gérés ; tests Vitest sur la logique |
| O5 | Open source | Dépôt public, licence MIT, README, CONTRIBUTING, doc, CI, démo déployée |
| O6 | Autonomie | Journal de bord tenu, décisions tracées, code compris et explicable |

### 1.2 Non-objectifs (hors périmètre)

- ❌ Vrai backend, vraie base de données, vrais e-mails/SMS, vrai paiement.
- ❌ Authentification OAuth (Google, GitHub) — bonus lointain éventuel.
- ❌ Application multi-locale (i18n) — l'interface est en français uniquement.
- ❌ Application mobile native.
- ❌ Stockage de données personnelles réelles.
- ❌ Sécurité de niveau production pour le mock (voir doc 07 §7).

---

## 2. Personas

| Persona | Profil | Objectif | Contraintes |
| --- | --- | --- | --- |
| **Yanis, 24 ans, développeur junior** | Connaît HTML/CSS/JS, un peu de TypeScript. Veut apprendre Angular pour décrocher un poste en entreprise. | Comprendre les concepts, voir un projet complet, le montrer en entretien. | Manque de temps (1 h/jour), peur d'être submergé, tente de copier l'IA. |
| **Camille, 31 ans, développeuse front** | Expérimentée React/Vue, découvre Angular 22. | Comparer les modèles mentaux, évaluer la qualité du code et de la doc. | Exigeante sur l'architecture, les tests et l'accessibilité. |
| **Élodie, 38 ans, mentor/recruteuse** | Évalue des profils ou accompagne des juniors. | Lire la doc, cloner, lancer le projet en 5 minutes, évaluer la démarche. | Veut des instructions claires, pas de setup mystérieux. |

Conséquences produit : lire le parcours sans compte est possible ; les identifiants de démo sont visibles ; le code et la doc sont lisibles ; le README permet de lancer le projet rapidement.

---

## 3. User stories et critères d'acceptation

Légende : **Étant donné** (contexte) / **Quand** (action) / **Alors** (résultat attendu).

| ID | En tant que… | Je veux… | Critères d'acceptation |
| --- | --- | --- | --- |
| **US-01** | Visiteur | voir une landing page qui explique le projet | `/` s'affiche en < 2,5 s en local ; hero, bénéfices, fonctionnalités, étapes, CTA, footer ; responsive ; thème clair/sombre ; `<h1>` unique ; liens vers `/auth/register` et `/auth/login`. |
| **US-02** | Visiteur | créer un compte fictif | Étant donné le formulaire rempli avec des valeurs valides et CGU cochées, quand je soumets, alors un compte non vérifié est créé et je suis redirigé vers `/auth/verify-otp?email=…` avec le code OTP de démo affiché. Les champs invalides affichent un message clair ; un e-mail déjà utilisé renvoie une erreur sur le champ e-mail. |
| **US-03** | Visiteur | vérifier mon e-mail avec un code OTP à 6 chiffres | Un code correct et non expiré ouvre la session et redirige vers `/dashboard/overview`. Un code faux affiche les essais restants ; 3 échecs invalident le challenge ; un code expiré propose d'en demander un nouveau ; le renvoi est bloqué 30 s. |
| **US-04** | Visiteur | me connecter avec le compte de démo ou mon compte | Le bouton « Remplir le compte de démo » remplit `demo@atelier-angular.dev` / `Demo1234!`. Des identifiants corrects ouvrent la session et respectent `returnUrl` s'il est sûr, sinon redirigent vers `/dashboard/overview`. Des identifiants incorrects affichent le message générique. Un compte non vérifié est redirigé vers l'OTP. |
| **US-05** | Visiteur | demander un lien de mot de passe oublié | La confirmation est toujours identique, que l'e-mail existe ou non. En mode démo, si le compte existe, un encart affiche le lien simulé `/auth/reset-password?token=…`. |
| **US-06** | Visiteur | réinitialiser mon mot de passe | Avec un jeton valide et un nouveau mot de passe conforme + confirmation identique, le mot de passe est modifié, le jeton est invalidé, et je suis redirigé vers `/auth/login?reset=success` avec un message de succès. Un jeton expiré/invalide/déjà utilisé affiche un écran dédié avec un lien pour redemander un lien. |
| **US-07** | Utilisateur connecté | accéder à mon espace personnel | `/dashboard/**` redirige vers `/auth/login?returnUrl=…` si je ne suis pas connecté. Une fois connecté, j'accède à Vue d'ensemble, Profil, Paramètres. |
| **US-08** | Utilisateur connecté | voir ma progression et mon activité | La vue d'ensemble affiche 4 statistiques (modules terminés, leçons, minutes, série), la progression globale, la liste des modules avec statut/barre de progression, et les 5 dernières activités. Les états chargement (skeleton), vide et erreur (réessayer) existent. |
| **US-09** | Utilisateur connecté | consulter et modifier mon profil | Le formulaire affiche prénom, nom, e-mail (lecture seule) ; la validation est en français ; après enregistrement, un toast de succès et l'avatar (initiales) + le nom dans la topbar sont à jour. La session persistée reflète le nouveau nom. |
| **US-10** | Utilisateur connecté | gérer mes préférences | Je peux basculer le thème (clair/sombre/système) ; le choix persiste et s'applique immédiatement, sans FOUC au rechargement. Je peux réinitialiser les données de démonstration (progression/activité/comptes créés) après confirmation. |
| **US-11** | Utilisateur connecté | me déconnecter | Le bouton de déconnexion est accessible depuis le menu utilisateur/sidebar ; il efface la session ; toute tentative d'aller sur `/dashboard` redirige vers `/auth/login`. |
| **US-12** | Utilisateur connecté | ne plus voir les pages d'auth comme si j'étais invité | `/auth/login`, `/auth/register`, `/auth/forgot-password` redirigent vers `/dashboard` si je suis déjà connecté. `/auth/verify-otp` et `/auth/reset-password` restent accessibles (états gérés dans la page). |
| **US-13** | Visiteur | comprendre où je suis et revenir en arrière | Toute URL inconnue affiche une page 404 avec un titre, un message et des liens vers `/` et `/auth/login`. Chaque route a un `title` d'onglet cohérent (`Page — Atelier Angular`). |
| **US-14** | Visiteur / utilisateur | utiliser l'interface au clavier, sur mobile, en mode sombre et avec un lecteur d'écran | Navigation clavier complète, focus visible, contrastes AA, `aria-*` corrects, cibles tactiles ≥ 44 px, aucun débordement horizontal à 375 px, `prefers-reduced-motion` respecté. |
| **US-15** | Contributeur | comprendre et lancer le projet | Le README permet `npm install`, `npm start`, `npm test`, `npm run build` ; la doc couvre architecture, routing, forms, mock, SSR ; les conventions sont écrites. |

---

## 4. Sitemap et routes

| URL | Page | Layout | Accès | Rendu serveur cible |
| --- | --- | --- | --- | --- |
| `/` | `Home` (landing) | `PublicLayout` | Public | `Prerender` |
| `/auth` | redirection → `/auth/login` | `AuthLayout` | `guestGuard` | `Client` |
| `/auth/login` | `Login` | `AuthLayout` | `guestGuard` | `Client` |
| `/auth/register` | `Register` | `AuthLayout` | `guestGuard` | `Client` |
| `/auth/verify-otp` | `OtpVerify` | `AuthLayout` | Public (état géré par la page) | `Client` |
| `/auth/forgot-password` | `ForgotPassword` | `AuthLayout` | `guestGuard` | `Client` |
| `/auth/reset-password` | `ResetPassword` | `AuthLayout` | Public (jeton vérifié par la page) | `Client` |
| `/dashboard` | redirection → `/dashboard/overview` | `DashboardLayout` | `authGuard` | `Client` |
| `/dashboard/overview` | `Overview` | `DashboardLayout` | `authGuard` | `Client` |
| `/dashboard/profile` | `Profile` | `DashboardLayout` | `authGuard` | `Client` |
| `/dashboard/settings` | `Settings` | `DashboardLayout` | `authGuard` | `Client` |
| `/design-system` (optionnel, bonus) | Galerie des composants UI | `PublicLayout` ou autonome | Public ou protégé (au choix) | `Prerender` |
| `/**` | `NotFound` | Autonome | Public | `Prerender` |

Le détail du routage (config, lazy loading, guards, `returnUrl`) est dans [04 — Routage & navigation](./04-routage-navigation.md).

---

## 5. Spécifications détaillées des pages

### 5.1 `Home` — landing page (`/`)

**Objectif** : convaincre en 10 secondes et diriger vers l'inscription ou la connexion.

| Section | Contenu | Détails |
| --- | --- | --- |
| Navbar (`PublicLayout`) | Logo texte « Atelier Angular », ancres (Fonctionnalités, Parcours, FAQ), bascule de thème, « Se connecter », CTA « Créer un compte » | Menu mobile accessible (`aria-expanded`, fermeture Échap) |
| Hero | H1 : « Apprenez Angular 22 en construisant une vraie application. » ; sous-titre 2 lignes ; CTA primaire « Créer mon compte » → `/auth/register`, secondaire « Voir le parcours » → `#parcours` ; visuel léger (carte de code stylisée ou aperçu dashboard en HTML/CSS, pas de grosse image) | LCP = texte/HTML, pas d'image lourde |
| Bandeau de confiance | 4 arguments courts : 100 % pratique, Open source MIT, Accessible WCAG AA, SSR & mock inclus | Icônes SVG inline |
| Fonctionnalités | 6 cartes : Auth complète (OTP, reset), Dashboard, Design system Tailwind, SSR & hydratation, Tests Vitest, Accessibilité | `id="fonctionnalites"` |
| Comment ça marche | 3 étapes : 1. Créer un compte · 2. Vérifier le code (mode démo) · 3. Explorer le dashboard | Numérotation visuelle |
| Parcours pédagogique | 7 phases (ou 4 blocs) avec lien vers la doc GitHub (`docs/`) | `id="parcours"` |
| FAQ | 4–5 questions (`<details>/<summary>` natif, accessible) : « Est-ce gratuit ? », « Ai-je besoin d'un backend ? », « Les données sont-elles réelles ? », « Comment lancer le projet ? » | `id="faq"` |
| CTA final | « Prêt à construire ? » + boutons Créer un compte / Se connecter | Fond contrasté |
| Footer (`PublicLayout`) | Liens Documentation GitHub, Licence MIT, mention « Données de démonstration — aucune donnée réelle », année | 4 colonnes desktop, empilées mobile |

**Compte de démo visible** : encart discret dans le hero ou le CTA final (`demo@atelier-angular.dev` / `Demo1234!`) avec lien vers `/auth/login`.

### 5.2 `Login` (`/auth/login`)

- Titre d'onglet : `Connexion — Atelier Angular`.
- Structure : `AuthLayout` split-screen (panneau marque à gauche : logo, accroche, 3 bénéfices, lien retour accueil ; formulaire à droite).
- Contenu : H1 « Connexion », sous-titre, alerte succès si `?reset=success`, alerte erreur générale (`serverError`), champs e-mail et mot de passe (composants `InputField`/`PasswordInput` ou natifs stylés), lien « Mot de passe oublié ? », bouton primaire pleine largeur « Se connecter » avec état `loading` (`submitting()`), séparateur, encart « Compte de démonstration » + bouton « Remplir le compte de démo », lien « Créer un compte », lien « Retour à l'accueil ».
- Comportement : `AuthService.login()` → si succès, redirection `returnUrl` sûr ou `/dashboard/overview` ; si `email_not_verified`, redirection OTP avec message ; si échec, alerte générique + focus sur l'alerte ou le premier champ.
- États : initial, champs invalides (touchés), chargement, erreur serveur/mock, succès (navigation).

### 5.3 `Register` (`/auth/register`)

- Titre : `Créer un compte — Atelier Angular`.
- Champs : prénom, nom, e-mail, mot de passe (+ `PasswordStrength` en direct), confirmation, case CGU avec lien (modale ou section dépliable ; contenu : projet de démo, données fictives, licence MIT).
- Comportement : `AuthService.register()` ; succès → `/auth/verify-otp?email=…` ; `email_taken` → erreur sur le champ e-mail.
- A11y : labels visibles, `autocomplete` (`given-name`, `family-name`, `email`, `new-password`), erreurs liées (`aria-describedby`), jauge de force annoncée via `aria-live="polite"` et jamais par la couleur seule.
- Lien « J'ai déjà un compte » → `/auth/login`.

### 5.4 `OtpVerify` (`/auth/verify-otp`)

- Titre : `Vérification — Atelier Angular`.
- En-tête : H1 « Vérifier votre adresse e-mail », sous-titre avec e-mail masqué (`c***@atelier-angular.dev`).
- Encart « Mode démo » : affiche le code à 6 chiffres et le temps restant (ou un compte à rebours discret), clairement étiqueté.
- `OtpInput` : 6 cases, `inputmode="numeric"`, `autocomplete="one-time-code"`, collage supporté, chiffres uniquement.
- Actions : bouton « Vérifier le code » (actif quand 6 chiffres), bouton « Renvoyer le code » désactivé avec compte à rebours 30 s, lien « Modifier l'adresse e-mail » → `/auth/register`, lien « Retour à la connexion ».
- Erreurs : code invalide (essais restants), expiré (proposer renvoi), trop d'essais (demander un nouveau code), absence de challenge (message + liens).
- Succès : session ouverte, navigation `/dashboard/overview`.

### 5.5 `ForgotPassword` (`/auth/forgot-password`)

- Titre : `Mot de passe oublié — Atelier Angular`.
- Champ e-mail, bouton « Envoyer le lien », lien retour connexion.
- Après envoi : message de confirmation générique ; en mode démo et si le compte existe : encart « Lien de démonstration » avec bouton/lien vers `/auth/reset-password?token=…`.
- Jamais d'indication sur l'existence du compte dans le message principal.

### 5.6 `ResetPassword` (`/auth/reset-password?token=…`)

- Titre : `Réinitialiser le mot de passe — Atelier Angular`.
- À l'ouverture : validation du jeton (`inspectResetToken`).
  - `valid` : formulaire nouveau mot de passe + jauge + confirmation + bouton « Réinitialiser ».
  - `expired` : alerte « Ce lien a expiré. » + lien « Demander un nouveau lien ».
  - `used` : alerte « Ce lien a déjà été utilisé. » + lien connexion.
  - `unknown`/absent : alerte « Lien invalide. » + lien « Demander un nouveau lien ».
- Succès : navigation `/auth/login?reset=success`.

### 5.7 `DashboardLayout` et navigation connectée

- **Desktop (≥ 1024 px)** : sidebar fixe 260 px (logo, navigation Vue d'ensemble / Profil / Paramètres avec état actif `aria-current="page"`, carte utilisateur en bas : avatar initiales, nom, rôle, bouton déconnexion) + topbar (titre de page ou fil d'Ariane, bascule de thème, menu utilisateur) + contenu `max-w-6xl p-6 lg:p-8`.
- **Mobile** : topbar avec bouton hamburger (`aria-expanded`, `aria-controls`), drawer latéral (overlay, focus piégé, fermeture Échap et clic extérieur, retour du focus au bouton), contenu `px-4 py-6`.
- **Lien d'évitement** « Aller au contenu » en premier élément focusable.
- **Utilisateur** : lit `AuthService.currentUser()` (signal) ; si null (course avec la restauration), redirige vers la connexion.

### 5.8 `Overview` (`/dashboard/overview`)

- Titre : `Vue d'ensemble — Atelier Angular`.
- Accueil personnalisé : « Bonjour Camille 👋 » + phrase d'encouragement basée sur la progression.
- **4 `StatCard`** : Modules terminés (x / y), Leçons terminées, Minutes d'apprentissage, Série actuelle (jours). Chaque carte a icône décorative, label, valeur, sous-texte.
- **Progression globale** : barre/cercle CSS (pas de librairie de graphiques au départ), pourcentage, texte accessible.
- **Modules** : liste/grille de cartes (titre, résumé, niveau, durée, statut via `Badge`, barre de progression, leçons x/y). Interaction : bouton « Continuer » ou « Commencer » (peut être un simple feedback/toast ou mise à jour de la progression mock — à définir en Phase 5 ; éviter les boutons morts).
- **Activité récente** : 5 derniers événements triés par date décroissante (icône par type, titre, description, date relative ou formatée `fr-FR`).
- **États** : chargement (squelettes `Skeleton`), erreur (alerte + bouton Réessayer → `reload()`), vide (état vide explicite), succès.
- **Actions** : bouton « Réinitialiser la démo » dans Paramètres uniquement (pas ici).

### 5.9 `Profile` (`/dashboard/profile`)

- Titre : `Profil — Atelier Angular`.
- Carte identité : avatar initiales, nom complet, e-mail, rôle (`Badge`), date de création du compte (formatée).
- Formulaire : prénom, nom (mêmes règles qu'à l'inscription), e-mail en lecture seule (avec explication « L'adresse e-mail ne peut pas être modifiée dans la démo »), bouton « Enregistrer les modifications » (désactivé si aucune modification ou formulaire invalide), toast de succès, mise à jour de l'utilisateur dans la session et la topbar.
- Optionnel : section « Sécurité » avec bouton « Changer mon mot de passe » (renvoie vers le flux reset ou un formulaire dédié mock — bonus).

### 5.10 `Settings` (`/dashboard/settings`)

- Titre : `Paramètres — Atelier Angular`.
- **Apparence** : choix clair / sombre / système (radio group accessible ou segmented control), appliqué immédiatement et persisté.
- **Données de démonstration** : bouton danger « Réinitialiser les données de démonstration » → modale de confirmation (focus piégé, Échap) → `DataApi.resetDemoData()`, toast, recharge des données du dashboard.
- **À propos** : version de l'application, lien vers la documentation, licence MIT, mention « Démo — aucune donnée réelle ».
- **Compte** : bouton « Se déconnecter » (secondaire/danger), ou uniquement dans la sidebar (ne pas dupliquer sans raison).

### 5.11 `NotFound` (`/**`)

- Titre : `Page introuvable — Atelier Angular`.
- Contenu : code visuel « 404 », H1 « Cette page n'existe pas (ou plus). », phrase rassurante, boutons « Retour à l'accueil » et « Se connecter » (ou « Mon espace » si connecté).
- Aucun layout lourd : page autonome centrée, thème clair/sombre.

### 5.12 `AuthLayout`

- Split-screen desktop : panneau gauche `hidden lg:flex` avec gradient discret (tokens de marque), logo texte, accroche, 3 points clés, citation/visuel abstrait léger ; panneau droit centré `max-w-md` avec slot pour la page.
- Mobile : logo compact en haut, formulaire pleine largeur, lien retour accueil.
- Un seul `<h1>` par écran : c'est la page enfant qui le porte, pas le layout.
- Le formulaire reste lisible et utilisable à 320 px de large.

---

## 6. Modèle de données (récapitulatif)

| Entité | Champs principaux | Source | Persistance |
| --- | --- | --- | --- |
| `User` | `id`, `email`, `firstName`, `lastName`, `role`, `emailVerified`, `createdAt` (+ `demoPassword` fictif dans le stockage mock uniquement) | Seed + inscriptions | `atelier-angular:users` (comptes créés) ; seed en code |
| `Session` | `token`, `user`, `createdAt`, `expiresAt` | `MockAuthApi` | `atelier-angular:session` |
| `OtpChallenge` | `email`, `code`, `attemptsLeft`, `expiresAt`, `canResendAt` | `MockAuthApi` | `atelier-angular:otp` |
| `ResetToken` | `token`, `email`, `expiresAt`, `usedAt` | `MockAuthApi` | `atelier-angular:reset-tokens` |
| `LearningModule` | `id`, `title`, `summary`, `durationMinutes`, `level`, `status`, `progress`, `lessonsDone`, `lessonsTotal` | Seed + progression | `atelier-angular:progress` (par utilisateur) |
| `ActivityEvent` | `id`, `type`, `title`, `description`, `occurredAt` | Seed + événements | `atelier-angular:activity` |
| `DashboardStats` | `modulesCompleted`, `modulesTotal`, `lessonsCompleted`, `minutesLearned`, `currentStreakDays`, `overallProgress` | **Calculé** (jamais stocké) | — |
| `ThemePreference` | `'light' \| 'dark' \| 'system'` | `ThemeService` | `atelier-angular:theme` |

Les types détaillés et les seeds sont dans [07](./07-formulaires-auth-mock.md#43-modèle-de-données-dauthentification) et [08](./08-services-etat-donnees-mock.md#4-lapi-simulée-mockauthapi--mockdataapi).

### 6.1 Contrat `MockAuthApi` / `MockDataApi` (résumé)

```text
AUTH_API
  login(credentials)                  → Result<Session>
  register(payload)                   → Result<OtpChallenge>
  verifyOtp(email, code)              → Result<Session>
  resendOtp(email)                    → Result<OtpChallenge>
  requestPasswordReset(email)         → Result<{ demoLink?: string }>
  inspectResetToken(token)            → Result<ResetToken>
  resetPassword(token, newPassword)   → Result<void>

DATA_API
  loadDashboard(userId)               → Promise<DashboardData>
  updateProfile(userId, patch)        → Promise<Result<User>>
  saveProgress(userId, moduleId, progress) → Promise<Result<LearningModule>>
  resetDemoData()                     → Promise<void>
```

---

## 7. Design system et exigences UI/UX

| Élément | Exigence |
| --- | --- |
| Tokens | Palette `brand-*`, tokens sémantiques (`surface`, `surface-raised`, `text-strong`, `text-body`, `text-muted`, `border-subtle`), rayons (`rounded-control`, `rounded-card`), ombre `shadow-card` — définis dans `src/styles.css` (voir doc 06) |
| Thème | Clair/sombre/système, classe `.dark` sur `<html>`, script anti-FOUC, persistance `atelier-angular:theme` |
| Typographie | Une seule famille (Inter + replis système), échelle 6 rôles max, `text-balance` sur les titres |
| Composants UI | `Button`, `InputField`, `PasswordInput`, `PasswordStrength`, `OtpInput`, `Card`, `Alert`, `Badge`, `Avatar`, `Spinner`, `Skeleton`, `EmptyState`, `StatCard`, `ToastContainer`, `ThemeToggle` (+ `Modal` Phase 5) |
| Responsive | Mobile-first, validé à 320/375/768/1024/1440 px, aucun scroll horizontal |
| Accessibilité | WCAG 2.2 AA : contrastes, clavier, focus visible, labels, ARIA justifié, cibles ≥ 24 px (44 px visé), `prefers-reduced-motion` |
| Mouvement | 150–250 ms, sobre, jamais porteur d'information seul |
| Ton | Français, vouvoiement, verbes d'action, erreurs actionnables |

---

## 8. Exigences non fonctionnelles

| Domaine | Exigence | Vérification |
| --- | --- | --- |
| Performance | LCP < 2,5 s, CLS < 0,1, INP < 200 ms en local ; bundle initial sous les budgets `angular.json` | Lighthouse, `npm run build`, onglet Network |
| Compatibilité | Dernières versions Chrome, Edge, Firefox, Safari | Test manuel |
| SEO | `<html lang="fr">`, titres uniques par route, meta description, Open Graph sur l'accueil, HTML sémantique | `Ctrl+U`, inspection `<head>` |
| Accessibilité | WCAG 2.2 AA sur les parcours clés | Clavier, axe DevTools, Lighthouse, lecteur d'écran (NVDA/VoiceOver) |
| Sécurité | Aucun secret, données fictives, `returnUrl` validé, messages génériques, pas d'`innerHTML` | Revue de code, checklist doc 14 |
| Maintenabilité | TypeScript strict, pas de `any`, architecture `core/shared/features`, doc à jour | `npm run build`, revue, `docs/JOURNAL.md` |
| Tests | Logique métier (mock, guards, services, composants clés) couverte par Vitest | `npm test -- --watch=false` |
| Open source | MIT, README, CONTRIBUTING, issues/PR, CI | GitHub |

---

## 9. Definition of Done

### 9.1 Pour une page ou un composant

- [ ] Spécification relue (cette page + doc 06/07/08).
- [ ] Généré avec la CLI, rangé au bon endroit, nommé selon les conventions.
- [ ] TypeScript strict, aucun `any` non justifié, aucun `TODO` oublié.
- [ ] Tous les états : chargement, vide, erreur, succès, désactivé.
- [ ] Responsive vérifié à 375, 768, 1440 px — aucun débordement.
- [ ] Thème clair **et** sombre vérifiés, contrastes AA.
- [ ] Clavier, focus visible, labels, `aria-*`, Échap sur les surfaces superposées.
- [ ] Route déclarée avec `title` (si page) + mode de rendu serveur cohérent.
- [ ] Test(s) Vitest pertinent(s) ajouté(s) et vert(s).
- [ ] `npm run build` passe (budgets compris).
- [ ] Documentation mise à jour si le comportement ou l'architecture change.
- [ ] Entrée dans `docs/JOURNAL.md` + commit Conventional Commits.

### 9.2 Pour une phase

- [ ] Toutes les user stories visées satisfont leurs critères d'acceptation.
- [ ] Parcours complet testé manuellement de bout en bout (clavier + souris/tactile).
- [ ] `npm test -- --watch=false` et `npm run build` verts.
- [ ] Aucune régression sur les phases précédentes.
- [ ] Journal de phase + rétrospective (ce qui a marché, ce qui a coincé, prochaine étape).

---

## 10. Scénarios d'acceptation manuels (fin de Phase 4/5)

1. **Parcours nominal inscription** : `/` → Créer un compte → remplir le formulaire valide → OTP affiché → saisir le code démo → dashboard → profil modifié → déconnexion → reconnexion avec le nouveau compte.
2. **Parcours compte de démo** : `/auth/login` → Remplir le compte démo → Se connecter → dashboard (statistiques et modules visibles) → Paramètres → thème sombre → rechargement (thème conservé, pas de flash blanc) → réinitialiser les données de démo → déconnexion.
3. **Protection des routes** : visiteur → `/dashboard/settings` → redirigé vers `/auth/login?returnUrl=%2Fdashboard%2Fsettings` → connexion → retour sur `/dashboard/settings`. Connecté → `/auth/login` → redirigé vers `/dashboard`.
4. **Erreurs de connexion** : mauvais mot de passe → message générique, bouton réactivé, focus visible. E-mail invalide → erreur de champ après interaction.
5. **OTP** : mauvais code ×3 → challenge bloqué, message et action de renvoi ; renvoi trop tôt → bouton désactivé ; après 30 s → nouveau code affiché en démo ; code valide → dashboard.
6. **Mot de passe oublié** : e-mail inconnu → message générique, aucun lien ; e-mail connu → lien de démo → jeton valide → nouveau mot de passe → redirection login avec alerte succès → connexion avec le nouveau mot de passe.
7. **Jeton de reset** : URL avec jeton bidon → écran « lien invalide » ; réutiliser un lien déjà utilisé → « déjà utilisé » ; attendre l'expiration (ou simuler avec l'horloge de test) → « expiré ».
8. **Responsive & a11y** : parcours complet à 375 px au clavier uniquement ; lecteur d'écran sur Login + OTP ; contraste vérifié en clair et sombre ; `prefers-reduced-motion` activé.
9. **SSR & prod** : `npm run build` + `npm run serve:ssr:learn-angular` ; `/` pré-rendue, `/auth/login` en Client sans erreur d'hydratation, 404 correcte.
10. **URL inconnue** : `/nimporte-quoi` → page 404 avec liens fonctionnels.

---

## 11. Découpage par phases (vue d'ensemble)

| Phase | Livre | User stories couvertes |
| --- | --- | --- |
| 1 — Fondations | Tokens, shell, Home minimale, Button, routing de base | US-01 (v1) |
| 2 — Routing & UI kit | Layouts, UI kit, 404, routes auth/dashboard coquilles | US-12, US-13 (partiel) |
| 3 — Écrans d'auth | Login/Register/OTP/Forgot/Reset avec Signal Forms, sans logique mock complète | US-02 à US-06 (UI) |
| 4 — Services & mock | Modèles, StorageService, MockAuthApi, AuthService, guards, flux complets | US-02 à US-07, US-11, US-12 |
| 5 — Dashboard | Overview, Profil, Paramètres, thème, toasts, données mock | US-08, US-09, US-10 |
| 6 — Qualité | SSR cible, tests, a11y, responsive, performance, Lighthouse | US-14 + DoD |
| 7 — Open source & release | CI, déploiement, README final, release v0.1.0 | US-15 + O5 |

Le détail (tâches, exercices, critères de sortie) est dans [11 — Parcours d'apprentissage](./11-parcours-apprentissage.md). L'état d'avancement réel est tenu dans [JOURNAL.md](./JOURNAL.md).

---

## 12. Bonus (après la v0.1.0)

- Page `/design-system` : galerie interactive des composants (états, variantes, thème).
- Vue « Progression détaillée » : marquer une leçon terminée et recalculer la progression.
- `Modal` accessible (CDK/Angular Aria ou `<dialog>`), menu utilisateur, combobox.
- Mode « admin » avec liste des comptes fictifs.
- Vraie API locale Express dans `server.ts` (`/api/*`) + `HttpAuthApi`.
- PWA (service worker), animations de vues (`withViewTransitions`), i18n FR/EN.
- Comparaison documentée Reactive Forms ↔ Signal Forms sur le formulaire de connexion.

---

## 🧪 À faire

1. Relisez chaque user story et cochez celles dont les critères d'acceptation sont clairs pour vous.
2. Choisissez 3 critères d'acceptation et transformez-les en tests Vitest (sur papier) : lesquels sont unitaires, lesquels sont manuels ?
3. Dessinez le wireframe fil de fer de `Home` (mobile + desktop) et de `Overview`.
4. Ouvrez `docs/JOURNAL.md` et notez la première story que vous attaquerez en Phase 1.

## 📚 Sources

- [angular.dev — Style guide](https://angular.dev/style-guide)
- [angular.dev — Accessibility best practices](https://angular.dev/best-practices/a11y)
- [WCAG 2.2 (W3C)](https://www.w3.org/TR/WCAG22/)
- [web.dev — Core Web Vitals](https://web.dev/articles/vitals)
- [OWASP — Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)

➡️ Suivant : [11 — Parcours d'apprentissage](./11-parcours-apprentissage.md)
