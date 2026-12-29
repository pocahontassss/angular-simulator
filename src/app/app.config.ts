import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withInMemoryScrolling, withRouterConfig } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
      provideRouter(
        routes, 
      withInMemoryScrolling ({
        anchorScrolling: 'enabled',
        scrollPositionRestoration: 'enabled'
      }),
      withRouterConfig ({
        onSameUrlNavigation: 'reload',
      })
    ), 
    provideZoneChangeDetection(),
    provideHttpClient(),
    provideHttpClient()
  ]
};