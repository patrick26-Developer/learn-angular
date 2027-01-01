// FR : Importe OnPush et Component pour créer un composant hôte de test. | EN: Imports OnPush and Component to create a test host component.
import { ChangeDetectionStrategy, Component } from '@angular/core';
// FR : Importe les utilitaires de test Angular. | EN: Imports Angular testing utilities.
import { ComponentFixture, TestBed } from '@angular/core/testing';
// FR : Importe le composant EmptyState à tester. | EN: Imports the EmptyState component under test.
import { EmptyState } from './empty-state';

// FR : Composant hôte qui projette une action dans EmptyState. | EN: Host component projecting an action into EmptyState.
@Component({
  // FR : Directives importées par cet hôte de test. | EN: Directives imported by this test host.
  imports: [EmptyState],
  // FR : Template de test avec titre, description, icône et bouton d'action. | EN: Test template with title, description, icon and action button.
  template: `
    <!-- FR : État vide complet utilisé par le test de projection. | EN: Complete empty state used by the projection test. -->
    <app-empty-state title="Aucune activité" description="Vos actions récentes apparaîtront ici." iconPath="M4 4h16v16H4z">
      <!-- FR : Action projetée par l'appelant. | EN: Action projected by the caller. -->
      <button type="button">Découvrir les modules</button>
    </app-empty-state>
  `,
  // FR : Active OnPush pour rester cohérent avec l'application. | EN: Enables OnPush to stay consistent with the application.
  changeDetection: ChangeDetectionStrategy.OnPush,
}) // FR : Fin de la configuration de l'hôte. | EN: End of the host configuration.
class EmptyStateHost {} // FR : Aucun membre nécessaire pour ce test de projection. | EN: No members needed for this projection test.

// FR : Groupe de tests du composant EmptyState. | EN: Test suite for the EmptyState component.
describe('EmptyState', () => {
  // FR : Référence à l'enveloppe de test de l'hôte. | EN: Reference to the host test fixture.
  let fixture: ComponentFixture<EmptyStateHost>;

  // FR : Prépare un hôte neuf avant chaque test. | EN: Prepares a fresh host before each test.
  beforeEach(async () => {
    // FR : Configure le module de test avec l'hôte standalone. | EN: Configures the testing module with the standalone host.
    await TestBed.configureTestingModule({
      // FR : Déclare le composant hôte qui importe EmptyState. | EN: Declares the host component that imports EmptyState.
      imports: [EmptyStateHost],
    }).compileComponents(); // FR : Compile le template de l'hôte. | EN: Compiles the host template.
    // FR : Crée une instance de l'hôte. | EN: Creates an instance of the host.
    fixture = TestBed.createComponent(EmptyStateHost);
    // FR : Attend le rendu initial en mode zoneless. | EN: Waits for the initial render in zoneless mode.
    await fixture.whenStable();
  });

  // FR : Vérifie le titre, la description et l'icône décorative. | EN: Checks the title, description and decorative icon.
  it('should render the title, description and a decorative icon', () => {
    // FR : Récupère l'élément racine de l'état vide. | EN: Gets the root element of the empty state.
    const element = fixture.nativeElement.querySelector('app-empty-state') as HTMLElement;
    // FR : Le titre doit être affiché. | EN: The title must be displayed.
    expect(element.textContent).toContain('Aucune activité');
    // FR : La description doit être affichée. | EN: The description must be displayed.
    expect(element.textContent).toContain('Vos actions récentes apparaîtront ici.');
    // FR : L'icône décorative doit être présente et masquée aux lecteurs d'écran. | EN: The decorative icon must be present and hidden from screen readers.
    expect(element.querySelector('span[aria-hidden="true"]')).toBeTruthy();
  });

  // FR : Vérifie que l'action projetée est rendue. | EN: Checks that the projected action is rendered.
  it('should project an optional action', () => {
    // FR : Récupère le bouton projeté dans l'état vide. | EN: Gets the button projected into the empty state.
    const button = fixture.nativeElement.querySelector('app-empty-state button') as HTMLButtonElement | null;
    // FR : Le bouton d'action doit exister. | EN: The action button must exist.
    expect(button).toBeTruthy();
    // FR : Son libellé doit être conservé. | EN: Its label must be preserved.
    expect(button?.textContent).toContain('Découvrir les modules');
  });

  // FR : Vérifie qu'une icône est omise quand aucun tracé n'est fourni. | EN: Checks that the icon is omitted when no path is provided.
  it('should omit the icon when no path is provided', async () => {
    // FR : Crée directement le composant pour tester le cas sans icône. | EN: Creates the component directly to test the no-icon case.
    const emptyFixture = TestBed.createComponent(EmptyState);
    // FR : Fournit le titre requis. | EN: Provides the required title.
    emptyFixture.componentRef.setInput('title', 'Rien ici');
    // FR : Attend le rendu. | EN: Waits for the render.
    await emptyFixture.whenStable();
    // FR : Aucune icône décorative ne doit être rendue. | EN: No decorative icon must be rendered.
    expect(emptyFixture.nativeElement.querySelector('span[aria-hidden="true"]')).toBeNull();
  });
});
