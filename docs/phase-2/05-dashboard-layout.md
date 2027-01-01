# Étape 5 — DashboardLayout : sidebar, topbar et tiroir mobile

> **Objectif** — Construire la coquille de l'espace connecté : sidebar fixe sur desktop, topbar collante, contenu routé et **tiroir de navigation mobile accessible** (ouverture, piège de focus, Échap, clic sur l'overlay, retour du focus) avec liens relatifs et état actif.

- **Phase** : 2 — Routing avancé, layouts & UI kit
- **Commit** : `fceb661` — `feat(layout): add dashboard layout`
- **Prérequis** : [Étape 4 — AuthLayout](./04-auth-layout.md), [Étape 2 — Avatar et Badge](./02-identite-et-etats.md), [04 — Routage & navigation](../04-routage-navigation.md)
- **Retour** : [Sommaire de la Phase 2](./README.md)

---

## 0. Cloner et lancer pour suivre le guide

```bash
git clone https://github.com/patrick26-Developer/learn-angular.git
cd learn-angular
npm install
npm start
```

Ouvrez `http://localhost:4200/design-system/preview/dashboard` : la route **temporaire** (D-013) redirige vers `/design-system/preview/dashboard/overview`. Les trois liens de navigation (`overview`, `profile`, `settings`) fonctionnent dans l'aperçu grâce aux **liens relatifs** (D-014).

---

## 1. Fichiers

| Fichier | Rôle |
| --- | --- |
| [`dashboard-layout.ts`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/layout/dashboard-layout/dashboard-layout.ts) | Composant `DashboardLayout` : état du tiroir, navigation, gestion clavier, piège de focus, déconnexion provisoire. |
| [`dashboard-layout.html`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/layout/dashboard-layout/dashboard-layout.html) | Lien d'évitement, sidebar desktop, conteneur du tiroir mobile, topbar collante, `<main>` et `<router-outlet />`. |
| [`dashboard-layout.spec.ts`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/layout/dashboard-layout/dashboard-layout.spec.ts) | 8 tests : création, landmarks + utilisateur démo, ouverture + focus, Échap + retour du focus, clic overlay, piège Tab, `aria-current`, déconnexion. |

---

## 2. Anatomie du layout

```text
Desktop (≥ lg / 1024 px)                       Mobile (< lg)
┌──────────────┬─────────────────────────┐     ┌─────────────────────────────┐
│ Sidebar 260px│ Topbar collante (h-16)  │     │ Topbar : ☰  Espace apprenant│
│  Logo        │  "Espace apprenant"     │     │ + avatar + nom              │
│  Vue d'ens.  │  avatar + nom           │     ├─────────────────────────────┤
│  Profil      ├─────────────────────────┤     │ <router-outlet />           │
│  Paramètres  │ <router-outlet />       │     │ (max-w-6xl, padding)        │
│              │ (max-w-6xl)             │     │                             │
│  Utilisateur │                         │     │  ☰ ouvre un tiroir modal    │
│  Déconnexion │                         │     │  (dialog + overlay + focus) │
└──────────────┴─────────────────────────┘     └─────────────────────────────┘
```

- **Desktop** : la sidebar est `fixed inset-y-0 left-0 w-[260px] hidden lg:flex`. La colonne principale compense sa largeur avec `lg:pl-[260px]`.
- **Mobile** : la sidebar est masquée ; un bouton hamburger dans la topbar ouvre le tiroir.
- **Toujours** : un lien d'évitement vers `#contenu`, un seul `<main id="contenu">`, et le `h1` est laissé aux pages enfants (« Espace apprenant » est un simple `<p>`).

---

## 3. Le composant en détail

### 3.1 État, références et données de démonstration

```ts
export class DashboardLayout {
  private readonly router = inject(Router);
  private readonly injector = inject(Injector);
  private readonly drawerButton = viewChild.required<ElementRef<HTMLButtonElement>>('drawerButton');
  private readonly drawer = viewChild<ElementRef<HTMLElement>>('drawer');
  private readonly closeDrawerButton = viewChild<ElementRef<HTMLButtonElement>>('closeDrawerButton');

  protected readonly drawerOpen = signal(false);
  protected readonly demoUser = { name: 'Camille Martin', role: 'Apprenante démo' } as const;

  protected readonly navItems: readonly DashboardNavItem[] = [
    { label: 'Vue d’ensemble', link: 'overview', iconPath: '…' },
    { label: 'Profil', link: 'profile', iconPath: '…' },
    { label: 'Paramètres', link: 'settings', iconPath: '…' },
  ];
}
```

| Élément | Rôle |
| --- | --- |
| `drawerOpen` | Signal booléen : seul état local du layout. `false` = tiroir fermé (et absent du DOM). |
| `drawerButton` | `viewChild.required` vers le hamburger : sert à rendre le focus à la fermeture. |
| `drawer` | `viewChild` **optionnel** vers `<aside #drawer>` : présent uniquement quand le tiroir est ouvert. |
| `closeDrawerButton` | `viewChild` optionnel vers le bouton « Fermer le menu » : reçoit le focus à l'ouverture. |
| `injector` | Nécessaire pour appeler `afterNextRender` **hors** du contexte de construction (dans `openDrawer()`). |
| `demoUser` | Utilisateur statique en attendant `AuthService.currentUser()` (Phase 3/4). |
| `navItems` | Source unique des liens : la sidebar et le tiroir mobile bouclent sur le même tableau. |

### 3.2 Liens relatifs et lien actif (D-014)

```html
<a
  [routerLink]="item.link"
  routerLinkActive
  #rla="routerLinkActive"
  [routerLinkActiveOptions]="{ exact: true }"
  [attr.aria-current]="rla.isActive ? 'page' : null"
  [class]="navLinkClasses(rla.isActive)"
>
  <svg aria-hidden="true"><path [attr.d]="item.iconPath" /></svg>
  <span>{{ item.label }}</span>
</a>
```

Trois choix importants :

1. **Chemins relatifs** (`'overview'`, `'profile'`, `'settings'`). Le lien est résolu depuis la route qui a chargé le layout. En Phase 2, le layout vit sous `/design-system/preview/dashboard`, donc les liens mènent à `/design-system/preview/dashboard/overview`, etc. En Phase 3/5, le même composant monté sous `/dashboard` mènera à `/dashboard/overview`. **Aucune modification du layout** quand la route change. C'est la décision D-014.
2. **`routerLinkActive` avec `{ exact: true }`** : un lien n'est actif que sur sa route exacte. Sans `exact`, un lien préfixe pourrait rester actif sur une route enfant.
3. **`aria-current="page"`** est ajouté uniquement sur le lien actif (`null` sinon, donc attribut absent). L'état n'est pas porté par la seule couleur : `navLinkClasses(active)` ajoute `bg-brand-50 text-brand-800 dark:bg-brand-950 dark:text-brand-200` au lien actif.

> ⚠️ **Pourquoi pas de `routerLink="/dashboard/overview"` en dur ?** Le layout serait inutilisable dans l'aperçu `/design-system/preview/dashboard/**` et il faudrait le modifier en Phase 3. Le lien relatif rend le composant indépendant de son point de montage.

### 3.3 Le tiroir mobile : ouverture, focus, fermeture

```ts
protected openDrawer(): void {
  this.drawerOpen.set(true);
  afterNextRender(() => this.closeDrawerButton()?.nativeElement.focus(), {
    injector: this.injector,
  });
}

protected closeDrawer(): void {
  if (!this.drawerOpen()) return;
  this.drawerOpen.set(false);
  this.drawerButton().nativeElement.focus();
}

protected onDocumentKeydown(event: KeyboardEvent): void {
  if (!this.drawerOpen()) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    this.closeDrawer();
    return;
  }
  if (event.key === 'Tab') {
    this.trapFocus(event);
  }
}
```

Le cycle complet :

| Étape | Ce qui se passe | Pourquoi |
| --- | --- | --- |
| Clic sur le hamburger | `drawerOpen.set(true)` | Le bloc `@if (drawerOpen())` rend le calque et le panneau dans le DOM. |
| Après le rendu | `afterNextRender(() => closeDrawerButton()?.nativeElement.focus(), { injector })` | Le bouton de fermeture n'existe qu'après le rendu ; `afterNextRender` garantit qu'il est dans le DOM avant le focus. Sans `injector`, l'appel hors contexte de construction échouerait. |
| Clic sur la croix, overlay, ou **Échap** | `closeDrawer()` : `drawerOpen.set(false)` puis focus sur `drawerButton()` | Le tiroir disparaît du DOM ; le focus revient sur le hamburger pour poursuivre la navigation au clavier. |
| **Tab / Maj+Tab** | `trapFocus(event)` | Le focus boucle entre le premier et le dernier élément focalisable du panneau. |
| Clic sur un lien de navigation | `(click)="closeDrawer()"` sur chaque lien du tiroir | Le tiroir se referme après la navigation. |
| Écran élargi pendant que le tiroir est ouvert | Le conteneur `#dashboard-drawer` est `lg:hidden` ; les événements clavier restent sans effet dès que le tiroir est fermé. | Pas de panneau fantôme sur desktop. |

#### Le piège de focus

```ts
const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

private trapFocus(event: KeyboardEvent): void {
  const drawer = this.drawer()?.nativeElement;
  if (!drawer) return;
  const focusable = Array.from(drawer.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (!first || !last) return;

  const active = document.activeElement;
  if (event.shiftKey && (active === first || !drawer.contains(active))) {
    event.preventDefault();
    last.focus();
    return;
  }
  if (!event.shiftKey && (active === last || !drawer.contains(active))) {
    event.preventDefault();
    first.focus();
  }
}
```

- La liste des éléments focalisables est recalculée **à chaque Tab** : elle reste juste même si le contenu du tiroir change.
- Les cas « focus hors du tiroir » (`!drawer.contains(active)`) sont traités : si le focus s'échappait (par exemple après un clic sur l'overlay), le Tab suivant le ramène dans le panneau.
- L'overlay est un `<button tabindex="-1" aria-hidden="true">` : cliquable à la souris, mais **hors de l'ordre de tabulation** et invisible pour les lecteurs d'écran. Le tiroir reste le seul dialogue actif.

### 3.4 Le template du tiroir

```html
<!-- Conteneur toujours présent : aria-controls pointe vers un id valide -->
<div id="dashboard-drawer" class="lg:hidden">
  @if (drawerOpen()) {
    <div class="fixed inset-0 z-50">
      <!-- Overlay cliquable, hors clavier et hors lecteurs d'écran -->
      <button type="button" tabindex="-1" aria-hidden="true" class="absolute inset-0 bg-slate-950/50" (click)="closeDrawer()"></button>

      <aside #drawer role="dialog" aria-modal="true" aria-label="Navigation du tableau de bord" class="absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col bg-surface shadow-card">
        <div class="flex h-16 items-center justify-between gap-3 border-b px-4">
          <a routerLink="overview" (click)="closeDrawer()">…logo…</a>
          <button #closeDrawerButton type="button" aria-label="Fermer le menu" (click)="closeDrawer()">…croix…</button>
        </div>
        <nav aria-label="Navigation du tableau de bord (mobile)">…mêmes liens…</nav>
        <div>…carte utilisateur + bouton « Se déconnecter »…</div>
      </aside>
    </div>
  }
</div>
```

Le bouton hamburger de la topbar :

```html
<button
  #drawerButton
  type="button"
  aria-controls="dashboard-drawer"
  [attr.aria-expanded]="drawerOpen() ? 'true' : 'false'"
  [attr.aria-label]="drawerOpen() ? 'Fermer le menu' : 'Ouvrir le menu'"
  (click)="openDrawer()"
>
  <svg aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
</button>
```

- **`aria-controls="dashboard-drawer"`** : référence le conteneur, qui existe toujours dans le DOM (même vide) — un `aria-controls` ne doit pas pointer vers un id absent.
- **`aria-expanded`** : reflète `drawerOpen()`.
- **`aria-label` dynamique** : « Ouvrir le menu » ↔ « Fermer le menu ».
- Le bouton hamburger est masqué en desktop (`lg:hidden`), la sidebar prend le relais.

### 3.5 Déconnexion provisoire

```ts
protected onLogout(): void {
  this.drawerOpen.set(false);
  void this.router.navigateByUrl('/');
}
```

En Phase 2, « Se déconnecter » referme le tiroir et renvoie à l'accueil public. En Phase 3/4, il appellera `AuthService.logout()` puis naviguera vers `/auth/login`. Le comportement est couvert par un test pour ne pas être cassé par mégarde.

---

## 4. Accessibilité et responsive

| Point | Mise en œuvre |
| --- | --- |
| Lien d'évitement | `Aller au contenu` → `#contenu` ; premier élément focusable. |
| Landmarks | `<aside>` (sidebar desktop), `<aside role="dialog" aria-modal="true">` (tiroir), `<header>` (topbar), `<nav aria-label="Navigation du tableau de bord">` et sa variante mobile, `<main id="contenu">`. |
| Titres | Aucun `h1` dans le layout : la page enfant fournit son titre. « Espace apprenant » est un `<p>`. |
| Navigation active | `aria-current="page"` + classes de contraste sur le lien actif. |
| Tiroir | `role="dialog"`, `aria-modal="true"`, nom accessible, focus initial sur « Fermer le menu », piège de focus, Échap, clic overlay, retour du focus au hamburger. |
| Overlay | `<button tabindex="-1" aria-hidden="true">` : souris uniquement, pas de double annonce. |
| Images/icônes | Toutes les icônes SVG sont décoratives (`aria-hidden="true"`), les avatars sont `[decorative]="true"` car le nom est écrit à côté. |
| Focus visible | `focus-visible:ring-2 focus-visible:ring-brand-500` sur tous les liens et boutons. |
| Mouvement réduit | `motion-reduce:transition-none` sur les transitions. |
| Tailles tactiles | Hamburger `size-11` (44 px), bouton de fermeture `size-10` (40 px), liens avec padding vertical. |
| Responsive | Sidebar desktop `w-[260px]` à partir de `lg` ; en dessous, topbar + tiroir `w-72 max-w-[85vw]`. Vérifié à 375 px et 1440 px, en clair et en sombre. |

---

## 5. Tests (`dashboard-layout.spec.ts`)

| Test | Vérification |
| --- | --- |
| `should create` | Le composant se crée. |
| `should render the skip link, sidebar navigation and demo user` | Lien d'évitement, navigation, « Camille Martin » et badge de rôle présents. |
| `should open the mobile drawer and focus its close button` | Clic sur le hamburger → `role="dialog"` rendu, focus sur le bouton « Fermer le menu », `aria-expanded="true"`. |
| `should close the drawer on Escape and return focus to the hamburger` | `keydown` Échap sur le document → tiroir retiré, focus rendu au hamburger. |
| `should close the drawer when the overlay is clicked` | Clic sur l'overlay → tiroir fermé. |
| `should trap Tab focus inside the mobile drawer` | Tab depuis le dernier élément revient au premier ; Maj+Tab depuis le premier va au dernier. |
| `should mark the active navigation link with aria-current` | Navigation vers `profile` → le lien correspondant porte `aria-current="page"`, les autres non. |
| `should navigate to the home page on logout` | Clic sur « Se déconnecter » → navigation vers `/`. |

```bash
npm test -- --watch=false
```

---

## 6. Vérifier et s'entraîner

Dans le navigateur (`npm start`) :

- `/design-system/preview/dashboard` → redirection vers `/design-system/preview/dashboard/overview` ; le lien « Vue d’ensemble » est actif et porte `aria-current="page"`.
- **1440 px** : sidebar visible ; cliquez sur « Profil » puis « Paramètres » : l'URL et le lien actif changent.
- **375 px** : sidebar masquée, hamburger visible. Ouvrez le tiroir : le focus est sur « Fermer le menu ». Enchaînez `Tab` / `Maj+Tab` : le focus reste dans le tiroir. `Échap`, clic sur l'overlay ou sur la croix : le tiroir se ferme et le focus revient sur le hamburger.
- Cliquez sur un lien du tiroir : navigation + fermeture du tiroir.
- Cliquez sur « Se déconnecter » : retour à `/` (comportement provisoire).
- Activez le thème sombre : contrastes de la sidebar, de la topbar et du tiroir.

### Exercices

1. Expliquer pourquoi les liens sont relatifs plutôt qu'absolus (`/dashboard/overview`). Que faudrait-il changer en Phase 3 ?
2. Pourquoi `closeDrawerButton` est-il un `viewChild` optionnel alors que `drawerButton` est `viewChild.required` ?
3. Ajouter un test qui vérifie qu'un clic sur un lien du tiroir referme le tiroir.
4. Que se passe-t-il si on retire `{ injector: this.injector }` de l'appel `afterNextRender` ? Essayez et lisez l'erreur.
5. Remplacer `demoUser` par un signal alimenté par un futur `AuthService` : quels endroits du template devront changer ?

---

## 📚 Sources

- [angular.dev — `afterNextRender`](https://angular.dev/api/core/afterNextRender)
- [angular.dev — `viewChild` queries](https://angular.dev/guide/components/queries)
- [angular.dev — `RouterLinkActive`](https://angular.dev/api/router/RouterLinkActive)
- [angular.dev — Host element metadata (`host` listeners)](https://angular.dev/guide/components/host-elements)
- [WAI-ARIA APG — Dialog (Modal) pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)
- [WAI-ARIA — `aria-modal`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-modal)
- [MDN — `aria-current`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-current)
- Code source : [`shared/layout/dashboard-layout`](https://github.com/patrick26-Developer/learn-angular/tree/main/src/app/shared/layout/dashboard-layout)

⬅️ Précédent : [Étape 4 — AuthLayout](./04-auth-layout.md) · ➡️ Suivant : [Étape 6 — 404, routes et SSR](./06-not-found-routes-et-ssr.md)
