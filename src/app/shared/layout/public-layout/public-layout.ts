// FR : Importe les primitives Angular nécessaires au layout public. | EN: Imports the Angular primitives needed by the public layout.
import { ChangeDetectionStrategy, Component, ElementRef, signal, viewChild } from '@angular/core';
// FR : Importe les directives de navigation et d'affichage des routes enfants. | EN: Imports navigation directives and child route rendering.
import { RouterLink, RouterOutlet } from '@angular/router';

// FR : Décrit un lien d'ancre de la navigation principale. | EN: Describes an anchor link of the main navigation.
interface NavLink {
  // FR : Texte affiché à l'écran. | EN: Text displayed on screen.
  readonly label: string;
  // FR : Identifiant de la section cible sur la page d'accueil. | EN: Identifier of the target section on the home page.
  readonly fragment: string;
}

// FR : Décrit un lien interne du footer. | EN: Describes an internal footer link.
interface InternalLink {
  // FR : Texte affiché à l'écran. | EN: Text displayed on screen.
  readonly label: string;
  // FR : URL interne gérée par le routeur Angular. | EN: Internal URL handled by the Angular router.
  readonly href: string;
}

// FR : Décrit un lien externe du footer. | EN: Describes an external footer link.
interface ExternalLink {
  // FR : Texte affiché à l'écran. | EN: Text displayed on screen.
  readonly label: string;
  // FR : URL absolue ouverte dans un nouvel onglet. | EN: Absolute URL opened in a new tab.
  readonly href: string;
}

// FR : Déclare le layout public : en-tête, contenu routé et pied de page. | EN: Declares the public layout: header, routed content and footer.
@Component({
  // FR : Balise HTML personnalisée du layout public. | EN: Custom HTML tag of the public layout.
  selector: 'app-public-layout',
  // FR : Directives importées par ce composant standalone. | EN: Directives imported by this standalone component.
  imports: [RouterLink, RouterOutlet],
  // FR : Template HTML du layout. | EN: Layout HTML template.
  templateUrl: './public-layout.html',
  // FR : Active la détection de changements OnPush. | EN: Enables OnPush change detection.
  changeDetection: ChangeDetectionStrategy.OnPush,
  // FR : Métadonnées appliquées à l'élément hôte. | EN: Metadata applied to the host element.
  host: {
    // FR : L'hôte est une colonne flex pleine hauteur pour coller le footer en bas. | EN: The host is a full-height flex column to stick the footer to the bottom.
    class: 'flex min-h-screen flex-col',
    // FR : Écoute Échap au niveau du document pour fermer le menu mobile. | EN: Listens for Escape at document level to close the mobile menu.
    '(document:keydown.escape)': 'onEscape()',
  },
}) // FR : Fin de la configuration du composant. | EN: End of the component configuration.
// FR : Classe du layout public. | EN: Public layout class.
export class PublicLayout {
  // FR : Référence au bouton hamburger pour lui rendre le focus après Échap. | EN: Reference to the hamburger button to return focus after Escape.
  private readonly menuButton = viewChild.required<ElementRef<HTMLButtonElement>>('menuButton');
  // FR : État d'ouverture du menu mobile. | EN: Open state of the mobile menu.
  protected readonly menuOpen = signal(false);
  // FR : Liens d'ancre vers les sections de la page d'accueil. | EN: Anchor links to the sections of the home page.
  protected readonly navLinks: readonly NavLink[] = [
    // FR : Lien vers la section des fonctionnalités. | EN: Link to the features section.
    { label: 'Fonctionnalités', fragment: 'fonctionnalites' },
    // FR : Lien vers la section du parcours pédagogique. | EN: Link to the learning path section.
    { label: 'Parcours', fragment: 'parcours' },
    // FR : Lien vers la foire aux questions. | EN: Link to the frequently asked questions.
    { label: 'FAQ', fragment: 'faq' },
  ];
  // FR : Liens externes vers la documentation et le dépôt GitHub. | EN: External links to the documentation and GitHub repository.
  protected readonly resourceLinks: readonly ExternalLink[] = [
    // FR : Dossier complet de documentation du projet. | EN: Complete project documentation folder.
    { label: 'Documentation', href: 'https://github.com/patrick26-Developer/learn-angular/tree/main/docs' },
    // FR : Feuille de route en huit phases. | EN: Eight-phase learning roadmap.
    { label: 'Feuille de route', href: 'https://github.com/patrick26-Developer/learn-angular/blob/main/docs/11-parcours-apprentissage.md' },
    // FR : Journal de bord et décisions d'architecture. | EN: Project logbook and architecture decisions.
    { label: 'Journal de bord', href: 'https://github.com/patrick26-Developer/learn-angular/blob/main/docs/JOURNAL.md' },
    // FR : Guide de contribution pour les nouveaux contributeurs. | EN: Contribution guide for new contributors.
    { label: 'Contribuer', href: 'https://github.com/patrick26-Developer/learn-angular/blob/main/CONTRIBUTING.md' },
  ];
  // FR : Liens internes vers les écrans d'authentification. | EN: Internal links to the authentication screens.
  protected readonly accountLinks: readonly InternalLink[] = [
    // FR : Lien vers l'écran de connexion (placeholder en Phase 1). | EN: Link to the login screen (placeholder in Phase 1).
    { label: 'Se connecter', href: '/auth/login' },
    // FR : Lien vers l'écran de création de compte (placeholder en Phase 1). | EN: Link to the account creation screen (placeholder in Phase 1).
    { label: 'Créer un compte', href: '/auth/register' },
  ];

  // FR : Ouvre ou ferme le menu mobile. | EN: Opens or closes the mobile menu.
  protected toggleMenu(): void {
    // FR : Inverse l'état courant du menu. | EN: Inverts the current menu state.
    this.menuOpen.update((open) => !open);
  }

  // FR : Ferme le menu mobile, par exemple après un clic sur un lien. | EN: Closes the mobile menu, for example after clicking a link.
  protected closeMenu(): void {
    // FR : Force le menu à l'état fermé. | EN: Forces the menu into the closed state.
    this.menuOpen.set(false);
  }

  // FR : Ferme le menu mobile avec Échap et rend le focus au bouton d'ouverture. | EN: Closes the mobile menu with Escape and returns focus to the toggle button.
  protected onEscape(): void {
    // FR : Ne fait rien si le menu est déjà fermé. | EN: Does nothing if the menu is already closed.
    if (!this.menuOpen()) {
      // FR : Sortie anticipée sans changement d'état. | EN: Early exit without changing state.
      return;
    }
    // FR : Ferme le panneau de navigation mobile. | EN: Closes the mobile navigation panel.
    this.menuOpen.set(false);
    // FR : Rend le focus au bouton hamburger pour poursuivre la navigation clavier. | EN: Returns focus to the hamburger button to continue keyboard navigation.
    this.menuButton().nativeElement.focus();
  }
} // FR : Fin de la classe PublicLayout. | EN: End of the PublicLayout class.
