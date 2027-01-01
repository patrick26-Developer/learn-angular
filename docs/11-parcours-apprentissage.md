# 11 — Parcours d'apprentissage & feuille de route

> 🎯 **Objectif** — Savoir exactement quoi faire, dans quel ordre, pendant combien de temps, avec quels livrables et quels critères de sortie. Ce parcours transforme la documentation en **7 phases concrètes** (0 à 7), du scaffold vide à la release open source v0.1.0.

---

## 1. Mode d'emploi du parcours

- **Une phase à la fois.** Ne commencez pas la Phase 4 tant que la Phase 3 n'est pas « finie » selon ses critères de sortie.
- **WIP = 1.** Une fonctionnalité en cours à la fois. On finit (code + test + journal + commit) avant d'ouvrir autre chose.
- **Chaque phase livre quelque chose de visible.** Pas de phase « théorie sans écran ».
- **Rythme indicatif** : 1 h par jour, 4 à 5 jours par semaine. Les durées sont des ordres de grandeur, pas des obligations.
- **Toujours en parallèle** : tenir [le journal de bord](./JOURNAL.md) (fin de session), appliquer [la méthode d'autonomie](./12-methode-autonomie-humaine-ia.md), consulter [les conventions](./14-conventions-qualite-accessibilite-tests.md).
- **Règle des 20 minutes** : avant toute question à l'IA ou à autrui, 20 minutes d'effort personnel (doc, lecture d'erreur, expérimentation).

### 1.1 Rituel hebdomadaire conseillé

| Jour | Rituel (15–60 min) | Pourquoi |
| --- | --- | --- |
| Lundi | Relire le journal de la semaine précédente + choisir **une** tâche de la semaine | Reprise sans dispersion |
| Mardi–Jeudi | Sessions de travail (code, tests, doc) + entrée de journal | Progression régulière |
| Vendredi | Revue de semaine : `npm test`, `npm run build`, démo manuelle, mise à jour du tableau de bord du journal, **1 auto-quiz** (section 5) | Ancrage et qualité |
| Toutes les 2 semaines | Relire le guide de la phase précédente et réexpliquer un concept à voix haute | Répétition espacée |

### 1.2 Ce qui existe déjà (Phases 0 à 2)

| Élément | État |
| --- | --- |
| Scaffold Angular 22.3.2 + Tailwind 4 + SSR + Vitest | ✅ Généré par la CLI |
| Documentation `docs/` (15 guides + journal + modèles + guides Phase 2) | ✅ Rédigée (Phase 0, enrichie en Phase 2) |
| `LICENSE` MIT, `README.md`, `CONTRIBUTING.md` | ✅ Rédigés |
| Dépôt GitHub public `patrick26-Developer/learn-angular` | ✅ Prêt / publié |
| Application | ✅ Phases 1–2 : landing publique prérendue, `PublicLayout`, UI kit, `AuthLayout`, `DashboardLayout`, page 404, galerie `/design-system` |
| Auth métier et dashboard connecté | ⏳ À construire à partir de la Phase 3 |
| Tests et build | ✅ 23 fichiers / 83 tests Vitest verts, build de production avec 8 routes pré-rendues |

---

## 2. Vue d'ensemble des phases

| Phase | Nom | Durée indicative | Livrable visible | Guide(s) à lire avant |
| --- | --- | --- | --- | --- |
| **0** | Cadrage, documentation, dépôt | ✅ terminée | `docs/`, licence MIT, dépôt GitHub | Tous (survol) |
| **1** | Fondations | ~1 semaine | Accueil stylé + premier composant UI + routing de base | 02, 03, 04, 05, 06, 10 |
| **2** | Routing avancé, layouts & UI kit | ~1–2 semaines | ✅ terminée — layouts public/auth/dashboard, UI kit, 404 SSR, page design system | 04, 05, 06, 14 |
| **3** | Écrans d'authentification | ~2 semaines | 5 écrans d'auth avec Signal Forms et validations | 07, 06 |
| **4** | Services, mock API & guards | ~2 semaines | Parcours d'auth complet simulé + routes protégées | 07, 08, 04 |
| **5** | Dashboard connecté | ~2 semaines | Overview, Profil, Paramètres, thème, toasts, données mock | 06, 08, 10 |
| **6** | Qualité : SSR, tests, a11y, perf | ~1–2 semaines | Config SSR cible, tests complets, audits AA et Lighthouse, build prod maîtrisé | 09, 14, 06 |
| **7** | Open source, CI, déploiement, v0.1.0 | ~1 semaine | CI verte, démo en ligne, release `v0.1.0`, README final | 13, 09, 12 |

**Total indicatif** : 9 à 12 semaines à 1 h/jour pour un débutant motivé ; 3 à 5 semaines pour un profil intermédiaire.

---

## 3. Détail des phases

### Phase 0 — Cadrage, documentation, dépôt ✅

**Objectif** : comprendre le scaffold, écrire la documentation de référence, préparer un dépôt GitHub public sous licence MIT — **avant** de coder.

**Livrables** : `docs/` complet, `JOURNAL.md`, `LICENSE`, `README.md`, `CONTRIBUTING.md`, dépôt public, décisions D-001 à D-010 consignées.

---

### Phase 1 — Fondations ✅

**Objectif** : nettoyer le scaffold, poser l'identité visuelle (tokens Tailwind), afficher un premier écran d'accueil et un premier composant réutilisable, brancher le routeur.

**À lire** : [02](./02-installation-outils-commandes.md), [03](./03-architecture-arborescence.md), [04](./04-routage-navigation.md), [05](./05-composants-pages-templates.md), [06](./06-tailwind-design-system-ui-ux.md), [10](./10-projet-fil-rouge.md).

**Tâches**

- [x] **TypeScript strict** : ajouter `"strict": true` et `"strictTemplates": true` dans `tsconfig.json`, corriger les erreurs, `npm run build`.
- [x] **Nettoyer le placeholder** :
  - remplacer `src/app/app.html` par `<router-outlet />` ;
  - supprimer `src/app/app.css` et `styleUrl` dans `app.ts` ;
  - supprimer `title = signal('learn-angular')` dans `app.ts` ;
  - réécrire `app.spec.ts` (création de l'app + présence du `router-outlet`).
- [x] **`index.html`** : `lang="fr"`, `<title>` provisoire « Atelier Angular », meta description, favicon à conserver pour l'instant, script anti-FOUC du thème.
- [x] **Tokens Tailwind** dans `src/styles.css` : `@custom-variant dark`, variables sémantiques, `@theme inline`, palette `brand-*`, rayons, ombre (voir doc 06 §3). Vérifier quelques classes (`bg-surface-raised`, `text-text-strong`, `bg-brand-600`, `rounded-card`).
- [x] **Style de base** : `body` (fond, texte, police), focus visible, `::selection`, lien d'évitement si le layout n'est pas encore là.
- [x] **Générer et coder** `shared/ui/button` (variantes, tailles, loading, disabled, focus, test Vitest simple) + `shared/ui/spinner` (utilisé par le bouton).
- [x] **Générer et coder** `shared/layout/public-layout` (navbar responsive avec menu mobile, thème branché plus tard en Phase 5, `<router-outlet />`, footer) et `features/home` (version 1 : hero + 3 arguments + CTA + footer via layout).
- [x] **Configurer le routeur** : `app.routes.ts` avec route `''` → `PublicLayout` → enfant `''` → `Home` (lazy), `app.config.ts` avec `withComponentInputBinding()` et `withInMemoryScrolling({ scrollPositionRestoration: 'enabled' })`.
- [x] Mettre à jour `docs/JOURNAL.md` + commit (`chore: clean scaffold`, `feat(ui): add button`, `feat(layout): add public layout`, `feat(home): add landing hero`).

> **Note Phase 1** : les CTA `/auth/login` et `/auth/register` mènent pour l'instant à une page provisoire `ComingSoon` (décision D-011), remplacée par les vrais écrans en Phase 3. La landing page livrée est plus complète que la « version 1 » demandée (6 fonctionnalités, parcours en 8 phases, FAQ, CTA final). Voir le [journal de la Phase 1](./journal/2027-01-01-phase-1-fondations.md).

**Exercices**

1. Sans regarder, écrire de mémoire la structure de `@Component` et expliquer `selector`, `imports`, `templateUrl`.
2. Modifier `Button` pour ajouter une variante `ghost`, puis un test qui vérifie la classe appliquée.
3. Expliquer pourquoi `<router-outlet />` est nécessaire deux fois (app + layout).
4. Casser volontairement `track` dans un `@for` et lire l'erreur de compilation.

**Critères de sortie**

- [x] `npm start` affiche une page d'accueil cohérente en clair et en sombre, à 375 px et 1440 px.
- [x] `npm test` et `npm run build` passent (avec `strict`).
- [x] Le bouton est accessible au clavier, focus visible, état `loading` visuel.
- [x] Aucun reste du placeholder Angular dans `app.html` / `app.ts` / `app.spec.ts`.
- [x] Au moins 2 commits propres + journal à jour.

---

### Phase 2 — Routing avancé, layouts & UI kit ✅

**Objectif** : poser toute la structure de navigation et les composants réutilisables avant les pages métier.

**À lire** : [04](./04-routage-navigation.md), [05](./05-composants-pages-templates.md), [06](./06-tailwind-design-system-ui-ux.md), [14](./14-conventions-qualite-accessibilite-tests.md).

**Tâches**

- [x] **`AuthLayout`** : split-screen responsive, panneau marque (desktop), zone formulaire (`max-w-md`), `<router-outlet />`, lien retour accueil. Un seul `<h1>` viendra des pages enfants.
- [x] **`DashboardLayout`** (coquille) : sidebar desktop + topbar, drawer mobile accessible (ouverture/fermeture, Échap, focus, `aria-expanded`), `<router-outlet />`, zone utilisateur (données statiques de démo pour l'instant), lien d'évitement.
- [x] **Créer les fichiers de routes** `features/auth/auth.routes.ts` et `features/dashboard/dashboard.routes.ts` (tableaux vides ou redirections seules pour l'instant). Ne pas câbler de pages inexistantes : le build doit rester vert.
- [x] **`NotFound`** : page 404 soignée + route wildcard `'**'` en dernier dans `app.routes.ts`, avec `title`.
- [x] **UI kit** (dans `shared/ui/`) : `card`, `alert` (4 variantes, `role`), `badge`, `avatar` (+ `InitialsPipe`), `input-field` (pour l'instant input stylé simple ou `FormValueControl` — voir Phase 3), `password-input`, `spinner`, `skeleton`, `empty-state`, `stat-card`. Chaque composant : API typée, états, a11y, test de création.
- [x] **Page bonus `/design-system`** (optionnelle mais très utile) : galerie des composants et de leurs états, accessible depuis le footer (ou non listée). À ranger par exemple dans `features/design-system/`. Si vous la faites, ajoutez sa route et son mode de rendu serveur.
- [x] **Barre de progrès** `ProgressBar` (accessible : `role="progressbar"`, `aria-valuenow`, `min`, `max`, libellé).
- [x] **Mettre à jour `app.routes.ts`** : route `''` (PublicLayout + Home), route `not-found`/`**`. Les blocs `auth` et `dashboard` seront ajoutés quand leurs pages existeront (Phases 3 et 5).
- [x] Commits par composant (`feat(ui): add alert`, `feat(layout): add auth layout`…).

> **Note Phase 2** : 10 composants et 1 pipe livrés (61 nouveaux tests, 83 au total), layouts prévisualisables via les routes temporaires `/design-system/preview/auth` et `/design-system/preview/dashboard/**` (D-013), `DashboardLayout` en liens relatifs (D-014). Côté SSR, `app.routes.server.ts` pré-rend 9 entrées explicites et renvoie un vrai 404 via un catch-all `Server` (D-015) ; `allowedHosts` autorise `localhost` et `127.0.0.1` (D-016). `InputField`/`PasswordInput` restent présentationnels avant leur migration Signal Forms (D-017). Récit complet : [guide de la Phase 2](./phase-2/README.md) et [journal détaillé de la Phase 2](./journal/2027-01-01-phase-2-routing-ui-kit.md).

**Exercices**

1. Écrire les tests de `Alert` : rôle `alert` pour `error`, `status` pour les autres.
2. Rendre le `drawer` mobile du `DashboardLayout` utilisable uniquement au clavier : lister le parcours Tab/Échap.
3. Expliquer pourquoi une route `'**'` doit être la dernière.
4. Comparer `routerLink` et `href` : que se passe-t-il avec `href` sur une SPA ?

**Critères de sortie**

- [x] `/` (accueil) et une URL inconnue (404) fonctionnent avec les bons layouts et titres d'onglet.
- [x] `AuthLayout` et `DashboardLayout` s'affichent correctement (on peut les prévisualiser temporairement via des routes de test ou la page `/design-system`, à retirer/remplacer ensuite).
- [x] UI kit : chaque composant a un test et un état focus/disabled/erreur documenté.
- [x] Navigation clavier du menu mobile et du drawer : OK, focus visible.
- [x] `npm test` + `npm run build` verts ; journal à jour.

---

### Phase 3 — Écrans d'authentification (UI + formulaires)

**Objectif** : construire les 5 écrans d'auth avec Signal Forms, validation complète et états UI, **sans** brancher encore la logique mock (ou avec un service factice minimal local à la page).

**À lire** : [07](./07-formulaires-auth-mock.md) (sections 1 à 6), [06](./06-tailwind-design-system-ui-ux.md), [04](./04-routage-navigation.md).

**Tâches**

- [ ] **Composants de formulaire** : finaliser `InputField` et `PasswordInput` en `FormValueControl<string>` (label, hint, error, `aria-invalid`, `aria-describedby`, bouton œil accessible), `PasswordStrength` (score, critères, `aria-live`), `OtpInput` (6 cases, navigation clavier, collage, `completed`/`codeChange`, groupe + labels).
- [ ] **Pages** (générées en lazy, dans `features/auth/`) :
  - `login` : formulaire email/mot de passe, Signal Forms, alerte serveur (factice pour l'instant), bouton loading, encart compte démo (remplit les champs), liens.
  - `register` : prénom, nom, email, mot de passe + jauge, confirmation croisée, CGU, gestion `email_taken` simulée localement ou stub.
  - `otp-verify` : lit `email`, affiche l'email masqué, `OtpInput`, compte à rebours de renvoi, encart code démo (stub statique `123456` pour l'instant), états invalide/expiré (simulés par bouton de test ou à brancher en Phase 4).
  - `forgot-password` : email + état de confirmation générique + encart lien démo (stub).
  - `reset-password` : lit `token`, états jeton (stub), formulaire mot de passe + confirmation + jauge.
- [ ] **Routes** : compléter `features/auth/auth.routes.ts` (redirection `''` → `login`, 5 routes avec `title`), brancher `auth` dans `app.routes.ts` avec `AuthLayout`. Pour l'instant, pas de guard (Phase 4) — ou guard factice temporaire ? **Non** : on ajoute les guards en Phase 4, en même temps qu'`AuthService`, pour ne pas coder de faux guards.
- [ ] **Tests** : schémas de validation (champ requis, formats, complexité mot de passe, confirmation, CGU), `OtpInput` (saisie + collage), rendu de base des pages.
- [ ] Commits par page (`feat(auth): add login page`, …).

**Exercices**

1. Écrire de mémoire le schéma de validation de `Register` et le comparer au doc 07 §4.7.
2. Ajouter au `Login` l'affichage du message de succès quand `?reset=success` est présent (query param lié par `input()`).
3. Tester `OtpInput` avec le collage de `12a3456` : que doit-il se passer ?
4. Expliquer la différence entre `field().touched()` et `field().dirty()`.

**Critères de sortie**

- [ ] Les 5 écrans s'affichent dans `AuthLayout`, responsive, clair/sombre, accessibles au clavier.
- [ ] Les validations se comportent comme le tableau 4.7 du doc 07 (messages français, erreurs après interaction).
- [ ] Le bouton de soumission montre un état loading ; aucun rechargement de page.
- [ ] Les tests de validation et d'`OtpInput` passent ; `npm run build` vert.
- [ ] Aucun appel réseau, aucune logique de session encore (c'est la Phase 4).

---

### Phase 4 — Services, mock API & guards

**Objectif** : rendre le parcours d'authentification **réellement fonctionnel** en local, avec persistance et routes protégées.

**À lire** : [07](./07-formulaires-auth-mock.md) (toute la suite), [08](./08-services-etat-donnees-mock.md), [04](./04-routage-navigation.md).

**Tâches**

- [ ] **Modèles** : `user.ts`, `session.ts`, `otp.ts`, `reset-token.ts`, `auth-error.ts`, `auth.ts` (payloads), dans `core/models/`.
- [ ] **`StorageService`** SSR-safe + `mock-tokens.ts` (`MOCK_LATENCY_MS`, `CLOCK`).
- [ ] **Contrat `AUTH_API`** + **`MockAuthApi`** : toutes les méthodes du doc 08 §4.3 (register, verifyOtp, resendOtp, requestPasswordReset, inspectResetToken, resetPassword, login), seeds `users.seed.ts`, codes OTP via `crypto.getRandomValues`, jetons aléatoires, expirations via `CLOCK`.
- [ ] **`AuthService`** : `sessionState`, `currentUser`, `isAuthenticated`, restauration/purge de session expirée, méthodes déléguées + persistance.
- [ ] **Providers** dans `app.config.ts` : `{ provide: AUTH_API, useClass: MockAuthApi }`.
- [ ] **Guards** : `authGuard` (redirection `/auth/login?returnUrl=…`) et `guestGuard` (redirection `/dashboard`), câblés dans `app.routes.ts` sur `auth` et `dashboard`. Créer un `DashboardLayout` minimal accessible pour vérifier la protection (les pages viendront en Phase 5) ou une route enfant temporaire `overview` très simple.
- [ ] **Brancher les pages** sur `AuthService` : navigation réelle (register → OTP → dashboard, login → returnUrl, forgot → lien démo, reset → login succès), erreurs mock mappées, encarts démo alimentés par les vrais challenges/jetons.
- [ ] **Tests** : `MockAuthApi` (tous les cas du tableau 4.3), `AuthService` (session, logout, expiration), guards (connecté / non connecté), `Login` avec faux `AUTH_API`.
- [ ] **Vérification manuelle** des 10 scénarios du doc 10 §10 (1 à 7) — au moins ceux d'auth.
- [ ] Commits (`feat(core): add storage service`, `feat(auth): add mock auth api`, `feat(auth): wire login`, `feat(routing): add auth and guest guards`…).

**Exercices**

1. Écrire les tests de `verifyOtp` : code correct, faux (2 essais restants), 3 échecs, expiré, renvoi trop tôt.
2. Expliquer pourquoi `requestPasswordReset` retourne `ok` même pour un e-mail inconnu.
3. Simuler une session expirée en modifiant `expiresAt` dans le `localStorage` et vérifier la redirection.
4. Si on remplaçait `MockAuthApi` par une vraie API, quels fichiers changeraient ? (Relire doc 08 §1.4.)

**Critères de sortie**

- [ ] Inscription → OTP (code démo affiché) → dashboard → déconnexion → reconnexion : fonctionne et survit au rechargement.
- [ ] Connexion démo, mot de passe oublié, reset (jeton valide/expiré/utilisé) : fonctionnent.
- [ ] `/dashboard` inaccessible sans session (redirection avec `returnUrl`), `/auth/login` inaccessible connecté.
- [ ] Sessions expirées purgées ; aucune erreur SSR (`localStorage` uniquement côté navigateur).
- [ ] Tests Vitest verts ; `npm run build` vert ; journal à jour.

---

### Phase 5 — Dashboard connecté & finitions UI

**Objectif** : donner vie à l'espace connecté avec des données simulées, le thème et les retours utilisateur.

**À lire** : [06](./06-tailwind-design-system-ui-ux.md), [08](./08-services-etat-donnees-mock.md) (sections 3 à 7), [10](./10-projet-fil-rouge.md) §5.7 à 5.10.

**Tâches**

- [ ] **`ThemeService`** + `ThemeToggle` + vérification du script anti-FOUC (clair/sombre/système, persistance, pas de flash au rechargement).
- [ ] **`ToastService`** + `ToastContainer` (live region, max 3, auto-dismiss, pause au survol/focus, bouton fermer) et intégration dans `App` ou les layouts.
- [ ] **Modèles et seeds** : `learning.ts`, `activity.ts`, `learning.seed.ts`, `activity.seed.ts`, `DATA_API` + `MockDataApi` (`loadDashboard`, `updateProfile`, `saveProgress`, `resetDemoData`), provider dans `app.config.ts`.
- [ ] **Overview** : resource `resource()` (ou méthode de chargement avec signals), 4 `StatCard`, progression globale, modules, activité récente, skeletons, état vide, état erreur + Réessayer, interactions non mortes (ex. bouton « Continuer » met à jour la progression mock et affiche un toast).
- [ ] **Profile** : formulaire Signal Forms (prénom/nom), infos lecture seule (email, rôle, date), mise à jour session + toast.
- [ ] **Settings** : sélecteur de thème accessible (radio group), réinitialisation des données démo avec `Modal` de confirmation (focus piégé, Échap, retour focus), à propos, déconnexion éventuelle.
- [ ] **DashboardLayout finalisé** : vraies données utilisateur (avatar initiales, nom, rôle), thème, déconnexion, état actif de la navigation (`aria-current`), comportement mobile.
- [ ] **Page 404** et landing complétées (FAQ, parcours, CTA, liens).
- [ ] **Tests** : `ThemeService`, `MockDataApi` (stats calculées, reset), `Profile` (validation + mise à jour), `Overview` (états), `ToastService`, `Modal`.

**Exercices**

1. Calculer à la main les `DashboardStats` du seed et vérifier que `loadDashboard` retourne les mêmes valeurs.
2. Ajouter un module terminé via un bouton « Marquer comme terminé » et vérifier que `StatCard`, la progression et `localStorage` se mettent à jour.
3. Expliquer pourquoi `ThemeService` utilise `effect` et pourquoi `Overview` utilise `resource`.
4. Tester le dashboard avec `localStorage` vidé : que doit voir l'utilisateur ?

**Critères de sortie**

- [ ] Les 3 pages dashboard s'affichent en moins d'une seconde après connexion, avec squelettes puis données.
- [ ] Le thème bascule sans FOUC, persiste, et respecte `prefers-color-scheme` en mode « système ».
- [ ] Modification du profil visible partout (topbar, sidebar, session) après rechargement.
- [ ] Réinitialisation démo : confirmation, effet immédiat, toast.
- [ ] `npm test` + `npm run build` verts ; parcours complet clavier + mobile ; journal à jour.

---

### Phase 6 — Qualité : SSR, tests, accessibilité, performance

**Objectif** : passer d'une application fonctionnelle à une application **fiable, rapide et inclusive**, et maîtriser la configuration de production.

**À lire** : [09](./09-serveur-ssr-configuration.md), [14](./14-conventions-qualite-accessibilite-tests.md), [06](./06-tailwind-design-system-ui-ux.md) §8–10, [12](./12-methode-autonomie-humaine-ia.md).

**Tâches**

- [ ] **SSR cible** : `app.routes.server.ts` (Home/404 `Prerender`, auth/dashboard `Client`), vérifier `npm run build` + `npm run serve:ssr:learn-angular`, HTML source de `/`, absence d'erreur d'hydratation, 404 correcte.
- [ ] **Audit accessibilité** : clavier sur tout le parcours, axe DevTools sur chaque page, contrastes clair/sombre, lecteur d'écran (NVDA ou VoiceOver) sur Login + OTP + Dashboard, zoom 200 %, `prefers-reduced-motion`.
- [ ] **Audit responsive** : 320, 375, 768, 1024, 1440 px ; corriger les débordements et zones trop serrées.
- [ ] **Performance** : Lighthouse sur `/` et `/auth/login` ; poids du bundle, lazy loading effectif, images/assets optimisés (SVG, pas de librairie lourde), budgets respectés ; `@defer` si un bloc lourd est ajouté.
- [ ] **SEO & metadata** : titles uniques, meta description, Open Graph, `lang="fr"`, favicon « Atelier Angular » (simple SVG/ICO), `robots.txt` dans `public/`.
- [ ] **Tests** : compléter la couverture de la logique (mock, guards, services, formulaires, composants clés) ; en CI `npm test -- --watch=false` ; nettoyer les tests obsolètes ; viser une couverture raisonnable de la logique (pas 100 % obsessionnel — priorité aux règles métier).
- [ ] **Nettoyage** : code mort, `TODO` justifiés ou supprimés, imports inutilisés, `console.log` de debug, dépendances inutiles.
- [ ] **Bonus possible** : routes `/api/*` locales dans `server.ts` + `HttpAuthApi`, tests de `httpResource`, `withViewTransitions`.
- [ ] Commits (`fix(a11y): …`, `perf: lazy load …`, `feat(ssr): configure render modes`, `test: …`).

**Exercices**

1. Provoquer volontairement une erreur d'hydratation (afficher `Date.now()` dans un composant pré-rendu) et lire le message `NG0500` dans la console.
2. Faire un audit axe DevTools sur Login en mode sombre et corriger 3 problèmes.
3. Comparer le HTML source de `/` (pré-rendu) et de `/auth/login` (client) : expliquer la différence.
4. Lire un rapport Lighthouse et expliquer chaque métrique (LCP, CLS, INP).

**Critères de sortie**

- [ ] `npm run build` sans avertissement de budget ; serveur de prod fonctionnel sur le port 4000.
- [ ] Zéro erreur d'hydratation en console sur les parcours clés.
- [ ] Parcours complet utilisable au clavier seul et à 375 px.
- [ ] Contrastes AA validés en clair et sombre.
- [ ] Lighthouse accueil : Performance, Accessibilité, Bonnes pratiques, SEO ≥ 90 (objectif, à contextualiser en local).
- [ ] Tests verts en mode CI ; journal de phase complété.

---

### Phase 7 — Open source, CI, déploiement, release v0.1.0

**Objectif** : publier un projet dont on est fier, reproductible, déployé et documenté.

**À lire** : [13](./13-github-licence-open-source.md), [09](./09-serveur-ssr-configuration.md) §7, [12](./12-methode-autonomie-humaine-ia.md).

**Tâches**

- [ ] **GitHub Actions** : workflow CI (checkout, setup-node 22, `npm ci`, `npm test -- --watch=false`, `npm run build`).
- [ ] **Déploiement** : choisir un hébergeur Node (Render, Railway, Fly.io, VPS…) ou statique selon le mode de rendu retenu ; configurer `PORT`, le build et la commande de démarrage ; vérifier `security.allowedHosts`.
- [ ] **README final** : captures d'écran (clair/sombre, mobile), URL de démo, fonctionnalités, stack, démarrage, documentation, licence, crédits.
- [ ] **GitHub polish** : description du dépôt, topics (`angular`, `tailwindcss`, `signals`, `learning`, `ssr`), templates d'issues (bug, feature), `SECURITY.md` simple (signaler une vulnérabilité, rappel que le mock n'est pas un modèle de sécurité), `CODE_OF_CONDUCT.md` (Contributor Covenant) optionnel.
- [ ] **Release** : version `0.1.0` dans `package.json`, tag `v0.1.0`, release GitHub avec notes (fonctionnalités, limites, prochaines étapes).
- [ ] **Rétrospective** : entrée de journal détaillée (ce qui a marché, ce qui a coincé, compétences acquises, la suite).
- [ ] **Défi final** : réimplémenter de mémoire l'une des briques (ex. `OtpInput` ou `authGuard` + test) sans regarder le code, pour prouver l'autonomie.

**Critères de sortie**

- [ ] CI verte sur `main`.
- [ ] URL de démonstration fonctionnelle (parcours complet).
- [ ] Release `v0.1.0` publiée, README à jour avec captures et lien démo.
- [ ] Un tiers peut cloner et lancer le projet en suivant uniquement le README.
- [ ] Journal + rétrospective complétés.

---

## 4. Ce qui se passe après la v0.1.0

Voir les bonus du [cahier des charges](./10-projet-fil-rouge.md#12-bonus-après-la-v010) : galerie design system, mode admin, vraie API locale, PWA, i18n, `HttpAuthApi` + `httpResource`, Angular Aria/CDK pour les dialogues avancés, migration documentée Reactive Forms → Signal Forms. L'objectif est de continuer à apprendre sur un socle propre.

---

## 5. Auto-évaluation et répétition espacée

### 5.1 Grille de compétence (à refaire toutes les 2 semaines)

Notez-vous de 1 (à découvrir) à 4 (je peux l'expliquer et l'enseigner).

| Compétence | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| Expliquer ce qu'est Angular, standalone, signals, zoneless | ☐ | ☐ | ☐ | ☐ |
| Créer un composant, définir `input`/`output`/`model` | ☐ | ☐ | ☐ | ☐ |
| Écrire un template moderne (`@if`, `@for` avec `track`, `@switch`, `@defer`) | ☐ | ☐ | ☐ | ☐ |
| Déclarer des routes, layouts imbriqués, lazy loading | ☐ | ☐ | ☐ | ☐ |
| Écrire un guard fonctionnel et tester une redirection | ☐ | ☐ | ☐ | ☐ |
| Construire un formulaire Signal Forms validé et gérer les erreurs serveur | ☐ | ☐ | ☐ | ☐ |
| Concevoir un service avec signals et l'injecter | ☐ | ☐ | ☐ | ☐ |
| Utiliser Tailwind v4, les tokens, le responsive, l'a11y | ☐ | ☐ | ☐ | ☐ |
| Expliquer SSR/prerender/hydratation et lire `angular.json` | ☐ | ☐ | ☐ | ☐ |
| Écrire un test Vitest utile et lire une erreur TypeScript | ☐ | ☐ | ☐ | ☐ |
| Utiliser Git, une branche, une PR, un commit conventionnel | ☐ | ☐ | ☐ | ☐ |

### 5.2 Banque de questions (répondre sans regarder)

1. Quelle est la différence entre un signal et un `computed` ?
2. Pourquoi ce projet n'utilise-t-il pas `zone.js` ? Comment l'écran se met-il à jour ?
3. Que fait `provideRouter(routes, withComponentInputBinding())` ?
4. Pourquoi `pathMatch: 'full'` sur une route vide qui redirige ?
5. Pourquoi `loadComponent` améliore-t-il le chargement initial ?
6. Que retourne un guard pour rediriger ? Pourquoi pas `false` ?
7. Comment Signal Forms relie-t-il un input natif à un champ ? (`[formField]`)
8. Comment afficher les erreurs d'un champ sans les montrer avant interaction ?
9. Pourquoi `localStorage` ne peut-il pas être utilisé tel quel en SSR ? Quelle parade ?
10. Quelle différence entre `Prerender`, `Server` et `Client` ?
11. Pourquoi `**` de `app.routes.server.ts` doit-il être vérifié au build ?
12. Qu'est-ce qu'une erreur d'hydratation et 3 causes typiques ?
13. Quelle est la règle Tailwind pour les classes construites dynamiquement ?
14. Pourquoi ne jamais mettre une clé secrète dans un fichier d'environnement frontend ?
15. Pourquoi `requestPasswordReset` ne doit-il pas révéler si l'e-mail existe ?
16. Quels sont les 3 fichiers qui entourent chaque composant Angular 22 ? (`ts`, `html`, `css` + `spec`)
17. Comment remplacer `MockAuthApi` par une vraie API sans toucher aux pages ?
18. Quelle est la différence entre `effect` et `computed` ? Donne un exemple légitime de `effect`.
19. Comment tester un guard fonctionnel ?
20. Pourquoi un `@for` sans `track` ne compile-t-il pas ?

### 5.3 Prochaine étape

> Les Phases 1 et 2 sont terminées : relisez le [guide de la Phase 2](./phase-2/README.md) et son [journal détaillé](./journal/2027-01-01-phase-2-routing-ui-kit.md), puis ouvrez [docs/JOURNAL.md](./JOURNAL.md), créez votre entrée de session et attaquez la **Phase 3 — Écrans d'authentification (UI + formulaires)**. Commencez par la migration d'`InputField` et `PasswordInput` vers Signal Forms (`FormValueControl<string>` / `[formField]`), puis créez l'écran `Login` dans `AuthLayout`. Rien d'autre en parallèle.

## 📚 Sources

- [angular.dev — Learn Angular (tutoriel officiel)](https://angular.dev/tutorials/learn-angular)
- [angular.dev — Roadmap](https://angular.dev/roadmap)
- [angular.dev — Style guide](https://angular.dev/style-guide)
- [Roadmap.sh — Angular](https://roadmap.sh/angular)
- [MDN — Apprendre le développement web](https://developer.mozilla.org/fr/docs/Learn)

➡️ Suivant : [12 — Méthode & autonomie face à l'IA](./12-methode-autonomie-humaine-ia.md)
