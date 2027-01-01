// FR : Importe les fournisseurs globaux Angular (erreurs et configuration). | EN: Imports Angular global providers (errors and configuration).
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
// FR : Importe l'hydratation côté client fournie par Angular. | EN: Imports client-side hydration provided by Angular.
import { provideClientHydration } from '@angular/platform-browser';
// FR : Importe les fournisseurs du routeur et ses fonctionnalités. | EN: Imports the router providers and their features.
import {
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
} from '@angular/router';
// FR : Importe la table de routage de l'application. | EN: Imports the application routing table.
import { routes } from './app.routes';

// FR : Configuration globale de l'application Angular. | EN: Global configuration of the Angular application.
export const appConfig: ApplicationConfig = {
  // FR : Liste des fournisseurs disponibles dans toute l'application. | EN: List of providers available throughout the application.
  providers: [
    // FR : Remonte les erreurs navigateur non gérées au gestionnaire global. | EN: Reports unhandled browser errors to the global error handler.
    provideBrowserGlobalErrorListeners(),
    // FR : Configure le routeur avec les routes, les inputs liés et le défilement. | EN: Configures the router with routes, bound inputs and scrolling.
    provideRouter(
      // FR : Table des routes publiques. | EN: Public routes table.
      routes,
      // FR : Lie les paramètres, query params et data de route aux inputs des composants. | EN: Binds route params, query params and route data to component inputs.
      withComponentInputBinding(),
      // FR : Restaure la position de défilement et gère le défilement vers les ancres. | EN: Restores scroll position and handles scrolling to anchors.
      withInMemoryScrolling({
        // FR : Remonte en haut lors d'une navigation et restaure l'historique au retour. | EN: Scrolls to top on navigation and restores history on back.
        scrollPositionRestoration: 'enabled',
        // FR : Défile vers l'élément ciblé par le fragment (#section). | EN: Scrolls to the element targeted by the fragment (#section).
        anchorScrolling: 'enabled',
      }),
    ),
    // FR : Active l'hydratation du HTML prérendu côté serveur. | EN: Enables hydration of server-prerendered HTML.
    provideClientHydration(),
  ],
};
