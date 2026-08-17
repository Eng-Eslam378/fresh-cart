import { ApplicationConfig, importProvidersFrom, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideToastr } from 'ngx-toastr';
import { provideAnimations } from '@angular/platform-browser/animations';
import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { NgxSpinnerModule } from "ngx-spinner";

import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { authHeaderInterceptor } from './core/interceptors/auth-header.interceptor';
import { loadingInterceptor } from './core/interceptors/loading.interceptor';
export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }),
     provideRouter(routes),
      provideClientHydration(withEventReplay()),
    provideHttpClient(withFetch(),withInterceptors([authHeaderInterceptor,loadingInterceptor])),
      provideToastr(), 
     provideAnimations(),
     importProvidersFrom(NgxSpinnerModule)
    
  ]
 
};
