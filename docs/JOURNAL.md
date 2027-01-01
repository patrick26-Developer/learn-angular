# Journal de bord — Learn Angular / Atelier Angular

> Le journal de bord garde la mémoire du projet : ce qui est décidé, ce qui est fait, ce qui vient ensuite.  
> **Règle** : chaque session de travail se termine par une ligne ici (ou une entrée dans [`journal/`](./journal/)) et **une prochaine action claire**.

---

## 1. Tableau de bord

| Élément | Valeur |
| --- | --- |
| Phase en cours | **Phase 2 — Routing avancé, layouts & UI kit** ✅ terminée → **Phase 3 — Écrans d'authentification (UI + formulaires)** à démarrer |
| Dernière mise à jour | 2027-01-01 |
| Version applicative | `0.2.0-dev` — Phase 2 (UI kit, layouts, 404 SSR et galerie `/design-system`) |
| Branche principale | `main` |
| Dépôt | <https://github.com/patrick26-Developer/learn-angular> (public) |
| Licence | MIT |

### Avancement des phases

| Phase | Contenu | Statut |
| --- | --- | --- |
| 0 | Cadrage, documentation, dépôt GitHub, licence MIT | ✅ Terminé |
| 1 | Fondations : shell, design tokens, Home, premier composant UI, routing de base | ✅ Terminé |
| 2 | Routing avancé, layouts, UI kit, 404, page design system | ✅ Terminé |
| 3 | Écrans d'auth + formulaires validés (sans logique serveur) | 🔜 À démarrer |
| 4 | Services, mock API, AuthService, guards, OTP, reset | ⬜ À venir |
| 5 | Dashboard connecté, profil, paramètres, thème, données mock | ⬜ À venir |
| 6 | Qualité : SSR/hydration, tests, a11y, responsive, performance | ⬜ À venir |
| 7 | GitHub polish, CI, déploiement, release v0.1.0, bonus | ⬜ À venir |

Détail des phases : [11 — Parcours d'apprentissage](./11-parcours-apprentissage.md).

---

## 2. Décisions d'architecture et de produit (journal des décisions)

| ID | Date | Décision | Raison | Conséquence |
| --- | --- | --- | --- | --- |
| D-001 | 2027-01-01 | **Documentation-first** : écrire `docs/` avant toute ligne de code applicatif | Comprendre, cadrer, éviter le copier-coller et la dette | Aucune feature avant validation des docs |
| D-002 | 2027-01-01 | Rester sur **Angular 22.3 + Tailwind 4 + SSR** déjà installés | Scaffold récent, stack réelle du marché, SSR pédagogique | On garde `server.ts`, les fichiers SSR et les scripts |
| D-003 | 2027-01-01 | **Signals first** ; formulaires en **Signal Forms** (`@angular/forms/signals`) | API stable en v22, recommandée pour les nouveaux projets | Reactive Forms documenté en équivalence pour le marché |
| D-004 | 2027-01-01 | **Mock-first** : `MockAuthApi` + `localStorage` derrière des services et interfaces | Pas de backend, apprentissage complet du flux, migration future vers HTTP | Aucun secret réel, mention « démo uniquement » |
| D-005 | 2027-01-01 | Architecture **par feature** : `core/`, `shared/`, `features/` | Limites claires, scalabilité, alignement style guide Angular | Règles de dépendance dans le doc 03 |
| D-006 | 2027-01-01 | Nommage **sans suffixe** pour composants (`Button`, `Login`) et **avec suffixe `Service`** pour les services (`AuthService`) | Convention CLI v22 + lisibilité DI | Voir doc 14 |
| D-007 | 2027-01-01 | Dépôt **public** GitHub `patrick26-Developer/learn-angular`, licence **MIT** | Apprendre en public, partager, portfolio | `LICENSE`, `README.md`, `CONTRIBUTING.md` |
| D-008 | 2027-01-01 | Interface en **français**, vouvoiement ; code et API en anglais | Cohérence produit et professionnalisme | Copie UI en français, noms techniques en anglais |
| D-009 | 2027-01-01 | Thème clair/sombre par classe `.dark` sur `<html>` + `@custom-variant dark` Tailwind | Standard Tailwind v4, simple à tester | `ThemeService` SSR-safe, script anti-FOUC à ajouter |
| D-010 | 2027-01-01 | Pages d'auth et dashboard en rendu **Client**, accueil et 404 en **Prerender** | L'auth dépend de `localStorage`, l'accueil doit être rapide/SEO | `app.routes.server.ts` à affiner en Phase 6 |
| D-011 | 2027-01-01 | Pages provisoires `ComingSoon` pour `/auth/login` et `/auth/register` dans `PublicLayout`, jusqu'à la Phase 3 | Donner des cibles réelles aux CTA sans câbler de pages inexistantes ; build vert | Routes remplacées par `AuthLayout` + `Login`/`Register` en Phase 3 ; `app.routes.server.ts` affiné à ce moment-là |
| D-012 | 2027-01-01 | **Commentaires bilingues FR/EN** sur chaque ligne de code (TS, HTML, CSS, JSON) | Exigence pédagogique explicite : comprendre chaque fichier ligne par ligne | Convention appliquée dès la Phase 1 et à toutes les phases suivantes ; voir doc 14 §2 |
| D-013 | 2027-01-01 | **Routes d'aperçu temporaires** `/design-system/preview/auth` et `/design-system/preview/dashboard/**` au premier niveau, avec `ComingSoon` comme page enfant | Rendre `AuthLayout` et `DashboardLayout` visibles et testables avant les pages réelles d'auth (Phase 3) et de dashboard (Phase 5) | Routes et entrées SSR supprimées en Phase 3/5 ; liens retirés de la galerie |
| D-014 | 2027-01-01 | **Liens de navigation relatifs** (`overview`, `profile`, `settings`) dans `DashboardLayout`, avec `RouterLinkActive` `{ exact: true }` et `aria-current="page"` | Le même layout fonctionne sous `/design-system/preview/dashboard` puis sous `/dashboard` sans modification | Aucun lien `/dashboard/...` en dur dans le layout |
| D-015 | 2027-01-01 | **Pré-rendu explicite** des 9 chemins statiques/aperçus, puis catch-all `'**'` en `RenderMode.Server` avec `status: 404` | Une wildcard `Prerender` ne produit pas de 404 Angular ; une route qui redirige doit avoir sa propre entrée `Prerender` pour ne pas tomber dans le catch-all 404 | `app.routes.server.ts` + tests `app.routes.server.spec.ts` ; vérifié au build et sur le serveur SSR |
| D-016 | 2027-01-01 | `angular.json` : `security.allowedHosts` = `["localhost", "127.0.0.1"]` | Une liste vide bloquait le serveur SSR local (`URL with hostname "localhost" is not allowed.`) | Ajouter le domaine de production en Phase 7 |
| D-017 | 2027-01-01 | `InputField` et `PasswordInput` restent **présentationnels** avec `model<string>()` en Phase 2 | Construire et tester le kit UI sans dépendre de Signal Forms avant les écrans d'auth | Migrés vers `FormValueControl<string>` / `[formField]` en Phase 3 |

---

## 3. Journal chronologique

### 2027-01-01 — Initialisation : documentation, dépôt, licence

**Fait**
- Audit du scaffold Angular 22.3.2 : standalone, signals, SSR Express, Tailwind 4 via PostCSS, Vitest, Prettier.
- Rédaction des 15 guides `docs/` + journal de bord + modèles de journal quotidien.
- Création de la licence MIT, réécriture du `README.md`, ajout de `CONTRIBUTING.md`.
- Création du dépôt GitHub public et premier push.

**Décisions** : D-001 à D-010 (voir ci-dessus).

**Constat sur le scaffold**
- `src/app/app.html` contient 353 lignes de placeholder Angular à remplacer.
- `src/app/app.spec.ts` teste le texte « Hello, learn-angular » : il cassera dès que le template changera (à réécrire en Phase 1).
- `app.routes.ts` est vide, `app.css` est vide.
- `tsconfig.json` n'active pas explicitement `strict` : à vérifier et activer en Phase 0/1.
- Aucun fichier de feature n'existe : tout est à créer selon l'architecture cible.

**Mise à jour (Phase 1)** : placeholder supprimé, `app.spec.ts` réécrit, `strict` + `strictTemplates` activés, routes et layouts branchés.

**Prochaine action (Phase 1)**
1. Lire les docs 03, 04, 05, 06 et 10.
2. Nettoyer le placeholder (`app.html`, `app.css`, `app.spec.ts`).
3. Définir les tokens Tailwind dans `src/styles.css` et le script anti-FOUC dans `index.html`.
4. Générer `shared/ui/button` et créer la page `features/home`.
5. Brancher `app.routes.ts` et vérifier `npm start`.

**Blocages** : aucun.

---

### 2027-01-01 — Phase 1 : fondations, design system et landing page

**Phase** : 1 — Fondations
**Objectif du jour** : livrer la première version visible d'Atelier Angular — tokens, composants UI de base, layout public, landing page prérendue et routage lazy.

**Fait**
- TypeScript strict (`strict`, `strictTemplates`), placeholder Angular supprimé, `index.html` en français avec SEO, Open Graph et script anti-FOUC.
- Tokens Tailwind v4 dans `src/styles.css` : thème clair/sombre, palette `brand-*`, rayons, ombre, tokens sémantiques complétés (`--border-strong`, `--primary*`, `--danger*`) avec contrastes AA vérifiés.
- Composants `Spinner` et `Button` accessibles, avec tests Vitest (variantes, tailles, `loading`, `aria-busy`, spinner décoratif).
- `PublicLayout` : lien d'évitement, header collant, navigation mobile accessible (Échap + retour du focus), `<router-outlet />`, footer 4 colonnes.
- `Home` : hero, aperçu dashboard décoratif en CSS, bandeau de confiance, 6 fonctionnalités, 3 étapes, parcours en 8 phases, FAQ native, CTA final avec compte de démo.
- Page provisoire `ComingSoon` pour `/auth/login` et `/auth/register`, routes lazy avec `withComponentInputBinding()` et `withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' })`.
- 22 tests Vitest verts ; build de production OK : 305,68 kB initiaux / 80,06 kB transférés, 3 routes prérendues (`/`, `/auth/login`, `/auth/register`).
- Vérification headless Chrome à 375 px et 1440 px, en clair et en sombre : aucun débordement horizontal, thème sombre appliqué avant le premier rendu, menu mobile fonctionnel, navigation CTA/ancres sans erreur console.
- Commentaires bilingues FR/EN ajoutés sur chaque ligne de code.

**Décisions** : D-011 (pages provisoires `ComingSoon`), D-012 (commentaires bilingues FR/EN sur chaque ligne).

**Compris**
- Les tokens sémantiques exposés via `@theme inline` permettent d'écrire `bg-surface`, `text-text-muted`, etc. et de basculer tout le thème en ajoutant `.dark` sur `<html>`.
- `withComponentInputBinding()` relie `data`, `params` et query params aux `input()` : `ComingSoon` reçoit `pageTitle` et `phase` sans injecter `ActivatedRoute`.
- `withInMemoryScrolling` remonte en haut à chaque navigation et gère le défilement vers les ancres (`#parcours`).
- `ChangeDetectionStrategy.OnPush` est écrit explicitement sur chaque composant pour la lisibilité, même si la doc 14 indique qu'OnPush est le défaut en v22.

**Bloqué / à revoir**
- Les commentaires HTML bilingues restent présents dans le HTML prérendu (`index.html` ≈ 73 ko non compressé) : acceptable en Phase 1, à optimiser en Phase 6 si nécessaire.
- `app.routes.server.ts` reste en wildcard `Prerender` : à affiner quand les vraies pages d'authentification arriveront en Phase 3.

**Prochaine action (Phase 2)**
1. Lire les docs 04, 05, 06 et 14.
2. Créer `AuthLayout`, `DashboardLayout` (coquille) et la page `NotFound` avec la route wildcard `'**'`.
3. Construire l'UI kit (`card`, `alert`, `badge`, `avatar` + `InitialsPipe`, `input-field`, `progress-bar`…) avec un commit par composant.

**Journal détaillé** : [journal/2027-01-01-phase-1-fondations.md](./journal/2027-01-01-phase-1-fondations.md).

---

### 2027-01-01 — Phase 2 : routing avancé, layouts & UI kit

**Phase** : 2 — Routing avancé, layouts & UI kit
**Objectif du jour** : poser le kit de composants réutilisables, les layouts `AuthLayout` et `DashboardLayout`, la page 404, la galerie `/design-system` et une configuration SSR renvoyant un vrai statut 404.

**Fait**
- UI kit : `Card`, `Alert`, `Badge`, `InitialsPipe`, `Avatar`, `Skeleton`, `EmptyState`, `InputField`, `PasswordInput`, `ProgressBar`, `StatCard` — 10 composants et 1 pipe, standalone, `OnPush`, signaux, commentaires bilingues, 17 nouveaux fichiers de tests (61 tests).
- `AuthLayout` : écran scindé marque / formulaire, lien d'évitement, panneau décoratif `hidden lg:flex`, en-tête mobile, `<main id="contenu">` avec `<router-outlet />`, aucun `h1`.
- `DashboardLayout` : sidebar 260 px, topbar collante, lien d'évitement, liens relatifs + `routerLinkActive` + `aria-current`, tiroir mobile modal avec piège de focus, Échap, clic overlay, retour du focus, utilisateur de démo et déconnexion provisoire.
- `NotFound` + wildcard `'**'` en dernier avec titre ; `features/auth/auth.routes.ts` et `features/dashboard/dashboard.routes.ts` créés vides ; routes d'aperçu temporaires (D-013) pour les deux layouts.
- Galerie `/design-system` (7 sections) accessible depuis le footer, avec démos interactives et liens vers les aperçus.
- SSR : `app.routes.server.ts` en pré-rendu explicite + catch-all `'**'` `RenderMode.Server` `status: 404` ; `allowedHosts` limité à `localhost` et `127.0.0.1` ; tests de configuration serveur.
- 23 fichiers de tests, **83 tests verts** ; build OK : 330,93 kB initiaux / 85,30 kB transférés, CSS 48,51 kB, **8 routes statiques pré-rendues** ; serveur SSR vérifié (200 sur les pages connues, 404 SSR sur `/inconnu` et `/foo/bar`).
- Vérification Chrome headless sur 8 routes × 375/1440 px × clair/sombre : titres, `h1` unique, `.dark`, aucun débordement ni erreur console, parcours clavier du tiroir et de la galerie.
- Documentation : [guide complet de la Phase 2](./phase-2/README.md) + 7 guides d'étape, mise à jour des docs 03, 04, 06, 09, 11 et des README.

**Décisions** : D-013 (routes d'aperçu temporaires), D-014 (liens relatifs du dashboard), D-015 (pré-rendu explicite + 404 serveur), D-016 (`allowedHosts` locaux), D-017 (champs de formulaire présentationnels avant Signal Forms).

**Compris**
- `model()` crée une liaison bidirectionnelle simple ; un composant présentationnel reste piloté par son parent, qui seul décide des erreurs et de l'état.
- Un layout ne porte pas le `h1` ; chaque page enfant fournit le titre unique et le layout fournit le lien d'évitement vers `<main id="contenu" tabindex="-1">`.
- Les liens relatifs rendent un layout indépendant de son point de montage ; `{ exact: true }` + `aria-current="page"` fiabilisent l'état actif.
- Un tiroir modal accessible demande un focus initial différé (`afterNextRender` + `injector`), un piège de focus recalculé à chaque `Tab`, et un conteneur `aria-controls` toujours présent dans le DOM.
- En SSR, une wildcard `Prerender` ne génère pas de 404 Angular ; il faut un catch-all `Server` avec `status: 404`, et une entrée `Prerender` explicite pour toute route qui redirige.
- `allowedHosts: []` bloque tous les hôtes en SSR local ; `ng serve` et le serveur SSR de production ne gèrent pas le statut 404 de la même manière.

**Bloqué / à revoir**
- Erreurs résolues : hôte `localhost` refusé (`allowedHosts` vide), `Cannot GET /inconnu` (wildcard `Prerender`), build refusé sur redirection dans le catch-all 404, accès TypeScript à `status` sur l'union `ServerRoute`.
- Les routes d'aperçu et les champs `InputField`/`PasswordInput` présentationnels sont temporaires : à reprendre en Phase 3.
- `app.routes.server.ts` reste à faire évoluer vers la cible `Client` pour l'auth et le dashboard en Phase 3/6.

**Prochaine action (Phase 3)**
1. Relire le doc 07 et la section Phase 3 du parcours.
2. Migrer `InputField` et `PasswordInput` vers Signal Forms (`FormValueControl<string>` / `[formField]`).
3. Construire l'écran `Login` dans `AuthLayout`, puis les quatre autres écrans d'authentification.

**Journal détaillé** : [journal/2027-01-01-phase-2-routing-ui-kit.md](./journal/2027-01-01-phase-2-routing-ui-kit.md) · **Guide de phase** : [phase-2/README.md](./phase-2/README.md).

---

## 4. Modèle d'entrée (à recopier pour chaque session)

```md
### AAAA-MM-JJ — Titre de la session

**Phase** : X — Nom
**Objectif du jour** : ...
**Fait**
- ...
**Compris** (en mes propres mots)
- ...
**Bloqué / à revoir**
- ...
**Décision prise** (le cas échéant)
- ...
**Prochaine action**
1. ...
```

Le modèle détaillé (avec énergie, temps passé, liens) se trouve dans [`journal/TEMPLATE-JOURNEE.md`](./journal/TEMPLATE-JOURNEE.md).
