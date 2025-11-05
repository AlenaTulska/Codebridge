import { Component,signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Article } from '../article/article';
import { SearchBar } from '../search-bar/search-bar';
import { SearchService} from '../search-service/searchservice';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-homepage',
  imports: [SearchBar, Article, CommonModule, FormsModule],
  templateUrl: './homepage.html',
  styleUrl: './homepage.css',
})
export class Homepage {

pages = signal<any[]>([]);
searchTerm = signal<string>('');
foundCount = signal<number>(0);  
searchPerformed = signal<boolean>(false);
 
constructor(private api: SearchService) {}

  ngOnInit() {
    this.api.getArticles().subscribe(response => {
      const allArticles = response.results;
      const randomArticles = this.getRandomItems(allArticles, 6);
      this.pages.set(randomArticles);
    });
  }

onTerm(term: string) {
  this.api.search(term).subscribe({
  next: (response) => {
  const results = response.results.slice(0, 6);   
  this.pages.set(results);
  this.foundCount.set(response.results.length);
  this.searchPerformed.set(true);
  },
  });
}
  getRandomItems(array: any[], count: number): any[] {
    const shuffled = [...array].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  }
}



