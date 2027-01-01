# Phase 2 — Routing avancé, layouts & UI kit

> **Guide complet de la Phase 2 d'Atelier Angular** : ce qui a été construit, pourquoi, comment le lire, le lancer, le tester — et comment chaque composant, layout et route a été créé pas à pas.

Cette phase pose **toute la structure de navigation et les composants réutilisables** avant les pages métier d'authentification (Phase 3) et le tableau de bord connecté (Phase 5).

- **Prérequis** : avoir lu [04 — Routage & navigation](../04-routage-navigation.md), [05 — Composants, pages, templates](../05-composants-pages-templates.md), [06 — Tailwind, design system, UI/UX](../06-tailwind-design-system-ui-ux.md) et [14 — Conventions, qualité, a11y, tests](../14-conventions-qualite-accessibilite-tests.md).
- **Journal détaillé de la session** : [2027-01-01 — Phase 2 : routing, layouts et UI kit](../journal/2027-01-01-phase-2-routing-ui-kit.md).
- **Journal de bord** : [JOURNAL.md](../JOURNAL.md).
- **Feuille de route** : [11 — Parcours d'apprentissage](../11-parcours-apprentissage.md#phase-2--routing-avancé-layouts--ui-kit-).

---

## 1. Cloner, installer et lancer le projet

Le dépôt est public : vous pouvez tout relancer chez vous pour explorer le code et les écrans de la Phase 2.

```bash
# Cloner le dépôt public
git clone https://github.com/patrick26-Developer/learn-angular.git
cd learn-angular

# Installer les dépendances (Node.js 22+ recommandé, testé avec Node 26 et npm 11)
npm install

# Lancer le serveur de développement (http://localhost:4200)
npm start

# Lancer les tests unitaires Vitest en une passe
npm test -- --watch=false

# Construire la version de production (navigateur + serveur SSR + pré-rendu)
npm run build

# Servir le build de production sur http://localhost:4000
npm run serve:ssr:learn-angular
```

> Besoin d'aide sur les commandes, les ports ou le dépannage ? Voir [02 — Installation, outils, commandes](../02-installation-outils-commandes.md).

### URLs à explorer une fois `npm start` lancé

| URL | Ce que vous voyez | Statut |
| --- | --- | --- |
| `/` | Accueil public (Phase 1) dans `PublicLayout` | Définitif |
| `/design-system` | Galerie de tous les composants du kit UI | Définitif (accessible depuis le footer) |
| `/design-system/preview/auth` | Aperçu temporaire de `AuthLayout` | **Temporaire** — retiré en Phase 3 |
| `/design-system/preview/dashboard` | Aperçu temporaire de `DashboardLayout` (redirige vers `overview`) | **Temporaire** — retiré en Phase 3/5 |
| `/design-system/preview/dashboard/profile` | Aperçu de `DashboardLayout` sur « Profil » | **Temporaire** |
| `/design-system/preview/dashboard/settings` | Aperçu de `DashboardLayout` sur « Paramètres » | **Temporaire** |
| `/auth/login` et `/auth/register` | Pages provisoires `ComingSoon` (décision D-011) | **Temporaire** — remplacées en Phase 3 |
| `/une-url-inconnue` | Page 404 `NotFound` avec le titre « Page introuvable — Atelier Angular » | Définitif |

> **En développement (`npm start`)**, `/une-url-inconnue` répond en HTTP 200 avec la coquille cliente, puis Angular affiche `NotFound` et met le titre à jour. **En production (`npm run serve:ssr:learn-angular`)**, la même URL répond avec un **vrai statut HTTP 404** et le HTML de `NotFound` déjà rendu côté serveur. Explication complète dans [06 — 404, routes et SSR](./06-not-found-routes-et-ssr.md).

---

## 2. Les guides de la Phase 2, étape par étape

Chaque étape de construction a son propre guide : objectif, fichiers créés, API, états, accessibilité, tests et vérification manuelle.

| # | Guide | Ce que vous y apprenez | Composants / fichiers |
| --- | --- | --- | --- |
| 1 | [Composants de base : Card, Alert, Badge](./01-composants-base.md) | Projection de contenu (`ng-content`), variantes par dictionnaire de classes littérales, rôles ARIA, événement de fermeture | `shared/ui/card`, `alert`, `badge` |
| 2 | [Identité et états : InitialsPipe, Avatar, Skeleton, EmptyState](./02-identite-et-etats.md) | Pipe pur, repli sur initiales, image décorative, squelette de chargement, état vide avec action projetée | `shared/pipes/initials-pipe.ts`, `shared/ui/avatar`, `skeleton`, `empty-state` |
| 3 | [Formulaires, progression et statistiques](./03-formulaires-progression-statistiques.md) | `model()` (liaison bidirectionnelle), `aria-describedby` / `aria-invalid`, bascule d'affichage mot de passe, `role="progressbar"`, liste de description `<dl>` | `shared/ui/input-field`, `password-input`, `progress-bar`, `stat-card` |
| 4 | [AuthLayout : écran scindé marque / formulaire](./04-auth-layout.md) | Layout routé avec `<router-outlet />`, responsive `lg:`, panneau de marque décoratif, un seul `h1` porté par la page enfant | `shared/layout/auth-layout` |
| 5 | [DashboardLayout : sidebar, topbar et tiroir mobile](./05-dashboard-layout.md) | Sidebar fixe, liens relatifs + `routerLinkActive` + `aria-current`, tiroir modal avec piège de focus, Échap, retour du focus | `shared/layout/dashboard-layout` |
| 6 | [404, routes, aperçus et SSR](./06-not-found-routes-et-ssr.md) | Route wildcard `'**'` en dernier, fichiers de routes vides, routes d'aperçu temporaires, `app.routes.server.ts` (pré-rendu explicite + 404 serveur), `allowedHosts` | `features/not-found`, `features/auth/auth.routes.ts`, `features/dashboard/dashboard.routes.ts`, `app.routes.ts`, `app.routes.server.ts`, `angular.json` |
| 7 | [La galerie /design-system](./07-galerie-design-system.md) | Page vitrine du kit UI, démonstrations interactives, liens vers les aperçus de layouts | `features/design-system` |

---

## 3. Ce que contient la Phase 2 (vue d'ensemble)

### 3.1 Nouveaux composants du kit UI (`src/app/shared/ui/`)

| Composant | Sélecteur | Rôle | Inputs / Outputs principaux | Guide |
| --- | --- | --- | --- | --- |
| `Card` | `app-card` | Conteneur avec en-tête et actions projetés | Slots `[cardTitle]`, `[cardActions]`, contenu libre | [01](./01-composants-base.md) |
| `Alert` | `app-alert` | Message contextuel coloré, fermable en option | `variant`, `title`, `dismissible` ; sortie `dismissed` | [01](./01-composants-base.md) |
| `Badge` | `app-badge` | Étiquette d'état | `variant`, `dot` | [01](./01-composants-base.md) |
| `Avatar` | `app-avatar` | Initiales ou image ronde | `name`, `imageSrc`, `size`, `decorative` | [02](./02-identite-et-etats.md) |
| `Skeleton` | `app-skeleton` | Bloc de chargement pulsant | Aucun : la taille vient des classes de l'hôte | [02](./02-identite-et-etats.md) |
| `EmptyState` | `app-empty-state` | État vide explicatif | `title`, `description`, `iconPath` ; action projetée | [02](./02-identite-et-etats.md) |
| `InputField` | `app-input-field` | Champ de formulaire avec label, aide et erreur | `value` (model), `id`, `label`, `type`, `hint`, `error`, `required`, `disabled`, `readOnly`… | [03](./03-formulaires-progression-statistiques.md) |
| `PasswordInput` | `app-password-input` | Champ mot de passe avec bouton œil | Mêmes entrées que `InputField` + `value` (model) | [03](./03-formulaires-progression-statistiques.md) |
| `ProgressBar` | `app-progress-bar` | Barre de progression accessible | `value`, `max`, `label`, `showValue` | [03](./03-formulaires-progression-statistiques.md) |
| `StatCard` | `app-stat-card` | Carte de statistique du tableau de bord | `label`, `value`, `detail`, `iconPath` | [03](./03-formulaires-progression-statistiques.md) |

S'y ajoutent `InitialsPipe` (`| initials`, dossier `shared/pipes/`) et les composants déjà livrés en Phase 1 : `Button` et `Spinner`.

### 3.2 Layouts (`src/app/shared/layout/`)

| Layout | Sélecteur | Usage | Guide |
| --- | --- | --- | --- |
| `AuthLayout` | `app-auth-layout` | Panneau de marque (desktop) + zone formulaire `max-w-md` centrée | [04](./04-auth-layout.md) |
| `DashboardLayout` | `app-dashboard-layout` | Sidebar 260 px (desktop), topbar collante, tiroir mobile accessible | [05](./05-dashboard-layout.md) |

### 3.3 Pages (`src/app/features/`)

| Page / fichier | URL | Rôle | Guide |
| --- | --- | --- | --- |
| `NotFound` | `/**` (toute URL inconnue) | Page 404 autonome, sans layout | [06](./06-not-found-routes-et-ssr.md) |
| `DesignSystem` | `/design-system` | Galerie des composants et de leurs états | [07](./07-galerie-design-system.md) |
| `auth.routes.ts` | — | Tableau `AUTH_ROUTES` vide, prêt pour `loadChildren` en Phase 3 | [06](./06-not-found-routes-et-ssr.md) |
| `dashboard.routes.ts` | — | Tableau `DASHBOARD_ROUTES` vide, prêt pour `loadChildren` en Phase 5 | [06](./06-not-found-routes-et-ssr.md) |

### 3.4 Configuration serveur et sécurité

- `src/app/app.routes.server.ts` : pré-rendu **explicite** des pages statiques connues, puis catch-all `'**'` en `RenderMode.Server` avec `status: 404`.
- `angular.json` : `security.allowedHosts` vaut `["localhost", "127.0.0.1"]` pour autoriser le serveur SSR local (voir [06](./06-not-found-routes-et-ssr.md) et [09](../09-serveur-ssr-configuration.md)).

---

## 4. Historique des commits de la Phase 2

La Phase 2 a été construite sur la branche `feat/phase-2-routing-ui-kit`, avec **un commit par étape** :

| Commit | Message | Contenu |
| --- | --- | --- |
| `720a893` | `feat(ui): add card, alert and badge` | Card, Alert, Badge + tests |
| `50a9c97` | `feat(ui): add avatar, skeleton and empty state` | InitialsPipe, Avatar, Skeleton, EmptyState + tests |
| `b880ed8` | `feat(ui): add input field, password input and progress bar` | InputField, PasswordInput, ProgressBar + tests |
| `f2e70b3` | `feat(ui): add stat card` | StatCard + tests |
| `3f59d51` | `feat(layout): add auth layout` | AuthLayout + tests |
| `fceb661` | `feat(layout): add dashboard layout` | DashboardLayout + tests |
| `2107489` | `feat(design-system): add component gallery` | Page `/design-system` + tests |
| `b02bd4d` | `feat(routing): add not found page, layout previews and wildcard route` | NotFound, `auth.routes.ts`, `dashboard.routes.ts`, aperçus, wildcard + tests |
| `45ad421` | `fix(ssr): allow local hosts and render 404 for unknown routes` | `allowedHosts`, `app.routes.server.ts`, tests de config serveur |

---

## 5. Vérifier la Phase 2 soi-même

### 5.1 Tests et build

```bash
# 23 fichiers de tests, 83 tests (état à la fin de la Phase 2)
npm test -- --watch=false

# Build de production : 8 routes statiques pré-rendues
npm run build
```

Résultat attendu au build :

- `Initial total` : **330,93 kB** brut / **85,30 kB** transféré (budget initial : 500 kB d'avertissement, 1 MB d'erreur).
- `Prerendered 8 static routes.` (les 9 entrées `Prerender` de `app.routes.server.ts` incluent la redirection de l'aperçu dashboard, qui ne produit pas de fichier HTML).
- Chunks lazy : `design-system` 29,45 kB, `home` 20,35 kB, `public-layout` 10,96 kB, `dashboard-layout` 10,84 kB, `auth-layout` 5,03 kB, `not-found` 2,69 kB, `coming-soon` 2,39 kB.

### 5.2 Vérifier le serveur SSR de production

```bash
npm run build
npm run serve:ssr:learn-angular
```

Dans un autre terminal (ou avec `curl.exe` sous Windows) :

```bash
# Accueil pré-rendu : 200
curl -i http://localhost:4000/

# Galerie et aperçus : 200
curl -i http://localhost:4000/design-system
curl -i -L http://localhost:4000/design-system/preview/auth
curl -i -L http://localhost:4000/design-system/preview/dashboard

# URL inconnue : vrai statut HTTP 404 + HTML de NotFound
curl -i http://localhost:4000/inconnu
```

| Requête | Statut attendu | Titre dans le HTML |
| --- | --- | --- |
| `/` | `200` | Atelier Angular — Apprendre Angular 22 en construisant |
| `/design-system` | `200` | Design system — Atelier Angular |
| `/design-system/preview/auth` | `200` | Aperçu AuthLayout — Atelier Angular |
| `/design-system/preview/dashboard` | `200` après redirection | Vue d’ensemble — Aperçu — Atelier Angular |
| `/design-system/preview/dashboard/profile` | `200` | Profil — Aperçu — Atelier Angular |
| `/design-system/preview/dashboard/settings` | `200` | Paramètres — Aperçu — Atelier Angular |
| `/inconnu` ou `/foo/bar` | `404` | Page introuvable — Atelier Angular |

### 5.3 Checklist de recette manuelle (navigateur)

- [ ] À **375 px** et **1440 px**, en **clair** et en **sombre** : aucun débordement horizontal, un seul `h1` visible par page.
- [ ] `/` : `PublicLayout` (header + footer), menu mobile ouvrable, fermable avec **Échap** (le focus revient sur le bouton).
- [ ] `/design-system` : l'alerte fermable disparaît au clic sur sa croix et peut être réaffichée ; le bouton œil du mot de passe bascule `password` ↔ `text` sans perdre le focus ; le champ e-mail accepte la saisie.
- [ ] `/design-system/preview/auth` : sur desktop, panneau de marque à gauche + formulaire à droite ; sur mobile, en-tête marque + lien « Accueil ».
- [ ] `/design-system/preview/dashboard` : sidebar visible à partir de 1024 px, hamburger en dessous ; lien actif marqué `aria-current="page"`.
- [ ] Tiroir mobile du dashboard : ouverture → focus sur « Fermer le menu » ; **Tab** et **Maj+Tab** bouclent dans le tiroir ; **Échap** ou clic sur l'overlay ferme et rend le focus au hamburger ; un clic sur un lien navigue et referme le tiroir ; « Se déconnecter » ramène à `/` (comportement provisoire).
- [ ] `/inconnu` : page 404 sans header ni footer, titre « Page introuvable — Atelier Angular », deux liens de sortie fonctionnels.
- [ ] Console du navigateur : aucune erreur, aucun avertissement d'hydratation.

---

## 6. Ce qui est temporaire et sera retiré ou remplacé

| Élément temporaire | Décision | Remplacé / retiré quand ? |
| --- | --- | --- |
| Routes `/design-system/preview/auth` et `/design-system/preview/dashboard/**` | D-013 | Retirées en Phase 3 (vraies routes `/auth` puis `/dashboard`) et leurs entrées dans `app.routes.server.ts` |
| Pages `ComingSoon` sur `/auth/login` et `/auth/register` | D-011 | Remplacées en Phase 3 par `AuthLayout` + `Login` / `Register` |
| Aperçus des layouts affichés dans `/design-system` | D-013 | Retirés de la galerie en Phase 3 |
| Utilisateur de démonstration statique `Camille Martin` dans `DashboardLayout` | Décision de phase | Branché sur `AuthService.currentUser()` en Phase 3/4 |
| Bouton « Se déconnecter » qui navigue vers `/` | Décision de phase | Appelle `AuthService.logout()` en Phase 3/4 |
| `InputField` / `PasswordInput` présentationnels avec `model()` | D-017 | Migrés vers `FormValueControl<string>` (Signal Forms) en Phase 3 |
| Entrées `Prerender` des écrans d'auth et du dashboard dans `app.routes.server.ts` | D-015 | Passées en `RenderMode.Client` quand les pages dépendront du navigateur (Phase 3/6) |
| `security.allowedHosts` limité à `localhost` et `127.0.0.1` | D-016 | Domaine de production ajouté au déploiement (Phase 7) |

---

## 7. Sources officielles utilisées pour cette phase

- [angular.dev — Content projection](https://angular.dev/guide/components/content-projection)
- [angular.dev — Inputs & `model()`](https://angular.dev/guide/components/inputs)
- [angular.dev — Control flow (`@if`, `@for`, `@switch`)](https://angular.dev/guide/templates/control-flow)
- [angular.dev — Routing & nested routes](https://angular.dev/guide/routing)
- [angular.dev — `RouterLinkActive`](https://angular.dev/api/router/RouterLinkActive)
- [angular.dev — Server-side & hybrid rendering (server routes)](https://angular.dev/guide/ssr)
- [angular.dev — Security (allowed hosts)](https://angular.dev/best-practices/security)
- [angular.dev — Accessibility best practices](https://angular.dev/best-practices/a11y)
- [WAI-ARIA Authoring Practices — Dialog (Modal) pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)
- [Tailwind CSS v4 — Dark mode & `@theme`](https://tailwindcss.com/docs/dark-mode)

---

➡️ **Étape suivante** : [Phase 3 — Écrans d'authentification](../11-parcours-apprentissage.md#phase-3--écrans-dauthentification-ui--formulaires) · **Retour** : [Documentation](../README.md) · [Journal de bord](../JOURNAL.md)
