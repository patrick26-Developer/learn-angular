// FR : Importe les utilitaires de test Angular. | EN: Imports Angular testing utilities.
import { TestBed } from '@angular/core/testing';
// FR : Importe le fournisseur de routeur pour tester le composant racine. | EN: Imports the router provider to test the root component.
import { provideRouter } from '@angular/router';
// FR : Importe le composant à tester. | EN: Imports the component under test.
import { App } from './app';

// FR : Groupe de tests du composant racine. | EN: Test suite for the root component.
describe('App', () => {
  // FR : Prépare un module de test neuf avant chaque test. | EN: Prepares a fresh testing module before each test.
  beforeEach(async () => {
    // FR : Configure le module de test avec App et un routeur vide. | EN: Configures the testing module with App and an empty router.
    await TestBed.configureTestingModule({
      // FR : Déclare le composant standalone à tester. | EN: Declares the standalone component under test.
      imports: [App],
      // FR : Fournit les directives du routeur nécessaires à RouterOutlet. | EN: Provides the router directives required by RouterOutlet.
      providers: [provideRouter([])],
    }).compileComponents(); // FR : Compile les templates du composant. | EN: Compiles the component templates.
  });

  // FR : Vérifie que le composant racine peut être créé. | EN: Checks that the root component can be created.
  it('should create the app', () => {
    // FR : Instancie le composant dans le contexte de test. | EN: Instantiates the component in the test context.
    const fixture = TestBed.createComponent(App);
    // FR : Récupère l'instance TypeScript du composant. | EN: Gets the TypeScript component instance.
    const app = fixture.componentInstance;
    // FR : Attend que le composant soit créé. | EN: Expects the component to exist.
    expect(app).toBeTruthy();
  });

  // FR : Vérifie que le template affiche bien le routeur. | EN: Checks that the template actually renders the router outlet.
  it('should render the router outlet', async () => {
    // FR : Crée le composant et déclenche son premier rendu. | EN: Creates the component and triggers its first render.
    const fixture = TestBed.createComponent(App);
    // FR : Attend la stabilisation de l'application zoneless. | EN: Waits for the zoneless application to stabilize.
    await fixture.whenStable();
    // FR : Cherche l'élément router-outlet dans le DOM. | EN: Looks for the router-outlet element in the DOM.
    const outlet = fixture.nativeElement.querySelector('router-outlet');
    // FR : Le routeur doit être présent pour afficher les pages. | EN: The router must be present to render pages.
    expect(outlet).toBeTruthy();
    // FR : Le placeholder Angular ne doit plus apparaître. | EN: The Angular placeholder must no longer appear.
    expect(fixture.nativeElement.textContent?.trim()).toBe('');
  });
});
