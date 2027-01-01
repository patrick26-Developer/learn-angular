// FR : Importe les modes de rendu serveur et le type de route serveur. | EN: Imports server render modes and the server route type.
import { RenderMode, ServerRoute } from '@angular/ssr';

// FR : Routes serveur : en Phase 2, toutes les pages publiques et les aperçus sont pré-rendus. | EN: Server routes: in Phase 2, all public pages and previews are prerendered.
export const serverRoutes: ServerRoute[] = [
  // FR : Toutes les routes, y compris le wildcard 404, utilisent le pré-rendu (fallback 404.html). | EN: All routes, including the 404 wildcard, use prerendering (404.html fallback).
  {
    // FR : Double étoile : s'applique à toutes les URL de l'application. | EN: Double star: applies to every URL of the application.
    path: '**',
    // FR : Mode pré-rendu : HTML généré au build, servi rapidement sans serveur. | EN: Prerender mode: HTML generated at build time, served quickly without a server.
    renderMode: RenderMode.Prerender,
  },
];
