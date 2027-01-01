// FR : Importe les utilitaires de test Angular. | EN: Imports Angular testing utilities.
import { ComponentFixture, TestBed } from '@angular/core/testing';
// FR : Importe le composant StatCard à tester. | EN: Imports the StatCard component under test.
import { StatCard } from './stat-card';

// FR : Groupe de tests du composant StatCard. | EN: Test suite for the StatCard component.
describe('StatCard', () => {
  // FR : Référence à l'enveloppe de test de la carte. | EN: Reference to the card test fixture.
  let fixture: ComponentFixture<StatCard>;

  // FR : Prépare une carte statistique neuve avant chaque test. | EN: Prepares a fresh statistic card before each test.
  beforeEach(async () => {
    // FR : Configure le module de test avec le composant standalone. | EN: Configures the testing module with the standalone component.
    await TestBed.configureTestingModule({
      // FR : Déclare le composant StatCard. | EN: Declares the StatCard component.
      imports: [StatCard],
    }).compileComponents(); // FR : Compile le template du composant. | EN: Compiles the component template.
    // FR : Crée une instance du composant. | EN: Creates an instance of the component.
    fixture = TestBed.createComponent(StatCard);
    // FR : Fournit le libellé requis. | EN: Provides the required label.
    fixture.componentRef.setInput('label', 'Leçons terminées');
    // FR : Fournit la valeur requise. | EN: Provides the required value.
    fixture.componentRef.setInput('value', 12);
    // FR : Fournit une précision et une icône décoratives. | EN: Provides a detail and a decorative icon.
    fixture.componentRef.setInput('detail', 'Sur les 7 derniers jours');
    // FR : Fournit le tracé SVG de l'icône. | EN: Provides the SVG path of the icon.
    fixture.componentRef.setInput('iconPath', 'M5 12l5 5L20 7');
    // FR : Attend le rendu initial en mode zoneless. | EN: Waits for the initial render in zoneless mode.
    await fixture.whenStable();
  });

  // FR : Vérifie le rendu sémantique du libellé, de la valeur et de la précision. | EN: Checks the semantic rendering of label, value and detail.
  it('should render label and value in a description list with the detail', () => {
    // FR : Récupère le terme et la définition de la liste de description. | EN: Gets the term and definition of the description list.
    const term = fixture.nativeElement.querySelector('dt') as HTMLElement;
    // FR : Récupère la définition affichant la valeur. | EN: Gets the definition displaying the value.
    const definition = fixture.nativeElement.querySelector('dd') as HTMLElement;
    // FR : Le libellé doit être affiché dans le terme. | EN: The label must be displayed in the term.
    expect(term.textContent).toContain('Leçons terminées');
    // FR : La valeur doit être affichée dans la définition. | EN: The value must be displayed in the definition.
    expect(definition.textContent).toContain('12');
    // FR : La précision doit être affichée sous la valeur. | EN: The detail must be displayed under the value.
    expect((fixture.nativeElement.querySelector('p') as HTMLElement).textContent).toContain('Sur les 7 derniers jours');
  });

  // FR : Vérifie que l'icône décorative est masquée aux lecteurs d'écran. | EN: Checks that the decorative icon is hidden from screen readers.
  it('should render a decorative icon hidden from assistive technologies', () => {
    // FR : Récupère la pastille d'icône marquée aria-hidden. | EN: Gets the icon badge marked aria-hidden.
    const icon = fixture.nativeElement.querySelector('span[aria-hidden="true"]') as HTMLElement;
    // FR : La pastille décorative doit exister. | EN: The decorative badge must exist.
    expect(icon).toBeTruthy();
    // FR : Le tracé SVG de l'icône doit être transmis. | EN: The SVG path of the icon must be forwarded.
    expect(icon.querySelector('path')?.getAttribute('d')).toBe('M5 12l5 5L20 7');
  });

  // FR : Vérifie qu'aucune icône ni précision n'est rendue quand elles sont absentes. | EN: Checks that no icon or detail is rendered when absent.
  it('should omit the icon and detail when they are not provided', async () => {
    // FR : Crée directement le composant pour tester ses valeurs par défaut. | EN: Creates the component directly to test its default values.
    const cardFixture = TestBed.createComponent(StatCard);
    // FR : Fournit le libellé requis. | EN: Provides the required label.
    cardFixture.componentRef.setInput('label', 'Minutes d’apprentissage');
    // FR : Fournit la valeur requise. | EN: Provides the required value.
    cardFixture.componentRef.setInput('value', '320');
    // FR : Attend le rendu. | EN: Waits for the render.
    await cardFixture.whenStable();
    // FR : Aucune icône décorative ne doit être rendue. | EN: No decorative icon must be rendered.
    expect(cardFixture.nativeElement.querySelector('span[aria-hidden="true"]')).toBeNull();
    // FR : Aucune précision ne doit être rendue. | EN: No detail must be rendered.
    expect(cardFixture.nativeElement.querySelector('p')).toBeNull();
  });
});
