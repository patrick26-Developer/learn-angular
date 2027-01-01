// FR : Importe les utilitaires de test Angular. | EN: Imports Angular testing utilities.
import { ComponentFixture, TestBed } from '@angular/core/testing';
// FR : Importe le fournisseur de routeur pour les liens RouterLink. | EN: Imports the router provider for RouterLink links.
import { provideRouter } from '@angular/router';
// FR : Importe la page provisoire à tester. | EN: Imports the temporary page under test.
import { ComingSoon } from './coming-soon';

// FR : Groupe de tests de la page provisoire ComingSoon. | EN: Test suite for the ComingSoon temporary page.
describe('ComingSoon', () => {
  // FR : Référence à l'enveloppe de test de la page. | EN: Reference to the page test fixture.
  let fixture: ComponentFixture<ComingSoon>;

  // FR : Prépare une page neuve avec ses entrées et un routeur vide avant chaque test. | EN: Prepares a fresh page with its inputs and an empty router before each test.
  beforeEach(async () => {
    // FR : Configure le module de test avec la page et le routeur. | EN: Configures the testing module with the page and the router.
    await TestBed.configureTestingModule({
      // FR : Déclare le composant standalone à tester. | EN: Declares the standalone component under test.
      imports: [ComingSoon],
      // FR : Fournit un routeur minimal pour les directives RouterLink. | EN: Provides a minimal router for RouterLink directives.
      providers: [provideRouter([])],
    }).compileComponents(); // FR : Compile le template de la page. | EN: Compiles the page template.
    // FR : Crée une instance de la page provisoire. | EN: Creates an instance of the temporary page.
    fixture = TestBed.createComponent(ComingSoon);
    // FR : Simule la donnée de route pageTitle. | EN: Simulates the pageTitle route data.
    fixture.componentRef.setInput('pageTitle', 'Connexion');
    // FR : Simule la donnée de route phase. | EN: Simulates the phase route data.
    fixture.componentRef.setInput('phase', 'Phase 3');
    // FR : Attend le rendu initial en mode zoneless. | EN: Waits for the initial render in zoneless mode.
    await fixture.whenStable();
  });

  // FR : Vérifie que la page affiche le titre et la phase fournis par la route. | EN: Checks that the page displays the title and phase provided by the route.
  it('should render the title and phase from route data', () => {
    // FR : Récupère l'élément racine de la page. | EN: Gets the root element of the page.
    const element = fixture.nativeElement as HTMLElement;
    // FR : Le titre h1 doit reprendre le pageTitle reçu. | EN: The h1 heading must use the received pageTitle.
    expect(element.querySelector('h1')?.textContent).toContain('Connexion');
    // FR : Le badge doit mentionner la phase reçue. | EN: The badge must mention the received phase.
    expect(element.textContent).toContain('Phase 3');
  });

  // FR : Vérifie la présence d'un lien de retour vers l'accueil. | EN: Checks for a return link to the home page.
  it('should provide a link back to the home page', () => {
    // FR : Récupère l'élément racine de la page. | EN: Gets the root element of the page.
    const element = fixture.nativeElement as HTMLElement;
    // FR : Un lien doit pointer vers la racine du site. | EN: A link must point to the site root.
    expect(element.querySelector('a[href="/"]')).toBeTruthy();
  });
});
