import { Routes } from '@angular/router';
import { ArticleDetails } from './article-details/article-details';
import { Homepage } from './homepage/homepage';


export const routes: Routes = [
  { path: '', component: Homepage },
  { path: 'article/:id', component: ArticleDetails },
];

