import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app';
import { appConfig } from './app/app.config';
import { provideHttpClient } from '@angular/common/http';
import { Homepage } from './app/homepage/homepage';
import { importProvidersFrom } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ArticleDetails } from './app/article-details/article-details';

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(),
    importProvidersFrom(RouterModule.forRoot([
      { path: '', component: Homepage },
      { path: 'article/:id', component: ArticleDetails }
    ]))
  ]
});
