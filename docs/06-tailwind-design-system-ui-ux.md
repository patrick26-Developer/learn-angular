# 06 — Tailwind CSS 4, design system et UI/UX professionnelle

> 🎯 **Objectif** — Configurer et maîtriser Tailwind CSS v4 dans ce projet, poser un design system à tokens (couleurs, typographie, rayons, ombres, thème sombre), concevoir des composants UI cohérents, responsive et accessibles, et appliquer les bases d'un design d'interface « pro software » : hiérarchie, feedback, états, microcopy, mouvement.

---

## 1. UI/UX : ce que « pro » veut dire

| UI (User Interface) | UX (User Experience) |
| --- | --- |
| L'apparence : couleurs, typographie, espacements, composants, états visuels. | Le parcours : clarté, efficacité, prévisibilité, récupération d'erreur, accessibilité, confiance. |
| « Le bouton est lisible et bien contrasté. » | « L'utilisateur comprend en 2 secondes ce qu'il doit faire, même s'il se trompe. » |

**Les 8 principes directeurs d'Atelier Angular :**

1. **Clarté** — un écran = un objectif principal évident. Pas de décoration gratuite.
2. **Cohérence** — mêmes tokens, mêmes composants, mêmes libellés partout (un bouton primaire ressemble toujours à un bouton primaire).
3. **Hiérarchie** — titre fort, sous-titres, texte secondaire discret, actions alignées, espacements réguliers.
4. **Feedback immédiat** — chaque action donne un retour : spinner, bouton désactivé, toast, message de succès/erreur.
5. **Prévention et récupération d'erreur** — validation en direct, messages clairs, jamais de cul-de-sac (toujours un lien de sortie).
6. **Accessibilité** — contraste, clavier, libellés, focus visible, `prefers-reduced-motion`.
7. **Mobile-first** — on conçoit pour 375 px, puis on enrichit pour tablette et desktop.
8. **Performance perçue** — squelettes, transitions courtes, pas de saut de mise en page (CLS).

**Ton de l'interface** : français, **vouvoiement**, phrases courtes, verbes d'action à l'infinitif ou à l'impératif (« Créer mon compte », « Vérifier le code »), erreurs qui disent **comment corriger** (« Le mot de passe doit contenir au moins 8 caractères » plutôt que « Mot de passe invalide »).

---

## 2. Tailwind CSS 4 dans ce dépôt

### 2.1 Ce qui est déjà en place

| Fichier | Contenu | Rôle |
| --- | --- | --- |
| `.postcssrc.json` | `{ "plugins": { "@tailwindcss/postcss": {} } }` | Branche le plugin Tailwind v4 dans le pipeline PostCSS d'Angular. |
| `src/styles.css` | `@import 'tailwindcss';` | Importe Tailwind (reset préflight + utilitaires + variantes). |
| `package.json` | `tailwindcss@^4.1.12`, `@tailwindcss/postcss@^4.1.12`, `postcss@^8.5.3` | Dépendances de build (devDependencies). |

**Il n'y a pas de `tailwind.config.js`** : Tailwind v4 est **CSS-first**. La configuration (thème, variantes, utilitaires) s'écrit directement en CSS avec `@theme`, `@custom-variant`, `@utility`, `@source`.

### 2.2 Comment ça marche

```mermaid
flowchart LR
    A["Templates HTML / TS<br/>class=\"flex gap-4 bg-brand-600\""] --> B["Tailwind scanne les sources<br/>(détection automatique)"]
    C["src/styles.css<br/>@import 'tailwindcss' + @theme"] --> D["@tailwindcss/postcss"]
    B --> D
    D --> E["CSS final optimisé<br/>(uniquement les classes utilisées)"]
    E --> F["Bundle servi au navigateur"]
```

- **Détection automatique du contenu** : Tailwind v4 parcourt les fichiers du projet (HTML, TS) et génère uniquement les classes réellement utilisées.
- ⚠️ **Classes dynamiques interdites** : `` class="bg-{{ color }}-500" `` ou `` `bg-${couleur}-500` `` ne sont **pas détectées**. Utilisez des dictionnaires de classes complètes dans le TS :

```ts
const VARIANT_CLASSES: Record<AlertVariant, string> = {
  info: 'border-sky-200 bg-sky-50 text-sky-900',
  success: 'border-emerald-200 bg-emerald-50 text-emerald-900',
  warning: 'border-amber-200 bg-amber-50 text-amber-900',
  error: 'border-red-200 bg-red-50 text-red-900',
};
```

- **Où écrire les classes ?** Dans les templates (`button.html`, `login.html`…) pour 95 % des cas. Dans `styles.css` pour les tokens, le thème et quelques styles de base. `@apply` est autorisé avec parcimonie (ex. une classe de base réutilisée), mais préférez les composants Angular ou des classes utilitaires directes.

### 2.3 Les directives CSS de Tailwind v4 à connaître

| Directive | Rôle | Exemple |
| --- | --- | --- |
| `@import 'tailwindcss';` | Importe Tailwind complet | `src/styles.css` |
| `@theme { … }` | Définit des **tokens de design** → génère des utilitaires (`bg-brand-500`, `rounded-card`…) | Palette, polices, rayons, ombres |
| `@theme inline { … }` | Tokens qui référencent des variables CSS (pour le thème clair/sombre) | `--color-surface: var(--surface)` |
| `@custom-variant dark (&:where(.dark, .dark *));` | Active la variante `dark:` pilotée par la classe `.dark` | Thème sombre manuel |
| `@utility nom { … }` | Crée une utilité personnalisée | `@utility scrollbar-thin` |
| `@source "chemin";` | Ajoute un dossier non détecté automatiquement | lib externe, dossier hors `src` |
| `@layer base { … }` | Styles de base globaux | `body`, `::selection`, focus visible |

---

## 3. Le design system : tokens et thème

### 3.1 Tokens primitifs vs tokens sémantiques

- **Primitifs** : la palette brute (`brand-50…950`, `slate-…`, `emerald-…`). On ne les utilise que pour construire le thème et quelques cas précis.
- **Sémantiques** : le **rôle** dans l'interface (`surface`, `surface-muted`, `text-strong`, `text-muted`, `border-subtle`, `primary`, `primary-hover`, `danger`…). Les composants utilisent **en priorité les tokens sémantiques** : si demain la marque change de couleur ou le thème sombre s'ajuste, un seul endroit change.

### 3.2 Palette et tokens (`src/styles.css`, en place depuis la Phase 1)

L'identité d'Atelier Angular s'inspire de l'énergie de la marque Angular (rose → magenta → violet) sur une base neutre froide très lisible.

```css
/* src/styles.css — extrait des tokens de base (version complète : src/styles.css) */
@import 'tailwindcss';

@custom-variant dark (&:where(.dark, .dark *));

/* ── Tokens sémantiques : changent selon le thème ─────────────── */
:root {
  color-scheme: light;
  --surface: oklch(1 0 0);                       /* fond principal */
  --surface-raised: oklch(0.985 0.003 286);      /* cartes, panneaux */
  --surface-muted: oklch(0.965 0.006 286);       /* fonds secondaires */
  --text-strong: oklch(0.21 0.03 282);           /* titres */
  --text-body: oklch(0.36 0.02 282);             /* texte courant */
  --text-muted: oklch(0.52 0.02 282);            /* texte secondaire */
  --border-subtle: oklch(0.9 0.008 286);
}

.dark {
  color-scheme: dark;
  --surface: oklch(0.16 0.02 282);
  --surface-raised: oklch(0.2 0.022 282);
  --surface-muted: oklch(0.24 0.022 282);
  --text-strong: oklch(0.97 0.005 286);
  --text-body: oklch(0.88 0.01 286);
  --text-muted: oklch(0.7 0.015 286);
  --border-subtle: oklch(0.32 0.02 282);
}

@theme inline {
  --color-surface: var(--surface);
  --color-surface-raised: var(--surface-raised);
  --color-surface-muted: var(--surface-muted);
  --color-text-strong: var(--text-strong);
  --color-text-body: var(--text-body);
  --color-text-muted: var(--text-muted);
  --color-border-subtle: var(--border-subtle);
}

@theme {
  --font-sans: 'Inter', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif;

  /* Marque (rose → violet, inspirée de l'identité Angular) */
  --color-brand-50: oklch(0.975 0.016 330);
  --color-brand-100: oklch(0.945 0.035 330);
  --color-brand-200: oklch(0.895 0.07 330);
  --color-brand-300: oklch(0.82 0.12 328);
  --color-brand-400: oklch(0.72 0.19 322);
  --color-brand-500: oklch(0.63 0.24 310);
  --color-brand-600: oklch(0.55 0.25 300);
  --color-brand-700: oklch(0.47 0.22 295);
  --color-brand-800: oklch(0.39 0.18 292);
  --color-brand-900: oklch(0.32 0.14 290);
  --color-brand-950: oklch(0.21 0.09 290);

  --radius-card: 1rem;
  --radius-control: 0.75rem;
  --shadow-card: 0 1px 2px rgb(15 23 42 / 0.06), 0 8px 24px -12px rgb(15 23 42 / 0.18);
}
```

> ℹ️ **État réel** : ces valeurs sont en place dans `src/styles.css` depuis la Phase 1 et les contrastes ont été vérifiés (par exemple `--text-strong` 17,78:1 en clair, `--primary` 5,54:1 avec du texte blanc). Le fichier complet ajoute aussi `--border-strong`, `--primary`, `--primary-hover`, `--primary-active`, `--danger`, `--danger-hover` et `--danger-active`, exposés via `@theme inline`. On ne code jamais une couleur « au hasard » : chaque token a un rôle et un contraste validé.

### 3.3 Typographie

| Rôle | Taille / line-height | Classes Tailwind | Usage |
| --- | --- | --- | --- |
| Display | 40–64 px | `text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight` | Titre du hero |
| H1 page | 30–36 px | `text-3xl sm:text-4xl font-semibold tracking-tight` | Titre d'écran |
| H2 section | 22–26 px | `text-2xl font-semibold` | Sections |
| H3 carte | 16–18 px | `text-base font-semibold` | Titres de cartes |
| Body | 15–16 px | `text-sm sm:text-base text-text-body` | Texte courant |
| Small / hint | 13–14 px | `text-sm text-text-muted` | Aides, légendes |
| Label | 14 px | `text-sm font-medium text-text-strong` | Labels de formulaire |
| Code | 13–14 px | `font-mono text-sm` | Extraits techniques |

Règles : **une seule famille** (Inter + replis système), **max 2 graisses** (400/600), longueur de ligne ≤ 70 caractères pour le texte courant (`max-w-prose`), `text-balance` sur les grands titres, `text-pretty` sur les paragraphes.

### 3.4 Espacements, rayons, élévation

- **Espacement** : base 4 px (échelle Tailwind : `1` = 4 px, `4` = 16 px…). Rythme vertical : sections `py-16 sm:py-24`, cartes `p-6`, champs `gap-1.5`, formulaires `space-y-5`.
- **Largeur de contenu** : `mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8`.
- **Rayons** : `rounded-control` (boutons, champs), `rounded-card` (cartes), `rounded-full` (avatars, badges, pills).
- **Ombres** : une seule ombre de carte (`shadow-card`), pas d'ombres décoratives multiples. En sombre, préférer les bordures (`border-border-subtle`) aux ombres.

---

## 4. Responsive et mise en page

### 4.1 Mobile-first et breakpoints

Tailwind applique les variantes **à partir** d'une largeur. On écrit le style mobile sans préfixe, puis on enrichit :

| Breakpoint | Préfixe | Largeur | Cible |
| --- | --- | --- | --- |
| — | (aucun) | < 640 px | Mobile (375 px de référence) |
| sm | `sm:` | ≥ 640 px | Grand mobile / petite tablette |
| md | `md:` | ≥ 768 px | Tablette |
| lg | `lg:` | ≥ 1024 px | Desktop |
| xl | `xl:` | ≥ 1280 px | Grand écran |
| 2xl | `2xl:` | ≥ 1536 px | Très grand écran |

```html
<!-- Grille de fonctionnalités : 1 → 2 → 3 colonnes -->
<div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
  …
</div>
```

### 4.2 Patterns de layout du projet

> **État après la Phase 2** : `PublicLayout`, `AuthLayout` et `DashboardLayout` sont implémentés (guides [04](./phase-2/04-auth-layout.md) et [05](./phase-2/05-dashboard-layout.md)). Les écrans `Dashboard Overview` et `Tableaux` restent des cibles pour la Phase 5.

| Écran | Mobile (< 768) | Desktop (≥ 1024) |
| --- | --- | --- |
| **PublicLayout** | Logo + bouton menu (panneau déroulant), CTA visible, footer en colonnes empilées | Navbar horizontale (logo, ancres, thème, connexion, CTA), footer 4 colonnes |
| **AuthLayout** | Formulaire plein écran, en-tête logo compact, lien retour | Split-screen : panneau marque à gauche (gradient + arguments + témoignage), carte formulaire à droite (`max-w-md`) |
| **DashboardLayout** | Topbar avec bouton menu → drawer latéral (overlay, fermeture Échap), contenu `px-4` | Sidebar fixe 260 px + topbar, contenu `p-6 lg:p-8`, largeur max `max-w-6xl` |
| **Dashboard Overview** | Cartes stats empilées (1 col), liste d'activité dessous | Stats en 4 colonnes, grille 2/3 + 1/3 (modules + activité) |
| **Landing** | Hero centré, sections empilées | Hero 2 colonnes (texte + aperçu produit), grilles 3 colonnes |
| **Tableaux** | Transformer en liste de cartes (pas de scroll horizontal caché) | Tableau classique si nécessaire |

### 4.3 Règles pratiques

- **Cibles tactiles** : minimum 24 × 24 px (WCAG 2.2), viser **44 × 44 px** pour les boutons/liens principaux (`h-11` = 44 px pour les boutons `md`).
- **Pas de débordement horizontal** : tester 320 px, 375 px, 768 px, 1024 px, 1440 px. `overflow-x-hidden` sur `body` est un pansement, pas une solution.
- **Images** : `max-w-full h-auto`, `aspect-video` / `aspect-square` pour réserver l'espace (CLS), `loading="lazy"` sauf image LCP.
- **Texte** : pas de taille < 12 px, `text-sm` minimum pour le contenu utile.
- **Grilles** : `min-w-0` sur les enfants de grille qui contiennent du texte long ; `truncate`/`line-clamp-2` avec parcimonie.
- **Container queries** : Tailwind v4 supporte `@container` (`@sm:`, `@md:`…) — utile en Phase 5+ pour des cartes réellement adaptatives, mais les breakpoints globaux suffisent au début.

---

## 5. Thème sombre (dark mode)

### 5.1 Stratégie

- Classe **`.dark` sur `<html>`** (et variante Tailwind `dark:` par `@custom-variant`).
- **Cible Phase 5** — `ThemeService` (`core/theme/theme-service.ts`) gérera trois modes : `light`, `dark`, `system`. Il stockera la préférence (`localStorage` clé `atelier-angular:theme`), donnera un signal `theme` et un `computed` `isDark`, et appliquera la classe via un `effect` — **uniquement côté navigateur** (`isPlatformBrowser`). En attendant, le script anti-FOUC lit déjà cette clé et la classe `.dark` peut être posée via DevTools ou `localStorage.setItem('atelier-angular:theme', 'dark')`. Le composant `ThemeToggle` est également prévu en Phase 5.
- **Anti-FOUC** : un petit script inline dans `<head>` de `index.html` (en place depuis la Phase 1) lit la préférence avant le premier paint et ajoute `.dark` sur `<html>` :

```html
<!-- index.html — script anti-FOUC déjà présent (version simplifiée) -->
<script>
  (function () {
    try {
      var stored = localStorage.getItem('atelier-angular:theme');
      var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (stored === 'dark' || ((stored === 'system' || !stored) && prefersDark)) {
        document.documentElement.classList.add('dark');
      }
    } catch (e) {}
  })();
</script>
```

- En SSR/prerender, le serveur ne connaît pas la préférence : le HTML sort en clair, le script anti-FOUC ajuste avant peinture, et `ThemeService` synchronise après hydratation. Pour le dashboard en `RenderMode.Client`, pas de problème d'hydratation.
- Les **tokens sémantiques** changent automatiquement via `.dark` ; utilisez `dark:` seulement pour les cas spécifiques (images, gradients, opacités).

### 5.2 Contrastes

- Texte courant : ratio ≥ **4,5:1** ; grands textes (≥ 24 px ou 19 px gras) : ≥ **3:1** (WCAG AA).
- Composants d'interface (bordures de champs, icônes actives) : ≥ 3:1.
- Tester les deux thèmes avec un vérificateur de contraste (DevTools, WebAIM Contrast Checker, axe DevTools). Ne jamais se fier à l'œil seul.

---

## 6. Catalogue des composants UI du projet

Chaque composant vit dans `shared/ui/<nom>/`, possède une API typée, des états complets et des notes d'accessibilité. Voici les spécifications de référence (elles guident l'implémentation en Phases 1 à 5).

> **État après la Phase 2** :
> - ✅ **Livrés en Phase 1** : `Button`, `Spinner`.
> - ✅ **Livrés en Phase 2** : `Card`, `Alert`, `Badge`, `Avatar` (+ `InitialsPipe`), `Skeleton`, `EmptyState`, `InputField`, `PasswordInput`, `ProgressBar`, `StatCard`.
> - ⏳ **À venir** : `PasswordStrength` et `OtpInput` (Phase 3), `ToastContainer`/`ToastService`, `Modal` et `ThemeToggle` (Phase 5).
>
> Les composants livrés sont visibles côte à côte dans la galerie [`/design-system`](./phase-2/07-galerie-design-system.md). Les guides pas à pas de la Phase 2 détaillent chaque API : [composants de base](./phase-2/01-composants-base.md), [identité et états](./phase-2/02-identite-et-etats.md), [formulaires, progression et statistiques](./phase-2/03-formulaires-progression-statistiques.md).

### 6.1 `Button`

> ✅ **Livré en Phase 1** — utilisé par la landing page et la galerie `/design-system`. Spécification ci-dessous alignée sur l'implémentation.

| Élément | Spécification |
| --- | --- |
| **Inputs** | `variant: 'primary' \| 'secondary' \| 'ghost' \| 'danger'` (défaut `primary`), `size: 'sm' \| 'md' \| 'lg'`, `loading: boolean`, `disabled: boolean`, `fullWidth: boolean` |
| **Contenu** | `<ng-content />` (libellé et icônes optionnelles) ; icône de chargement affichée quand `loading` |
| **États** | default, hover, active, focus-visible (anneau `ring-2 ring-offset-2`), disabled, loading (`aria-busy`, désactivé), full-width |
| **A11y** | `<button type="button">` par défaut ; `disabled` natif ; ne jamais retirer l'anneau de focus sans alternative ; spinner `aria-hidden` |
| **Tailles** | sm `h-9 px-3 text-sm`, md `h-11 px-4 text-sm`, lg `h-12 px-5 text-base` |
| **Note** | Le clic remonte naturellement : `<app-button (click)="save()">` fonctionne sans output dédié |

```html
<app-button variant="primary" size="md" [loading]="submitting()">Se connecter</app-button>
<app-button variant="secondary" fullWidth>Annuler</app-button>
```

### 6.2 `InputField`

> ✅ **Livré en Phase 2** — guide détaillé : [Étape 3 — `InputField`](./phase-2/03-formulaires-progression-statistiques.md#1-inputfield--le-champ-de-formulaire-présentationnel).
> ⚠️ **D-017** : encore *présentationnel* en Phase 2 (`value = model<string>()`, aucune validation propre) ; migration vers Signal Forms (`FormValueControl<string>` / `[formField]`) prévue en Phase 3.

| Élément | Spécification |
| --- | --- |
| **Inputs** | `value: model<string>` (liaison `[(value)]`), `id` (requis), `label` (requis), `type` (défaut `text`), `placeholder`, `autocomplete`, `hint`, `error` (défaut `''`), `required`, `disabled`, `readOnly` |
| **Projection** | `[fieldPrefix]` (icône à gauche), `[fieldAction]` (action à droite, ex. bouton œil de `PasswordInput`) |
| **États** | default, focus (ring brand), filled, disabled, error (bordure rouge + message), readonly |
| **A11y** | `<label for>` toujours visible (pas seulement placeholder) ; `aria-invalid` ; `aria-describedby` pointant vers le hint ET l'erreur ; message d'erreur avec `id` et `role="alert"` ; `autocomplete` correct (`email`, `given-name`, `family-name`, `current-password`, `new-password`, `one-time-code`) |
| **Erreur** | Affichée sous le champ, avec icône + texte, jamais uniquement par la couleur ; annoncée via `role="alert"` |

```html
<app-input-field
  id="email"
  label="Adresse e-mail"
  type="email"
  autocomplete="email"
  placeholder="vous@exemple.fr"
  [error]="emailError()"
  [required]="true"
  [(value)]="email"
/>
```

### 6.3 `PasswordInput`

> ✅ **Livré en Phase 2** — guide détaillé : [Étape 3 — `PasswordInput`](./phase-2/03-formulaires-progression-statistiques.md#2-passwordinput--le-champ-mot-de-passe-avec-bouton-œil). Même statut présentationnel que `InputField` (D-017).

- Enveloppe `InputField` avec `type="password"` (ou `text` quand le mot de passe est visible) et un bouton œil (afficher/masquer).
- Le bouton est un vrai `<button type="button">` avec `aria-label="Afficher le mot de passe"` / `"Masquer le mot de passe"` et `aria-pressed` ; le focus reste sur le bouton après bascule.
- `autocomplete="current-password"` par défaut (connexion) ; le parent peut passer `"new-password"` (inscription/reset).
- Ne jamais afficher/masquer via un simple changement de `type` sans vérifier l'accessibilité et le focus.

### 6.4 `PasswordStrength`

> ⏳ **À créer en Phase 3** (aucun fichier dans `shared/ui/` à ce jour).

- Reçoit `password` (input signal), calcule un score 0–4 (longueur, majuscule, minuscule, chiffre, caractère spécial) et affiche une barre segmentée + liste de critères cochés.
- Critères du projet : **≥ 8 caractères**, une majuscule, une minuscule, un chiffre. (Le caractère spécial améliore le score mais n'est pas obligatoire.)
- A11y : `role="status"` ou `aria-live="polite"` pour le libellé textuel (« Bon », « Excellent ») — la couleur seule ne suffit pas.

### 6.5 `OtpInput`

> ⏳ **À créer en Phase 3** (aucun fichier dans `shared/ui/` à ce jour).

| Élément | Spécification |
| --- | --- |
| **Inputs** | `length` (défaut 6), `disabled`, `invalid`, `label` |
| **Outputs** | `completed: string`, `codeChange: string` |
| **Comportement** | 6 cases (`inputmode="numeric"`, `autocomplete="one-time-code"`, `maxlength="1"`) ; saisie → case suivante ; Retour arrière → case précédente ; flèches gauche/droite ; **collage** d'un code complet réparti automatiquement ; ne garde que les chiffres |
| **A11y** | Groupe avec `role="group"` et `aria-label="Code de vérification à 6 chiffres"` ; chaque case a un `aria-label` (« Chiffre 1 sur 6 ») ; erreur annoncée ; focus visible ; ne pas utiliser 6 champs sans labels |
| **Astuce test** | Tester le collage et la saisie complète dans Vitest ; le composant émet `completed` une seule fois. |

### 6.6 `Card`

> ✅ **Livré en Phase 2** — [Étape 1 — `Card`](./phase-2/01-composants-base.md#2-card--le-conteneur-avec-projection).

- Conteneur : `rounded-card border border-border-subtle bg-surface-raised shadow-card`.
- Projection : contenu libre + slot `[cardTitle]`, éventuellement `[cardActions]`.
- A11y : ne pas mettre de `<section>` sans titre ; le titre projeté doit être un vrai heading (`h2`, `h3`).

### 6.7 `Alert`

> ✅ **Livré en Phase 2** — [Étape 1 — `Alert`](./phase-2/01-composants-base.md#3-alert--le-message-contextuel).

| Variante | Usage | Classes indicatives |
| --- | --- | --- |
| `info` | Information neutre | `border-sky-200 bg-sky-50 text-sky-900` |
| `success` | Confirmation | `border-emerald-200 bg-emerald-50 text-emerald-900` |
| `warning` | Attention | `border-amber-200 bg-amber-50 text-amber-900` |
| `error` | Erreur | `border-red-200 bg-red-50 text-red-900` |

- Inputs réels : `variant` (`'info' | 'success' | 'warning' | 'error'`, défaut `info`), `title` (optionnel), `dismissible` (booléen). Sortie `dismissed` ; le parent garde le contrôle de l'affichage (l'alerte ne se ferme pas seule).
- `role="alert"` pour les erreurs, `role="status"` pour les autres ; icône décorative `aria-hidden="true"` ; bouton de fermeture avec `aria-label="Fermer l'alerte"`.
- En sombre : variantes adaptées (`dark:bg-sky-950/40 dark:text-sky-100`…).

### 6.8 Autres composants

| Composant | Statut | Rôle | Points clés |
| --- | --- | --- | --- |
| `Badge` | ✅ Phase 2 | Étiquette d'état (`neutral`, `success`, `warning`, `danger`, `brand`) | Inputs `variant`, `dot` ; texte + éventuel point coloré ; ne pas coder l'information par la couleur seule — [guide](./phase-2/01-composants-base.md#4-badge--létiquette-détat) |
| `Avatar` | ✅ Phase 2 | Initiales (via `InitialsPipe`) ou image | Inputs `name`, `imageSrc`, `size` (`sm`/`md`/`lg`), `decorative` ; fond de repli si pas d'image, `aria-hidden` si décoratif à côté du nom — [guide](./phase-2/02-identite-et-etats.md#2-avatar--initiales-ou-image-avec-libellé-accessible) |
| `InitialsPipe` | ✅ Phase 2 | Pipe pur `initials` : « Camille Martin » → « CM » | Nettoie les espaces, garde deux premières initiales — [guide](./phase-2/02-identite-et-etats.md#1-initialspipe---camille-martin----cm-) |
| `Spinner` | ✅ Phase 1 | Indicateur de chargement | `role="status"` + texte masqué (« Chargement… »), taille via classes |
| `Skeleton` | ✅ Phase 2 | Placeholder de contenu | `animate-pulse` + `aria-hidden`, `motion-reduce:animate-none` ; la taille vient des classes de l'hôte — [guide](./phase-2/02-identite-et-etats.md#3-skeleton--le-bloc-de-chargement-décoratif) |
| `EmptyState` | ✅ Phase 2 | État vide | Inputs `title`, `description`, `iconPath` ; action projetée ; ne jamais laisser un écran vide sans explication — [guide](./phase-2/02-identite-et-etats.md#4-emptystate--létat-vide-qui-explique-et-propose) |
| `ProgressBar` | ✅ Phase 2 | Barre de progression bornée | Inputs `value`, `max`, `label`, `showValue` ; `role="progressbar"` + `aria-valuemin/max/now/valuetext` — [guide](./phase-2/03-formulaires-progression-statistiques.md#3-progressbar--la-barre-de-progression-bornée) |
| `StatCard` | ✅ Phase 2 | Carte statistique du dashboard | Inputs `label`, `value`, `detail`, `iconPath` ; `<dl>/<dt>/<dd>`, icône décorative — [guide](./phase-2/03-formulaires-progression-statistiques.md#4-statcard--la-carte-de-statistique) |
| `ToastContainer` + `ToastService` | ⏳ Phase 5 | Notifications éphémères | Live region `aria-live="polite"` / `role="status"`, disparition auto 4–5 s, pause au survol/focus, bouton fermer, max 3 visibles |
| `Modal` | ⏳ Phase 5 | Boîte de dialogue | `<dialog>` natif ou CDK/Angular Aria ; focus piégé, Échap, `aria-modal`, retour du focus à l'ouvrant |
| `ThemeToggle` | ⏳ Phase 5 | Bascule clair/sombre/système | `aria-label`, état visible (icône + texte), pas seulement une icône ; s'appuiera sur `ThemeService` (`core/theme`) |

---

## 7. UX des écrans clés

### 7.1 Landing page (`/`)

1. **Navbar** : logo, ancres (Fonctionnalités, Parcours, FAQ), bascule de thème, « Se connecter », CTA « Créer un compte ».
2. **Hero** : promesse claire en une phrase (« Apprenez Angular 22 en construisant une vraie application. »), sous-texte de 2 lignes, 2 CTA (principal : créer un compte ; secondaire : voir le parcours), preuve visuelle (aperçu stylisé de l'application ou carte de code).
3. **Preuves / bénéfices** : 3 à 4 chiffres ou arguments (100 % pratique, mock inclus, open source, accessible).
4. **Fonctionnalités** : grille de 6 cartes (Auth complète, Dashboard, Design system, SSR, Tests, A11y).
5. **Comment ça marche** : 3 étapes (Créer un compte → Vérifier le code → Explorer le dashboard).
6. **Section pédagogique** : les 7 phases du parcours avec liens vers la doc.
7. **CTA final** + **Footer** (liens, licence MIT, GitHub, mention « données de démonstration »).

SEO : `<h1>` unique, `title`, `meta description`, Open Graph, HTML sémantique, images avec `alt`, chargement rapide (LCP < 2,5 s).

### 7.2 Écrans d'authentification

- **AuthLayout split-screen** : à gauche, panneau de marque (gradient discret, logo, accroche, 3 points clés, citation ou visuel abstrait) ; à droite, carte formulaire `max-w-md` centrée, titre, sous-titre, formulaire, liens secondaires.
- Chaque écran a **un objectif unique** et un **titre clair** (« Connexion », « Créer votre compte », « Vérifier votre adresse e-mail »…).
- **Bouton primaire** pleine largeur, `loading` pendant l'envoi, désactivé si formulaire invalide (ou validation au submit — choisir un comportement cohérent).
- **Erreurs** : près du champ concerné, + éventuellement une alerte générale en haut du formulaire (identifiants incorrects). Jamais une `alert()` navigateur.
- **Pas de cul-de-sac** : chaque écran a un lien retour (connexion, accueil, « renvoyer le code »).
- **Démo** : un encart discret « Compte de démonstration » avec les identifiants et un bouton « Remplir automatiquement » ; pour l'OTP et le reset, afficher le code/lien simulé dans un encart clairement étiqueté « Mode démo » (voir doc 07).
- **Feedback** : après inscription → redirection vers OTP ; après login → dashboard ; après reset → confirmation puis login.

### 7.3 Dashboard

- **Hiérarchie** : topbar (fil d'Ariane ou titre de page, thème, menu utilisateur) → titre de page + action éventuelle → statistiques (4 `StatCard`) → contenu principal (progression + activité) → encart « prochaine étape ».
- **Navigation** : sidebar avec sections (Vue d'ensemble, Profil, Paramètres), état actif (fond `bg-brand-50 text-brand-700` + `aria-current="page"`), section utilisateur en bas (avatar + nom + rôle + bouton déconnexion).
- **Mobile** : sidebar en `drawer` (bouton hamburger dans la topbar), overlay, fermeture Échap/clic extérieur, focus piégé, `aria-expanded`.
- **États** : squelettes au chargement (simulation de latence), état vide (« Votre activité apparaîtra ici »), erreur avec bouton « Réessayer ».
- **Données** : fictives, persistées localement pour la progression et les préférences (voir doc 08).

### 7.4 Microcopy et messages

| Situation | À éviter | À écrire |
| --- | --- | --- |
| Champ vide | « Requis » | « Veuillez saisir votre adresse e-mail. » |
| Email invalide | « Format incorrect » | « Saisissez une adresse e-mail valide (ex. nom@domaine.fr). » |
| Identifiants faux | « Utilisateur inconnu » (fuite d'info) | « Adresse e-mail ou mot de passe incorrect. » |
| OTP expiré | « Code invalide » | « Ce code a expiré. Demandez un nouveau code pour continuer. » |
| Reset envoyé | « Compte introuvable » | « Si un compte correspond à cette adresse, vous recevrez un lien de réinitialisation. » |
| Échec réseau | « Erreur » | « Impossible de contacter le service. Vérifiez votre connexion et réessayez. » |

---

## 8. Accessibilité (WCAG 2.2 AA) : la checklist appliquée

- **Structure** : un seul `<h1>` par page, hiérarchie de titres sans saut (`h1 → h2 → h3`), landmarks (`header`, `nav`, `main`, `footer`), lien d'évitement (« Aller au contenu ») dans les layouts.
- **Clavier** : tout est atteignable et activable au clavier ; ordre de tabulation logique ; **focus visible** (`focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2`) ; pas de piège de focus ; Échap ferme menus/drawers/dialogues.
- **Formulaires** : labels visibles et associés, `autocomplete`, `inputmode`, erreurs reliées (`aria-describedby`), `aria-invalid`, jamais d'erreur uniquement colorée, pas de validation au blur agressive.
- **Couleur** : contraste AA (4,5:1 texte, 3:1 composants), information jamais portée par la couleur seule (icône + texte).
- **Images** : `alt` utile (ou `alt=""` si décoratif), pas de texte incrusté dans les images.
- **Mouvement** : transitions ≤ 250 ms, `motion-reduce:animate-none`, `motion-reduce:transition-none`, pas de clignotement.
- **Cibles** : 24 × 24 px minimum (WCAG 2.2), 44 × 44 px visé.
- **Zoom** : le contenu reste utilisable à 200 % ; éviter les hauteurs fixes sur les blocs de texte.
- **ARIA** : d'abord du HTML sémantique ; ARIA seulement quand nécessaire (`aria-current`, `aria-expanded`, `aria-invalid`, `aria-live`).
- **Langue** : `<html lang="fr">` dans `index.html`.
- **Tests** : navigation clavier complète, zoom 200 %, axe DevTools, lecteur d'écran (NVDA/VoiceOver) sur les parcours clés.

---

## 9. Mouvement et micro-interactions

- **Durées** : micro-interactions 150–200 ms (`transition-colors duration-200`), apparitions 200–300 ms (`ease-out`), jamais > 400 ms.
- **À animer utilement** : hover/focus des boutons, ouverture du drawer, apparition des toasts, squelettes de chargement, `@starting-style` (optionnel), transitions de vues du routeur (`withViewTransitions()`, Phase 6, à condition de respecter `prefers-reduced-motion`).
- **À ne pas animer** : chaque élément au scroll, textes qui bougent, loaders interminables.
- **Respect** : `motion-reduce:transition-none motion-reduce:animate-none`, et pas d'animation porteuse d'information seule.

---

## 10. Performance perçue et Core Web Vitals

| Métrique | Cible | Leviers UI |
| --- | --- | --- |
| **LCP** (Largest Contentful Paint) | < 2,5 s | Hero léger (texte/CSS), pas de grande image non optimisée, préchargement de la police, `RenderMode.Prerender` pour l'accueil |
| **CLS** (Cumulative Layout Shift) | < 0,1 | `aspect-ratio` sur images, hauteurs réservées aux squelettes, polices avec `font-display: swap` + métriques de repli |
| **INP** (Interaction to Next Paint) | < 200 ms | Signaux + `computed`, pas de gros calculs synchrones dans les handlers, `@defer` pour les blocs lourds, `NgOptimizedImage` si images |
| **Poids initial JS** | raisonnable | Routes lazy, pas de librairie lourde inutile, budgets `angular.json` |

- **Polices** : Inter via système d'abord (`font-sans` avec replis), auto-hébergée plus tard (`@font-face` + `font-display: swap`, `preload`). Éviter Google Fonts bloquant au premier rendu.
- **Images** : SVG inline pour les icônes (pas de librairie d'icônes complète si quelques icônes suffisent) ; images `webp/avif`, dimensions explicites, `NgOptimizedImage` (Angular) quand pertinent.
- **CSS** : Tailwind génère uniquement l'utilisé ; pas de CSS mort.

---

## 11. Anti-patterns Tailwind & UI

| À éviter | Pourquoi |
| --- | --- |
| Concaténer des noms de classes (`bg-${couleur}-500`) | Tailwind ne détecte pas les classes générées → styles absents en prod |
| `@apply` massif partout | Perd l'intérêt des utilitaires, crée un CSS caché difficile à suivre ; préférer composants + tokens |
| Surcharger avec des valeurs arbitraires (`w-[437px]`, `text-[#ff00aa]`) | Incohérence ; utiliser tokens et échelle d'espacement |
| Multiplier les tailles de police (7 tailles différentes) | Hiérarchie brouillée ; limiter à 5–6 rôles |
| Oublier les états focus/disabled/loading/error | Interface perçue comme amateur, inaccessible |
| Texte gris clair sur fond blanc (`text-slate-400`) | Contraste insuffisant ; vérifier 4,5:1 |
| Modale sans focus piégé / sans Échap | Inaccessible et frustrant |
| Toast porteur d'une information critique sans durée contrôlable | L'utilisateur peut le manquer ; doubler d'un message inline |
| Placeholder utilisé comme label | Disparaît à la saisie, inaccessible ; toujours un `<label>` |
| Empiler les gradients/ombres/animations | Bruit visuel ; le « pro » est sobre et précis |

---

## 12. Checklist UI/UX avant de valider un écran

- [ ] Un objectif principal clair, un titre unique (`h1`), hiérarchie visuelle respectée.
- [ ] Composants puisés dans le design system (pas de styles « one-off » sans raison).
- [ ] Tous les états : default, hover, focus, active, disabled, loading, vide, erreur, succès.
- [ ] Responsive vérifié à 375 px, 768 px, 1024 px, 1440 px — aucun débordement horizontal.
- [ ] Thème clair **et** sombre vérifiés, contrastes AA.
- [ ] Navigation clavier complète, focus visible, Échap fonctionne sur les surfaces superposées.
- [ ] Labels, `aria-*`, `alt`, rôles corrects ; messages d'erreur reliés aux champs.
- [ ] Textes en français, vouvoiement, sans faute, messages actionnables.
- [ ] Pas de classe Tailwind dynamique non détectable.
- [ ] Performance : pas de grande image non optimisée, pas de saut de layout visible.
- [ ] Testé avec `npm run build` (pas seulement `npm start`).

## 🧪 À faire (Phase 2 → 3)

1. Ouvrez `src/styles.css` et repérez le bloc `@theme` : vérifiez que `bg-brand-600`, `text-text-strong`, `bg-surface-raised` et `rounded-card` sont bien définis par des tokens.
2. Testez `@custom-variant dark` en ajoutant `.dark` sur `<html>` via DevTools (ou via l'écran d'accueil), puis en posant des classes `dark:`.
3. Ouvrez `/design-system` et parcourez les 7 sections : retrouvez chaque composant du catalogue ci-dessus et ses états (défaut, focus, erreur, désactivé, chargement).
4. Listez les tokens sémantiques utilisés par `Alert` et `Badge` en clair et en sombre.
5. Dessinez sur papier (ou Figma/Excalidraw) la maquette fil de fer de `Login` en mobile et desktop, avec les 4 états du bouton : c'est l'écran de la Phase 3.
6. Ouvrez les DevTools → mode responsive → 375 px et vérifiez qu'aucun écran de la galerie ne déborde horizontalement.

## 📚 Sources

- [Tailwind CSS v4 — Documentation](https://tailwindcss.com/docs)
- [Tailwind CSS v4 — Theme variables](https://tailwindcss.com/docs/theme)
- [Tailwind CSS v4 — Dark mode](https://tailwindcss.com/docs/dark-mode)
- [angular.dev — Tailwind CSS guide](https://angular.dev/guide/tailwind)
- [WCAG 2.2 (W3C)](https://www.w3.org/TR/WCAG22/)
- [web.dev — Core Web Vitals](https://web.dev/articles/vitals)
- [MDN — ARIA](https://developer.mozilla.org/fr/docs/Web/Accessibility/ARIA)
- [Angular Aria](https://angular.dev/guide/aria/overview)

➡️ Suivant : [07 — Formulaires & authentification simulée](./07-formulaires-auth-mock.md)
