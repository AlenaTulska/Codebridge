import { Routes } from '@angular/router';
import { ArticleDetails } from './article-details/article-details';
import { App } from './app';
import { Article } from './article/article';
import { SearchBar } from './search-bar/search-bar';


export const routes: Routes = [
  { path: '', component: SearchBar },
  { path: 'article/:id', component: ArticleDetails },
];

