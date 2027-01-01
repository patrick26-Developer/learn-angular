// FR : Importe les utilitaires de test Angular. | EN: Imports Angular testing utilities.
import { ComponentFixture, TestBed } from '@angular/core/testing';
// FR : Importe le fournisseur de routeur pour les liens RouterLink. | EN: Imports the router provider for RouterLink links.
import { provideRouter } from '@angular/router';
// FR : Importe la page 404 à tester. | EN: Imports the 404 page under test.
import { NotFound } from './not-found';

// FR : Groupe de tests de la page NotFound. | EN: Test suite for the NotFound page.
describe('NotFound', () => {
  // FR : Référence à l'enveloppe de test de la page. | EN: Reference to the page test fixture.
  let fixture: ComponentFixture<NotFound>;

  // FR : Prépare une page 404 neuve avec un routeur vide avant chaque test. | EN: Prepares a fresh 404 page with an empty router before each test.
  beforeEach(async () => {
    // FR : Configure le module de test avec la page et le routeur. | EN: Configures the testing module with the page and the router.
    await TestBed.configureTestingModule({
      // FR : Déclare la page standalone à tester. | EN: Declares the standalone page under test.
      imports: [NotFound],
      // FR : Fournit un routeur minimal pour les directives RouterLink. | EN: Provides a minimal router for RouterLink directives.
      providers: [provideRouter([])],
    }).compileComponents(); // FR : Compile le template de la page. | EN: Compiles the page template.
    // FR : Crée une instance de la page 404. | EN: Creates an instance of the 404 page.
    fixture = TestBed.createComponent(NotFound);
    // FR : Attend le rendu initial en mode zoneless. | EN: Waits for the initial render in zoneless mode.
    await fixture.whenStable();
  });

  // FR : Vérifie que la page peut être créée. | EN: Checks that the page can be created.
  it('should create', () => {
    // FR : Le composant doit exister. | EN: The component must exist.
    expect(fixture.componentInstance).toBeTruthy();
  });

  // FR : Vérifie le titre unique, le code 404 décoratif et les deux liens de sortie. | EN: Checks the single heading, the decorative 404 code and both exit links.
  it('should render a single h1, a decorative 404 and exit links', () => {
    // FR : Récupère l'élément racine de la page. | EN: Gets the root element of the page.
    const element = fixture.nativeElement as HTMLElement;
    // FR : La page doit contenir exactement un titre h1. | EN: The page must contain exactly one h1 heading.
    const headings = element.querySelectorAll('h1');
    // FR : Un seul h1 doit être présent. | EN: A single h1 must be present.
    expect(headings.length).toBe(1);
    // FR : Le titre reprend le message de la spécification. | EN: The heading uses the specification message.
    expect(headings[0].textContent).toContain("Cette page n'existe pas (ou plus).");
    // FR : Le code 404 visuel est masqué aux lecteurs d'écran. | EN: The visual 404 code is hidden from screen readers.
    expect(element.querySelector('p[aria-hidden="true"]')?.textContent?.trim()).toBe('404');
    // FR : Un lien principal ramène à l'accueil parmi les liens vers la racine (logo et bouton). | EN: A primary link leads back to the home page among the root links (logo and button).
    const homeLinks = Array.from(element.querySelectorAll('a[href="/"]'));
    // FR : Le libellé Retour à l'accueil doit être présent sur l'un des liens. | EN: The Retour à l'accueil label must be present on one of the links.
    expect(homeLinks.some((link) => link.textContent?.includes("Retour à l'accueil"))).toBe(true);
    // FR : Un lien secondaire mène à la connexion. | EN: A secondary link leads to the login page.
    expect(element.querySelector('a[href="/auth/login"]')?.textContent).toContain('Se connecter');
  });

  // FR : Vérifie que la page 404 est autonome, sans header ni footer de layout. | EN: Checks that the 404 page is standalone, without layout header or footer.
  it('should be a standalone page without layout header or footer', () => {
    // FR : Récupère l'élément racine de la page. | EN: Gets the root element of the page.
    const element = fixture.nativeElement as HTMLElement;
    // FR : Aucun header de layout ne doit être présent. | EN: No layout header must be present.
    expect(element.querySelector('header')).toBeNull();
    // FR : Aucun footer de layout ne doit être présent. | EN: No layout footer must be present.
    expect(element.querySelector('footer')).toBeNull();
    // FR : La balise main doit exister pour le repère principal. | EN: The main tag must exist for the main landmark.
    expect(element.querySelector('main')).toBeTruthy();
  });
});
