// FR : Importe les utilitaires de test Angular. | EN: Imports Angular testing utilities.
import { ComponentFixture, TestBed } from '@angular/core/testing';
// FR : Importe le fournisseur de routeur pour les liens et le router-outlet. | EN: Imports the router provider for links and the router outlet.
import { provideRouter } from '@angular/router';
// FR : Importe le layout d'authentification à tester. | EN: Imports the authentication layout under test.
import { AuthLayout } from './auth-layout';

// FR : Groupe de tests du layout d'authentification. | EN: Test suite for the authentication layout.
describe('AuthLayout', () => {
  // FR : Référence au composant créé pour chaque test. | EN: Reference to the component created for each test.
  let component: AuthLayout;
  // FR : Référence à l'enveloppe de test du composant. | EN: Reference to the component test fixture.
  let fixture: ComponentFixture<AuthLayout>;

  // FR : Prépare un layout neuf avec un routeur vide avant chaque test. | EN: Prepares a fresh layout with an empty router before each test.
  beforeEach(async () => {
    // FR : Configure le module de test avec le layout et le routeur. | EN: Configures the testing module with the layout and the router.
    await TestBed.configureTestingModule({
      // FR : Déclare le composant standalone à tester. | EN: Declares the standalone component under test.
      imports: [AuthLayout],
      // FR : Fournit un routeur minimal pour RouterLink et RouterOutlet. | EN: Provides a minimal router for RouterLink and RouterOutlet.
      providers: [provideRouter([])],
    }).compileComponents(); // FR : Compile le template du layout. | EN: Compiles the layout template.
    // FR : Crée une instance du layout. | EN: Creates an instance of the layout.
    fixture = TestBed.createComponent(AuthLayout);
    // FR : Récupère la classe TypeScript du composant. | EN: Gets the TypeScript class of the component.
    component = fixture.componentInstance;
    // FR : Attend le rendu initial en mode zoneless. | EN: Waits for the initial render in zoneless mode.
    await fixture.whenStable();
  });

  // FR : Vérifie que le composant peut être instancié. | EN: Checks that the component can be instantiated.
  it('should create', () => {
    // FR : Le composant doit exister. | EN: The component must exist.
    expect(component).toBeTruthy();
  });

  // FR : Vérifie les repères principaux : évitement, panneau de marque, zone principale et router-outlet. | EN: Checks the main landmarks: skip link, brand panel, main area and router outlet.
  it('should render the split-screen landmarks', () => {
    // FR : Récupère l'élément racine du layout. | EN: Gets the root element of the layout.
    const element = fixture.nativeElement as HTMLElement;
    // FR : Le lien d'évitement doit pointer vers le contenu principal. | EN: The skip link must point to the main content.
    expect(element.querySelector('a[href="#contenu"]')).toBeTruthy();
    // FR : Le panneau de marque doit être un élément aside. | EN: The brand panel must be an aside element.
    expect(element.querySelector('aside')).toBeTruthy();
    // FR : La zone principale doit porter l'identifiant contenu. | EN: The main area must carry the contenu identifier.
    expect(element.querySelector('main#contenu')).toBeTruthy();
    // FR : Le router-outlet doit afficher les pages enfants. | EN: The router outlet must render child pages.
    expect(element.querySelector('router-outlet')).toBeTruthy();
  });

  // FR : Vérifie que le layout ne contient aucun h1 : il vient toujours de la page enfant. | EN: Checks that the layout contains no h1: it always comes from the child page.
  it('should never render a level-one heading itself', () => {
    // FR : Récupère l'élément racine du layout. | EN: Gets the root element of the layout.
    const element = fixture.nativeElement as HTMLElement;
    // FR : Aucun h1 ne doit être présent dans le layout seul. | EN: No h1 must be present in the layout alone.
    expect(element.querySelectorAll('h1').length).toBe(0);
  });

  // FR : Vérifie l'affichage des trois bénéfices et des liens de retour à l'accueil. | EN: Checks the display of the three benefits and the return home links.
  it('should display the three benefits and return home links', () => {
    // FR : Récupère l'élément racine du layout. | EN: Gets the root element of the layout.
    const element = fixture.nativeElement as HTMLElement;
    // FR : La liste des bénéfices doit contenir trois éléments. | EN: The benefits list must contain three items.
    expect(element.querySelectorAll('aside ul li').length).toBe(3);
    // FR : La liste expose un rôle list explicite pour préserver la sémantique. | EN: The list exposes an explicit list role to preserve semantics.
    expect(element.querySelector('aside ul')?.getAttribute('role')).toBe('list');
    // FR : Quatre liens pointent vers l'accueil : les logos et les retours du panneau desktop et de l'en-tête mobile. | EN: Four links point to home: the logos and return links of the desktop panel and mobile header.
    const homeLinks = element.querySelectorAll('a[href="/"]');
    // FR : Les quatre liens vers l'accueil doivent être présents. | EN: All four home links must be present.
    expect(homeLinks.length).toBe(4);
    // FR : Le panneau desktop contient le lien retour textuel en dernier. | EN: The desktop panel contains the textual return link last.
    const asideLinks = element.querySelectorAll('aside > a');
    // FR : Le dernier lien du panneau doit être le retour à l'accueil. | EN: The last panel link must be the return home link.
    expect(asideLinks[asideLinks.length - 1]?.textContent).toContain("Retour à l'accueil");
  });
});
