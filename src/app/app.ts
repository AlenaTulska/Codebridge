import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SearchBar } from './search-bar/search-bar';
import { SearchService } from './search-service/searchservice';
import { FormsModule } from '@angular/forms';
import { Article } from './article/article';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SearchBar, CommonModule, FormsModule, Article, RouterModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
  export class App {
  pages = signal<any[]>([]); 
  router: any;
 
 
  constructor(private api: SearchService) {}

  ngOnInit() {
    this.api.getArticles().subscribe(response => {
      const allArticles = response.results;
      const randomArticles = this.getRandomItems(allArticles, 6);
      this.pages.set(randomArticles);
    });
  }


searchTerm = signal<string>('');

onTerm(term: string) {
    this.api.search(term).subscribe({
    next: (response) => {
    this.pages.set(response.results.slice(0, 6));
    },
  });
}
  getRandomItems(array: any[], count: number): any[] {
    const shuffled = [...array].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  }
}




