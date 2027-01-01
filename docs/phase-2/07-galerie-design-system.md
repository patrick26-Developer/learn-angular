# Étape 7 — La galerie `/design-system`

> **Objectif** — Comprendre et construire une page vitrine interne qui rassemble **tous** les composants du kit UI, leurs variantes et leurs états, avec quelques démonstrations interactives et des liens vers les aperçus des layouts.

- **Phase** : 2 — Routing avancé, layouts & UI kit
- **Commit** : `2107489` — `feat(design-system): add component gallery`
- **Prérequis** : guides [01](./01-composants-base.md) à [03](./03-formulaires-progression-statistiques.md) pour les composants présentés
- **Retour** : [Sommaire de la Phase 2](./README.md)

---

## 0. Cloner et lancer pour suivre le guide

```bash
git clone https://github.com/patrick26-Developer/learn-angular.git
cd learn-angular
npm install
npm start
```

Ouvrez `http://localhost:4200/design-system` — ou cliquez sur « Design system » dans le footer de l'accueil public. La page est routée sous `PublicLayout` et pré-rendue au build.

---

## 1. Pourquoi une galerie de composants ?

- **Vérifier visuellement** chaque variante et chaque état (clair/sombre, tailles, désactivé, erreur, chargement) sans naviguer dans toute l'application.
- **Documenter vivant** : le code de la galerie sert d'exemple d'utilisation réel pour `Card`, `Alert`, `InputField`, etc.
- **Préparer les phases suivantes** : les pages d'authentification (Phase 3) et le dashboard (Phase 5) réutiliseront ces composants ; la galerie permet de les valider isolément.
- **Tester l'intégration** : elle importe **tous** les composants standalone du kit et vérifie qu'ils cohabitent (styles, tokens, thèmes).

C'est une page de `features/design-system/` : elle **compose** des composants `shared/ui/`, elle n'en crée aucun.

---

## 2. Fichiers et route

| Fichier | Rôle |
| --- | --- |
| [`design-system.ts`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/features/design-system/design-system.ts) | Composant `DesignSystem` : imports des 11 composants + `RouterLink`, signaux des démos interactives, tracés d'icônes. |
| [`design-system.html`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/features/design-system/design-system.html) | En-tête de galerie + 7 sections chacune dans une `Card`. |
| [`design-system.spec.ts`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/features/design-system/design-system.spec.ts) | 5 tests : `h1` unique, présence de tous les composants, alerte fermable/réaffichable, bascule du mot de passe, liens d'aperçu. |

Route dans `app.routes.ts` (branche publique, sous `PublicLayout`) :

```ts
{
  path: 'design-system',
  title: 'Design system — Atelier Angular',
  loadComponent: () =>
    import('./features/design-system/design-system').then((m) => m.DesignSystem),
}
```

Entrée correspondante dans `app.routes.server.ts` : `{ path: 'design-system', renderMode: RenderMode.Prerender }`.

---

## 3. Structure de la page

```text
PublicLayout (header public + footer avec lien « Design system »)
└── DesignSystem
    ├── <header> : eyebrow « Design system », h1 « Galerie des composants », intro
    └── 7 <section aria-labelledby="ds-…"> contenant chacune une <app-card>
        ├── ds-boutons    → Boutons et chargement
        ├── ds-alertes    → Alertes
        ├── ds-identite   → Badges et avatars
        ├── ds-donnees    → Statistiques et progression
        ├── ds-formulaires→ Champs de formulaire
        ├── ds-etats      → Chargement et états vides
        └── ds-layouts    → Aperçus des layouts (temporaire)
```

Principes de mise en page :

- **Un seul `h1`** : « Galerie des composants », porté par la page (le `PublicLayout` n'en contient pas).
- **Chaque section est un `<section aria-labelledby="ds-…">`** dont l'`id` est porté par le `<h2>` projeté dans `[cardTitle]` de la `Card`. La section est ainsi nommée pour les lecteurs d'écran.
- **Les sous-titres sont des `<h3>`** (« Badges », « Avatars et pipe initials ») pour respecter la hiérarchie de titres.
- **Largeur maîtrisée** : conteneur `max-w-7xl` centré avec marges responsives (`px-4 sm:px-6 lg:px-8`), sections espacées (`space-y-10`).
- **Grilles responsives** : `grid gap-4 sm:grid-cols-2 xl:grid-cols-4` pour les statistiques, `grid gap-6 lg:grid-cols-2` pour les formulaires et les squelettes.

---

## 4. Le composant

```ts
@Component({
  selector: 'app-design-system',
  imports: [
    RouterLink,
    Alert,
    Avatar,
    Badge,
    Button,
    Card,
    EmptyState,
    InputField,
    PasswordInput,
    ProgressBar,
    Skeleton,
    Spinner,
    StatCard,
  ],
  templateUrl: './design-system.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DesignSystem {
  protected readonly alertVisible = signal(true);
  protected readonly demoPassword = signal('');
  protected readonly demoEmail = signal('');

  protected readonly emptyStateIconPath = 'M4 4h16v16H4zM8 10h8M8 14h5';
  protected readonly modulesIconPath = 'M4 5h16v14H4zM4 9h16M9 9v10';
  protected readonly lessonsIconPath = 'M5 12l5 5L20 7';
  protected readonly minutesIconPath = 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2';
  protected readonly streakIconPath =
    'M12 2c1.5 3-1 4.5-1 7a3 3 0 0 0 6 0c0-1 0-2-.5-3 2.5 1.5 4.5 4.5 4.5 8a9 9 0 0 1-18 0c0-4 3-8 9-12z';

  protected showAlert(): void {
    this.alertVisible.set(true);
  }

  protected hideAlert(): void {
    this.alertVisible.set(false);
  }
}
```

La page ne contient **que** l'état nécessaire aux démonstrations interactives : trois signaux (`alertVisible`, `demoEmail`, `demoPassword`) et cinq tracés d'icônes décoratives. Tout le reste est déclaratif dans le template.

---

## 5. Les sept sections en détail

### 5.1 Boutons et chargement (`ds-boutons`)

- 4 variantes de `Button` : `primary`, `secondary`, `ghost`, `danger`.
- 3 tailles : `sm`, `md`, `lg`.
- États : `loading`, `disabled`, `fullWidth`.
- 3 `Spinner` : `sm`, `md`, `lg`.

### 5.2 Alertes (`ds-alertes`)

- Les 4 variantes sémantiques : `info`, `success`, `warning`, `error`.
- Une **alerte fermable interactive** pilotée par le parent :

```html
@if (alertVisible()) {
  <app-alert variant="info" title="Alerte fermable" [dismissible]="true" (dismissed)="hideAlert()">
    Cliquez sur la croix pour fermer cette alerte de démonstration.
  </app-alert>
} @else {
  <app-button variant="secondary" size="sm" (click)="showAlert()">Réafficher l'alerte fermable</app-button>
}
```

Le clic sur la croix émet `dismissed` ; `hideAlert()` retire l'alerte du DOM ; le bouton « Réafficher » la remet. C'est le pattern « composant présentationnel, parent propriétaire de l'état » expliqué au [guide 01](./01-composants-base.md).

### 5.3 Badges et avatars (`ds-identite`)

- 5 `Badge` : `neutral`, `success` + point, `warning` + point, `danger` + point, `brand`.
- 5 `Avatar` : `Camille Martin` en `sm`, `md`, `lg`, `Yanis` (une seule initiale), et un avatar vide décoratif qui montre le repli `?`.

### 5.4 Statistiques et progression (`ds-donnees`)

- 4 `StatCard` avec icône et détail : « Modules terminés » (`3 / 8`), « Leçons terminées » (`24`), « Minutes d’apprentissage » (`320`), « Série actuelle » (`5 jours`).
- 4 `ProgressBar` :

| Libellé | Valeur | Max | `showValue` | Résultat |
| --- | --- | --- | --- | --- |
| Progression globale | 65 | 100 | `true` | 65 % |
| Module en cours | 3 | 8 | `true` | 38 % |
| Objectif hebdomadaire atteint | 5 | 5 | `true` | 100 % |
| Sans pourcentage affiché | 40 | 100 | `false` | Barre à 40 %, texte masqué |

### 5.5 Champs de formulaire (`ds-formulaires`)

| Champ | Type | Démonstration |
| --- | --- | --- |
| `ds-email` | `InputField` | Interactif : `[(value)]="demoEmail"`, `type="email"`, `autocomplete="email"`, placeholder, aide. |
| `ds-email-error` | `InputField` | Erreur : `error="Saisissez une adresse e-mail valide."`, valeur `'pas-un-email'` → `aria-invalid`, `aria-describedby`, `role="alert"`. |
| `ds-disabled` | `InputField` | Désactivé : `[disabled]="true"`, valeur `'Camille Martin'`, aide explicative. |
| `ds-name` | `InputField` | Obligatoire : `[required]="true"`, astérisque visuel. |
| `ds-password` | `PasswordInput` | Interactif : `[(value)]="demoPassword"`, `autocomplete="new-password"`, bouton œil. |
| `ds-password-error` | `PasswordInput` | Erreur : propagation de l'état erreur à travers `InputField`. |

### 5.6 Chargement et états vides (`ds-etats`)

- **Squelettes** : une carte factice (titre, valeur, deux lignes de texte) et une ligne utilisateur (avatar rond + deux lignes). Tous les `Skeleton` sont décoratifs et sans texte.
- **État vide** : `EmptyState` avec icône, titre, description et action projetée :

```html
<app-empty-state
  title="Aucune activité pour le moment"
  description="Vos prochaines leçons et vos progrès apparaîtront ici dès que vous aurez commencé un module."
  [iconPath]="emptyStateIconPath"
>
  <a routerLink="/" fragment="parcours" class="…">Découvrir le parcours</a>
</app-empty-state>
```

Le lien renvoie vers l'accueil public avec le fragment `#parcours` (géré par `withInMemoryScrolling`).

### 5.7 Aperçus des layouts (`ds-layouts`)

Deux cartes-liens vers les routes temporaires :

- `/design-system/preview/auth` → `AuthLayout` ;
- `/design-system/preview/dashboard` → `DashboardLayout` (redirige vers `overview`).

Un avertissement visible précise que ces routes sont **temporaires** et seront retirées en Phase 3.

---

## 6. Accessibilité et bonnes pratiques

| Point | Mise en œuvre |
| --- | --- |
| Titres | Un seul `h1`, des `h2` par section, des `h3` pour les sous-blocs. |
| Sections nommées | `aria-labelledby` pointe vers l'`id` du `h2` projeté dans la carte. |
| Démonstrations interactives | Alerte fermable pilotée par signal, œil du mot de passe avec `aria-label`/`aria-pressed`, champs avec labels visibles. |
| Erreurs | Les champs d'exemple en erreur exposent `aria-invalid`, `aria-describedby` et un message `role="alert"`. |
| Liens | `routerLink` partout (pas de `href` en dur) ; anneau de focus visible sur les cartes-liens et le lien d'état vide. |
| Squelettes | `aria-hidden="true"`, sans contenu textuel ; ils ne sont pas annoncés comme du faux contenu. |
| Thèmes | Toutes les classes utilisent les tokens sémantiques et leurs variantes `dark:` ; testez en clair et en sombre. |
| Mouvement | `animate-pulse` neutralisé par `motion-reduce:animate-none` sur les squelettes. |

---

## 7. Tests (`design-system.spec.ts`)

| Test | Vérification |
| --- | --- |
| `should render a single h1 for the gallery` | Un seul `h1`, texte « Galerie des composants ». |
| `should showcase every UI kit component` | Compte les `app-button`, `app-alert` (5), `app-badge`, `app-avatar`, `app-stat-card` (4), `app-progress-bar` (4), `app-input-field`, `app-password-input` (2), `app-skeleton`, `app-empty-state`, `app-spinner`. |
| `should let the visitor dismiss then restore the demo alert` | Clic sur `Fermer l'alerte` → 4 alertes ; clic sur « Réafficher l'alerte fermable » → 5 alertes. |
| `should toggle the demo password visibility` | `input#ds-password` passe de `password` à `text` ; `aria-label` du bouton œil passe de « Afficher… » à « Masquer… ». |
| `should link to the temporary layout previews` | Les liens `a[href="/design-system/preview/auth"]` et `a[href="/design-system/preview/dashboard"]` existent. |

```bash
npm test -- --watch=false
```

> Le test de la galerie utilise `provideRouter([])` pour fournir un routeur minimal aux directives `RouterLink`.

---

## 8. Vérifier et s'entraîner

Dans le navigateur (`npm start`) :

- `/design-system` depuis le footer de l'accueil : la page est accessible publiquement.
- Chaque section s'affiche correctement à 375 px et 1440 px, en clair et en sombre.
- Cliquez sur la croix de l'alerte, puis sur « Réafficher l'alerte fermable ».
- Saisissez dans le champ e-mail et le champ mot de passe ; basculez le mot de passe avec le bouton œil.
- Cliquez sur « Découvrir le parcours » : retour à l'accueil, défilement vers `#parcours`.
- Ouvrez les deux aperçus de layouts depuis la dernière section.

### Exercices

1. Ajouter à la galerie une section « Navigation » présentant un fil d'Ariane ou des onglets (à créer dans `shared/ui/`), puis un test qui vérifie sa présence.
2. Pourquoi le titre de section doit-il être un vrai `<h2>` ? Que se passe-t-il pour un lecteur d'écran si on projette un `<span>` dans `[cardTitle]` ?
3. Ajouter une démonstration interactive de `ProgressBar` avec un curseur `<input type="range">` lié par un signal. Quelles valeurs ARIA faut-il vérifier ?
4. Expliquer pourquoi la galerie n'a pas besoin de son propre fichier CSS ni de styles de composant.
5. En Phase 3, quels éléments de cette page devront être retirés ou déplacés ?

---

## 📚 Sources

- [angular.dev — Control flow (`@if`, `@for`)](https://angular.dev/guide/templates/control-flow)
- [angular.dev — Content projection](https://angular.dev/guide/components/content-projection)
- [angular.dev — Routing (`routerLink`, fragments)](https://angular.dev/guide/routing)
- [angular.dev — Accessibility best practices](https://angular.dev/best-practices/a11y)
- [Tailwind CSS v4 — Dark mode](https://tailwindcss.com/docs/dark-mode)
- Code source : [`features/design-system`](https://github.com/patrick26-Developer/learn-angular/tree/main/src/app/features/design-system)

⬅️ Précédent : [Étape 6 — 404, routes et SSR](./06-not-found-routes-et-ssr.md) · 🏁 **Fin des guides de la Phase 2** · [Sommaire de la Phase 2](./README.md) · [Journal détaillé de la Phase 2](../journal/2027-01-01-phase-2-routing-ui-kit.md)
