# Contribuer à Learn Angular — Atelier Angular

Merci de votre intérêt ! Ce projet est un **laboratoire d'apprentissage Angular** ouvert à tous : débutants curieux, développeurs intermédiaires et experts bienveillants.

## Avant de commencer

1. Lisez **[docs/README.md](./docs/README.md)** — la carte du savoir.
2. Parcourez **[docs/14-conventions-qualite-accessibilite-tests.md](./docs/14-conventions-qualite-accessibilite-tests.md)** — nos conventions de code et de qualité.
3. Regardez **[docs/13-github-licence-open-source.md](./docs/13-github-licence-open-source.md)** — workflow Git, branches, commits et PR.

## Règles d'or

- **Documentation-first** : une fonctionnalité se comprend et se documente avant d'être codée.
- **Pas de code IA non compris** : chaque ligne poussée doit pouvoir être expliquée par son auteur.
- **Petit et fréquent** : une PR = un sujet clair, des commits lisibles (Conventional Commits).
- **Qualité** : responsive, accessible (WCAG AA), états de chargement/erreur/vide, tests quand la logique est concernée.
- **Pas de secret** : aucune clé, aucun mot de passe réel, aucune donnée personnelle dans le dépôt. Les données sont fictives (mock).
- **Respect** : les retours sont techniques, précis et encourageants.

## Workflow express

```bash
git switch -c feat/mon-sujet
# ... développement ...
npm test
npm run build
git add .
git commit -m "feat(scope): description courte"
git push -u origin feat/mon-sujet
```

Ouvrez ensuite une Pull Request en remplissant la checklist (tests, build, responsive, accessibilité, documentation).

## Licence des contributions

Toute contribution est publiée sous la licence **MIT** du projet (voir [LICENSE](./LICENSE)). En proposant une Pull Request, vous acceptez que votre travail soit distribué sous ces mêmes conditions.
