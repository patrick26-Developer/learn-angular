# 12 — Méthode d'apprentissage & autonomie face à l'IA

> 🎯 **Objectif** — Apprendre Angular en profondeur **sans dépendre à 100 % de l'IA** : acquérir une boucle d'apprentissage efficace, savoir lire la documentation officielle, déboguer méthodiquement, et utiliser l'IA comme un **partenaire de réflexion** (pas comme un pilote automatique) avec un protocole clair et transparent.

---

## 1. Le problème : pourquoi l'IA peut vous faire stagner

L'IA génère du code plausible très vite. C'est grisant… et dangereux pour apprendre :

- **Illusion de compétence** : le code marche, mais vous ne savez pas l'expliquer, ni le réparer quand il casse.
- **Dette d'apprentissage** : plus tard, l'erreur est incompréhensible parce que vous n'avez jamais construit le modèle mental.
- **Code obsolète** : l'IA mélange parfois Angular 12 et 22 (`NgModule`, `*ngIf`, `zone.js`, `HttpClientModule`, `constructor(private http: HttpClient)`) — surtout si le contexte ou la version ne sont pas précisés.
- **Hallucinations** : API inventée, option inexistante, méthode qui ne compile pas, conseil de sécurité contestable.
- **Entretien / recrutement** : personne ne vous demandera de copier-coller un prompt ; on vous demandera de **diagnostiquer, concevoir, défendre vos choix**.

> 🧭 **Principe directeur** : l'IA est un **accélérateur**, pas un **substitut**. Vous devez pouvoir expliquer chaque ligne du dépôt — c'est la règle n°1 des [10 règles d'or](./README.md#5-les-10-règles-dor-du-projet).

---

## 2. La boucle d'apprentissage (5 étapes)

```mermaid
flowchart LR
    A["1. Prédire<br/>(avant de coder)"] --> B["2. Faire soi-même<br/>(20 min min.)"]
    B --> C["3. Observer / confronter<br/>(erreur, doc, IA)"]
    C --> D["4. Expliquer<br/>(Feynman, journal)"]
    D --> E["5. Réutiliser<br/>(exercice, variante)"]
    E --> A
```

1. **Prédire** — Avant de lancer le code : « Que va-t-il se passer ? Quel HTML ? Quel signal change ? Quelle erreur ? » Écrivez la prédiction en une phrase (même mentalement).
2. **Faire soi-même** — 20 minutes minimum avant de demander de l'aide. Cherchez dans la doc, lisez l'erreur, testez une hypothèse.
3. **Observer / confronter** — Lancez, lisez le résultat, l'erreur complète, le message exact. Comparez à la prédiction. Si écart, cherchez pourquoi.
4. **Expliquer** — Expliquez à voix haute (ou dans le journal) avec vos mots, sans copier la doc : « `computed` sert à… ». Si vous bloquez, vous n'avez pas encore compris : simplifiez, refaites un exemple plus petit.
5. **Réutiliser** — Refaites varier le contexte : ajouter une variante, un cas d'erreur, un test. C'est ce qui transforme la connaissance en compétence.

### 2.1 Outils d'ancrage

| Outil | Comment le pratiquer ici |
| --- | --- |
| **Questionnement** (self-explanation) | Dans le journal : « Pourquoi ça marche ? », « Pourquoi ça ne marche pas ? » |
| **Répétition espacée** | Refaire la grille et la banque de questions du [doc 11 §5](./11-parcours-apprentissage.md#5-auto-évaluation-et-répétition-espacée) à J+3, J+7, J+21 |
| **Enseignement (Feynman)** | Expliquer `signals` à quelqu'un d'autre ou l'écrire en 5 lignes dans le journal |
| **Code sans filet** | Refaire de mémoire un `authGuard` + son test, un `OtpInput` simple, une route lazy |
| **Variation d'exercice** | Modifier le code exprès (casser `track`, changer un guard, ajouter une règle) et prévoir l'effet |

---

## 3. Lire la documentation officielle (votre superpouvoir)

`angular.dev` est la source de vérité, mise à jour à chaque version. Savoir y chercher est plus utile que de mémoriser.

### 3.1 Les types de pages

| Type de page | À y trouver | Exemple |
| --- | --- | --- |
| **Tutorials / Essentials** | Apprentissage guidé pas à pas | *Learn Angular* |
| **In-depth Guides** | Explications conceptuelles + patterns | *Signals*, *Routing*, *Forms/Signals*, *SSR* |
| **API Reference** | Signatures, options, types exacts | `signal`, `resource`, `CanActivateFn`, `form()` |
| **Error Encyclopedia** | Chaque code `NGxxxx` expliqué avec causes et solutions | `NG0500`, `NG04002`, `NG0201` |
| **Style guide** | Conventions officielles | nommage, structure de projet |
| **Roadmap & release notes** | Ce qui est stable, nouveau, déprécié | événement « Angular v22 » |
| **Best practices** | Sécurité, accessibilité, performance | `/best-practices/security` |

### 3.2 Méthode de recherche en 5 gestes

1. **Version d'abord** : vérifiez que la page est en **v22** (sélecteur en haut de la doc). La documentation française communautaire `docs.angulardevs.fr` peut avoir du retard : en cas de doute, revenez à `angular.dev`.
2. **Mot-clé précis** : cherchez le nom exact du concept (`signal linkedSignal`, `RenderMode Client`, `withComponentInputBinding`, `FormValueControl`).
3. **Guide avant API** : le guide explique le *pourquoi* et le flux ; l'API donne la signature exacte. Les deux se complètent.
4. **Lire un exemple complet** : repérez imports, décorateur, template, cycle de vie. Copiez-le dans un petit composant de test si besoin.
5. **Vérifier dans votre code** : tapez l'API dans l'éditeur avec l'Angular Language Service — si l'autocomplétion ne la trouve pas, méfiance.

### 3.3 Lire un message d'erreur (méthode)

Un message d'erreur Angular/TypeScript contient presque toujours la réponse :

```text
Error: NG04002: Cannot match any routes. URL Segment: 'dashbord'
  at ...
```

1. **Code** : `NG04002` → chercher sur `angular.dev/errors/NG04002` ou dans la doc.
2. **Fichier + ligne** : cliquer sur la pile ou copier le chemin dans VS Code.
3. **Phrase clé** : `Cannot match any routes. URL Segment: 'dashbord'` → typo dans l'URL / route absente.
4. **Contexte** : que faisiez-vous juste avant ? (dernier changement).
5. **Cause vs symptôme** : corriger la cause (`dashbord` → `dashboard`), pas le symptôme (ne pas désactiver le routeur !).

---

## 4. Déboguer méthodiquement (protocole en 6 étapes)

```mermaid
flowchart LR
    A["1. Reproduire"] --> B["2. Stabiliser<br/>(git stash / mini repro)"]
    B --> C["3. Lire l'erreur<br/>en entier"]
    C --> D["4. Hypothèses<br/>(3 max)"]
    D --> E["5. Tester une<br/>hypothèse à la fois"]
    E --> F["6. Comprendre,<br/>corriger, journaliser"]
```

1. **Reproduire** de façon fiable : quelles étapes, quel navigateur, quel écran, toujours pareil ?
2. **Stabiliser** : noter le dernier changement, isoler dans une branche ou un petit composant. Le débogueur (breakpoint dans VS Code via `launch.json`), `console.log` ciblés, Angular DevTools (signals, arbre de composants) sont vos alliés.
3. **Lire l'erreur en entier** : console, terminal, onglet Network, onglet Application (localStorage), erreurs de compilation. Ne sautez pas à la dernière ligne.
4. **Formuler 3 hypothèses maximum**, classées par probabilité.
5. **Tester une hypothèse à la fois** : un changement, un rechargement, un résultat. Pas de « je change 5 choses et je vois ».
6. **Comprendre et corriger** : pouvoir expliquer *pourquoi* ça marchait pas. Ajouter un test si c'est une logique. Journaliser l'erreur + la cause + la solution (tableau du modèle de journal).

### 4.1 Erreurs fréquentes et premiers réflexes

| Message / symptôme | Première piste | Où chercher |
| --- | --- | --- |
| `NG04002 Cannot match any routes` | URL/route absente, ordre des routes, wildcard | `app.routes.ts`, doc 04 |
| `NG0201: No provider for X` | Service non `providedIn: 'root'` ou token non fourni | `app.config.ts`, `@Injectable` |
| `NG0500 During hydration Angular expected…` | HTML serveur ≠ client (localStorage, Date, random) | doc 09 §4 |
| `NG0100 ExpressionChangedAfterItHasBeenChecked` | État modifié pendant la vérification | signals/computed, `afterNextRender` |
| `Cannot find name '…'` / `Property does not exist` | Import manquant, type incomplet, `strictNullChecks` | éditeur, API doc |
| `@for` sans `track` | Erreur de compilation | ajouter `track item.id` |
| `null` dans un signal | `strictNullChecks` ou valeur initiale absente | garde de type, valeur par défaut |
| Page blanche sans erreur | outlet manquant, route non déclarée, guard qui renvoie `false` | DevTools, doc 04 |
| Styles Tailwind absents | classe dynamique non détectée | dictionnaires de classes complètes (doc 06) |
| Test Vitest qui ne trouve pas un module | dépendances, config tsconfig.spec | `npm install`, `ng test` |

> 🧰 **Techniques puissantes** : le **repro minimal** (recréer le bug dans 10 lignes), la **recherche binaire** (couper le code en deux pour localiser), le **canard en plastique** (expliquer le code ligne par ligne à voix haute), le `git bisect` (quand un commit a introduit le bug), le `git diff` (relire ce qu'on vient de changer).

---

## 5. Utiliser l'IA comme partenaire (protocole)

### 5.1 La règle des 20 minutes

> **Avant toute requête à l'IA : 20 minutes d'effort personnel documenté.** Vous devez pouvoir dire : « J'ai testé A, B ; l'erreur est X ; j'ai cherché Y dans la doc ; je pense que… ».

L'IA répond **beaucoup mieux** quand vous lui donnez un vrai contexte de debugging qu'un « ça marche pas ».

### 5.2 L'échelle d'escalade

| Barreau | Action | Exemple de demande |
| --- | --- | --- |
| 1 | Lire l'erreur + la doc | `angular.dev/errors/NG0500` |
| 2 | Chercher dans ce dépôt (`docs/`, code) | `grep`/recherche VS Code |
| 3 | Demander un **indice** à l'IA, sans code | « Je pense que mon `computed` ne se recalcule pas. Quelles questions devrais-je me poser ? » |
| 4 | Demander une **explication conceptuelle** | « Explique `linkedSignal` avec une analogie, puis un exemple minimal hors de mon code. » |
| 5 | Demander une **revue** de votre code / erreur | Coller l'erreur et le code, demander « où est l'erreur dans mon raisonnement ? » |
| 6 | Demander une **solution commentée** (si bloqué > 45–60 min) | Puis **réécrire soi-même** le code, sans copier-coller, et le documenter |
| 7 | Demander de l'aide à un humain (mentor, communauté, issue) | Avec un [repro minimal](https://stackoverflow.com/help/minimal-reproducible-example) |

### 5.3 Bonnes pratiques de prompt

Un bon prompt contient : **contexte**, **version**, **contraintes**, **ce que j'ai déjà essayé**, **le format de réponse attendu**.

**❌ Prompt faible**

> « Fais-moi une page de login en Angular. »

**✅ Prompt cadré (mode tutorat)**

```text
Contexte : projet Angular 22.3 (standalone, signals, zoneless, Signal Forms stable,
Tailwind v4, SSR). Je construis la page /auth/login de mon projet d'apprentissage.

Objectif pédagogique : je veux apprendre, pas recevoir du code tout fait.
Contraintes : TypeScript strict, composant sans NgModule, formulaire en Signal Forms
(@angular/forms/signals), validation email/mot de passe, pas de matière UI externe.

Ma tentative actuelle : [coller le code ou l'erreur].
Ce que j'ai déjà essayé : [...].

Demande : donne-moi d'abord 3 questions pour m'aider à trouver le problème,
puis un indice. Ne me donne pas la solution complète pour l'instant.
```

**✅ Prompt de revue critique**

```text
Voici mon composant X (Angular 22, signals, zoneless). Fais une revue exigeante :
1) erreurs de compilation probables, 2) problèmes d'accessibilité, 3) mauvaise
utilisation des signals ou de la détection de changements, 4) ce que tu aurais
fait différemment et pourquoi. Cite les pages officielles angular.dev pertinentes.
Signale si une API que tu mentionnes n'existe pas ou est dépréciée en v22.
```

**✅ Prompt de test / quiz**

```text
Sans écrire de code, pose-moi 5 questions de compréhension sur Signal Forms
(form, FormField, validation, submit, FormValueControl) niveau intermédiaire.
Attends mes réponses avant de corriger, puis explique chaque erreur.
```

### 5.4 Vérifier une réponse IA

- **Exactitude version** : est-ce du Angular 22 ? (pas de `NgModule`, `*ngIf`, `zone.js`, `constructor(private …)` par défaut ; Signal Forms et `inject()` pour le neuf).
- **Compilation** : le code compile-t-il avec `npm run build` ? Le Language Service le reconnaît-il ?
- **Documentation** : l'API citée existe-t-elle sur `angular.dev` ? (les hallucinations d'API existent)
- **Sécurité** : le conseil est-il sain ? (pas de secret dans le front, pas d'`innerHTML` non filtré, pas de mot de passe en clair présenté comme sûr, `returnUrl` validé…)
- **Compréhension** : pouvez-vous expliquer chaque ligne ? Si non → simplifier, questionner, réécrire.
- **Dépendances** : évitez qu'on vous fasse installer une librairie inutile ou non maintenue ; justifiez chaque paquet.

### 5.5 Détecter les signaux d'alerte (red flags)

| Signal d'alerte | Ce qu'il faut faire |
| --- | --- |
| Code que vous ne pouvez pas expliquer ligne par ligne | Stop : à réduire, questionner, refaire |
| API inconnue de l'éditeur / de la doc | Vérifier sur `angular.dev/api` |
| `zone.js`, `NgModule`, `*ngIf`, `HttpClientModule` dans une réponse « Angular 22 » | Demander du code v22 moderne ; relire doc 01 |
| Solution « miracle » qui désactive TypeScript (`any`, `@ts-ignore`) | Chercher la vraie cause |
| Correction qui touche 10 fichiers sans que vous compreniez pourquoi | Revenir à un diff plus petit, une hypothèse à la fois |
| Code de sécurité « maison » (hash maison, stockage mot de passe) | Ne jamais appliquer en vrai ; relire doc 07 §7 |
| Ajout de dépendances sans justification | Demander si on peut faire sans ; vérifier maintenance/version |

---

## 6. Transparence : le journal de l'IA

Le [modèle de journal](./journal/TEMPLATE-JOURNEE.md) contient une section « Ce que j'ai utilisé de l'IA ». L'objectif n'est pas de culpabiliser, mais de **mesurer votre autonomie** :

- Question posée (reformulée en une ligne).
- Ai-je compris la réponse ? (Oui / Non / Partiellement)
- Ai-je réécrit le code moi-même ? (Oui / Non)
- Ai-je vérifié dans la doc officielle ? (lien / page)
- Qu'aurais-je pu trouver seul ? Que ferais-je différemment la prochaine fois ?

**Indicateur de progrès** : la part de code IA *copié sans réécriture* doit tendre vers **zéro** ; la part de questions « conceptuelles » et de revues doit augmenter.

---

## 7. Les 5 preuves d'autonomie

Refaites ces exercices **sans IA, sans copier-coller**, à J+3, J+7, J+21 :

1. **Créer** de mémoire un composant `Badge` (inputs typés, variantes via `computed`, template, test Vitest simple).
2. **Expliquer** à voix haute en 2 minutes : signal vs computed vs effect, et pourquoi le projet est zoneless.
3. **Configurer** une nouvelle route lazy enfant + un guard fonctionnel avec redirection, sans regarder le doc.
4. **Déboguer** une erreur injectée par un camarade (ou une erreur que vous avez notée dans le journal) en expliquant la cause racine.
5. **Écrire** de mémoire le schéma Signal Forms de `Register` (champs, règles, messages) et le faire valider par un test.

> Si vous réussissez 4/5, vous n'êtes pas dépendant de l'IA. Si vous échouez, identifiez la lacune et refaites la phase correspondante (pas tout le parcours).

---

## 8. Anti-patterns d'apprentissage

| Anti-pattern | Pourquoi c'est nocif | Alternative |
| --- | --- | --- |
| **Tuto-hopping** | Regarder 10 vidéos, ne rien finir | Une phase, un guide, un écran visible |
| **Copilot-first** | Accepter la suggestion avant de réfléchir | Écrire l'intention, deviner la syntaxe, puis comparer |
| **« Ça marche, on continue »** | Code magique incompris qui s'accumule | Expliquer + tester avant de continuer |
| **Lire tout avant de coder** | Surdose, démotivation | Lire le strict nécessaire de la phase, coder, relire |
| **Changer 5 choses à la fois** | Impossible de savoir ce qui a corrigé quoi | Une hypothèse, un changement, un test |
| **Ne pas journaliser** | Oublier ce qu'on savait faire il y a 3 semaines | 5–10 min de journal en fin de session |
| **Tout coder seul sans jamais demander** | Blocages interminables, mauvaises pratiques | Escalade graduée (section 5.2) |
| **Tout demander à l'IA sans effort** | Illusion de vitesse, dépendance | Règle des 20 minutes, prompts de tutorat |
| **Ignorer les erreurs TypeScript** | Dette qui explose plus tard | `strict` + corriger la cause |
| **Sauter les tests et l'a11y** | Bugs, refactorings risqués, exclusion | Definition of Done (doc 10 §9) |

---

## 9. Quand demander de l'aide à un humain

Demandez à un mentor, à la communauté Angular (Discord, Stack Overflow, GitHub) quand :

- Vous avez un **repro minimal** et une question précise (pas « ça ne marche pas »).
- Vous avez passé l'échelle d'escalade et documenté vos tentatives.
- Vous voulez une **revue d'architecture** ou de code (partagez le lien du dépôt, pas un copier-coller géant).
- Le sujet touche la **sécurité** ou des décisions structurantes (ne vous fiez pas aveuglément à l'IA).

Une bonne question contient : contexte + version + ce que vous voulez obtenir + ce qui arrive + l'erreur exacte + le code minimal + ce que vous avez déjà essayé.

---

## 10. Checklist « autonomie » de fin de session

- [ ] J'ai codé ou modifié du code **moi-même** aujourd'hui.
- [ ] Je peux expliquer chaque ajout de la session sans relire le code.
- [ ] J'ai lu au moins une page de la documentation officielle.
- [ ] J'ai résolu au moins un problème par moi-même (ou compris la cause racine).
- [ ] J'ai noté dans le journal ce que j'ai compris, ce qui a coincé, l'aide IA reçue et comment je l'ai vérifiée.
- [ ] J'ai une prochaine action claire, petite et concrète.
- [ ] Je n'ai laissé aucun code IA non compris dans le dépôt.

---

## 🧪 À faire (10 minutes)

1. Appliquez la règle des 20 minutes sur un petit défi : « Pourquoi `@for` exige-t-il `track` ? » — cherchez seul 5 minutes, puis lisez la doc, puis formulez votre réponse dans le journal.
2. Écrivez un prompt de tutorat (pas de code) pour un problème imaginaire de votre choix, avec contexte, version, contraintes, ce que vous avez essayé.
3. Choisissez un concept du projet (ex. `guestGuard`) et expliquez-le à voix haute en 60 secondes sans regarder le code.
4. Rangez ce document dans vos favoris : vous y reviendrez chaque fois que vous serez tenté de demander « code-moi ça ».

## 📚 Sources

- [angular.dev — Learn Angular](https://angular.dev/tutorials/learn-angular)
- [angular.dev — Error Encyclopedia](https://angular.dev/errors)
- [angular.dev — Best practices / Security](https://angular.dev/best-practices/security)
- [angular.dev — Build with AI (usage guidé de l'IA dans Angular)](https://angular.dev/ai)
- [MDN — Comment résoudre les erreurs JavaScript](https://developer.mozilla.org/fr/docs/Learn/JavaScript/First_steps/What_went_wrong)
- [Stack Overflow — How to create a Minimal, Reproducible Example](https://stackoverflow.com/help/minimal-reproducible-example)

➡️ Suivant : [13 — GitHub, licence MIT & open source](./13-github-licence-open-source.md)
