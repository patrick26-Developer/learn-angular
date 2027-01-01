// FR : Importe les primitives Angular nécessaires au layout connecté, dont afterNextRender pour le focus différé. | EN: Imports the Angular primitives needed by the dashboard layout, including afterNextRender for deferred focus.
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  Injector,
  signal,
  viewChild,
} from '@angular/core';
// FR : Importe le routeur, les directives de liens, le lien actif et le router-outlet. | EN: Imports the router, link directives, active link and router outlet.
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
// FR : Importe l'avatar affiché dans la carte utilisateur et la topbar. | EN: Imports the avatar displayed in the user card and the topbar.
import { Avatar } from '../../ui/avatar/avatar';
// FR : Importe le badge affiché pour le rôle de démonstration. | EN: Imports the badge displayed for the demo role.
import { Badge } from '../../ui/badge/badge';

// FR : Décrit un élément de navigation du tableau de bord. | EN: Describes a dashboard navigation item.
interface DashboardNavItem {
  // FR : Texte affiché dans le lien de navigation. | EN: Text displayed in the navigation link.
  readonly label: string;
  // FR : Chemin relatif du lien, résolu depuis la route du layout. | EN: Relative link path, resolved from the layout route.
  readonly link: string;
  // FR : Tracé SVG de l'icône décorative (viewBox 24 × 24). | EN: SVG path of the decorative icon (24 × 24 viewBox).
  readonly iconPath: string;
}

// FR : Classes communes à tous les liens de navigation (mise en page, focus, transition). | EN: Classes shared by all navigation links (layout, focus, transition).
const NAV_LINK_BASE_CLASSES =
  'flex items-center gap-3 rounded-control px-3 py-2.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-reduce:transition-none';
// FR : Classes du lien actif : fond et texte aux couleurs de la marque dans les deux thèmes. | EN: Active link classes: brand-tinted background and text in both themes.
const NAV_LINK_ACTIVE_CLASSES = 'bg-brand-50 text-brand-800 dark:bg-brand-950 dark:text-brand-200';
// FR : Classes du lien inactif : texte courant et survol discret. | EN: Inactive link classes: body text and subtle hover.
const NAV_LINK_INACTIVE_CLASSES = 'text-text-body hover:bg-surface-muted hover:text-text-strong';
// FR : Sélecteur des éléments focalisables utilisés par le piège de focus du tiroir. | EN: Selector of focusable elements used by the drawer focus trap.
const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

// FR : Déclare le layout du tableau de bord : sidebar desktop, topbar, tiroir mobile et contenu routé. | EN: Declares the dashboard layout: desktop sidebar, topbar, mobile drawer and routed content.
@Component({
  // FR : Balise HTML personnalisée du layout connecté. | EN: Custom HTML tag of the dashboard layout.
  selector: 'app-dashboard-layout',
  // FR : Directives et composants importés par ce composant standalone. | EN: Directives and components imported by this standalone component.
  imports: [RouterLink, RouterLinkActive, RouterOutlet, Avatar, Badge],
  // FR : Template HTML du layout. | EN: Layout HTML template.
  templateUrl: './dashboard-layout.html',
  // FR : Active la détection de changements OnPush. | EN: Enables OnPush change detection.
  changeDetection: ChangeDetectionStrategy.OnPush,
  // FR : Métadonnées appliquées à l'élément hôte. | EN: Metadata applied to the host element.
  host: {
    // FR : L'hôte occupe au moins la hauteur de l'écran avec le fond de surface. | EN: The host fills at least the screen height with the surface background.
    class: 'block min-h-screen bg-surface',
    // FR : Écoute le clavier au niveau du document pour Échap et le piège de focus. | EN: Listens to keyboard events at document level for Escape and the focus trap.
    '(document:keydown)': 'onDocumentKeydown($event)',
  },
}) // FR : Fin de la configuration du composant. | EN: End of the component configuration.
// FR : Classe du layout du tableau de bord. | EN: Dashboard layout class.
export class DashboardLayout {
  // FR : Routeur utilisé pour la déconnexion temporaire vers l'accueil. | EN: Router used for the temporary logout back to the home page.
  private readonly router = inject(Router);
  // FR : Injecteur nécessaire pour planifier afterNextRender hors contexte de construction. | EN: Injector needed to schedule afterNextRender outside the construction context.
  private readonly injector = inject(Injector);
  // FR : Référence au bouton hamburger pour lui rendre le focus à la fermeture du tiroir. | EN: Reference to the hamburger button to return focus when the drawer closes.
  private readonly drawerButton = viewChild.required<ElementRef<HTMLButtonElement>>('drawerButton');
  // FR : Référence au panneau latéral mobile rendu conditionnellement, pour le piège de focus. | EN: Reference to the conditionally rendered mobile panel, used for the focus trap.
  private readonly drawer = viewChild<ElementRef<HTMLElement>>('drawer');
  // FR : Référence au bouton de fermeture du tiroir qui reçoit le focus à l'ouverture. | EN: Reference to the drawer close button that receives focus on opening.
  private readonly closeDrawerButton = viewChild<ElementRef<HTMLButtonElement>>('closeDrawerButton');
  // FR : État d'ouverture du tiroir de navigation mobile. | EN: Open state of the mobile navigation drawer.
  protected readonly drawerOpen = signal(false);
  // FR : Utilisateur de démonstration statique en attendant AuthService en Phase 3. | EN: Static demo user while waiting for AuthService in Phase 3.
  protected readonly demoUser = { name: 'Camille Martin', role: 'Apprenante démo' } as const;
  // FR : Éléments de navigation du tableau de bord, communs à la sidebar et au tiroir. | EN: Dashboard navigation items, shared by the sidebar and the drawer.
  protected readonly navItems: readonly DashboardNavItem[] = [
    // FR : Vue d'ensemble avec icône de tableau de bord. | EN: Overview with a dashboard icon.
    {
      label: 'Vue d’ensemble',
      link: 'overview',
      iconPath: 'M4 4h6v8H4zM14 4h6v5h-6zM14 13h6v7h-6zM4 16h6v4H4z',
    },
    // FR : Profil avec icône de personne. | EN: Profile with a person icon.
    {
      label: 'Profil',
      link: 'profile',
      iconPath: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
    },
    // FR : Paramètres avec icône de réglages. | EN: Settings with a sliders icon.
    {
      label: 'Paramètres',
      link: 'settings',
      iconPath: 'M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6',
    },
  ];
  // FR : Tracé SVG de l'icône décorative du bouton de déconnexion. | EN: SVG path of the logout button decorative icon.
  protected readonly logoutIconPath = 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9';

  // FR : Assemble les classes d'un lien de navigation selon qu'il est actif ou non. | EN: Assembles navigation link classes depending on whether it is active.
  protected navLinkClasses(active: boolean): string {
    // FR : Choisit les couleurs de l'état actif ou inactif. | EN: Chooses active or inactive state colors.
    const stateClasses = active ? NAV_LINK_ACTIVE_CLASSES : NAV_LINK_INACTIVE_CLASSES;
    // FR : Combine le socle commun et les couleurs d'état. | EN: Combines the shared base and state colors.
    return `${NAV_LINK_BASE_CLASSES} ${stateClasses}`;
  }

  // FR : Ouvre le tiroir mobile puis place le focus sur son bouton de fermeture. | EN: Opens the mobile drawer then moves focus to its close button.
  protected openDrawer(): void {
    // FR : Passe le tiroir à l'état ouvert. | EN: Switches the drawer to the open state.
    this.drawerOpen.set(true);
    // FR : Après le rendu du tiroir, déplace le focus sur le bouton de fermeture. | EN: After the drawer renders, moves focus to the close button.
    afterNextRender(() => this.closeDrawerButton()?.nativeElement.focus(), {
      injector: this.injector,
    });
  }

  // FR : Ferme le tiroir mobile et rend le focus au bouton hamburger. | EN: Closes the mobile drawer and returns focus to the hamburger button.
  protected closeDrawer(): void {
    // FR : Ne fait rien si le tiroir est déjà fermé. | EN: Does nothing if the drawer is already closed.
    if (!this.drawerOpen()) {
      // FR : Sortie anticipée sans changement d'état. | EN: Early exit without changing state.
      return;
    }
    // FR : Passe le tiroir à l'état fermé. | EN: Switches the drawer to the closed state.
    this.drawerOpen.set(false);
    // FR : Rend le focus au bouton hamburger pour poursuivre la navigation clavier. | EN: Returns focus to the hamburger button to continue keyboard navigation.
    this.drawerButton().nativeElement.focus();
  }

  // FR : Gère la déconnexion de démonstration en attendant le vrai AuthService. | EN: Handles the demo logout while waiting for the real AuthService.
  protected onLogout(): void {
    // FR : Referme le tiroir mobile s'il était ouvert. | EN: Closes the mobile drawer if it was open.
    this.drawerOpen.set(false);
    // FR : En Phase 2, la déconnexion renvoie simplement à l'accueil public. | EN: In Phase 2, logout simply returns to the public home page.
    void this.router.navigateByUrl('/');
  }

  // FR : Gère Échap et le piège de focus lorsque le tiroir mobile est ouvert. | EN: Handles Escape and the focus trap while the mobile drawer is open.
  protected onDocumentKeydown(event: KeyboardEvent): void {
    // FR : Ignore le clavier quand le tiroir est fermé pour ne pas perturber la page. | EN: Ignores keyboard events when the drawer is closed so the page is not disturbed.
    if (!this.drawerOpen()) {
      // FR : Sortie anticipée sans traitement. | EN: Early exit without processing.
      return;
    }
    // FR : Échap referme le tiroir et rend le focus au bouton hamburger. | EN: Escape closes the drawer and returns focus to the hamburger button.
    if (event.key === 'Escape') {
      // FR : Empêche le comportement navigateur par défaut de la touche. | EN: Prevents the browser default behavior of the key.
      event.preventDefault();
      // FR : Ferme le tiroir avec retour du focus. | EN: Closes the drawer with focus return.
      this.closeDrawer();
      // FR : Arrête le traitement après la fermeture. | EN: Stops processing after closing.
      return;
    }
    // FR : Tab est intercepté pour garder le focus à l'intérieur du tiroir. | EN: Tab is intercepted to keep focus inside the drawer.
    if (event.key === 'Tab') {
      // FR : Applique le piège de focus sur les éléments du tiroir. | EN: Applies the focus trap on the drawer elements.
      this.trapFocus(event);
    }
  }

  // FR : Fait boucler Tab et Maj+Tab entre le premier et le dernier élément focalisable du tiroir. | EN: Loops Tab and Shift+Tab between the first and last focusable element of the drawer.
  private trapFocus(event: KeyboardEvent): void {
    // FR : Récupère l'élément panneau du tiroir s'il est rendu. | EN: Gets the drawer panel element if it is rendered.
    const drawer = this.drawer()?.nativeElement;
    // FR : Sans panneau rendu, rien à piéger. | EN: Without a rendered panel, nothing to trap.
    if (!drawer) {
      // FR : Sortie anticipée. | EN: Early exit.
      return;
    }
    // FR : Liste les éléments focalisables du panneau dans l'ordre du DOM. | EN: Lists the focusable elements of the panel in DOM order.
    const focusable = Array.from(drawer.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
    // FR : Récupère le premier et le dernier élément focalisable. | EN: Gets the first and last focusable elements.
    const first = focusable[0];
    // FR : Récupère le dernier élément focalisable. | EN: Gets the last focusable element.
    const last = focusable[focusable.length - 1];
    // FR : Sans éléments focalisables, le piège est inutile. | EN: Without focusable elements, the trap is unnecessary.
    if (!first || !last) {
      // FR : Sortie anticipée. | EN: Early exit.
      return;
    }
    // FR : Lit l'élément actuellement focalisé. | EN: Reads the currently focused element.
    const active = document.activeElement;
    // FR : Maj+Tab depuis le premier élément (ou hors du tiroir) revient au dernier. | EN: Shift+Tab from the first element (or outside the drawer) goes to the last one.
    if (event.shiftKey && (active === first || !drawer.contains(active))) {
      // FR : Empêche la sortie du focus par le début. | EN: Prevents focus from leaving through the start.
      event.preventDefault();
      // FR : Place le focus sur le dernier élément. | EN: Moves focus to the last element.
      last.focus();
      // FR : Fin du traitement du piège. | EN: End of the trap processing.
      return;
    }
    // FR : Tab depuis le dernier élément (ou hors du tiroir) revient au premier. | EN: Tab from the last element (or outside the drawer) goes to the first one.
    if (!event.shiftKey && (active === last || !drawer.contains(active))) {
      // FR : Empêche la sortie du focus par la fin. | EN: Prevents focus from leaving through the end.
      event.preventDefault();
      // FR : Place le focus sur le premier élément. | EN: Moves focus to the first element.
      first.focus();
    }
  }
} // FR : Fin de la classe DashboardLayout. | EN: End of the DashboardLayout class.
