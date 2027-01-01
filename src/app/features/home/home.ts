// FR : Importe OnPush et Component depuis Angular. | EN: Imports OnPush and Component from Angular.
import { ChangeDetectionStrategy, Component } from '@angular/core';
// FR : Importe la directive RouterLink pour les liens internes et les ancres. | EN: Imports the RouterLink directive for internal links and anchors.
import { RouterLink } from '@angular/router';

// FR : Décrit un argument court du bandeau de confiance. | EN: Describes a short argument of the trust band.
interface TrustPoint {
  // FR : Texte affiché pour cet argument. | EN: Text displayed for this argument.
  readonly label: string;
  // FR : Tracé SVG de l'icône décorative associée. | EN: SVG path of the associated decorative icon.
  readonly iconPath: string;
}

// FR : Décrit une carte de fonctionnalité. | EN: Describes a feature card.
interface Feature {
  // FR : Titre de la carte. | EN: Card title.
  readonly title: string;
  // FR : Description courte de la fonctionnalité. | EN: Short description of the feature.
  readonly description: string;
  // FR : Tracé SVG de l'icône décorative. | EN: SVG path of the decorative icon.
  readonly iconPath: string;
}

// FR : Décrit une étape du parcours d'inscription. | EN: Describes a step of the sign-up flow.
interface Step {
  // FR : Titre de l'étape. | EN: Step title.
  readonly title: string;
  // FR : Explication de l'étape. | EN: Explanation of the step.
  readonly description: string;
}

// FR : Statuts possibles d'une phase du parcours pédagogique. | EN: Possible statuses for a learning path phase.
type PhaseStatus = 'done' | 'upcoming';

// FR : Décrit une phase du parcours pédagogique. | EN: Describes a learning path phase.
interface RoadmapPhase {
  // FR : Numéro lisible de la phase (ex. Phase 0). | EN: Human-readable phase number (e.g. Phase 0).
  readonly number: string;
  // FR : Titre de la phase. | EN: Phase title.
  readonly title: string;
  // FR : Résumé de ce que livre la phase. | EN: Summary of what the phase delivers.
  readonly description: string;
  // FR : État d'avancement de la phase. | EN: Progress status of the phase.
  readonly status: PhaseStatus;
  // FR : Lien GitHub vers le guide associé. | EN: GitHub link to the related guide.
  readonly docUrl: string;
}

// FR : Décrit une question de la FAQ. | EN: Describes a frequently asked question.
interface FaqItem {
  // FR : Question affichée dans le résumé dépliable. | EN: Question displayed in the collapsible summary.
  readonly question: string;
  // FR : Réponse affichée quand la question est ouverte. | EN: Answer displayed when the question is expanded.
  readonly answer: string;
}

// FR : Base des URL GitHub de la documentation du projet. | EN: Base URL for the project's GitHub documentation.
const DOCS_BASE_URL = 'https://github.com/patrick26-Developer/learn-angular/blob/main/docs/';

// FR : Déclare la page d'accueil publique Atelier Angular. | EN: Declares the Atelier Angular public home page.
@Component({
  // FR : Balise HTML personnalisée de la page d'accueil. | EN: Custom HTML tag of the home page.
  selector: 'app-home',
  // FR : Directives importées par cette page standalone. | EN: Directives imported by this standalone page.
  imports: [RouterLink],
  // FR : Template HTML de la landing page. | EN: HTML template of the landing page.
  templateUrl: './home.html',
  // FR : Active la détection de changements OnPush. | EN: Enables OnPush change detection.
  changeDetection: ChangeDetectionStrategy.OnPush,
}) // FR : Fin de la configuration de la page. | EN: End of the page configuration.
// FR : Classe de la page d'accueil, sans logique métier : elle expose des données d'affichage. | EN: Home page class without business logic: it exposes display data.
export class Home {
  // FR : Quatre arguments courts du bandeau de confiance. | EN: Four short arguments of the trust band.
  protected readonly trustPoints: readonly TrustPoint[] = [
    // FR : Argument pratique avec une icône de code. | EN: Hands-on argument with a code icon.
    { label: '100 % pratique', iconPath: 'M8 9l-4 3 4 3M16 9l4 3-4 3M14 5l-4 14' },
    // FR : Argument open source avec une icône d'étoile. | EN: Open source argument with a star icon.
    { label: 'Open source MIT', iconPath: 'M12 3l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.3 6.8 19l1-5.8L3.6 9.1l5.8-.8L12 3z' },
    // FR : Argument accessibilité avec une icône de personne. | EN: Accessibility argument with a person icon.
    { label: 'Accessible WCAG AA', iconPath: 'M12 8a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM5 10h14M12 10v5M9 21l3-6 3 6' },
    // FR : Argument technique avec une icône de serveur. | EN: Technical argument with a server icon.
    { label: 'SSR & mock inclus', iconPath: 'M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01' },
  ];

  // FR : Six fonctionnalités présentées dans la grille de cartes. | EN: Six features presented in the card grid.
  protected readonly features: readonly Feature[] = [
    // FR : Authentification complète simulée. | EN: Complete simulated authentication.
    {
      title: 'Authentification complète',
      description: "Inscription, vérification OTP à 6 chiffres, connexion, mot de passe oublié et réinitialisation, simulés de bout en bout.",
      iconPath: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4',
    },
    // FR : Tableau de bord connecté. | EN: Connected dashboard.
    {
      title: 'Dashboard connecté',
      description: "Vue d'ensemble, progression, activité récente, profil et paramètres dans un espace protégé et responsive.",
      iconPath: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
    },
    // FR : Design system Tailwind v4. | EN: Tailwind v4 design system.
    {
      title: 'Design system Tailwind',
      description: "Tokens sémantiques, thème clair/sombre et composants réutilisables accessibles, sans configuration JavaScript.",
      iconPath: 'M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
    },
    // FR : Rendu serveur et hydratation. | EN: Server rendering and hydration.
    {
      title: 'SSR & hydratation',
      description: "Rendu serveur Angular, prérendu de la page d'accueil et hydratation sans clignotement côté client.",
      iconPath: 'M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01',
    },
    // FR : Tests unitaires avec Vitest. | EN: Unit tests with Vitest.
    {
      title: 'Tests avec Vitest',
      description: 'Tests unitaires rapides sur les composants, les services et les schémas de formulaire, exécutés sans navigateur.',
      iconPath: 'M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3',
    },
    // FR : Accessibilité WCAG AA. | EN: WCAG AA accessibility.
    {
      title: 'Accessibilité WCAG AA',
      description: 'Navigation clavier, focus visible, contrastes vérifiés, libellés explicites et respect de prefers-reduced-motion.',
      iconPath: 'M12 8a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM5 10h14M12 10v5M9 21l3-6 3 6',
    },
  ];

  // FR : Trois étapes du parcours de démonstration. | EN: Three steps of the demo flow.
  protected readonly steps: readonly Step[] = [
    // FR : Étape de création du compte. | EN: Account creation step.
    {
      title: 'Créez votre compte',
      description: "Renseignez vos informations en quelques secondes. Aucun e-mail réel n'est envoyé : tout reste dans votre navigateur.",
    },
    // FR : Étape de vérification du code OTP. | EN: OTP code verification step.
    {
      title: 'Vérifiez le code',
      description: "Un code à 6 chiffres s'affiche en mode démo. Saisissez-le pour valider votre adresse e-mail.",
    },
    // FR : Étape de découverte du dashboard. | EN: Dashboard exploration step.
    {
      title: 'Explorez le dashboard',
      description: 'Retrouvez votre progression, vos modules et votre activité. Modifiez votre profil et vos préférences.',
    },
  ];

  // FR : Les huit phases du parcours pédagogique, de la documentation au déploiement. | EN: The eight phases of the learning path, from documentation to deployment.
  protected readonly roadmap: readonly RoadmapPhase[] = [
    // FR : Phase 0 terminée : cadrage et documentation. | EN: Phase 0 completed: framing and documentation.
    {
      number: 'Phase 0',
      title: 'Cadrage & documentation',
      description: 'Vision, architecture, design system et feuille de route rédigés avant la première ligne de code.',
      status: 'done',
      docUrl: `${DOCS_BASE_URL}README.md`,
    },
    // FR : Phase 1 terminée : fondations et landing page. | EN: Phase 1 completed: foundations and landing page.
    {
      number: 'Phase 1',
      title: 'Fondations',
      description: "Scaffold nettoyé, tokens Tailwind, premier composant accessible et page d'accueil prérendue.",
      status: 'done',
      docUrl: `${DOCS_BASE_URL}06-tailwind-design-system-ui-ux.md`,
    },
    // FR : Phase 2 à venir : routing avancé et UI kit. | EN: Phase 2 upcoming: advanced routing and UI kit.
    {
      number: 'Phase 2',
      title: 'Routing avancé & UI kit',
      description: "Layouts d'authentification et de dashboard, page 404, composants réutilisables et galerie design system.",
      status: 'upcoming',
      docUrl: `${DOCS_BASE_URL}05-composants-pages-templates.md`,
    },
    // FR : Phase 3 à venir : écrans d'authentification. | EN: Phase 3 upcoming: authentication screens.
    {
      number: 'Phase 3',
      title: "Écrans d'authentification",
      description: 'Cinq formulaires accessibles avec validation en direct, sans logique serveur.',
      status: 'upcoming',
      docUrl: `${DOCS_BASE_URL}07-formulaires-auth-mock.md`,
    },
    // FR : Phase 4 à venir : services, mock API et guards. | EN: Phase 4 upcoming: services, mock API and guards.
    {
      number: 'Phase 4',
      title: 'Services, mock API & guards',
      description: 'Authentification simulée, persistance locale SSR-safe, OTP, réinitialisation et routes protégées.',
      status: 'upcoming',
      docUrl: `${DOCS_BASE_URL}08-services-etat-donnees-mock.md`,
    },
    // FR : Phase 5 à venir : dashboard connecté et thème. | EN: Phase 5 upcoming: connected dashboard and theme.
    {
      number: 'Phase 5',
      title: 'Dashboard connecté',
      description: "Vue d'ensemble, modules, activité, profil, paramètres et thème clair/sombre.",
      status: 'upcoming',
      docUrl: `${DOCS_BASE_URL}10-projet-fil-rouge.md`,
    },
    // FR : Phase 6 à venir : qualité et performance. | EN: Phase 6 upcoming: quality and performance.
    {
      number: 'Phase 6',
      title: 'Qualité & performance',
      description: 'SSR, hydratation, accessibilité, responsive, tests Vitest et budgets de performance.',
      status: 'upcoming',
      docUrl: `${DOCS_BASE_URL}14-conventions-qualite-accessibilite-tests.md`,
    },
    // FR : Phase 7 à venir : open source et déploiement. | EN: Phase 7 upcoming: open source and deployment.
    {
      number: 'Phase 7',
      title: 'Open source & déploiement',
      description: 'CI GitHub Actions, déploiement, documentation finale et release v0.1.0.',
      status: 'upcoming',
      docUrl: `${DOCS_BASE_URL}13-github-licence-open-source.md`,
    },
  ];

  // FR : Cinq questions fréquentes présentées dans des blocs details natifs. | EN: Five frequently asked questions displayed in native details blocks.
  protected readonly faqItems: readonly FaqItem[] = [
    // FR : Question sur la gratuité du projet. | EN: Question about the project being free.
    {
      question: 'Est-ce vraiment gratuit ?',
      answer: "Oui. Atelier Angular est un projet open source publié sous licence MIT. Vous pouvez lire, modifier et réutiliser le code librement, y compris pour votre propre portfolio.",
    },
    // FR : Question sur le besoin d'un backend. | EN: Question about needing a backend.
    {
      question: "Ai-je besoin d'un backend ?",
      answer: "Non. Toute l'authentification et les données du dashboard sont simulées dans le navigateur avec une API mock et le stockage local. Aucun serveur ni service externe n'est nécessaire.",
    },
    // FR : Question sur la nature des données. | EN: Question about the nature of the data.
    {
      question: 'Les données sont-elles réelles ?',
      answer: "Non. Les comptes, modules et activités sont fictifs et restent sur votre appareil. N'utilisez jamais de vraies informations personnelles dans la démonstration.",
    },
    // FR : Question sur le lancement local. | EN: Question about running locally.
    {
      question: 'Comment lancer le projet localement ?',
      answer: 'Clonez le dépôt, exécutez npm install puis npm start, et ouvrez http://localhost:4200. La feuille de route détaille chaque commande.',
    },
    // FR : Question sur le niveau requis. | EN: Question about the required level.
    {
      question: 'Quel niveau faut-il pour suivre ?',
      answer: "Des bases de HTML, CSS et JavaScript suffisent. Chaque notion Angular est expliquée avant d'être utilisée, avec un guide dédié et des exercices.",
    },
  ];
} // FR : Fin de la classe Home. | EN: End of the Home class.
