# 13 — GitHub, licence MIT & open source

> 🎯 **Objectif** — Publier et maintenir **Atelier Angular** comme un vrai projet open source : dépôt GitHub public sous licence MIT, historique Git propre, branches et Pull Requests, messages de commit conventionnels, CI GitHub Actions, release `v0.1.0`, et bonnes pratiques de sécurité.

---

## 1. Le dépôt officiel

| Élément | Valeur |
| --- | --- |
| Dépôt | <https://github.com/patrick26-Developer/learn-angular> |
| Visibilité | **Public** |
| Propriétaire | [patrick26-Developer](https://github.com/patrick26-Developer) — MAKOSSO BAYONNE Patrick De Grâce |
| Branche par défaut | `main` |
| Licence | **MIT** (`LICENSE` à la racine) |
| Description suggérée | « Atelier Angular — apprendre Angular 22 + Tailwind CSS 4 en construisant une application (auth simulée, dashboard, SSR, tests). Documentation en français. » |
| Topics suggérés | `angular`, `angular-22`, `tailwindcss`, `signals`, `ssr`, `typescript`, `vitest`, `learning`, `open-source`, `french` |
| Site / démo | URL de déploiement (Phase 7, voir [09 §7](./09-serveur-ssr-configuration.md#7-déploiement)) |

Le fichier [`README.md`](../README.md) à la racine est la vitrine du dépôt ; [`LICENSE`](../LICENSE) et [`CONTRIBUTING.md`](../CONTRIBUTING.md) complètent le dispositif.

---

## 2. Pourquoi une licence MIT ?

La licence **MIT** est une licence open source permissive, courte et très répandue dans l'écosystème JavaScript/Angular (Angular lui-même est sous licence MIT).

| Ce que MIT **permet** | Ce que MIT **impose** |
| --- | --- |
| Utiliser le code (personnel, école, entreprise, commercial) | Conserver la notice de copyright et le texte de licence dans toute copie ou portion substantielle |
| Modifier, adapter, traduire | — |
| Distribuer, publier, sous-licencier | — |
| Pas de garantie : le code est fourni « tel quel », sans responsabilité de l'auteur | — |

**Ce qu'elle n'impose pas** : pas d'obligation de publier vos modifications, pas d'obligation de citer l'auteur dans l'interface (seulement dans le code/les fichiers redistribués).

> ⚠️ **Attention** : la licence MIT couvre le **code** du projet. Les marques, logos et contenus tiers (ex. le logo Angular) ont leurs propres règles ; ne pas suggérer d'affiliation officielle avec Google/Angular.

### 2.1 Le fichier `LICENSE`

Le fichier existe à la racine :

```text
MIT License

Copyright (c) 2027 patrick26-Developer (MAKOSSO BAYONNE Patrick De Grâce)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, ...
```

- **Ne pas modifier** le texte de la licence (sauf décision explicite et concertée).
- GitHub détecte automatiquement la licence et l'affiche sur la page du dépôt (« MIT license »).
- Toute contribution proposée via Pull Request est réputée publiée sous MIT (précisé dans `CONTRIBUTING.md`). Pour un projet plus formel, un CLA/DCO peut être ajouté plus tard, mais ce n'est pas nécessaire ici.

---

## 3. Git : les bases indispensables

### 3.1 Configuration (une fois par machine)

```powershell
git config --global user.name "Votre Nom"
git config --global user.email "vous@exemple.fr"
git config --global init.defaultBranch main
git config --global core.autocrlf true   # Windows : évite les problèmes de fins de ligne
```

Vérifier : `git config --list`.

> 💡 **Piège Windows / dossiers imbriqués** : vérifiez toujours dans quel dépôt vous êtes avec `git rev-parse --show-toplevel`. Si la commande renvoie un dossier parent (par exemple `F:/Projets` au lieu de `F:/Projets/learn-angular`), un dépôt Git parent « avale » vos fichiers. Pour un projet indépendant, créez son propre dépôt à sa racine : `git init -b main` dans `learn-angular`. (`git status` affiche alors `?? …` uniquement pour ce dossier.)

### 3.2 Initialiser et publier le dépôt (déjà fait pour ce projet)

```powershell
# À la racine du projet
git init -b main
git add .
git status          # vérifier ce qui sera commité (pas de node_modules, pas de dist !)
git commit -m "chore: initial Angular 22 scaffold and documentation"
git remote add origin https://github.com/patrick26-Developer/learn-angular.git
git push -u origin main
```

Avec GitHub CLI (`gh`), la création + le push se font en une commande :

```powershell
gh repo create patrick26-Developer/learn-angular --public --source=. --remote=origin --push `
  --description "Atelier Angular — apprendre Angular 22 + Tailwind CSS 4 en construisant"
```

> ✅ Pour ce dépôt, le remote et le premier push sont gérés par le mainteneur. Les commandes ci-dessus servent de référence (nouveau clone, nouveau projet, reproduction du setup).

### 3.3 Vérifier avant de commiter

```powershell
git status                      # fichiers modifiés / non suivis
git diff                        # détail des modifications non indexées
git diff --staged               # ce qui partira dans le commit
git log --oneline --graph -10   # historique lisible
```

**Ne jamais commiter** : `node_modules/`, `dist/`, `.angular/cache`, `.env`, secrets, captures d'écran lourdes inutiles. Le [`.gitignore`](../.gitignore) s'en charge ; restez vigilant avec `git add -f`.

### 3.4 Annuler / réparer (avec prudence)

| Besoin | Commande | Remarque |
| --- | --- | --- |
| Annuler les modifications d'un fichier non commité | `git restore <fichier>` | **Destructif** pour vos modifications locales |
| Désindexer un fichier (garder les modifs) | `git restore --staged <fichier>` | — |
| Mettre de côté sans commiter | `git stash` / `git stash pop` | Pratique pour changer de branche |
| Annuler un commit **déjà poussé** | `git revert <sha>` | Crée un commit inverse, sûr en équipe |
| Modifier le dernier commit **local** | `git commit --amend` | Jamais sur un commit déjà poussé sans coordination |
| Retrouver un commit perdu | `git reflog` | Filet de sécurité local |

> ⚠️ Évitez `git reset --hard` et `git push --force` sur `main` : ils réécrivent l'historique et peuvent détruire le travail des autres.

---

## 4. Branches, commits et Pull Requests

### 4.1 Convention de branches

```text
feat/<sujet>       nouvelle fonctionnalité      feat/auth-login-page
fix/<sujet>        correction de bug            fix/otp-countdown
docs/<sujet>       documentation                 docs/routing-guide
chore/<sujet>      maintenance, config, deps     chore/update-angular
test/<sujet>       tests seuls                   test/mock-auth-api
refactor/<sujet>   refactoring sans changement  refactor/auth-service
style/<sujet>      formatage, UI sans logique    style/dashboard-spacing
perf/<sujet>       performance                   perf/lazy-dashboard
```

Une branche = un sujet. Durée de vie courte (quelques jours). On repart de `main` à jour.

```powershell
git switch main
git pull --ff-only
git switch -c feat/home-landing
# … travailler, commiter …
git push -u origin feat/home-landing
```

### 4.2 Conventional Commits

Format : `<type>(<scope>): <description>` — impératif, présent, minuscule, sans point final. Le **scope** est optionnel mais recommandé (`auth`, `ui`, `router`, `ssr`, `docs`…).

| Type | Quand |
| --- | --- |
| `feat` | Nouvelle fonctionnalité visible par l'utilisateur |
| `fix` | Correction de bug |
| `docs` | Documentation seule |
| `chore` | Outillage, config, dépendances, tâches diverses |
| `refactor` | Réorganisation du code sans changer le comportement |
| `test` | Ajout/modification de tests |
| `style` | Formatage, classes CSS, sans changement de logique |
| `perf` | Amélioration de performance |
| `ci` | Workflow d'intégration continue |
| `build` | Système de build / dépendances de build |

Exemples :

```text
chore: initial Angular 22 scaffold and documentation
feat(ui): add accessible Button component with variants
feat(layout): add responsive public layout
feat(routing): add lazy auth routes
feat(auth): add Signal Forms validation to login page
feat(auth): add mock auth api with OTP and reset token flows
feat(auth): protect dashboard with authGuard
feat(dashboard): add overview page with resource and skeletons
fix(a11y): restore focus after closing mobile drawer
docs: add SSR render modes guide
test(auth): cover OTP expiration and max attempts
ci: add GitHub Actions workflow
```

Un commit = **une intention**, un diff relisible. Un message de commit doit permettre de comprendre *pourquoi* sans ouvrir le diff. Les corps de commit (`git commit` sans `-m`, éditeur multi-lignes) sont utiles pour les changements non triviaux.

Préfixe de rupture (rare avant la v1) : `feat!:` ou `BREAKING CHANGE:` en pied de commit.

### 4.3 Pull Request (PR)

Même en solo, la PR est un excellent rituel : elle force la relecture du diff, déclenche la CI, documente le changement.

**Workflow**

1. Issue (facultative en solo, recommandée pour contribuer) : décrire le besoin, les critères d'acceptation.
2. Branche depuis `main`.
3. Commits conventionnels.
4. Avant d'ouvrir : `npm test -- --watch=false`, `npm run build`, vérification responsive/a11y.
5. Ouvrir la PR : titre conventionnel + description remplie (voir ci-dessous). La CI doit être verte.
6. Auto-revue du diff (lire chaque ligne comme un relecteur), corriger si besoin.
7. Fusionner (squash merge ou merge commit selon la préférence ; le squash garde `main` linéaire) puis supprimer la branche.
8. Mettre à jour `docs/JOURNAL.md`.

**Modèle de description de PR** (à copier) :

```md
## Objectif
Décrit en une ou deux phrases ce que fait cette PR et pourquoi.

## Issue liée
Closes #12

## Changements
- Ajout de `shared/ui/alert` (4 variantes, rôles ARIA)
- Tests Vitest associés
- Utilisation dans `Login`

## Comment tester
1. `npm start`
2. Aller sur `/auth/login` avec un e-mail invalide
3. Vérifier le message d'erreur sous le champ

## Checklist
- [ ] `npm test -- --watch=false` passe
- [ ] `npm run build` passe
- [ ] Responsive 375 / 768 / 1440 px vérifié
- [ ] Clavier + focus visible vérifiés
- [ ] Thème clair et sombre vérifiés
- [ ] Tests ajoutés/mis à jour si logique concernée
- [ ] Documentation/journal mis à jour si nécessaire
```

### 4.4 Issues et labels

Labels utiles : `bug`, `enhancement` (feature), `documentation`, `good first issue`, `help wanted`, `question`, `accessibility`, `performance`, `tests`, `ui`, `auth`, `ssr`, `priority: high`, `wontfix`.

Modèle d'issue **bug** : ce qui se passe / ce qui était attendu / étapes de reproduction / environnement (`npx ng version`, navigateur, OS) / captures / logs exacts.
Modèle d'issue **feature** : problème à résoudre / solution proposée / alternatives / critères d'acceptation.

> Ces modèles peuvent être ajoutés dans `.github/ISSUE_TEMPLATE/` et `.github/pull_request_template.md` en Phase 7.

---

## 5. Intégration continue (GitHub Actions)

La CI vérifie à chaque push/PR sur `main` que le projet compile et que les tests passent.

```yaml
# .github/workflows/ci.yml
name: CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

permissions:
  contents: read

jobs:
  quality:
    name: Tests & build
    runs-on: ubuntu-latest

    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm

      - name: Install dependencies
        run: npm ci

      - name: Unit tests
        run: npm test -- --watch=false

      - name: Production build
        run: npm run build
```

- `npm ci` installe exactement le `package-lock.json` (plus rapide et déterministe que `npm install`).
- `npm test -- --watch=false` force le mode non interactif (en CI, `ng test` le fait déjà, mais l'expliciter est plus sûr).
- `npm run build` vérifie la compilation de production, les budgets et le pré-rendu.
- Les versions d'`actions/checkout` et `actions/setup-node` sont à vérifier sur le GitHub Marketplace lors de la mise en place (v4 est stable).
- Ajouter plus tard : cache Angular, artefact du build pour le déploiement, `prettier --check .`, `angular-eslint`, Lighthouse CI.

**Optionnel — déploiement continu** : un second workflow (`deploy.yml`) déclenché sur `main` ou sur tag peut déployer sur l'hébergeur retenu (Render/Railway/Fly/VPS) avec un secret GitHub (`DEPLOY_TOKEN`). Voir [09 §7](./09-serveur-ssr-configuration.md#7-déploiement).

---

## 6. Release `v0.1.0` (Phase 7)

Semantic Versioning (`MAJOR.MINOR.PATCH`) : avant la 1.0.0, `0.x.y` indique un projet en construction ; `0.1.0` = premier jalon public complet.

1. Mettre à jour `version` dans `package.json` à `0.1.0`.
2. Mettre à jour `README.md` (captures, URL démo, fonctionnalités, limites).
3. Commit `chore(release): v0.1.0`, push sur `main`.
4. Créer le tag et la release :

```powershell
git tag -a v0.1.0 -m "Atelier Angular v0.1.0 — première version publique"
git push origin v0.1.0
gh release create v0.1.0 --title "v0.1.0 — Atelier Angular" --notes-file release-notes.md
```

Notes de release : résumé, fonctionnalités, parcours démo, stack, comment lancer, limites assumées (données fictives, pas de backend), prochaines étapes. GitHub peut aussi générer les notes à partir des commits.

---

## 7. Sécurité et hygiène d'un dépôt public

| Sujet | Règle |
| --- | --- |
| Secrets | **Jamais** de clé, token, mot de passe réel dans le code, les docs, l'historique ou une capture. En cas de fuite : révoquer la clé immédiatement (la supprimer du dernier commit ne suffit pas, elle reste dans l'historique). |
| Données personnelles | Le projet n'utilise que des données fictives (`demo@atelier-angular.dev`…). Ne jamais commiter de vraie donnée personnelle ni d'export. |
| Dépendances | Activer **Dependabot alerts** et **Dependabot security updates** dans Settings → Code security. Mettre à jour régulièrement (`npm outdated`, `npm audit`). |
| Workflow | Restreindre les permissions du `GITHUB_TOKEN` (`permissions: contents: read`), éviter `pull_request_target` non maîtrisé, ne jamais exécuter du code de PR avec des secrets. |
| Branche `main` | En Phase 7, activer une règle de protection : PR obligatoire, CI verte requise, pas de force-push. |
| `SECURITY.md` | Expliquer comment signaler une vulnérabilité (issue privée / e-mail du mainteneur) et rappeler que le mock d'auth n'est **pas** un modèle de sécurité de production. |
| Licence | Vérifier la compatibilité avant d'intégrer du code ou des assets tiers (MIT/Apache-2.0/BSD généralement OK ; pas de code sans licence claire). |

> ⚠️ **Rappel** : ce dépôt contient un parcours d'authentification **simulé**. Un lecteur pourrait copier le mock en production. Le README et la doc 07 le disent explicitement ; ajoutez aussi un encart en tête de `MockAuthApi` et un `SECURITY.md` clair.

---

## 8. Réglages GitHub recommandés (Settings)

- **General** : description, site web (démo), topics, social preview (image 1280×640).
- **Features** : Issues ✅, Discussions (optionnel), Wiki ❌ (la doc est dans `docs/`), Projects (optionnel).
- **Branches** : protection de `main` (PR + CI requise), éventuellement suppression automatique des branches après merge.
- **Actions** : permissions par défaut en lecture seule.
- **Code security** : Dependabot alerts, secret scanning (public repo), push protection si disponible.
- **Pages** : non nécessaire si hébergement Node ; possible pour une vitrine statique plus tard.

---

## 9. Checklist open source de fin de Phase 7

- [ ] Dépôt public `patrick26-Developer/learn-angular` accessible à tous.
- [ ] `LICENSE` (MIT) détectée par GitHub, `README.md` avec badges, captures, URL démo et lien doc.
- [ ] `CONTRIBUTING.md` à jour, modèle de PR et d'issues ajoutés.
- [ ] CI verte sur `main` (tests + build).
- [ ] Branche `main` protégée (PR + CI requis).
- [ ] Dependabot activé, aucun secret dans l'historique.
- [ ] Release `v0.1.0` avec notes, tag poussé.
- [ ] Démo déployée et fonctionnelle (parcours complet).
- [ ] `SECURITY.md` rédigé, rappel « auth simulée » présent.
- [ ] Aucun fichier généré (`node_modules/`, `dist/`, `.angular/`) dans le dépôt ; `package-lock.json` bien commité.
- [ ] Journal et rétrospective de release complétés.

## 🧪 À faire

1. Tapez `git log --oneline -10` et vérifiez que chaque message respecte `<type>(<scope>): <description>`.
2. Choisissez une amélioration dans le doc 10 (bonus) et rédigez une issue GitHub complète (problème, proposition, critères d'acceptation, labels).
3. Écrivez le `.github/workflows/ci.yml` (ou copiez-le depuis ce guide) et vérifiez localement les deux commandes qu'il exécute : `npm ci` (dans un dossier propre ou après avoir compris l'effet) puis `npm test -- --watch=false` et `npm run build`.
4. Rédigez le `SECURITY.md` en 10 lignes : rappel sur le mock, comment signaler un problème, versions supportées.

## 📚 Sources

- [GitHub Docs — About repositories](https://docs.github.com/en/repositories)
- [GitHub Docs — About pull requests](https://docs.github.com/en/pull-requests)
- [GitHub Docs — Actions quickstart](https://docs.github.com/en/actions/quickstart)
- [GitHub Docs — Managing a branch protection rule](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)
- [Conventional Commits 1.0.0](https://www.conventionalcommits.org/fr/v1.0.0/)
- [Semantic Versioning 2.0.0](https://semver.org/lang/fr/)
- [Choose a License — MIT](https://choosealicense.com/licenses/mit/)
- [Open Source Guides (GitHub)](https://opensource.guide/)
- [Pro Git (livre gratuit, en français)](https://git-scm.com/book/fr/v2)

➡️ Suivant : [14 — Conventions, qualité, accessibilité, tests](./14-conventions-qualite-accessibilite-tests.md)
