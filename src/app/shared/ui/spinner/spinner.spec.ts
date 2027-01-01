// FR : Importe les utilitaires de test Angular. | EN: Imports Angular testing utilities.
import { ComponentFixture, TestBed } from '@angular/core/testing';
// FR : Importe le composant Spinner à tester. | EN: Imports the Spinner component under test.
import { Spinner } from './spinner';

// FR : Groupe de tests du composant Spinner. | EN: Test suite for the Spinner component.
describe('Spinner', () => {
  // FR : Référence au composant créé pour chaque test. | EN: Reference to the component created for each test.
  let component: Spinner;
  // FR : Référence à l'enveloppe de test du composant. | EN: Reference to the component test fixture.
  let fixture: ComponentFixture<Spinner>;

  // FR : Prépare un composant neuf avant chaque test. | EN: Prepares a fresh component before each test.
  beforeEach(async () => {
    // FR : Configure le module de test avec le composant standalone. | EN: Configures the testing module with the standalone component.
    await TestBed.configureTestingModule({
      // FR : Déclare le composant Spinner. | EN: Declares the Spinner component.
      imports: [Spinner],
    }).compileComponents(); // FR : Compile le template du composant. | EN: Compiles the component template.
    // FR : Crée une instance du composant. | EN: Creates an instance of the component.
    fixture = TestBed.createComponent(Spinner);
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

  // FR : Vérifie le rôle accessible et le libellé par défaut. | EN: Checks the accessible role and default label.
  it('should expose a status role with the default label', () => {
    // FR : Cherche l'élément portant le rôle status. | EN: Finds the element carrying the status role.
    const status = fixture.nativeElement.querySelector('[role="status"]') as HTMLElement;
    // FR : Le rôle status doit être présent pour annoncer le chargement. | EN: The status role must be present to announce loading.
    expect(status).toBeTruthy();
    // FR : Le libellé par défaut doit être lisible par les lecteurs d'écran. | EN: The default label must be readable by screen readers.
    expect(status.textContent).toContain('Chargement…');
  });

  // FR : Vérifie qu'un libellé personnalisé et une taille sont appliqués. | EN: Checks that a custom label and size are applied.
  it('should apply a custom label and size', async () => {
    // FR : Remplace le libellé par défaut. | EN: Replaces the default label.
    fixture.componentRef.setInput('label', 'Envoi en cours…');
    // FR : Choisit la petite taille du spinner. | EN: Chooses the small spinner size.
    fixture.componentRef.setInput('size', 'sm');
    // FR : Attend la mise à jour du rendu. | EN: Waits for the render update.
    await fixture.whenStable();
    // FR : Récupère l'élément porteur du rôle status. | EN: Gets the element carrying the status role.
    const status = fixture.nativeElement.querySelector('[role="status"]') as HTMLElement;
    // FR : Le nouveau libellé doit remplacer l'ancien. | EN: The new label must replace the old one.
    expect(status.textContent).toContain('Envoi en cours…');
    // FR : Récupère le cercle décoratif animé. | EN: Gets the decorative animated ring.
    const ring = fixture.nativeElement.querySelector('span[aria-hidden="true"]') as HTMLElement;
    // FR : La classe de petite taille doit être appliquée. | EN: The small size class must be applied.
    expect(ring.classList.contains('size-4')).toBe(true);
  });
});
