// FR : Importe les utilitaires de test Angular. | EN: Imports Angular testing utilities.
import { ComponentFixture, TestBed } from '@angular/core/testing';
// FR : Importe le fournisseur de routeur pour les liens RouterLink. | EN: Imports the router provider for RouterLink links.
import { provideRouter } from '@angular/router';
// FR : Importe la page d'accueil à tester. | EN: Imports the home page under test.
import { Home } from './home';

// FR : Groupe de tests de la landing page Home. | EN: Test suite for the Home landing page.
describe('Home', () => {
  // FR : Référence à l'enveloppe de test de la page. | EN: Reference to the page test fixture.
  let fixture: ComponentFixture<Home>;

  // FR : Prépare une page d'accueil neuve avec un routeur vide avant chaque test. | EN: Prepares a fresh home page with an empty router before each test.
  beforeEach(async () => {
    // FR : Configure le module de test avec la page et le routeur. | EN: Configures the testing module with the page and the router.
    await TestBed.configureTestingModule({
      // FR : Déclare la page standalone à tester. | EN: Declares the standalone page under test.
      imports: [Home],
      // FR : Fournit un routeur minimal pour les directives RouterLink. | EN: Provides a minimal router for RouterLink directives.
      providers: [provideRouter([])],
    }).compileComponents(); // FR : Compile le template de la page. | EN: Compiles the page template.
    // FR : Crée une instance de la page d'accueil. | EN: Creates an instance of the home page.
    fixture = TestBed.createComponent(Home);
    // FR : Attend le rendu initial en mode zoneless. | EN: Waits for the initial render in zoneless mode.
    await fixture.whenStable();
  });

  // FR : Vérifie que la page peut être créée. | EN: Checks that the page can be created.
  it('should create', () => {
    // FR : Le composant doit exister. | EN: The component must exist.
    expect(fixture.componentInstance).toBeTruthy();
  });

  // FR : Vérifie la présence d'un seul titre h1 portant la promesse. | EN: Checks for a single h1 heading carrying the promise.
  it('should render a single h1 with the promise', () => {
    // FR : Récupère tous les titres h1 de la page. | EN: Gets all h1 headings on the page.
    const headings = fixture.nativeElement.querySelectorAll('h1') as NodeListOf<HTMLHeadingElement>;
    // FR : La page doit contenir exactement un h1. | EN: The page must contain exactly one h1.
    expect(headings).toHaveLength(1);
    // FR : Le titre doit contenir la phrase de promesse. | EN: The heading must contain the promise sentence.
    expect(headings[0].textContent).toContain('Apprenez Angular 22 en construisant une vraie application');
  });

  // FR : Vérifie que les ancres de navigation pointent vers des sections existantes. | EN: Checks that navigation anchors point to existing sections.
  it('should expose the fonctionnalites, parcours and faq sections', () => {
    // FR : Récupère l'élément racine de la page. | EN: Gets the root element of the page.
    const element = fixture.nativeElement as HTMLElement;
    // FR : La section des fonctionnalités doit exister. | EN: The features section must exist.
    expect(element.querySelector('#fonctionnalites')).toBeTruthy();
    // FR : La section du parcours doit exister. | EN: The learning path section must exist.
    expect(element.querySelector('#parcours')).toBeTruthy();
    // FR : La section FAQ doit exister. | EN: The FAQ section must exist.
    expect(element.querySelector('#faq')).toBeTruthy();
  });

  // FR : Vérifie que les appels à l'action pointent vers les routes attendues. | EN: Checks that calls to action point to the expected routes.
  it('should link calls to action to the auth routes and path anchor', () => {
    // FR : Récupère l'élément racine de la page. | EN: Gets the root element of the page.
    const element = fixture.nativeElement as HTMLElement;
    // FR : Un lien doit mener à l'inscription temporaire. | EN: A link must lead to the temporary sign-up page.
    expect(element.querySelector('a[href="/auth/register"]')).toBeTruthy();
    // FR : Un lien doit mener à la connexion temporaire. | EN: A link must lead to the temporary login page.
    expect(element.querySelector('a[href="/auth/login"]')).toBeTruthy();
    // FR : Un lien secondaire doit pointer vers l'ancre du parcours. | EN: A secondary link must point to the learning path anchor.
    expect(element.querySelector('a[href$="#parcours"]')).toBeTruthy();
  });

  // FR : Vérifie que les huit phases du parcours sont affichées. | EN: Checks that all eight learning path phases are displayed.
  it('should render the eight roadmap phases', () => {
    // FR : Récupère les cartes de phases dans la section parcours. | EN: Gets the phase cards in the learning path section.
    const phases = fixture.nativeElement.querySelectorAll('#parcours ol > li');
    // FR : Le parcours doit contenir huit phases. | EN: The learning path must contain eight phases.
    expect(phases).toHaveLength(8);
  });
});
