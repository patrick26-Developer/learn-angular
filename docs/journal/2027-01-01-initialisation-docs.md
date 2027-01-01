# 2027-01-01 — Initialisation : documentation, dépôt, licence

- **Phase** : 0 — Cadrage & documentation
- **Durée effective** : session de fondation
- **Énergie** : ⚡

## Objectif de la session

Poser les fondations du projet **Learn Angular / Atelier Angular** : comprendre le scaffold existant, documenter toute la démarche dans `docs/`, préparer un dépôt GitHub public sous licence MIT, et définir la feuille de route avant d'écrire la moindre ligne de code applicatif.

## Ce qui a été fait

- Audit complet du dépôt scaffoldé par Angular CLI 22.3.2 :
  - Angular 22.3.4, TypeScript ~6.0.2, Tailwind CSS 4.1.12 (`@tailwindcss/postcss`), SSR Express 5, Vitest 5, Prettier 3.8.
  - `tsconfig.json` sans `strict: true` explicite → à traiter en début de Phase 1.
  - `app.html` = placeholder CLI de 353 lignes ; `app.spec.ts` = test du placeholder ; `app.routes.ts` vide.
- Rédaction du dossier `docs/` :
  - `README.md` (carte du savoir, 3 parcours, 10 règles d'or) ;
  - guides 01 à 15 (Angular & marché, outils, architecture, routage, composants, Tailwind/UI-UX, formulaires & auth mock, services & données mock, SSR & configuration, projet fil rouge, parcours d'apprentissage, méthode & autonomie IA, GitHub & MIT, conventions/qualité/tests, glossaire & ressources) ;
  - `JOURNAL.md` + `journal/TEMPLATE-JOURNEE.md` + cette première entrée.
- Création de `LICENSE` (MIT, 2027), réécriture de `README.md`, ajout de `CONTRIBUTING.md`.
- Décisions D-001 à D-010 consignées dans `JOURNAL.md`.
- Création du dépôt GitHub public `patrick26-Developer/learn-angular` et premier push.

## Ce qui a été compris / décidé

- Le routage Angular est **par configuration** (`Routes`), pas par fichiers : la hiérarchie des dossiers organise le code, pas les URL.
- Le scaffold SSR n'est pas du poids mort : il sert à apprendre le rendu hybride (prerender de l'accueil, rendu client pour l'auth et le dashboard).
- Les formulaires modernes v22 s'écrivent avec **Signal Forms** ; Reactive Forms reste utile à connaître pour le marché.
- L'IA doit servir de partenaire de réflexion : le journal trace explicitement ce qui a été demandé et ce qui a été compris.

## Blocages

Aucun.

## Prochaine action

Démarrer la **Phase 1 — Fondations** :

1. Lire [docs/03-architecture-arborescence.md](../03-architecture-arborescence.md), [docs/04-routage-navigation.md](../04-routage-navigation.md), [docs/05-composants-pages-templates.md](../05-composants-pages-templates.md), [docs/06-tailwind-design-system-ui-ux.md](../06-tailwind-design-system-ui-ux.md) et [docs/10-projet-fil-rouge.md](../10-projet-fil-rouge.md).
2. Activer `strict` dans `tsconfig.json` et vérifier le build.
3. Nettoyer le placeholder (`app.html`, `app.css`, `app.spec.ts`).
4. Poser les tokens Tailwind dans `src/styles.css` + le script anti-FOUC dans `index.html`.
5. Générer `shared/ui/button`, créer `features/home` et les routes de base.
