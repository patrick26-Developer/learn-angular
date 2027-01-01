// FR : Importe OnPush et Component pour créer un composant hôte de test. | EN: Imports OnPush and Component to create a test host component.
import { ChangeDetectionStrategy, Component } from '@angular/core';
// FR : Importe les utilitaires de test Angular. | EN: Imports Angular testing utilities.
import { ComponentFixture, TestBed } from '@angular/core/testing';
// FR : Importe le composant Card à tester. | EN: Imports the Card component under test.
import { Card } from './card';

// FR : Composant hôte qui projette un titre, une action et un contenu dans Card. | EN: Host component projecting a title, an action and content into Card.
@Component({
  // FR : Directives importées par cet hôte de test. | EN: Directives imported by this test host.
  imports: [Card],
  // FR : Template de test utilisant les trois slots de la carte. | EN: Test template using the three card slots.
  template: `
    <!-- FR : Carte avec titre, action et paragraphe projetés. | EN: Card with projected title, action and paragraph. -->
    <app-card>
      <!-- FR : Titre réel de niveau 2 attendu par la spécification. | EN: Real level-2 heading expected by the specification. -->
      <h2 cardTitle>Résumé</h2>
      <!-- FR : Action projetée dans l'en-tête de la carte. | EN: Action projected into the card header. -->
      <button cardActions type="button">Modifier</button>
      <!-- FR : Contenu libre projeté dans le corps de la carte. | EN: Free content projected into the card body. -->
      <p>Contenu de la carte</p>
    </app-card>
  `,
  // FR : Active OnPush pour rester cohérent avec l'application. | EN: Enables OnPush to stay consistent with the application.
  changeDetection: ChangeDetectionStrategy.OnPush,
}) // FR : Fin de la configuration de l'hôte. | EN: End of the host configuration.
class CardHost {} // FR : Aucun membre nécessaire pour ce test de projection. | EN: No members needed for this projection test.

// FR : Groupe de tests du composant Card. | EN: Test suite for the Card component.
describe('Card', () => {
  // FR : Référence à l'enveloppe de test de l'hôte. | EN: Reference to the host test fixture.
  let fixture: ComponentFixture<CardHost>;

  // FR : Prépare un hôte neuf avant chaque test. | EN: Prepares a fresh host before each test.
  beforeEach(async () => {
    // FR : Configure le module de test avec l'hôte standalone. | EN: Configures the testing module with the standalone host.
    await TestBed.configureTestingModule({
      // FR : Déclare le composant hôte qui importe Card. | EN: Declares the host component that imports Card.
      imports: [CardHost],
    }).compileComponents(); // FR : Compile le template de l'hôte. | EN: Compiles the host template.
    // FR : Crée une instance de l'hôte. | EN: Creates an instance of the host.
    fixture = TestBed.createComponent(CardHost);
    // FR : Attend le rendu initial en mode zoneless. | EN: Waits for the initial render in zoneless mode.
    await fixture.whenStable();
  });

  // FR : Vérifie que le titre projeté reste un vrai heading HTML. | EN: Checks that the projected title remains a real HTML heading.
  it('should project a title as a real heading', () => {
    // FR : Cherche le titre h2 projeté dans la carte. | EN: Looks for the projected h2 heading inside the card.
    const heading = fixture.nativeElement.querySelector('app-card h2') as HTMLElement | null;
    // FR : Le titre doit exister dans le DOM. | EN: The heading must exist in the DOM.
    expect(heading).toBeTruthy();
    // FR : Le texte du titre doit être conservé. | EN: The heading text must be preserved.
    expect(heading?.textContent).toContain('Résumé');
  });

  // FR : Vérifie la projection des actions et du contenu libre. | EN: Checks the projection of actions and free content.
  it('should project actions and free content', () => {
    // FR : Récupère l'élément racine de l'hôte. | EN: Gets the root element of the host.
    const element = fixture.nativeElement as HTMLElement;
    // FR : Le bouton d'action doit être projeté dans la carte. | EN: The action button must be projected into the card.
    expect(element.querySelector('app-card button')).toBeTruthy();
    // FR : Le paragraphe de contenu doit être projeté dans la carte. | EN: The content paragraph must be projected into the card.
    expect(element.querySelector('app-card p')?.textContent).toContain('Contenu de la carte');
  });
});
