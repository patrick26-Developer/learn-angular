// FR : Importe la table de routage principale à vérifier. | EN: Imports the main routing table to verify.
import { routes } from './app.routes';
// FR : Importe les routes d'authentification, encore vides en Phase 2. | EN: Imports the authentication routes, still empty in Phase 2.
import { AUTH_ROUTES } from './features/auth/auth.routes';
// FR : Importe les routes du tableau de bord, encore vides en Phase 2. | EN: Imports the dashboard routes, still empty in Phase 2.
import { DASHBOARD_ROUTES } from './features/dashboard/dashboard.routes';

// FR : Groupe de tests de la configuration des routes. | EN: Test suite for the route configuration.
describe('routes', () => {
  // FR : Vérifie que la route wildcard 404 reste la dernière avec son titre. | EN: Checks that the 404 wildcard route stays last with its title.
  it('should keep the wildcard 404 route last with its title', () => {
    // FR : Récupère la dernière route de la table. | EN: Gets the last route of the table.
    const last = routes.at(-1);
    // FR : La dernière route doit être le wildcard. | EN: The last route must be the wildcard.
    expect(last?.path).toBe('**');
    // FR : Le titre de l'onglet doit être celui de la page introuvable. | EN: The tab title must be the not found page one.
    expect(last?.title).toBe('Page introuvable — Atelier Angular');
  });

  // FR : Vérifie que la branche publique contient l'accueil, les pages provisoires et la galerie. | EN: Checks that the public branch contains home, temporary pages and the gallery.
  it('should expose the public pages and the design system gallery', () => {
    // FR : Récupère la branche publique, première route de la table. | EN: Gets the public branch, first route of the table.
    const publicRoute = routes.at(0);
    // FR : La branche publique doit avoir un préfixe vide. | EN: The public branch must have an empty prefix.
    expect(publicRoute?.path).toBe('');
    // FR : Liste les chemins enfants de la branche publique. | EN: Lists the child paths of the public branch.
    const childPaths = publicRoute?.children?.map((child) => child.path) ?? [];
    // FR : L'accueil doit être présent à la racine. | EN: Home must be present at the root.
    expect(childPaths).toContain('');
    // FR : La galerie du design system doit être présente. | EN: The design system gallery must be present.
    expect(childPaths).toContain('design-system');
    // FR : Les pages provisoires de connexion et d'inscription restent en place. | EN: Temporary login and sign-up pages remain in place.
    expect(childPaths).toContain('auth/login');
    // FR : Leur équivalent inscription doit aussi être présent. | EN: Their sign-up counterpart must also be present.
    expect(childPaths).toContain('auth/register');
  });

  // FR : Vérifie que les deux aperçus temporaires de layouts sont déclarés au premier niveau. | EN: Checks that both temporary layout previews are declared at the top level.
  it('should declare the temporary layout preview routes', () => {
    // FR : Liste les chemins de premier niveau. | EN: Lists the top-level paths.
    const topLevelPaths = routes.map((route) => route.path);
    // FR : L'aperçu de AuthLayout doit exister. | EN: The AuthLayout preview must exist.
    expect(topLevelPaths).toContain('design-system/preview/auth');
    // FR : L'aperçu de DashboardLayout doit exister. | EN: The DashboardLayout preview must exist.
    expect(topLevelPaths).toContain('design-system/preview/dashboard');
  });

  // FR : Vérifie que les routes de domaine sont prêtes pour la Phase 3 sans écran encore branché. | EN: Checks that the domain routes are ready for Phase 3 without any wired screen yet.
  it('should export empty domain route arrays for Phase 3', () => {
    // FR : Les routes d'authentification sont vides en Phase 2. | EN: Authentication routes are empty in Phase 2.
    expect(AUTH_ROUTES).toEqual([]);
    // FR : Les routes du tableau de bord sont vides en Phase 2. | EN: Dashboard routes are empty in Phase 2.
    expect(DASHBOARD_ROUTES).toEqual([]);
  });
});
