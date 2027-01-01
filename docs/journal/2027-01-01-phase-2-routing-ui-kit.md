# Journal de journée — Phase 2 : routing avancé, layouts et UI kit

> Journal de la deuxième phase d'Atelier Angular : le kit de composants, les deux layouts d'authentification et de tableau de bord, la page 404, la galerie `/design-system` et un vrai statut HTTP 404 en SSR.

---

## En-tête

- **Date** : 2027-01-01
- **Phase** : 2 — Routing avancé, layouts & UI kit
- **Durée effective** : ~180 min (session de code assistée sur la Phase 2)
- **Énergie** : ⚡
- **Humeur** : satisfait — les fondations tiennent, et chaque écran des phases suivantes a désormais sa coquille et ses composants prêts à l'emploi.

## 1. Objectif de la session

- Construire l'UI kit complet dans `shared/ui/` : `Card`, `Alert`, `Badge`, `InitialsPipe`, `Avatar`, `Skeleton`, `EmptyState`, `InputField`, `PasswordInput`, `ProgressBar`, `StatCard`.
- Créer les layouts `AuthLayout` et `DashboardLayout` (coquille accessible, tiroir mobile au clavier).
- Ajouter `NotFound`, la route wildcard `'**'`, les fichiers de routes vides `auth.routes.ts` et `dashboard.routes.ts`, ainsi que des routes temporaires d'aperçu.
- Construire la galerie `/design-system` accessible depuis le footer.
- Configurer `app.routes.server.ts` pour pré-rendre les pages statiques et renvoyer un **vrai 404** pour toute URL inconnue, y compris avec `allowedHosts`.
- Livrer un commit par composant ou étape, tester, builder, vérifier le rendu réel et documenter la phase.

## 2. Ce que j'ai fait

- **Composants de base** (`720a893`) :
  - `Card` : conteneur avec slots `[cardTitle]` / `[cardActions]` et contenu libre projeté.
  - `Alert` : variantes `info`, `success`, `warning`, `error`, rôles ARIA adaptés (`alert` pour les erreurs, `status` sinon), icône décorative, fermeture optionnelle via `dismissible` et sortie `dismissed`.
  - `Badge` : variantes `neutral`, `success`, `warning`, `danger`, `brand`, point coloré optionnel.
- **Identité et états** (`50a9c97`) :
  - `InitialsPipe` (nom `initials`, pipe pur) : « Camille Martin » → « CM », nettoyage des espaces, deux premières initiales.
  - `Avatar` : initiales ou image, tailles `sm`/`md`/`lg`, `decorative` pour les contextes où le nom est déjà écrit à côté.
  - `Skeleton` : bloc `animate-pulse` décoratif (`aria-hidden`) avec `motion-reduce:animate-none`.
  - `EmptyState` : titre, description, icône optionnelle et action projetée.
- **Formulaires, progression et statistiques** (`b880ed8`, `f2e70b3`) :
  - `InputField` présentationnel (`value` en `model<string>()`, D-017) : label toujours visible, attributs natifs, `aria-describedby` calculé, `aria-invalid`, message d'erreur `role="alert"`, slots `[fieldPrefix]` / `[fieldAction]`.
  - `PasswordInput` : enveloppe `InputField`, bouton œil `<button type="button">` avec `aria-label` dynamique et `aria-pressed`, focus conservé, `autocomplete="current-password"` par défaut.
  - `ProgressBar` : valeurs bornées (`computed`), `role="progressbar"` avec `aria-valuemin/max/now/valuetext`, pourcentage visible décoratif, `max <= 0` neutralisé.
  - `StatCard` : liste de description sémantique `<dl>/<dt>/<dd>`, icône décorative optionnelle, détail optionnel, `h-full` pour les grilles.
- **`AuthLayout`** (`3f59d51`) : lien d'évitement, panneau de marque en dégradé visible à partir de `lg`, en-tête mobile, `<main id="contenu" tabindex="-1">` avec `<router-outlet />` dans une colonne `max-w-md`, footer de mention démo. Aucun `h1` dans le layout.
- **`DashboardLayout`** (`fceb661`) : sidebar fixe de 260 px en desktop, topbar collante, `<router-outlet />`, tiroir mobile modal (`role="dialog"`, `aria-modal`), `aria-controls` vers un conteneur toujours présent, `aria-expanded`, focus initial différé avec `afterNextRender(..., { injector })`, fermeture par Échap/overlay/croix, piège de focus `Tab`/`Maj+Tab`, retour du focus sur le hamburger, liens relatifs (D-014) avec `routerLinkActive`, `{ exact: true }` et `aria-current="page"`, utilisateur de démonstration statique, déconnexion provisoire vers `/`.
- **Galerie `/design-system`** (`2107489`) : 7 sections (`ds-boutons`, `ds-alertes`, `ds-identite`, `ds-donnees`, `ds-formulaires`, `ds-etats`, `ds-layouts`), démos interactives (alerte fermable/réaffichable, champ e-mail, champ mot de passe avec bouton œil), liens vers les aperçus de layouts, lien depuis le footer public.
- **404, routes et aperçus** (`b02bd4d`) : `NotFound` autonome (un seul `h1`, 404 décoratif `aria-hidden`, liens de sortie `/` et `/auth/login`), wildcard `'**'` en dernier avec titre, `AUTH_ROUTES` et `DASHBOARD_ROUTES` vides, routes temporaires `/design-system/preview/auth` et `/design-system/preview/dashboard/**` (D-013).
- **SSR et 404 réels** (`45ad421`) : `app.routes.server.ts` avec 9 entrées `Prerender` explicites puis catch-all `'**'` en `RenderMode.Server` avec `status: 404` ; `angular.json` passé à `security.allowedHosts: ["localhost", "127.0.0.1"]` (D-016). Tests de configuration `app.routes.spec.ts` (4) et `app.routes.server.spec.ts` (3).
- **Tests** : **23 fichiers de tests, 83 tests verts** (22 tests en Phase 1 + 61 nouveaux tests sur 17 nouveaux fichiers de spécification).
- **Build** : `npm run build` OK — `Initial total` **330,93 kB** brut / **85,30 kB** transféré, CSS **48,51 kB**, `Prerendered 8 static routes.` (9 entrées `Prerender` dont une redirection), chunks lazy `design-system` 29,45 kB, `home` 20,35 kB, `public-layout` 10,96 kB, `dashboard-layout` 10,84 kB, `auth-layout` 5,03 kB, `not-found` 2,69 kB, `coming-soon` 2,39 kB.
- **Vérification réelle** :
  - serveur SSR de production sur le port 4000 : `/`, `/design-system`, aperçus et `/auth/login` en 200 ; `/design-system/preview/dashboard` redirige vers `/overview` ; `/inconnu` et `/foo/bar` répondent **HTTP 404** avec le HTML SSR et le titre de `NotFound` ;
  - serveur de développement : `/inconnu` répond en HTTP 200 (coquille cliente) puis Angular affiche `NotFound` et met le titre à jour ;
  - Chrome headless via CDP sur 8 routes × 375 px / 1440 px × clair / sombre : titres corrects, un seul `h1` visible, classe `.dark` appliquée, aucun débordement horizontal, aucune erreur console, tiroir et menus utilisables au clavier, démos de la galerie fonctionnelles.
- **Documentation** : création de `docs/phase-2/` (guide complet + 7 guides d'étape), mise à jour de ce journal, de `docs/JOURNAL.md`, des guides 03, 04, 06, 09, du parcours 11 et des README.

## 3. Ce que j'ai compris (avec mes mots, sans copier)

- **`model()` et composant présentationnel** : `model<string>()` crée une entrée et une sortie `valueChange` ; le composant affiche la valeur reçue et remonte la saisie, mais ne décide pas des règles métier. `InputField`/`PasswordInput` restent donc pilotés par le parent en Phase 2 (D-017) et migreront vers Signal Forms en Phase 3.
- **Classes Tailwind littérales** : les dictionnaires TypeScript contiennent les chaînes complètes de classes pour que le scanner Tailwind les repère au build ; concaténer des morceaux de classes dynamiques produirait des utilitaires manquants en production.
- **Projection de contenu** : `ng-content` avec sélecteurs (`[cardTitle]`, `[fieldAction]`…) permet de composer un composant sans multiplier ses entrées ; le parent garde le contrôle du contenu et de l'état (alerte fermable, action d'un état vide).
- **`computed` pour les attributs dérivés** : `describedBy`, `wrapperClasses`, `clampedValue`, `percent` et `roundedPercent` évitent de recalculer la même logique dans le template et garantissent des attributs ARIA cohérents (`null` retire l'attribut au lieu d'écrire une chaîne vide).
- **Layouts et titres** : un layout ne porte jamais le `h1` ; chaque page enfant fournit son titre unique. De même, le lien d'évitement cible un `<main id="contenu" tabindex="-1">` pour que le focus programmatique fonctionne sans ajouter la zone à l'ordre de tabulation.
- **Liens relatifs** : un `routerLink="overview"` est résolu depuis la route qui a monté le layout. Le même `DashboardLayout` fonctionne donc sous `/design-system/preview/dashboard` en Phase 2 et sous `/dashboard` plus tard, sans modification (D-014). `RouterLinkActive` avec `{ exact: true }` et `aria-current="page"` rend l'état actif fiable et accessible.
- **Focus différé et piège de focus** : `afterNextRender` exécuté hors du constructeur a besoin de `{ injector }` ; le bouton de fermeture n'existe qu'après le rendu du tiroir. `viewChild` optionnel pour les éléments conditionnels, `viewChild.required` pour ceux toujours présents. Le piège de focus recalcule les éléments focalisables à chaque `Tab` et l'overlay reste hors tabulation (`tabindex="-1"`, `aria-hidden`).
- **`aria-controls` valide** : le conteneur `#dashboard-drawer` existe toujours dans le DOM, même vide, sinon l'attribut pointerait vers un id absent.
- **Wildcard et ordre des routes** : `'**'` correspond à tout ; placée avant une autre route, elle l'avalerait. En dernière position et testée, elle garantit que seules les URL inconnues affichent `NotFound`.
- **Pré-rendu explicite vs catch-all serveur** : une wildcard en `Prerender` ne génère rien pour `/inconnu` (Angular ignore les routes `*` au pré-rendu) et Express répond `Cannot GET /inconnu`. Un catch-all `Server` avec `status: 404` rend `NotFound` à la demande avec le bon statut HTTP.
- **Redirection et catch-all 404** : une route cliente qui redirige (`preview/dashboard` → `overview`) doit avoir sa propre entrée `Prerender` ; sinon le catch-all serveur `404` l'attrape et le build refuse un statut 404 sur une redirection.
- **`allowedHosts`** : en SSR, `AngularNodeAppEngine` vérifie l'en-tête `Host`. Une liste vide (`[]`) bloque tout, y compris `localhost` ; il faut lister explicitement les hôtes de développement, puis le domaine de production au déploiement.
- **Union discriminée `ServerRoute`** : toutes les variantes n'ont pas `status` ; le test affine avec `'status' in last` avant de lire `last.status`.
- **Dev vs prod pour une URL inconnue** : `ng serve` renvoie la coquille cliente en HTTP 200 puis Angular affiche la 404 ; le serveur SSR de production renvoie directement HTTP 404 avec le HTML pré-rendu par le serveur. La vérification finale se fait donc toujours sur le build de production.

## 4. Ce qui m'a bloqué / erreurs rencontrées

| Erreur / blocage | Message exact (ou extrait) | Cause réelle | Solution | Doc / source |
| --- | --- | --- | --- | --- |
| Hôte refusé par le serveur SSR | HTTP 400 : `URL with hostname "localhost" is not allowed.` | `security.allowedHosts` valait `[]` : `AngularNodeAppEngine` refusait tous les hôtes | Renseigner `["localhost", "127.0.0.1"]` dans `angular.json` (D-016) | [09](../09-serveur-ssr-configuration.md) · [guide 06](../phase-2/06-not-found-routes-et-ssr.md) |
| 404 inconnue en production | `Cannot GET /inconnu` (réponse texte d'Express) | Wildcard `'**'` configurée en `RenderMode.Prerender` : Angular ne pré-rend pas les routes `*` | Catch-all `'**'` en `RenderMode.Server` avec `status: 404` | [09](../09-serveur-ssr-configuration.md) · [guide 06](../phase-2/06-not-found-routes-et-ssr.md) |
| Build refusé avec catch-all 404 | `The '404' status code is not a valid redirect response code. Please use one of the following redirect response codes: 301, 302, 303, 307, 308.` | La redirection `design-system/preview/dashboard` → `overview` n'avait pas d'entrée serveur et tombait dans le catch-all `Server` 404 | Déclarer explicitement `design-system/preview/dashboard` en `Prerender` | [guide 06](../phase-2/06-not-found-routes-et-ssr.md) |
| Accès à `status` sur `ServerRoute` | `Property 'status' does not exist on type 'ServerRoute'` | `ServerRoute` est une union discriminée ; toutes les variantes n'ont pas de champ `status` | Affiner dans le test : `last && 'status' in last ? last.status : undefined` | [guide 06](../phase-2/06-not-found-routes-et-ssr.md) |

Aucune erreur de compilation ou de test non résolue à la fin de la session.

## 5. Ce que j'ai utilisé de l'IA (transparence)

- Question posée : aide à la construction de la Phase 2 (UI kit, layouts, routes, 404, galerie, configuration SSR, tests, vérifications headless) et à la rédaction des guides pas à pas, en suivant la documentation du dépôt.
- Ai-je compris la réponse ? Oui — chaque fichier est commenté ligne par ligne en FR/EN et les décisions D-013 à D-017 sont explicitées.
- Ai-je réécrit le code moi-même ? Non — code généré assisté, relu et validé par les tests, le build et les vérifications de rendu.
- Vérification faite dans la doc officielle : Angular 22 (`input`, `model`, `computed`, `viewChild`, `afterNextRender`, projection de contenu, `RouterLinkActive`, routes wildcard, `RenderMode`, `allowedHosts`), Tailwind CSS 4 (`dark:` et tokens), WAI-ARIA (`dialog` modal, `progressbar`, landmarks), MDN (`aria-current`, `aria-expanded`, `aria-controls`, `aria-describedby`, `dl`).

## 6. Vocabulaire nouveau

- **Composant présentationnel** — composant qui affiche des entrées et émet des événements, sans décider de la logique métier ; le parent reste propriétaire de l'état.
- **Projection de contenu (content projection)** — insertion de contenu fourni par le parent dans le template de l'enfant via `<ng-content>` et des sélecteurs de slot.
- **`model()`** — API Angular qui crée un signal d'entrée et une sortie `valueChange`, permettant une liaison bidirectionnelle `[(value)]`.
- **Pipe pur** — pipe sans effet de bord dont le résultat ne dépend que de ses entrées ; Angular ne le recalcule que si elles changent.
- **`computed`** — signal dérivé, recalculé automatiquement quand ses dépendances changent.
- **`afterNextRender`** — hook exécuté dans le navigateur après le prochain rendu ; idéal pour un focus ou une mesure DOM après l'apparition d'un élément.
- **Piège de focus (focus trap)** — mécanisme qui fait boucler `Tab` / `Maj+Tab` à l'intérieur d'un dialogue modal pour que le focus n'en sorte pas.
- **`aria-current="page"`** — attribut ARIA qui indique le lien correspondant à la page active.
- **`role="progressbar"`** — rôle ARIA d'une barre de progression, complété par `aria-valuemin`, `aria-valuemax`, `aria-valuenow` et `aria-valuetext`.
- **Route wildcard `'**'`** — route fourre-tout qui capture toutes les URL non reconnues ; elle se place toujours en dernier.
- **Prerender (SSG)** — génération du HTML au moment du build pour une liste de routes connues.
- **`RenderMode.Server`** — rendu de la page (et du statut HTTP) à la demande par le serveur Express.
- **`allowedHosts`** — liste blanche d'hôtes autorisés par le moteur SSR pour se protéger contre les en-têtes `Host` falsifiés.
- **Union discriminée / narrowing** — type union dont les variantes se distinguent par un champ commun ; le narrowing (`'status' in route`) permet d'accéder aux champs spécifiques sans `any`.

## 7. Prochaine action (une seule, la plus petite possible)

1. Ouvrir la Phase 3 dans [11 — Parcours d'apprentissage](../11-parcours-apprentissage.md#phase-3--écrans-dauthentification-ui--formulaires), relire le [guide 07](../07-formulaires-auth-mock.md) et commencer par migrer `InputField` vers Signal Forms (`FormValueControl<string>` / `[formField]`) pour construire l'écran `Login` dans `AuthLayout`.

## 8. À revoir dans 3 jours / 1 semaine

- Réexpliquer la différence entre `input()`, `output()` et `model()`, et pourquoi `InputField` est encore présentationnel (D-017).
- Rejouer mentalement le trajet d'une URL inconnue en développement puis en production, et pourquoi le catch-all est en `Server` avec `status: 404`.
- Relire le code du tiroir mobile (`openDrawer`, `closeDrawer`, `trapFocus`) et expliquer le rôle de `{ injector }` dans `afterNextRender`.
- Vérifier qu'un changement de point de montage du `DashboardLayout` ne casse pas ses liens relatifs (D-014).
- Refaire un contrôle clavier et contraste du kit UI en clair et en sombre.
- Relire les tests de configuration (`app.routes.spec.ts`, `app.routes.server.spec.ts`) avant de modifier les routes en Phase 3.

## 9. Auto-évaluation rapide

- [x] Je peux expliquer ce que j'ai codé à quelqu'un d'autre.
- [x] J'ai testé sur mobile (375 px) et desktop (1440 px).
- [x] J'ai vérifié clavier + contraste + thème sombre (si UI).
- [x] Mes tests passent (`npm test -- --watch=false` — 23 fichiers, 83 tests).
- [x] Le build passe (`npm run build` — 8 routes pré-rendues, 330,93 kB initiaux).
- [x] `docs/JOURNAL.md` est à jour.
- [x] Je n'ai laissé aucun `TODO` incompréhensible.
- [x] Les guides de la Phase 2 sont publiés dans [`docs/phase-2/`](../phase-2/README.md).
