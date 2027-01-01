// FR : Importe OnPush et Component pour créer une page de test vide. | EN: Imports OnPush and Component to create an empty test page.
import { ChangeDetectionStrategy, Component } from '@angular/core';
// FR : Importe les utilitaires de test Angular. | EN: Imports Angular testing utilities.
import { ComponentFixture, TestBed } from '@angular/core/testing';
// FR : Importe le routeur et le fournisseur de routes pour les liens et la navigation. | EN: Imports the router and route provider for links and navigation.
import { provideRouter, Router } from '@angular/router';
// FR : Importe vi pour espionner la navigation de déconnexion. | EN: Imports vi to spy on the logout navigation.
import { vi } from 'vitest';
// FR : Importe le layout du tableau de bord à tester. | EN: Imports the dashboard layout under test.
import { DashboardLayout } from './dashboard-layout';

// FR : Page vide autonome utilisée comme cible des routes de test. | EN: Standalone empty page used as the target of test routes.
@Component({
  // FR : Aucun composant importé pour cette page vide. | EN: No component imported for this empty page.
  imports: [],
  // FR : Template vide, seul le routage importe ici. | EN: Empty template, only routing matters here.
  template: '',
  // FR : Active OnPush pour rester cohérent avec l'application. | EN: Enables OnPush to stay consistent with the application.
  changeDetection: ChangeDetectionStrategy.OnPush,
}) // FR : Fin de la configuration de la page vide. | EN: End of the empty page configuration.
class BlankPage {} // FR : Classe sans membre, uniquement utilisée comme destination de route. | EN: Class without members, only used as a route destination.

// FR : Groupe de tests du layout du tableau de bord. | EN: Test suite for the dashboard layout.
describe('DashboardLayout', () => {
  // FR : Référence au composant créé pour chaque test. | EN: Reference to the component created for each test.
  let component: DashboardLayout;
  // FR : Référence à l'enveloppe de test du composant. | EN: Reference to the component test fixture.
  let fixture: ComponentFixture<DashboardLayout>;
  // FR : Référence au bouton hamburger de la topbar. | EN: Reference to the top bar hamburger button.
  let drawerButton: HTMLButtonElement;
  // FR : Référence au routeur de test. | EN: Reference to the test router.
  let router: Router;

  // FR : Prépare un layout neuf avec des routes de test avant chaque test. | EN: Prepares a fresh layout with test routes before each test.
  beforeEach(async () => {
    // FR : Configure le module de test avec le layout et un routeur minimal. | EN: Configures the testing module with the layout and a minimal router.
    await TestBed.configureTestingModule({
      // FR : Déclare le composant standalone à tester. | EN: Declares the standalone component under test.
      imports: [DashboardLayout],
      // FR : Fournit des routes vides pour overview, profile, settings et la racine. | EN: Provides empty routes for overview, profile, settings and the root.
      providers: [
        provideRouter([
          // FR : Route racine utilisée par la déconnexion. | EN: Root route used by logout.
          { path: '', component: BlankPage },
          // FR : Route de la vue d'ensemble. | EN: Overview route.
          { path: 'overview', component: BlankPage },
          // FR : Route du profil. | EN: Profile route.
          { path: 'profile', component: BlankPage },
          // FR : Route des paramètres. | EN: Settings route.
          { path: 'settings', component: BlankPage },
        ]),
      ],
    }).compileComponents(); // FR : Compile le template du layout. | EN: Compiles the layout template.
    // FR : Crée une instance du layout. | EN: Creates an instance of the layout.
    fixture = TestBed.createComponent(DashboardLayout);
    // FR : Récupère la classe TypeScript du composant. | EN: Gets the TypeScript class of the component.
    component = fixture.componentInstance;
    // FR : Récupère le routeur injecté par TestBed. | EN: Gets the router injected by TestBed.
    router = TestBed.inject(Router);
    // FR : Attend le rendu initial en mode zoneless. | EN: Waits for the initial render in zoneless mode.
    await fixture.whenStable();
    // FR : Récupère le bouton hamburger par son attribut aria-controls. | EN: Gets the hamburger button through its aria-controls attribute.
    drawerButton = fixture.nativeElement.querySelector('button[aria-controls="dashboard-drawer"]') as HTMLButtonElement;
  });

  // FR : Vérifie que le composant peut être instancié. | EN: Checks that the component can be instantiated.
  it('should create', () => {
    // FR : Le composant doit exister. | EN: The component must exist.
    expect(component).toBeTruthy();
  });

  // FR : Vérifie les repères principaux, la navigation desktop et la carte utilisateur. | EN: Checks the main landmarks, desktop navigation and user card.
  it('should render the skip link, sidebar navigation and demo user', () => {
    // FR : Récupère l'élément racine du layout. | EN: Gets the root element of the layout.
    const element = fixture.nativeElement as HTMLElement;
    // FR : Le lien d'évitement doit pointer vers le contenu. | EN: The skip link must point to the content.
    expect(element.querySelector('a[href="#contenu"]')).toBeTruthy();
    // FR : La zone principale doit porter l'identifiant contenu. | EN: The main area must carry the contenu identifier.
    expect(element.querySelector('main#contenu')).toBeTruthy();
    // FR : Le router-outlet doit afficher les pages enfants. | EN: The router outlet must render child pages.
    expect(element.querySelector('router-outlet')).toBeTruthy();
    // FR : La sidebar desktop doit contenir les trois liens de navigation. | EN: The desktop sidebar must contain the three navigation links.
    const sidebarLinks = element.querySelectorAll('aside nav a');
    // FR : Les trois destinations doivent être présentes. | EN: The three destinations must be present.
    expect(sidebarLinks.length).toBe(3);
    // FR : Le nom de l'utilisatrice de démonstration doit être affiché. | EN: The demo user name must be displayed.
    expect(element.textContent).toContain('Camille Martin');
    // FR : Le badge de rôle doit être affiché. | EN: The role badge must be displayed.
    expect(element.textContent).toContain('Apprenante démo');
    // FR : Le layout ne porte aucun h1, réservé à la page enfant. | EN: The layout carries no h1, reserved for the child page.
    expect(element.querySelectorAll('h1').length).toBe(0);
  });

  // FR : Vérifie l'ouverture du tiroir, aria-expanded et le focus sur le bouton de fermeture. | EN: Checks drawer opening, aria-expanded and focus on the close button.
  it('should open the mobile drawer and focus its close button', async () => {
    // FR : Le tiroir est fermé au départ. | EN: The drawer is closed at the start.
    expect(drawerButton.getAttribute('aria-expanded')).toBe('false');
    // FR : Le conteneur du tiroir est présent mais vide. | EN: The drawer container is present but empty.
    expect(fixture.nativeElement.querySelector('#dashboard-drawer aside[role="dialog"]')).toBeNull();
    // FR : Ouvre le tiroir en cliquant sur le hamburger. | EN: Opens the drawer by clicking the hamburger.
    drawerButton.click();
    // FR : Attend le rendu du tiroir et le focus différé. | EN: Waits for the drawer render and deferred focus.
    await fixture.whenStable();
    // FR : aria-expanded passe à true. | EN: aria-expanded switches to true.
    expect(drawerButton.getAttribute('aria-expanded')).toBe('true');
    // FR : Le dialogue modal doit être présent. | EN: The modal dialog must be present.
    const dialog = fixture.nativeElement.querySelector('#dashboard-drawer aside[role="dialog"]') as HTMLElement | null;
    // FR : Le dialogue porte aria-modal. | EN: The dialog carries aria-modal.
    expect(dialog?.getAttribute('aria-modal')).toBe('true');
    // FR : Le focus est placé sur le bouton de fermeture du tiroir. | EN: Focus is placed on the drawer close button.
    const closeButton = dialog?.querySelector('button[aria-label="Fermer le menu"]') as HTMLButtonElement;
    // FR : Le focus actif doit être ce bouton de fermeture. | EN: The active focus must be this close button.
    expect(document.activeElement).toBe(closeButton);
  });

  // FR : Vérifie qu'Échap ferme le tiroir et rend le focus au hamburger. | EN: Checks that Escape closes the drawer and returns focus to the hamburger.
  it('should close the drawer on Escape and return focus to the hamburger', async () => {
    // FR : Ouvre d'abord le tiroir mobile. | EN: First opens the mobile drawer.
    drawerButton.click();
    // FR : Attend le rendu du tiroir. | EN: Waits for the drawer render.
    await fixture.whenStable();
    // FR : Simule la touche Échap au niveau du document. | EN: Simulates the Escape key at document level.
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    // FR : Attend la fermeture et le retour du focus. | EN: Waits for closing and focus return.
    await fixture.whenStable();
    // FR : Le tiroir doit être retiré du DOM. | EN: The drawer must be removed from the DOM.
    expect(fixture.nativeElement.querySelector('#dashboard-drawer aside[role="dialog"]')).toBeNull();
    // FR : aria-expanded revient à false. | EN: aria-expanded returns to false.
    expect(drawerButton.getAttribute('aria-expanded')).toBe('false');
    // FR : Le focus revient au bouton hamburger. | EN: Focus returns to the hamburger button.
    expect(document.activeElement).toBe(drawerButton);
  });

  // FR : Vérifie que le clic sur l'overlay referme le tiroir et rend le focus. | EN: Checks that clicking the overlay closes the drawer and returns focus.
  it('should close the drawer when the overlay is clicked', async () => {
    // FR : Ouvre d'abord le tiroir mobile. | EN: First opens the mobile drawer.
    drawerButton.click();
    // FR : Attend le rendu du tiroir. | EN: Waits for the drawer render.
    await fixture.whenStable();
    // FR : Récupère l'overlay décoratif. | EN: Gets the decorative overlay.
    const overlay = fixture.nativeElement.querySelector('#dashboard-drawer button[aria-hidden="true"]') as HTMLButtonElement;
    // FR : Clique sur l'overlay comme un clic extérieur. | EN: Clicks the overlay like an outside click.
    overlay.click();
    // FR : Attend la fermeture du tiroir. | EN: Waits for the drawer to close.
    await fixture.whenStable();
    // FR : Le dialogue ne doit plus être rendu. | EN: The dialog must no longer be rendered.
    expect(fixture.nativeElement.querySelector('#dashboard-drawer aside[role="dialog"]')).toBeNull();
    // FR : Le focus est rendu au bouton hamburger. | EN: Focus is returned to the hamburger button.
    expect(document.activeElement).toBe(drawerButton);
  });

  // FR : Vérifie que Tab et Maj+Tab bouclent à l'intérieur du tiroir. | EN: Checks that Tab and Shift+Tab wrap inside the drawer.
  it('should trap Tab focus inside the mobile drawer', async () => {
    // FR : Ouvre d'abord le tiroir mobile. | EN: First opens the mobile drawer.
    drawerButton.click();
    // FR : Attend le rendu du tiroir. | EN: Waits for the drawer render.
    await fixture.whenStable();
    // FR : Récupère les éléments focalisables du dialogue. | EN: Gets the focusable elements of the dialog.
    const dialog = fixture.nativeElement.querySelector('#dashboard-drawer aside[role="dialog"]') as HTMLElement;
    // FR : Liste les liens et boutons focalisables dans l'ordre du DOM. | EN: Lists the focusable links and buttons in DOM order.
    const focusable = Array.from(dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'));
    // FR : Récupère le premier et le dernier élément focalisable. | EN: Gets the first and last focusable elements.
    const first = focusable[0];
    // FR : Récupère le dernier élément focalisable. | EN: Gets the last focusable element.
    const last = focusable[focusable.length - 1];
    // FR : Place le focus sur le dernier élément. | EN: Places focus on the last element.
    last.focus();
    // FR : Simule Tab sur le dernier élément. | EN: Simulates Tab on the last element.
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', bubbles: true }));
    // FR : Le focus doit boucler vers le premier élément. | EN: Focus must wrap to the first element.
    expect(document.activeElement).toBe(first);
    // FR : Simule Maj+Tab sur le premier élément. | EN: Simulates Shift+Tab on the first element.
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true }));
    // FR : Le focus doit boucler vers le dernier élément. | EN: Focus must wrap to the last element.
    expect(document.activeElement).toBe(last);
  });

  // FR : Vérifie que le lien de la route active porte aria-current et les classes actives. | EN: Checks that the active route link carries aria-current and active classes.
  it('should mark the active navigation link with aria-current', async () => {
    // FR : Navigue vers la route de la vue d'ensemble. | EN: Navigates to the overview route.
    await router.navigateByUrl('/overview');
    // FR : Attend la mise à jour des liens actifs. | EN: Waits for active links to update.
    await fixture.whenStable();
    // FR : Récupère le lien de la vue d'ensemble dans la sidebar. | EN: Gets the overview link in the sidebar.
    const activeLink = fixture.nativeElement.querySelector('aside nav a[href="/overview"]') as HTMLElement;
    // FR : Le lien actif porte aria-current page. | EN: The active link carries aria-current page.
    expect(activeLink.getAttribute('aria-current')).toBe('page');
    // FR : Le lien actif applique les classes de marque. | EN: The active link applies brand classes.
    expect(activeLink.classList.contains('bg-brand-50')).toBe(true);
    // FR : Le lien inactif ne porte pas aria-current. | EN: The inactive link does not carry aria-current.
    expect((fixture.nativeElement.querySelector('aside nav a[href="/profile"]') as HTMLElement).getAttribute('aria-current')).toBeNull();
  });

  // FR : Vérifie que la déconnexion demande la navigation vers l'accueil. | EN: Checks that logout requests navigation to the home page.
  it('should navigate to the home page on logout', async () => {
    // FR : Espionne la navigation du routeur. | EN: Spies on router navigation.
    const navigateSpy = vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);
    // FR : Récupère le bouton de déconnexion de la sidebar desktop. | EN: Gets the logout button of the desktop sidebar.
    const logoutButton = fixture.nativeElement.querySelector('aside button') as HTMLButtonElement;
    // FR : Clique sur le bouton de déconnexion. | EN: Clicks the logout button.
    logoutButton.click();
    // FR : Attend la propagation de l'événement. | EN: Waits for event propagation.
    await fixture.whenStable();
    // FR : La navigation vers l'accueil doit être demandée. | EN: Navigation to the home page must be requested.
    expect(navigateSpy).toHaveBeenCalledWith('/');
  });
});
