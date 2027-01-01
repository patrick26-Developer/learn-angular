// FR : Importe les utilitaires de test Angular. | EN: Imports Angular testing utilities.
import { ComponentFixture, TestBed } from '@angular/core/testing';
// FR : Importe le fournisseur de routeur pour les liens et le router-outlet. | EN: Imports the router provider for links and the router outlet.
import { provideRouter } from '@angular/router';
// FR : Importe le layout public à tester. | EN: Imports the public layout under test.
import { PublicLayout } from './public-layout';

// FR : Groupe de tests du layout public. | EN: Test suite for the public layout.
describe('PublicLayout', () => {
  // FR : Référence au composant créé pour chaque test. | EN: Reference to the component created for each test.
  let component: PublicLayout;
  // FR : Référence à l'enveloppe de test du composant. | EN: Reference to the component test fixture.
  let fixture: ComponentFixture<PublicLayout>;
  // FR : Référence au bouton hamburger dans le DOM de test. | EN: Reference to the hamburger button in the test DOM.
  let menuButton: HTMLButtonElement;

  // FR : Prépare un layout neuf avec un routeur vide avant chaque test. | EN: Prepares a fresh layout with an empty router before each test.
  beforeEach(async () => {
    // FR : Configure le module de test avec le layout et le routeur. | EN: Configures the testing module with the layout and the router.
    await TestBed.configureTestingModule({
      // FR : Déclare le composant standalone à tester. | EN: Declares the standalone component under test.
      imports: [PublicLayout],
      // FR : Fournit un routeur minimal pour RouterLink et RouterOutlet. | EN: Provides a minimal router for RouterLink and RouterOutlet.
      providers: [provideRouter([])],
    }).compileComponents(); // FR : Compile le template du layout. | EN: Compiles the layout template.
    // FR : Crée une instance du layout. | EN: Creates an instance of the layout.
    fixture = TestBed.createComponent(PublicLayout);
    // FR : Récupère la classe TypeScript du composant. | EN: Gets the TypeScript class of the component.
    component = fixture.componentInstance;
    // FR : Attend le rendu initial en mode zoneless. | EN: Waits for the initial render in zoneless mode.
    await fixture.whenStable();
    // FR : Récupère le bouton qui pilote le menu mobile. | EN: Gets the button that controls the mobile menu.
    menuButton = fixture.nativeElement.querySelector('button[aria-controls="mobile-menu"]') as HTMLButtonElement;
  });

  // FR : Vérifie que le composant peut être instancié. | EN: Checks that the component can be instantiated.
  it('should create', () => {
    // FR : Le composant doit exister. | EN: The component must exist.
    expect(component).toBeTruthy();
  });

  // FR : Vérifie les repères principaux : lien d'évitement, header, main et footer. | EN: Checks the main landmarks: skip link, header, main and footer.
  it('should render the skip link and main landmarks', () => {
    // FR : Récupère l'élément racine du layout. | EN: Gets the root element of the layout.
    const element = fixture.nativeElement as HTMLElement;
    // FR : Le lien d'évitement doit pointer vers le contenu principal. | EN: The skip link must point to the main content.
    expect(element.querySelector('a[href="#contenu"]')).toBeTruthy();
    // FR : La balise header doit être présente. | EN: The header tag must be present.
    expect(element.querySelector('header')).toBeTruthy();
    // FR : La balise main doit porter l'identifiant contenu. | EN: The main tag must carry the contenu identifier.
    expect(element.querySelector('main#contenu')).toBeTruthy();
    // FR : Le pied de page doit être présent. | EN: The footer must be present.
    expect(element.querySelector('footer')).toBeTruthy();
    // FR : Le router-outlet doit afficher les pages enfants. | EN: The router outlet must render child pages.
    expect(element.querySelector('router-outlet')).toBeTruthy();
    // FR : Le footer doit proposer un lien vers la galerie du design system. | EN: The footer must offer a link to the design system gallery.
    expect(element.querySelector('footer a[href="/design-system"]')).toBeTruthy();
  });

  // FR : Vérifie l'ouverture et la fermeture du menu mobile avec aria-expanded. | EN: Checks opening and closing the mobile menu with aria-expanded.
  it('should toggle the mobile menu and update aria-expanded', async () => {
    // FR : Le menu est fermé au départ. | EN: The menu is closed at the start.
    expect(menuButton.getAttribute('aria-expanded')).toBe('false');
    // FR : Le panneau mobile n'est pas rendu quand le menu est fermé. | EN: The mobile panel is not rendered when the menu is closed.
    expect(fixture.nativeElement.querySelector('#mobile-menu')).toBeNull();
    // FR : Ouvre le menu en cliquant sur le bouton. | EN: Opens the menu by clicking the button.
    menuButton.click();
    // FR : Attend la mise à jour du rendu. | EN: Waits for the render update.
    await fixture.whenStable();
    // FR : aria-expanded passe à true. | EN: aria-expanded switches to true.
    expect(menuButton.getAttribute('aria-expanded')).toBe('true');
    // FR : Le libellé du bouton devient Fermer le menu. | EN: The button label becomes Fermer le menu.
    expect(menuButton.getAttribute('aria-label')).toBe('Fermer le menu');
    // FR : Le panneau mobile est maintenant présent dans le DOM. | EN: The mobile panel is now present in the DOM.
    expect(fixture.nativeElement.querySelector('#mobile-menu')).toBeTruthy();
    // FR : Referme le menu avec un second clic. | EN: Closes the menu with a second click.
    menuButton.click();
    // FR : Attend la mise à jour du rendu. | EN: Waits for the render update.
    await fixture.whenStable();
    // FR : aria-expanded revient à false. | EN: aria-expanded returns to false.
    expect(menuButton.getAttribute('aria-expanded')).toBe('false');
    // FR : Le panneau mobile est retiré du DOM. | EN: The mobile panel is removed from the DOM.
    expect(fixture.nativeElement.querySelector('#mobile-menu')).toBeNull();
  });

  // FR : Vérifie qu'Échap ferme le menu et rend le focus au bouton. | EN: Checks that Escape closes the menu and returns focus to the button.
  it('should close the mobile menu on Escape and return focus to the toggle', async () => {
    // FR : Ouvre d'abord le menu mobile. | EN: First opens the mobile menu.
    menuButton.click();
    // FR : Attend la mise à jour du rendu. | EN: Waits for the render update.
    await fixture.whenStable();
    // FR : Simule une pression sur la touche Échap au niveau du document. | EN: Simulates pressing the Escape key at document level.
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    // FR : Attend la mise à jour du rendu. | EN: Waits for the render update.
    await fixture.whenStable();
    // FR : Le menu doit être fermé après Échap. | EN: The menu must be closed after Escape.
    expect(menuButton.getAttribute('aria-expanded')).toBe('false');
    // FR : Le panneau mobile ne doit plus être affiché. | EN: The mobile panel must no longer be displayed.
    expect(fixture.nativeElement.querySelector('#mobile-menu')).toBeNull();
    // FR : Le focus doit revenir au bouton hamburger. | EN: Focus must return to the hamburger button.
    expect(document.activeElement).toBe(menuButton);
  });
});
