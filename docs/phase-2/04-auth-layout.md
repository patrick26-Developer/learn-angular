# Étape 4 — AuthLayout : écran scindé marque / formulaire

> **Objectif** — Comprendre et construire un layout d'authentification responsive : panneau de marque décoratif sur grand écran, en-tête compact sur mobile, zone de formulaire centrée prête à recevoir les pages enfants (`Login`, `Register`…) via `<router-outlet />`.

- **Phase** : 2 — Routing avancé, layouts & UI kit
- **Commit** : `3f59d51` — `feat(layout): add auth layout`
- **Prérequis** : [04 — Routage & navigation](../04-routage-navigation.md), [Étape 6 — 404, routes et SSR](./06-not-found-routes-et-ssr.md) (pour le branchement de l'aperçu)
- **Retour** : [Sommaire de la Phase 2](./README.md)

---

## 0. Cloner et lancer pour suivre le guide

```bash
git clone https://github.com/patrick26-Developer/learn-angular.git
cd learn-angular
npm install
npm start
```

Ouvrez `http://localhost:4200/design-system/preview/auth` : la route est **temporaire** (D-013) et affiche `AuthLayout` avec une page `ComingSoon` dans sa zone formulaire. En Phase 3, les vraies pages d'authentification remplaceront cet aperçu.

---

## 1. À quoi sert un layout ?

En Angular, un **layout** est un composant routé qui contient un `<router-outlet />` et affiche les pages enfants à l'intérieur de sa coquille. Pour l'authentification, la coquille est un **écran scindé** :

```text
┌──────────────────────────────┬──────────────────────────────┐
│  Panneau de marque (desktop)│  En-tête mobile (masqué lg:) │
│  - logo → /                 │  ──────────────────────────── │
│  - accroche (pas de h1)     │                              │
│  - 3 bénéfices              │   <router-outlet />          │
│  - Retour à l'accueil       │   (Login, Register…)         │
│                             │     max-w-md centré          │
│                             │  ──────────────────────────── │
│                             │  Mention bas de page         │
└──────────────────────────────┴──────────────────────────────┘
        hidden en dessous de lg (1024 px) → en-tête mobile
```

Objectif : que chaque page d'authentification (`Login`, `Register`, `OtpVerify`, `ForgotPassword`, `ResetPassword`) n'ait à coder **que son formulaire et son titre `h1`**, sans se soucier de la marque, du responsive ni du lien de retour.

Fichier de référence : [`src/app/shared/layout/auth-layout/auth-layout.ts`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/layout/auth-layout/auth-layout.ts).

---

## 2. Fichiers

| Fichier | Rôle |
| --- | --- |
| [`auth-layout.ts`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/layout/auth-layout/auth-layout.ts) | Composant `AuthLayout`, imports `RouterLink`/`RouterOutlet`, liste `benefits` (3 phrases). |
| [`auth-layout.html`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/layout/auth-layout/auth-layout.html) | Lien d'évitement, split-screen, panneau de marque, en-tête mobile, `<main>` avec `<router-outlet />`, mention de bas de page. |
| [`auth-layout.spec.ts`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/layout/auth-layout/auth-layout.spec.ts) | 4 tests : création, landmarks du split-screen, absence de `h1` dans le layout, 3 bénéfices + liens de retour. |

Le composant n'a **aucune entrée ni sortie** : c'est une coquille de mise en page.

---

## 3. Comment il est construit

### 3.1 Le composant

```ts
@Component({
  selector: 'app-auth-layout',
  imports: [RouterLink, RouterOutlet],
  templateUrl: './auth-layout.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class AuthLayout {
  protected readonly benefits: readonly string[] = [
    '8 phases guidées, du premier composant au déploiement',
    'Un projet fil rouge complet avec des données de démonstration',
    'Un code commenté, testé et accessible, publié sous licence MIT',
  ];
}
```

### 3.2 Le template, zone par zone

```html
<!-- auth-layout.html — version simplifiée -->
<a href="#contenu" class="… -translate-y-24 … focus:translate-y-0">Aller au contenu</a>

<div class="flex min-h-screen flex-col bg-surface lg:flex-row">
  <!-- Panneau de marque : desktop uniquement -->
  <aside class="hidden bg-linear-to-br from-brand-700 via-brand-600 to-brand-900 p-10 text-white lg:flex lg:w-1/2 lg:flex-col lg:justify-between xl:p-14">
    <a routerLink="/" aria-label="Atelier Angular — Accueil">…</a>
    <div class="max-w-lg">
      <p class="text-3xl font-bold …">Apprenez Angular 22 en construisant une vraie application.</p>
      <p class="mt-4 …">Passez de la théorie à la pratique…</p>
      <ul role="list" class="mt-8 space-y-4">
        @for (benefit of benefits; track benefit) {
          <li class="flex items-start gap-3">
            <span aria-hidden="true">…</span>
            <span>{{ benefit }}</span>
          </li>
        }
      </ul>
    </div>
    <a routerLink="/">Retour à l'accueil</a>
  </aside>

  <!-- Colonne de droite : formulaire -->
  <div class="flex flex-1 flex-col">
    <header class="flex items-center justify-between gap-3 px-4 pt-6 sm:px-6 lg:hidden">
      <a routerLink="/" aria-label="Atelier Angular — Accueil">…</a>
      <a routerLink="/">Accueil</a>
    </header>

    <main id="contenu" tabindex="-1" class="flex flex-1 items-center justify-center px-4 py-10 outline-none sm:px-6 lg:px-10">
      <div class="w-full max-w-md">
        <router-outlet />
      </div>
    </main>

    <p class="px-4 pb-6 text-center text-xs text-text-muted sm:px-6 lg:px-10">
      Projet pédagogique open source — données de démonstration, aucune donnée réelle n'est collectée.
    </p>
  </div>
</div>
```

### 3.3 Les décisions de conception

| Décision | Pourquoi |
| --- | --- |
| **Aucun `h1` dans le layout** | Le titre de niveau 1 appartient à chaque page (« Connexion », « Créer votre compte »…). L'accroche du panneau est un `<p>` stylé : une seule page = un seul `h1`, et il décrit l'action en cours. |
| **`hidden lg:flex lg:w-1/2` sur l'`<aside>`** | En dessous de 1024 px, le panneau de marque disparaît ; un en-tête mobile (`header … lg:hidden`) garde le logo et le lien « Accueil ». Aucun contenu utile n'est perdu. |
| **Dégradé `from-brand-700 via-brand-600 to-brand-900`** | Le panneau est **décoratif** (`<aside>`) : le contraste texte blanc / fond de marque est élevé, et il ne contient que des informations déjà présentes ailleurs (marque, retour accueil). |
| **`<ul role="list">`** | `role="list"` rétablit la sémantique de liste sur Safari quand `list-style: none` est appliqué par Tailwind. |
| **`<main id="contenu" tabindex="-1">`** | Cible du lien d'évitement « Aller au contenu ». `tabindex="-1"` permet au focus programmatique d'atterrir sur la zone principale sans l'ajouter à l'ordre de tabulation. |
| **`w-full max-w-md` autour du `<router-outlet />`** | Les champs gardent une largeur lisible (28 rem) même sur très grand écran ; la page enfant n'a pas à gérer sa largeur. |
| **Mention de bas de page** | Rappelle que les données sont fictives, y compris sur les écrans d'inscription et de connexion. |

### 3.4 Slots et usages

Le layout n'a pas d'API : les pages enfants se contentent d'être routées sous lui.

```html
<!-- Exemple de page enfant (Phase 3) -->
<h1 class="text-2xl font-semibold text-text-strong">Connexion</h1>
<p class="mt-2 text-sm text-text-body">Accédez à votre espace apprenant.</p>
<!-- … formulaire, bouton Button, Alert d'erreur … -->
```

Branchement cible (Phase 3) dans `app.routes.ts` :

```ts
{
  path: 'auth',
  loadComponent: () =>
    import('./shared/layout/auth-layout/auth-layout').then((m) => m.AuthLayout),
  loadChildren: () => import('./features/auth/auth.routes').then((m) => m.AUTH_ROUTES),
}
```

En Phase 2, pour prévisualiser le layout sans créer de fausses pages d'authentification, on utilise la route temporaire `/design-system/preview/auth` (voir [Étape 6](./06-not-found-routes-et-ssr.md)).

---

## 4. Accessibilité et responsive

| Point | Mise en œuvre |
| --- | --- |
| Lien d'évitement | Premier élément focusable, masqué hors écran (`-translate-y-24`), révélé au focus (`focus:translate-y-0`) ; cible `#contenu`. |
| Structure des landmarks | `<aside>` décoratif, `<header>` mobile, `<main id="contenu">` pour le formulaire. Une seule zone principale. |
| Titres | Layout sans `h1` ni `h2` : la hiérarchie commence dans la page enfant. |
| Liens de marque | `aria-label="Atelier Angular — Accueil"` sur les liens logo (icône décorative + nom visibles). |
| Focus visible | `focus-visible:ring-2` sur tous les liens et boutons, avec `ring-offset` adapté au fond (blanc sur le panneau sombre, marque sur fond clair). |
| Contraste | Texte blanc sur dégradé `brand-700/600/900` ; textes secondaires en `brand-100` ; footer en `text-text-muted`. |
| Mouvement réduit | Transitions désactivées via `motion-reduce:transition-none` sur les éléments animés. |
| Responsive | Mobile : colonne unique, en-tête marque + « Accueil ». Dès `lg` : deux colonnes 50/50, panneau de marque à gauche. Testé à 375 px et 1440 px, en clair et en sombre. |

---

## 5. Tests (`auth-layout.spec.ts`)

- `should create` : le composant se crée.
- `should render the split-screen landmarks` : présence de `<aside>`, `<main id="contenu">`, `<router-outlet>` et de l'en-tête mobile.
- `should never render a level-one heading itself` : le layout ne contient aucun `h1` — la page enfant en sera responsable.
- `should display the three benefits and return home links` : les 3 bénéfices sont rendus et les liens `/` de retour à l'accueil existent.

```bash
npm test -- --watch=false
```

---

## 6. Vérifier et s'entraîner

Dans le navigateur :

- `/design-system/preview/auth` à **375 px** : en-tête avec logo et « Accueil », formulaire centré, pas de panneau latéral.
- À **1440 px** : panneau de marque à gauche (accroche, 3 coches, retour accueil), formulaire à droite.
- **Clavier** : `Tab` depuis le début de page → le lien « Aller au contenu » apparaît, `Entrée` place le focus sur `<main>` ; tous les liens ont un anneau de focus visible.
- Basculez le thème sombre : le panneau garde son dégradé, la colonne droite passe sur les tokens sombres.

### Exercices

1. Expliquer pourquoi l'accroche du panneau est un `<p>` et non un `<h1>`. Que se passerait-il pour l'accessibilité si la page enfant ajoutait aussi son `h1` ?
2. Ajouter une quatrième accroche dans `benefits` et vérifier le rendu mobile/desktop.
3. Remplacer le dégradé par un fond uni `bg-brand-700` et vérifier les contrastes ; quel est l'intérêt pédagogique du dégradé ?
4. Imaginer le branchement réel en Phase 3 : quelles routes remplacent `/design-system/preview/auth` ? Quelles entrées de `app.routes.server.ts` faudra-t-il modifier ?

---

## 📚 Sources

- [angular.dev — Routing & nested routes](https://angular.dev/guide/routing)
- [angular.dev — `<router-outlet>`](https://angular.dev/api/router/RouterOutlet)
- [angular.dev — Accessibility best practices](https://angular.dev/best-practices/a11y)
- [WAI-ARIA — Landmark regions](https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/)
- [MDN — Skip navigation links](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a#skip_navigation)
- Code source : [`shared/layout/auth-layout`](https://github.com/patrick26-Developer/learn-angular/tree/main/src/app/shared/layout/auth-layout)

⬅️ Précédent : [Étape 3 — Formulaires, progression et statistiques](./03-formulaires-progression-statistiques.md) · ➡️ Suivant : [Étape 5 — DashboardLayout](./05-dashboard-layout.md)
