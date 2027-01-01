# Journal de journée — Phase 1 : fondations, design system et landing page

> Journal de la première phase de code d'Atelier Angular : de la documentation au premier écran visible.

---

## En-tête

- **Date** : 2027-01-01
- **Phase** : 1 — Fondations
- **Durée effective** : ~120 min (session de code assistée sur la Phase 1)
- **Énergie** : ⚡
- **Humeur** : motivé — la première page donne enfin vie au projet.

## 1. Objectif de la session

- Nettoyer le scaffold Angular 22 et activer TypeScript strict.
- Poser les tokens Tailwind CSS 4 et le thème clair/sombre.
- Créer `Spinner`, `Button`, `PublicLayout` et la landing page `Home`.
- Brancher un routage lazy de base avec titres de page et ancres.
- Vérifier le rendu réel (responsive, thèmes, accessibilité clavier) et livrer des commits propres.

## 2. Ce que j'ai fait

- **TypeScript et scaffold** : ajout de `"strict": true` et `"strictTemplates": true` dans `tsconfig.json`, remplacement de `app.html` par `<router-outlet />`, suppression de `app.css` et du signal `title`, réécriture de `app.spec.ts`.
- **`index.html`** : `lang="fr"`, titre provisoire « Atelier Angular », meta description, Open Graph et script anti-FOUC lisant `atelier-angular:theme` et `prefers-color-scheme`.
- **Design tokens** (`src/styles.css`) : `@custom-variant dark`, tokens sémantiques clair/sombre, `@theme inline` pour les utilitaires (`bg-surface`, `text-text-strong`…), palette `brand-50…950`, rayons `card`/`control`, `shadow-card`, styles de base (`body`, `:focus-visible`, `::selection`, scroll fluide avec `prefers-reduced-motion`).
- **Accessibilité des contrastes** : ajout de `--border-strong`, `--primary`, `--primary-hover`, `--primary-active`, `--danger`, `--danger-hover`, `--danger-active` et vérification des ratios (texte blanc sur `brand-600` : 5,54:1 ; texte secondaire sur `surface` : 5,53:1 clair / 7,26:1 sombre ; bordures de contrôle : 3,38:1 clair / 3,23:1 sombre).
- **UI kit** : `Spinner` (`role="status"`, libellé masqué visuellement, `motion-reduce`) et `Button` (variantes `primary`/`secondary`/`ghost`/`danger`, tailles `sm`/`md`/`lg`, `loading`, `disabled`, `fullWidth`, `type` par défaut `button`).
- **`PublicLayout`** : lien d'évitement, header collant, navigation desktop avec ancres, CTA toujours visible, menu mobile piloté par signal (`aria-expanded`, `aria-controls`, libellé dynamique), fermeture par Échap avec retour du focus, footer 4 colonnes.
- **`Home`** : hero avec titre unique, aperçu de dashboard décoratif en CSS pur, bandeau de 4 arguments, 6 cartes de fonctionnalités, 3 étapes, parcours en 8 phases (Phase 0 et 1 terminées, 2 à 7 à venir), FAQ en `<details>` natifs, CTA final avec identifiants de démonstration.
- **Routage** : `PublicLayout` lazy, enfants lazy `Home`, `ComingSoon` (routes provisoires `/auth/login` et `/auth/register` avec `data: { pageTitle, phase }`), `withComponentInputBinding()`, `withInMemoryScrolling(...)`, hydratation conservée.
- **Tests** : 22 tests Vitest verts répartis sur 6 fichiers (`app`, `button`, `spinner`, `public-layout`, `home`, `coming-soon`).
- **Build** : `npm run build` OK — 305,68 kB initiaux (80,06 kB transférés), CSS 38,75 kB, chunks lazy `home` 20,35 kB, `public-layout` 10,75 kB, `coming-soon` 2,39 kB ; 3 routes prérendues.
- **Vérification réelle** : Chrome headless via CDP à 375 px et 1440 px, en clair et en sombre — `scrollWidth === innerWidth`, un seul `h1`, thème sombre appliqué, menu mobile opérationnel, captures examinées ; navigation SPA testée (CTA → `/auth/register`, `/auth/login`, ancre `/#parcours` → défilement) sans erreur console.
- **Documentation** : journal de bord, ce journal, feuille de route, conventions (commentaires bilingues) et README mis à jour.

## 3. Ce que j'ai compris (avec mes mots, sans copier)

- **Tokens sémantiques** : `@theme inline` expose des variables CSS comme utilitaires Tailwind ; changer les variables sur `.dark` suffit à basculer toute l'interface sans réécrire les classes.
- **Anti-FOUC** : le thème doit être appliqué par un script synchrone dans `<head>`, avant le premier rendu, sinon la page clignote entre clair et sombre au chargement.
- **Lazy loading + routeurs imbriqués** : `PublicLayout` est chargé à la demande et contient son propre `<router-outlet />` ; le layout reste monté quand seule la page enfant change.
- **`withComponentInputBinding()`** : les données de route (`data`) arrivent directement dans les `input()` du composant, ce qui évite l'injection manuelle d'`ActivatedRoute` pour un cas simple.
- **Accessibilité des composants** : un bouton en chargement combine `disabled`, `aria-busy="true"` et un spinner `aria-hidden` (pour ne pas doubler l'annonce) ; le spinner isolé utilise au contraire `role="status"` et un texte `sr-only`.
- **Classes Tailwind littérales** : les dictionnaires TypeScript contiennent des chaînes complètes pour que le scanner Tailwind détecte chaque classe en production.
- **Commentaires bilingues** : commenter chaque ligne en français et en anglais alourdit le code, mais rend chaque fichier lisible par un débutant francophone comme par un lecteur anglophone.

## 4. Ce qui m'a bloqué / erreurs rencontrées

| Erreur / blocage | Message exact (ou extrait) | Cause réelle | Solution | Doc / source |
| --- | --- | --- | --- | --- |
| Port 4200 déjà utilisé | `Port 4200 is already in use.` | Un serveur `ng serve` tournait déjà en arrière-plan | Réutiliser `http://localhost:4200` pour les vérifications | Doc 02 |
| Placeholder Angular dans le template | Texte « Hello, learn-angular » dans `app.html` | Scaffold par défaut | Remplacé par `<router-outlet />`, test réécrit | Doc 03 / 05 |
| Commentaires HTML dans le prérendu | `index.html` ≈ 73 ko non compressé | Les commentaires HTML sont conservés par le prerender | Accepté en Phase 1, optimisation possible en Phase 6 | Doc 09 |

Aucune erreur de compilation ou de test non résolue à la fin de la session.

## 5. Ce que j'ai utilisé de l'IA (transparence)

- Question posée : aide à la rédaction du code de la Phase 1 (tokens, composants, layout, page d'accueil, tests, vérifications headless) en suivant la documentation du dépôt.
- Ai-je compris la réponse ? Oui — chaque fichier est commenté ligne par ligne en FR/EN pour être relu et expliqué.
- Ai-je réécrit le code moi-même ? Non — code généré assisté, relu et validé par les tests et vérifications.
- Vérification faite dans la doc officielle : conventions Angular 22 (`input`, `computed`, `@if`, `@for`, `provideRouter`), Tailwind CSS 4 (`@theme`, `@custom-variant`), API `withComponentInputBinding` et `withInMemoryScrolling`.

## 6. Vocabulaire nouveau

- **Token sémantique** — variable de design (couleur, rayon, ombre) nommée par son rôle (`--surface`, `--text-muted`) plutôt que par sa valeur.
- **`@theme inline`** — bloc Tailwind v4 qui expose une variable CSS comme famille d'utilitaires (`--color-surface` → `bg-surface`, `text-surface`…).
- **Anti-FOUC** — script exécuté avant le premier rendu pour éviter le flash de thème clair/sombre (« Flash Of Unstyled Content »).
- **Lazy loading** — chargement différé d'un composant ou d'un ensemble de routes au moment où l'utilisateur en a besoin.
- **`withComponentInputBinding()`** — fonctionnalité du routeur Angular qui lie paramètres, query params et `data` aux `input()` du composant routé.
- **Hydratation** — réutilisation du HTML prérendu par Angular côté client, sans re-rendu complet.
- **Lien d'évitement** — lien « Aller au contenu » caché qui apparaît au focus clavier pour sauter la navigation.
- **Cible tactile** — taille minimale confortable d'un élément interactif (44 px recommandés pour les boutons principaux).
- **Prerender (SSG)** — génération du HTML de certaines routes au moment du build.

## 7. Prochaine action (une seule, la plus petite possible)

1. Ouvrir la Phase 2 dans [11 — Parcours d'apprentissage](../11-parcours-apprentissage.md) et lire les documents 04, 05 et 06 avant de commencer par `AuthLayout`.

## 8. À revoir dans 3 jours / 1 semaine

- Rejouer mentalement le flux `PublicLayout` → `<router-outlet />` → page enfant lazy.
- Réexpliquer pourquoi `@theme inline` est nécessaire pour les tokens sémantiques.
- Revoir les tests de `Button` et `PublicLayout` pour se préparer aux tests de l'UI kit.
- Vérifier les contrastes des nouvelles couleurs éventuelles avec le même calcul que pour la Phase 1.

## 9. Auto-évaluation rapide

- [x] Je peux expliquer ce que j'ai codé à quelqu'un d'autre.
- [x] J'ai testé sur mobile (375 px) et desktop (1440 px).
- [x] J'ai vérifié clavier + contraste + thème sombre (si UI).
- [x] Mes tests passent (`npm test`).
- [x] Le build passe (`npm run build`).
- [x] `docs/JOURNAL.md` est à jour.
- [x] Je n'ai laissé aucun `TODO` incompréhensible.
