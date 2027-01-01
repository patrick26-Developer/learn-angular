# Journal de bord — Learn Angular / Atelier Angular

> Le journal de bord garde la mémoire du projet : ce qui est décidé, ce qui est fait, ce qui vient ensuite.  
> **Règle** : chaque session de travail se termine par une ligne ici (ou une entrée dans [`journal/`](./journal/)) et **une prochaine action claire**.

---

## 1. Tableau de bord

| Élément | Valeur |
| --- | --- |
| Phase en cours | **Phase 0 — Cadrage & documentation** ✅ terminée → **Phase 1 — Fondations** à démarrer |
| Dernière mise à jour | 2027-01-01 |
| Version applicative | — (aucune fonctionnalité codée) |
| Branche principale | `main` |
| Dépôt | <https://github.com/patrick26-Developer/learn-angular> (public) |
| Licence | MIT |

### Avancement des phases

| Phase | Contenu | Statut |
| --- | --- | --- |
| 0 | Cadrage, documentation, dépôt GitHub, licence MIT | ✅ Terminé |
| 1 | Fondations : shell, design tokens, Home, premier composant UI, routing de base | ⏳ À démarrer |
| 2 | Routing avancé, layouts, UI kit, 404, page design system | ⬜ À venir |
| 3 | Écrans d'auth + formulaires validés (sans logique serveur) | ⬜ À venir |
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

**Prochaine action (Phase 1)**
1. Lire les docs 03, 04, 05, 06 et 10.
2. Nettoyer le placeholder (`app.html`, `app.css`, `app.spec.ts`).
3. Définir les tokens Tailwind dans `src/styles.css` et le script anti-FOUC dans `index.html`.
4. Générer `shared/ui/button` et créer la page `features/home`.
5. Brancher `app.routes.ts` et vérifier `npm start`.

**Blocages** : aucun.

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
