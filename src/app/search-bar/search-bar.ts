
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './search-bar.html',
  styleUrls: ['./search-bar.css']
})
export class SearchBar {
  searchTerm: string = '';
  @Output() search = new EventEmitter<string>();


  onSubmit() {
    const trimmedTerm = this.searchTerm.trim();
    console.log('🔍 Введено термін пошуку:', trimmedTerm);
    if (trimmedTerm) {
      this.search.emit(trimmedTerm);
    }
  }
}




