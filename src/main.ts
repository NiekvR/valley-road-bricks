import {LOCALE_ID, provideZoneChangeDetection} from "@angular/core";
import { bootstrapApplication } from '@angular/platform-browser';
import {
    InMemoryScrollingFeature,
    InMemoryScrollingOptions,
    provideRouter,
    withInMemoryScrolling
} from '@angular/router';
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';
import {environment} from "./environment";
import {getStorage, provideStorage} from "@angular/fire/storage";
import {getAuth, provideAuth} from "@angular/fire/auth";
import {provideCharts, withDefaultRegisterables} from "ng2-charts";
import localeNl from '@angular/common/locales/nl';
import {registerLocaleData} from "@angular/common";

const scrollConfig: InMemoryScrollingOptions = {
    scrollPositionRestoration: 'top',
    anchorScrolling: 'enabled',
};

const inMemoryScrollingFeature: InMemoryScrollingFeature =
    withInMemoryScrolling(scrollConfig);

registerLocaleData(localeNl);

bootstrapApplication(AppComponent, {
  providers: [
      provideZoneChangeDetection(),
      provideRouter(routes, inMemoryScrollingFeature),
      provideFirebaseApp(() =>
          initializeApp(environment.firebase)
      ),

      provideFirestore(() =>
          getFirestore()
      ),
      provideStorage(() => getStorage()),
      provideAuth(() =>
          getAuth()
      ),
      provideCharts(withDefaultRegisterables()),
      {
          provide: LOCALE_ID,
          useValue: 'nl-NL'
      }
  ]
}).catch(err => console.error(err));
