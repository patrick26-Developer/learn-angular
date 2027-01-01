// FR : Importe les utilitaires de test Angular. | EN: Imports Angular testing utilities.
import { ComponentFixture, TestBed } from '@angular/core/testing';
// FR : Importe le composant Skeleton à tester. | EN: Imports the Skeleton component under test.
import { Skeleton } from './skeleton';

// FR : Groupe de tests du composant Skeleton. | EN: Test suite for the Skeleton component.
describe('Skeleton', () => {
  // FR : Référence à l'enveloppe de test du squelette. | EN: Reference to the skeleton test fixture.
  let fixture: ComponentFixture<Skeleton>;

  // FR : Prépare un squelette neuf avant chaque test. | EN: Prepares a fresh skeleton before each test.
  beforeEach(async () => {
    // FR : Configure le module de test avec le composant standalone. | EN: Configures the testing module with the standalone component.
    await TestBed.configureTestingModule({
      // FR : Déclare le composant Skeleton. | EN: Declares the Skeleton component.
      imports: [Skeleton],
    }).compileComponents(); // FR : Compile le template du squelette. | EN: Compiles the skeleton template.
    // FR : Crée une instance du squelette. | EN: Creates an instance of the skeleton.
    fixture = TestBed.createComponent(Skeleton);
    // FR : Attend le rendu initial en mode zoneless. | EN: Waits for the initial render in zoneless mode.
    await fixture.whenStable();
  });

  // FR : Vérifie l'apparence animée et le masquage accessible. | EN: Checks the animated appearance and accessible hiding.
  it('should render an animated block hidden from assistive technologies', () => {
    // FR : Récupère l'élément hôte du squelette. | EN: Gets the host element of the skeleton.
    const host = fixture.nativeElement as HTMLElement;
    // FR : L'animation de pulsation doit être appliquée. | EN: The pulse animation must be applied.
    expect(host.classList.contains('animate-pulse')).toBe(true);
    // FR : L'utilisateur peut demander la réduction des mouvements. | EN: The user may request reduced motion.
    expect(host.classList.contains('motion-reduce:animate-none')).toBe(true);
    // FR : Le squelette doit être masqué aux lecteurs d'écran. | EN: The skeleton must be hidden from screen readers.
    expect(host.getAttribute('aria-hidden')).toBe('true');
  });

  // FR : Vérifie que le squelette ne contient aucun texte lisible. | EN: Checks that the skeleton contains no readable text.
  it('should not expose any text content', () => {
    // FR : Le contenu textuel de l'hôte doit être vide. | EN: The text content of the host must be empty.
    expect((fixture.nativeElement as HTMLElement).textContent?.trim()).toBe('');
  });
});
