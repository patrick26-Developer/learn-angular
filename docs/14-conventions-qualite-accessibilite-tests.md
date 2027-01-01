# 14 — Conventions, qualité, accessibilité & tests

> 🎯 **Objectif** — Un seul document de référence pour écrire du code **cohérent, typé, accessible, testé et maintenable** : nommage, structure, style TypeScript/Angular/Tailwind, accessibilité WCAG 2.2 AA, tests Vitest, performance, checklist de revue de code.

---

## 1. Nommage et organisation

### 1.1 Fichiers et classes

| Élément | Fichier | Symbole exporté | Exemple |
| --- | --- | --- | --- |
| Composant / page / layout | `kebab-case.ts` sans suffixe | `PascalCase` | `button.ts` → `Button`, `login.ts` → `Login`, `auth-layout.ts` → `AuthLayout` |
| Service | `kebab-case` avec `-service` | `PascalCase` + `Service` | `auth-service.ts` → `AuthService` |
| Guard | `kebab-case` avec `-guard` | fonction `camelCase` | `auth-guard.ts` → `authGuard` |
| Intercepteur | `kebab-case` avec `-interceptor` | fonction `camelCase` | `auth-interceptor.ts` → `authInterceptor` |
| Pipe | `kebab-case` avec `-pipe` | `PascalCase` + `Pipe` | `initials-pipe.ts` → `InitialsPipe` |
| Directive | `kebab-case` sans suffixe | `PascalCase` | `autofocus.ts` → `Autofocus` |
| Modèle / interface / type | `kebab-case.ts` | `PascalCase` | `user.ts` → `User`, `login-credentials.ts` → `LoginCredentials` |
| Constante / token | `kebab-case.ts` | `UPPER_SNAKE_CASE` | `mock-tokens.ts` → `AUTH_API`, `MOCK_LATENCY_MS` |
| Routes d'une feature | `<domaine>.routes.ts` | `UPPER_SNAKE_CASE` | `auth.routes.ts` → `AUTH_ROUTES` |
| Test | même nom + `.spec.ts` | — | `button.spec.ts` |
| Seed | `*.seed.ts` | `UPPER_SNAKE_CASE` | `learning.seed.ts` → `LEARNING_SEED` |

> C'est la convention du **style guide Angular** et des schémas CLI 22 : le nom du fichier reflète le nom du symbole. On n'utilise **pas** `.component.ts`, `.service.ts`, `Component` en suffixe de classe, ni `IUser`/`TUser` (les préfixes hongrois sont proscrits).

### 1.2 Dossiers

```text
src/app/
├── core/        # singletons & logique transverse (auth, storage, theme, toast, mock, models)
├── shared/      # réutilisable sans métier : ui/, layout/, pipes/, directives/
└── features/    # pages par domaine : home/, auth/, dashboard/, not-found/
```

- Un composant = un dossier (`shared/ui/button/button.{ts,html,css,spec.ts}`).
- Une page = un dossier dans `features/<domaine>/<page>/`.
- Les règles de dépendance sont dans [03 §5.1](./03-architecture-arborescence.md#51-les-règles-de-dépendance-à-ne-jamais-violer).
- Pas de fichiers fourre-tout `utils.ts`, `helpers.ts`, `common.ts` : nommer par concept (`password-strength.ts`, `safe-return-url.ts`).

### 1.3 Sélecteurs, attributs et noms publics

- Sélecteur de composant : `app-<kebab-case>` (`app-button`, `app-stat-card`), préfixe `app` (défini dans `angular.json`).
- Inputs/outputs : `camelCase`, **sans préfixe** `is`/`on` (`loading`, `disabled`, `variant`, `completed`, pas `isLoading`, `onCompleted`).
- Un booléen peut s'appeler `loading`, `disabled`, `invalid` (adjectifs lisibles dans le template : `[loading]="submitting()"`).
- Événements : nom au passé / résultat (`completed`, `dismissed`, `saved`, `valueChange` généré par `model()`).
- Classes CSS personnalisées : kebab-case ; tokens Tailwind : kebab-case (`rounded-card`, `bg-surface-raised`).

---

## 2. TypeScript

- **`strict: true`** activé (Phase 1) + `strictTemplates: true`. Aucune exception sans décision écrite.
- **Pas de `any`.** Pour une donnée inconnue : `unknown` + affinage (`if (typeof x === 'string')`). Si un `any` est inévitable (lib externe mal typée), l'isoler derrière une fonction typée et commenter pourquoi.
- **Interfaces pour les objets** (contrats, modèles, API), **types pour les unions/intersections/alias** (`type ThemePreference = 'light' | 'dark' | 'system'`, `type Result<T> = …`). Cohérent avec le style guide Angular.
- `readonly` par défaut sur les propriétés qui ne changent pas ; `readonly Signal<T>` pour les signals exposés en lecture (`asReadonly()`).
- `import type { … }` pour les imports de types purs (bonus lisibilité, compatible `isolatedModules`).
- Imports **nommés uniquement** (pas de `export default`, sauf `main.server.ts` exigé par Angular).
- Imports relatifs courts ; pas de chemins `../../../../`. (Alias optionnels plus tard, voir doc 09.)
- Éviter les `enum` : préférer les unions de chaînes (`'light' | 'dark' | 'system'`) — plus simples à sérialiser en JSON et à afficher.
- Pas de `!` (assertion non-null) sans raison ; préférer une garde explicite.
- Fonctions petites, nommées par un verbe (`safeReturnUrl`, `formatActivityDate`), une seule responsabilité.
- **Commentaires bilingues FR/EN** (décision D-012) : chaque ligne de code porte un commentaire qui explique son rôle, en français puis en anglais — `// FR : … | EN: …` en TypeScript, `/* FR : … | EN: … */` en CSS et JSONC, `<!-- FR : … | EN: … -->` en HTML. Cette convention pédagogique s'applique à tous les fichiers du dépôt ; ne pas lancer de formateur qui supprimerait ou casserait ces commentaires.

---

## 3. Angular : conventions de code

### 3.1 Composants

- **Standalone par défaut** (ne pas écrire `standalone: true`). Pas de `NgModule`.
- `imports` minimal : n'importer que ce que le template utilise.
- **`changeDetection`** : rien à écrire (OnPush par défaut en v22). Jamais `Default`. Pas de `zone.js`.
- **`inject()`** plutôt que les paramètres du constructeur.
- Membres utilisés par le template : `protected readonly`. API publique : `readonly` (`input`, `output`, `model`). Injections et état interne : `private readonly`.
- Inputs : `input()` / `input.required<T>()` ; sorties : `output<T>()` ; liaison bidirectionnelle : `model()`.
- Signaux : nommer par le concept (`count`, `isAuthenticated`, `currentUser`), pas de suffixe `$` (réservé aux Observables). Lecture `x()`, écriture `x.set()` / `x.update()`.
- `effect()` : rare et justifié (synchronisation externe). `computed()` pour toute valeur dérivée.
- Pas de logique dans le template : `computed()` ou méthode claire. Les appels de méthode dans le template sont tolérés uniquement pour les handlers `(click)="save()"`.
- Pas de manipulation DOM directe (`document.querySelector`, `innerHTML`) : `viewChild()`, `ElementRef` dans `afterNextRender`, bindings.
- Cycle de vie : rarement nécessaire ; `afterNextRender()` pour le DOM côté navigateur, `DestroyRef`/`takeUntilDestroyed()` pour le nettoyage.
- Fichier CSS : uniquement si Tailwind ne suffit pas (cas rare, ex. animation spécifique) ; sinon supprimer le fichier et `styleUrl`.
- Un composant = un rôle ; au-delà de ~200 lignes de TS ou ~150 lignes de template, découper.

### 3.2 Templates

- Syntaxe de contrôle moderne : `@if`, `@for (item of items; track item.id)`, `@switch`, `@let`, `@defer`. **Interdits** dans le code neuf : `*ngIf`, `*ngFor`, `*ngSwitch`, `ngClass`, `ngStyle`, `ng-template` décoratif inutile.
- `track` obligatoire et stable (`item.id`, pas `$index` sauf liste statique).
- Liaisons de classes/styles : `[class.xxx]`, `[class]="{…}"`, `[style.xxx]` (pas `ngClass`/`ngStyle`).
- HTML sémantique d'abord : `<button type="button">` pour une action, `<a routerLink>` pour une navigation, `<nav>`, `<main>`, `<header>`, `<section>`, `<label for>`.
- Un seul `<h1>` par page ; hiérarchie des titres sans saut.
- Images : `alt` utile (ou `alt=""` si décoratif), dimensions explicites.
- Attributs ARIA seulement quand le HTML natif ne suffit pas ; ne jamais cacher le focus (`outline-none` sans remplacement).
- Classes Tailwind : **littérales et complètes** (dictionnaires dans le TS si variantes), pas de concaténation dynamique.
- Commentaires HTML bilingues `<!-- FR : … | EN: … -->` au-dessus de chaque élément ou bloc logique ; ils restent présents dans le HTML prérendu (volume à surveiller en Phase 6).

### 3.3 Services et état

- `@Injectable({ providedIn: 'root' })` pour les singletons.
- Contrats d'API via `InjectionToken` + interface (`AUTH_API`, `DATA_API`), implémentations mock/HTTP fournies dans `app.config.ts`.
- Services : état privé en `signal`, exposition en lecture (`asReadonly` ou `computed`), méthodes publiques explicites (`login`, `logout`).
- Pas de service « fourre-tout » ; un domaine = un service.
- Guards fonctionnels (`CanActivateFn`) qui délèguent au service (`auth.isAuthenticated()`), retournent `true` ou un `UrlTree`.
- Intercepteurs fonctionnels (`HttpInterceptorFn`) quand HTTP arrivera.
- **SSR-safe** : jamais `window`/`document`/`localStorage` au niveau module ; passer par `isPlatformBrowser` ou `StorageService`.

### 3.4 Routage

- Routes lazy (`loadComponent`, `loadChildren`) sauf raison contraire.
- Chaque route de page a un `title` complet (`Connexion — Atelier Angular`).
- Redirections avec `pathMatch: 'full'` sur une route vide.
- Wildcard `'**'` toujours en dernier, vers une vraie page 404.
- Routes d'un domaine dans `features/<domaine>/<domaine>.routes.ts`.
- Paramètres lus par `input()` (`withComponentInputBinding`) ou `ActivatedRoute` ; toujours validés (`returnUrl`, `token`).
- Modes de rendu serveur cohérents (`app.routes.server.ts`) : `Client` pour auth/dashboard.

### 3.5 Formulaires

- **Signal Forms** (`@angular/forms/signals`) pour tout formulaire neuf.
- Validation dans le **schéma**, messages en français dans le schéma ; les composants UI n'ont aucune règle métier.
- Affichage des erreurs : après `touched()` (ou après tentative de soumission) ; `aria-invalid`, `aria-describedby`.
- Modèle initialisé avec des valeurs définies (`''`, `false`, `null`), jamais `undefined` pour un champ.
- Bouton submit : `loading`/`disabled` via `form().submitting()`, jamais de double soumission.
- Pages : `event.preventDefault()` avec `(submit)` ou `FormRoot`.

---

## 4. Tailwind CSS & UI

- **Mobile-first** : écrire le style de base (< 640 px), puis `sm:`, `md:`, `lg:`, `xl:`.
- Utiliser les **tokens sémantiques** (`bg-surface-raised`, `text-text-strong`, `border-border-subtle`, `rounded-card`, `shadow-card`) avant les couleurs brutes (`bg-white`, `bg-slate-900`) — sauf cas explicite.
- Classes dynamiques : dictionnaires complets dans le TS (jamais `` `bg-${color}-500` `` ou `bg-{{ color }}`).
- `@apply` avec parcimonie (maximum quelques classes de base) ; préférer composants + utilitaires.
- Pas de valeurs arbitraires (`w-[437px]`, `text-[#ff00aa]`) sans nécessité.
- Ordre des classes : lisible et cohérent (structure/layout → espacement → typo → couleurs → états) ; optionnellement `prettier-plugin-tailwindcss`.
- États complets pour chaque composant interactif : default, hover, focus-visible, active, disabled, loading, error.
- Focus : `focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2` (ou équivalent), jamais supprimé sans remplacement.
- Animations : `transition-* duration-200`, `motion-reduce:transition-none motion-reduce:animate-none`.
- Pas de `overflow-x-hidden` sur `body` pour masquer un bug de layout : corriger la cause.

---

## 5. Accessibilité (WCAG 2.2 AA)

### 5.1 Exigences transverses

| Critère | Règle projet |
| --- | --- |
| Langue | `<html lang="fr">` |
| Titres | Un `<h1>` par page, hiérarchie sans saut, titres de page uniques (`title` de route) |
| Landmarks | `header`, `nav`, `main`, `footer` ; lien d'évitement « Aller au contenu » dans chaque layout |
| Clavier | Tout est atteignable et activable au clavier, ordre logique, pas de piège de focus |
| Focus | Toujours visible (`focus-visible:ring…`), contraste ≥ 3:1 avec l'arrière-plan |
| Contraste | Texte ≥ 4,5:1 (grand texte ≥ 3:1), composants/bordures d'interface ≥ 3:1 |
| Couleur | L'information n'est **jamais** portée par la couleur seule (icône + texte + aria) |
| Cibles tactiles | ≥ 24 × 24 px minimum (WCAG 2.2), 44 × 44 px visé |
| Zoom | Utilisable à 200 % sans perte de contenu ; éviter les hauteurs fixes sur le texte |
| Mouvement | `prefers-reduced-motion` respecté ; pas de clignotement, pas d'animation > 400 ms |
| Formulaires | `<label for>` visible, `autocomplete`, `inputmode`, `aria-invalid`, `aria-describedby`, erreurs annoncées (`role="alert"` / live region), pas de validation agressive au blur |
| Images | `alt` descriptif ou vide si décoratif ; pas de texte essentiel dans une image |
| Surfaces superposées | Drawer, modale : `aria-expanded`, `aria-controls`, focus piégé, fermeture Échap, clic extérieur, retour du focus à l'ouvrant |
| Notifications | Toast : `aria-live="polite"` (ou `role="status"`), pas d'information critique uniquement en toast éphémère |
| Chargement | Spinner : `role="status"` + texte accessible (« Chargement… ») ; squelettes `aria-hidden` |
| Langage | Messages clairs, sans jargon, indiquant comment corriger |

### 5.2 Parcours à vérifier obligatoirement

1. Navigation complète au clavier seul (Tab / Shift+Tab / Entrée / Espace / Échap / flèches pour les groupes radio).
2. Zoom 200 % et 320 px de large.
3. Mode clair **et** sombre avec vérificateur de contraste (DevTools, axe, WebAIM).
4. Lecteur d'écran (NVDA sur Windows, VoiceOver sur macOS/iOS) : Login, OTP, Dashboard, ouverture/fermeture du menu mobile.
5. `prefers-reduced-motion: reduce` activé.
6. axe DevTools : zéro violation critique/sérieuse sur les pages clés.

### 5.3 Outils

- **axe DevTools** (extension navigateur), **Lighthouse** (onglet Accessibility), **WAVE**, inspecteur d'accessibilité de Chrome/Edge, `tab` au clavier, lecteur d'écran. Angular DevTools pour l'arbre de composants et les signals.

---

## 6. Tests avec Vitest

### 6.1 Stratégie

| Niveau | Ce qu'on teste | Exemples |
| --- | --- | --- |
| **Unité logique** | Fonctions pures, règles, transformations | `strongPassword`, `InitialsPipe`, calcul des stats |
| **Services** | Contrats et états (avec faux `AUTH_API`, `CLOCK` contrôlé) | `MockAuthApi`, `AuthService`, `ThemeService`, `MockDataApi` |
| **Guards** | Redirection / autorisation | `authGuard`, `guestGuard` |
| **Composants** | Rendu conditionnel, inputs/outputs, interactions clés | `Button`, `Alert`, `OtpInput`, `Login` |
| **Intégration** | Page + routeur + services mockés | navigation `/auth/login` → dashboard avec `RouterTestingHarness` |
| **Manuel / E2E** | Parcours complets, a11y, responsive, SSR | Scénarios du doc 10 §10 (plus tard Playwright en bonus) |

Pas d'obsession de couverture : prioriser **règles métier, cas limites, guards, intégrations critiques**.

### 6.2 Bonnes pratiques

- Un fichier `*.spec.ts` à côté du fichier testé.
- Structure **Arrange / Act / Assert** ; un comportement par test ; nom du test en français décrivant le résultat attendu (`it('redirige un visiteur vers /auth/login', …)`).
- Tester le **comportement observable** (DOM, valeur retournée, redirection), pas les détails d'implémentation.
- Composants : `TestBed.createComponent(Host)` avec un composant hôte pour les projections ; `await fixture.whenStable()` (zoneless) ; `fixture.componentRef.setInput(...)` pour les inputs ; interroger le DOM via `fixture.nativeElement.querySelector(...)` (pas de dépendance à des classes CSS si possible — préférer rôles/texte/attributs ARIA).
- Services : fournir des faux (`useValue`) pour les dépendances ; `MOCK_LATENCY_MS = 0` ; `CLOCK` contrôlé ; `localStorage.clear()` dans `beforeEach`.
- Guards : `TestBed.runInInjectionContext(() => authGuard({} as never, { url: '/dashboard' } as never))`, vérifier `UrlTree` + `Router.serializeUrl`.
- Router : `provideRouter([])` dans les tests ; `RouterTestingHarness` pour les navigations réelles.
- Async : `await fixture.whenStable()` ou `vi.waitFor(...)` ; fake timers seulement si nécessaire (`vi.useFakeTimers()`), toujours restaurés (`vi.useRealTimers()`).
- Pas de tests qui dépendent de l'ordre d'exécution, de l'heure réelle ou du réseau.
- Nettoyer : `TestBed` se réinitialise via Angular ; pensez à `localStorage.clear()` et aux espions (`vi.restoreAllMocks()`).

### 6.3 Exemples

**Service avec horloge contrôlée**

```ts
describe('MockAuthApi — verifyOtp', () => {
  let now = new Date('2027-01-01T10:00:00.000Z').getTime();

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        MockAuthApi,
        { provide: MOCK_LATENCY_MS, useValue: 0 },
        { provide: CLOCK, useValue: { now: () => now } },
      ],
    });
  });

  it('refuse un code expiré après 5 minutes', async () => {
    const api = TestBed.inject(MockAuthApi);
    await api.register({ firstName: 'Léa', lastName: 'Test', email: 'lea@example.fr', password: 'Password1' });
    now += 5 * 60 * 1000 + 1;

    const result = await api.verifyOtp('lea@example.fr', '123456');

    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error.code).toBe('otp_expired');
  });
});
```

**Composant**

```ts
@Component({
  imports: [Alert],
  template: `<app-alert variant="error">Erreur serveur</app-alert>`,
})
class AlertHost {}

it('annonce les erreurs avec role="alert"', async () => {
  const fixture = TestBed.createComponent(AlertHost);
  await fixture.whenStable();
  const alert = fixture.nativeElement.querySelector('[role="alert"]') as HTMLElement;
  expect(alert.textContent).toContain('Erreur serveur');
});
```

**Guard**

```ts
it('renvoie un UrlTree vers /auth/login si non connecté', () => {
  TestBed.configureTestingModule({
    providers: [provideRouter([]), { provide: AuthService, useValue: { isAuthenticated: signal(false) } }],
  });
  const result = TestBed.runInInjectionContext(() =>
    authGuard({} as never, { url: '/dashboard/settings' } as never),
  );
  expect(result).toBeInstanceOf(UrlTree);
  expect(TestBed.inject(Router).serializeUrl(result as UrlTree)).toBe(
    '/auth/login?returnUrl=%2Fdashboard%2Fsettings',
  );
});
```

### 6.4 Commandes

```powershell
npm test                          # watch en terminal interactif, single-run sinon
npm test -- --watch=false         # CI / vérification finale
npx ng test --include src/app/core/auth/**/*.spec.ts
npx ng test --coverage            # rapport de couverture (optionnel)
```

---

## 7. Performance

- Respecter les **budgets** de `angular.json` (initial 500 kB warning / 1 MB error) ; ne pas les augmenter sans justification.
- Routes **lazy** ; `@defer` pour les blocs lourds ; pas de librairie importée globalement pour un seul composant.
- Images : SVG inline pour les icônes, `NgOptimizedImage` et dimensions explicites pour les images, formats modernes (WebP/AVIF), `loading="lazy"` sauf image LCP.
- Polices : limiter les graisses, `font-display: swap`, préférer la pile système au départ.
- Templates : `@for` avec `track`, pas d'appels de méthodes coûteux, `computed()` pour les dérivations.
- Signaux et zoneless : éviter les traitements lourds synchrones dans les handlers ; découper si besoin.
- Mesurer : Lighthouse (mobile), onglet Performance, Angular DevTools (profiler), taille des chunks au build.

---

## 8. Revue de code (checklist)

À dérouler avant chaque PR ou auto-revue :

**Fonctionnel**
- [ ] La PR fait ce qu'elle annonce, rien de plus ; critères d'acceptation couverts.
- [ ] Les états chargement / vide / erreur / succès sont gérés.
- [ ] Les cas limites sont traités (session expirée, jeton invalide, double clic, liste vide).

**Code**
- [ ] Nommage et rangement conformes (section 1) ; pas de code mort, pas de `console.log` de debug.
- [ ] TypeScript strict : pas de `any`, pas de `@ts-ignore` non justifié.
- [ ] Signals / `computed` utilisés à bon escient ; pas d'`effect` inutile ; inputs/outputs typés.
- [ ] Pas de logique métier dans les composants UI ; validation dans les schémas Signal Forms.
- [ ] Pas d'accès `window`/`document`/`localStorage` non SSR-safe.
- [ ] Routes lazy avec `title`, guards fonctionnels, wildcard en dernier.

**UI / a11y**
- [ ] Responsive 375 / 768 / 1440 px (et 320 px pour les nouveaux layouts) sans débordement.
- [ ] Thème clair et sombre vérifiés, contrastes AA.
- [ ] Parcours clavier complet, focus visible, Échap sur surfaces superposées.
- [ ] Labels, `aria-*`, `alt`, rôles corrects ; erreurs associées aux champs.
- [ ] Classes Tailwind non dynamiques ; tokens sémantiques utilisés.

**Tests & build**
- [ ] Tests ajoutés/mis à jour pour la logique modifiée ; `npm test -- --watch=false` vert.
- [ ] `npm run build` vert (budgets compris).
- [ ] Vérification manuelle SSR/prod si la PR touche le routage, les forms, le stockage ou les rendus.

**Doc & Git**
- [ ] `docs/JOURNAL.md` mis à jour si la décision ou l'architecture change ; doc pertinente mise à jour.
- [ ] Commits conventionnels, petit diff, branche à jour de `main`.
- [ ] Aucun secret, aucune donnée personnelle réelle.

---

## 9. Outillage complémentaire

| Outil | Statut dans le projet | Usage |
| --- | --- | --- |
| **Prettier** | ✅ installé (`.prettierrc`) | `npx prettier --write .` (ou format on save). Ajouter un script `"format": "prettier --write ."` si utile. |
| **Angular Language Service** | ✅ recommandé (`.vscode/extensions.json`) | Autocomplétion/diagnostics templates. |
| **Vitest** | ✅ installé et câblé (`@angular/build:unit-test`) | Tests unitaires. |
| **ESLint / angular-eslint** | ❌ non configuré par défaut | Optionnel en Phase 6 : `ng add angular-eslint` (à évaluer selon le temps). |
| **Prettier plugin Tailwind** | ❌ non installé | Optionnel : `prettier-plugin-tailwindcss` pour trier les classes. |
| **Playwright / Cypress** | ❌ non installé | Bonus Phase 7 pour des tests E2E des parcours. |
| **Lighthouse / axe DevTools** | Extensions navigateur | Audits performance et accessibilité. |

> Une dépendance = un coût (poids, mises à jour, sécurité). N'ajoutez un outil que s'il résout un problème réel et que vous savez pourquoi.

---

## 10. Sources

- [angular.dev — Style guide](https://angular.dev/style-guide)
- [angular.dev — Accessibility best practices](https://angular.dev/best-practices/a11y)
- [angular.dev — Testing](https://angular.dev/guide/testing)
- [angular.dev — Security best practices](https://angular.dev/best-practices/security)
- [WCAG 2.2 (W3C)](https://www.w3.org/TR/WCAG22/)
- [ARIA Authoring Practices Guide (WAI-ARIA APG)](https://www.w3.org/WAI/ARIA/apg/)
- [Vitest — Documentation](https://vitest.dev/guide/)
- [web.dev — Core Web Vitals](https://web.dev/articles/vitals)
- [web.dev — Learn Accessibility](https://web.dev/learn/accessibility)

➡️ Suivant : [15 — Glossaire & ressources](./15-glossaire-ressources.md)
