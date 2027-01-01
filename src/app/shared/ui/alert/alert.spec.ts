// FR : Importe OnPush et Component pour créer un composant hôte de test. | EN: Imports OnPush and Component to create a test host component.
import { ChangeDetectionStrategy, Component } from '@angular/core';
// FR : Importe les utilitaires de test Angular. | EN: Imports Angular testing utilities.
import { ComponentFixture, TestBed } from '@angular/core/testing';
// FR : Importe le composant Alert à tester. | EN: Imports the Alert component under test.
import { Alert } from './alert';

// FR : Composant hôte qui projette un titre et un message dans Alert. | EN: Host component projecting a title and a message into Alert.
@Component({
  // FR : Directives importées par cet hôte de test. | EN: Directives imported by this test host.
  imports: [Alert],
  // FR : Template de test avec une alerte fermable et un compteur de fermetures. | EN: Test template with a dismissible alert and a dismissal counter.
  template: `
    <!-- FR : Alerte de test dont la fermeture est écoutée par l'hôte. | EN: Test alert whose dismissal is listened to by the host. -->
    <app-alert variant="error" title="Erreur" [dismissible]="true" (dismissed)="dismissedCount = dismissedCount + 1">
      <!-- FR : Message projeté dans l'alerte. | EN: Message projected into the alert. -->
      Adresse e-mail ou mot de passe incorrect.
    </app-alert>
  `,
  // FR : Active OnPush pour rester cohérent avec l'application. | EN: Enables OnPush to stay consistent with the application.
  changeDetection: ChangeDetectionStrategy.OnPush,
}) // FR : Fin de la configuration de l'hôte. | EN: End of the host configuration.
class AlertHost {
  // FR : Compteur de fermetures pour vérifier l'événement dismissed. | EN: Dismissal counter to verify the dismissed event.
  dismissedCount = 0;
} // FR : Fin de la classe hôte. | EN: End of the host class.

// FR : Groupe de tests du composant Alert. | EN: Test suite for the Alert component.
describe('Alert', () => {
  // FR : Référence à l'enveloppe de test de l'hôte. | EN: Reference to the host test fixture.
  let fixture: ComponentFixture<AlertHost>;

  // FR : Prépare un hôte neuf avant chaque test. | EN: Prepares a fresh host before each test.
  beforeEach(async () => {
    // FR : Configure le module de test avec l'hôte standalone. | EN: Configures the testing module with the standalone host.
    await TestBed.configureTestingModule({
      // FR : Déclare le composant hôte qui importe Alert. | EN: Declares the host component that imports Alert.
      imports: [AlertHost],
    }).compileComponents(); // FR : Compile le template de l'hôte. | EN: Compiles the host template.
    // FR : Crée une instance de l'hôte. | EN: Creates an instance of the host.
    fixture = TestBed.createComponent(AlertHost);
    // FR : Attend le rendu initial en mode zoneless. | EN: Waits for the initial render in zoneless mode.
    await fixture.whenStable();
  });

  // FR : Vérifie que la variante error utilise le rôle alert. | EN: Checks that the error variant uses the alert role.
  it('should use role alert for errors', () => {
    // FR : Cherche un élément portant le rôle alert dans l'alerte. | EN: Looks for an element carrying the alert role inside the alert.
    const alert = fixture.nativeElement.querySelector('app-alert [role="alert"]') as HTMLElement | null;
    // FR : Le rôle alert doit être présent pour une erreur. | EN: The alert role must be present for an error.
    expect(alert).toBeTruthy();
    // FR : La variante error applique les classes rouges. | EN: The error variant applies the red classes.
    expect(alert?.classList.contains('bg-red-50')).toBe(true);
  });

  // FR : Vérifie que l'alerte affiche le titre et le message projetés. | EN: Checks that the alert displays the projected title and message.
  it('should render its title and projected content', () => {
    // FR : Récupère le texte complet de l'alerte. | EN: Gets the full text of the alert.
    const text = (fixture.nativeElement.querySelector('app-alert') as HTMLElement).textContent ?? '';
    // FR : Le titre doit être présent. | EN: The title must be present.
    expect(text).toContain('Erreur');
    // FR : Le message projeté doit être présent. | EN: The projected message must be present.
    expect(text).toContain('Adresse e-mail ou mot de passe incorrect.');
  });

  // FR : Vérifie que le bouton de fermeture émet l'événement dismissed. | EN: Checks that the close button emits the dismissed event.
  it('should emit dismissed when the close button is clicked', async () => {
    // FR : Récupère le bouton de fermeture par son libellé accessible. | EN: Gets the close button through its accessible label.
    const closeButton = fixture.nativeElement.querySelector('button[aria-label="Fermer l\'alerte"]') as HTMLButtonElement;
    // FR : Le bouton doit être présent car l'alerte est fermable. | EN: The button must be present because the alert is dismissible.
    expect(closeButton).toBeTruthy();
    // FR : Clique sur le bouton de fermeture. | EN: Clicks the close button.
    closeButton.click();
    // FR : Attend la propagation de l'événement et le rafraîchissement. | EN: Waits for event propagation and refresh.
    await fixture.whenStable();
    // FR : L'hôte doit avoir reçu une fermeture. | EN: The host must have received one dismissal.
    expect(fixture.componentInstance.dismissedCount).toBe(1);
  });

  // FR : Vérifie les rôles et classes des autres variantes. | EN: Checks roles and classes of the other variants.
  it('should use role status and matching classes for non-error variants', async () => {
    // FR : Crée directement le composant Alert pour changer ses entrées. | EN: Creates the Alert component directly to change its inputs.
    const alertFixture = TestBed.createComponent(Alert);
    // FR : Choisit la variante succès. | EN: Chooses the success variant.
    alertFixture.componentRef.setInput('variant', 'success');
    // FR : Attend la mise à jour du rendu. | EN: Waits for the render update.
    await alertFixture.whenStable();
    // FR : Récupère le conteneur par son rôle status. | EN: Gets the container through its status role.
    const container = alertFixture.nativeElement.querySelector('[role="status"]') as HTMLElement;
    // FR : Le rôle status doit être utilisé hors erreur. | EN: The status role must be used outside errors.
    expect(container).toBeTruthy();
    // FR : La variante succès applique les classes vertes. | EN: The success variant applies the green classes.
    expect(container.classList.contains('bg-emerald-50')).toBe(true);
  });
});
