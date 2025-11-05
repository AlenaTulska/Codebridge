

import { Component, Input, signal, computed, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-article',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './article.html',
  styleUrls: ['./article.css']
})
export class Article implements OnChanges {
  @Input() articles: any[] = [];
  @Input() searchTerm: string = '';

  // сигнал для збереження статей
  articlesSignal = signal<any[]>([]);


  filteredArticles = computed(() =>
    this.articlesSignal().filter(article =>
      article.title.toLowerCase().includes(this.searchTerm.toLowerCase())
    )
  );


  // оновлення сигналу при зміні @Input()
  ngOnChanges() {
    this.articlesSignal.set(this.articles);
  }
}
