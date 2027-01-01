// FR : Importe le mode de rendu serveur. | EN: Imports the server render mode.
import { RenderMode } from '@angular/ssr';
// FR : Importe la configuration serveur des routes à vérifier. | EN: Imports the server route configuration to verify.
import { serverRoutes } from './app.routes.server';

// FR : Groupe de tests de la configuration serveur des routes. | EN: Test suite for the server route configuration.
describe('serverRoutes', () => {
  // FR : Vérifie que la dernière route est le catch-all 404 rendu côté serveur. | EN: Checks that the last route is the server-rendered 404 catch-all.
  it('should end with a server-rendered 404 catch-all', () => {
    // FR : Récupère la dernière route serveur. | EN: Gets the last server route.
    const last = serverRoutes.at(-1);
    // FR : Le chemin doit être le catch-all. | EN: The path must be the catch-all.
    expect(last?.path).toBe('**');
    // FR : Le mode de rendu doit être Server pour rendre NotFound à la demande. | EN: The render mode must be Server to render NotFound on demand.
    expect(last?.renderMode).toBe(RenderMode.Server);
    // FR : Le statut HTTP doit être 404 sur les routes rendues côté serveur. | EN: The HTTP status must be 404 on server-rendered routes.
    expect(last && 'status' in last ? last.status : undefined).toBe(404);
  });

  // FR : Vérifie que les pages statiques connues sont explicitement pré-rendues. | EN: Checks that known static pages are explicitly prerendered.
  it('should prerender the static pages and previews', () => {
    // FR : Filtre les routes pré-rendues. | EN: Filters prerendered routes.
    const prerendered = serverRoutes.filter(
      (route) => route.renderMode === RenderMode.Prerender,
    );
    // FR : Liste les chemins pré-rendus. | EN: Lists the prerendered paths.
    const paths = prerendered.map((route) => route.path);
    // FR : Chaque page statique et chaque aperçu doit être déclaré. | EN: Every static page and preview must be declared.
    expect(paths).toEqual([
      '',
      'auth/login',
      'auth/register',
      'design-system',
      'design-system/preview/auth',
      'design-system/preview/dashboard',
      'design-system/preview/dashboard/overview',
      'design-system/preview/dashboard/profile',
      'design-system/preview/dashboard/settings',
    ]);
  });

  // FR : Vérifie qu'aucune route pré-rendue ne porte de statut personnalisé. | EN: Checks that no prerendered route carries a custom status.
  it('should not attach a status code to prerendered routes', () => {
    // FR : Parcourt les routes pré-rendues. | EN: Loops over prerendered routes.
    for (const route of serverRoutes) {
      // FR : Seules les routes pré-rendues sont contrôlées ici. | EN: Only prerendered routes are checked here.
      if (route.renderMode === RenderMode.Prerender) {
        // FR : Le statut doit rester absent d'une route pré-rendue. | EN: The status must remain absent on a prerendered route.
        expect('status' in route && route.status !== undefined).toBe(false);
      }
    }
  });
});
