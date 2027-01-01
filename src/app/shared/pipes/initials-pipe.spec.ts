// FR : Importe le pipe InitialsPipe à tester. | EN: Imports the InitialsPipe under test.
import { InitialsPipe } from './initials-pipe';

// FR : Groupe de tests du pipe InitialsPipe. | EN: Test suite for the InitialsPipe.
describe('InitialsPipe', () => {
  // FR : Crée une instance du pipe pour tous les tests. | EN: Creates a pipe instance for all tests.
  const pipe = new InitialsPipe();

  // FR : Vérifie les deux initiales d'un nom complet simple. | EN: Checks the two initials of a simple full name.
  it('should return two initials for a full name', () => {
    // FR : Camille Martin doit donner CM. | EN: Camille Martin must produce CM.
    expect(pipe.transform('Camille Martin')).toBe('CM');
  });

  // FR : Vérifie qu'un seul mot ne produit qu'une initiale. | EN: Checks that a single word produces only one initial.
  it('should return one initial for a single name', () => {
    // FR : Camille doit donner C. | EN: Camille must produce C.
    expect(pipe.transform('Camille')).toBe('C');
  });

  // FR : Vérifie la limite à deux mots et la gestion des espaces. | EN: Checks the two-word limit and whitespace handling.
  it('should keep only the first two words and trim spaces', () => {
    // FR : Jean Pierre Dupont doit donner JP et les espaces autour sont ignorés. | EN: Jean Pierre Dupont must produce JP and surrounding spaces are ignored.
    expect(pipe.transform('  Jean Pierre Dupont  ')).toBe('JP');
  });

  // FR : Vérifie le repli pour les valeurs vides ou absentes. | EN: Checks the fallback for blank or missing values.
  it('should return a question mark for blank or missing values', () => {
    // FR : Une chaîne vide donne un point d'interrogation. | EN: An empty string produces a question mark.
    expect(pipe.transform('')).toBe('?');
    // FR : Des espaces seuls donnent aussi un point d'interrogation. | EN: Whitespace only also produces a question mark.
    expect(pipe.transform('   ')).toBe('?');
    // FR : Une valeur null donne un point d'interrogation. | EN: A null value produces a question mark.
    expect(pipe.transform(null)).toBe('?');
    // FR : Une valeur undefined donne un point d'interrogation. | EN: An undefined value produces a question mark.
    expect(pipe.transform(undefined)).toBe('?');
  });
});
