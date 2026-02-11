import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import {
  provideHttpClient,
  withInterceptorsFromDi,
  HTTP_INTERCEPTORS
} from '@angular/common/http';
import { AuthInterceptor } from './app/auth/auth.interceptor';
import { appConfig } from './app/app.config';
import { AppConfigService } from './app/config/app-config.service';

fetch('/assets/runtime-config.json')
  .then(() => {
    return bootstrapApplication(App, {
      ...appConfig,
      providers: [
        ...(appConfig.providers || []),

        provideHttpClient(withInterceptorsFromDi()),

        AppConfigService,

        {
          provide: HTTP_INTERCEPTORS,
          useClass: AuthInterceptor,
          multi: true
        }
      ]
    });
  })
  .catch(err => console.error('Failed to load runtime config', err));