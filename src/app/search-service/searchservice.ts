
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SearchService {
  private apiUrl = 'https://api.spaceflightnewsapi.net/v4/articles';

  constructor(private http: HttpClient) {}

  getArticles(): Observable<any> {
    return this.http.get(this.apiUrl);
  }


search(term: string): Observable<any> {
  return this.http.get(`${this.apiUrl}?title_contains=${encodeURIComponent(term)}`);
}

getArticleById(id: string): Observable<any> {
  return this.http.get(`${this.apiUrl}/${id}`);
}
}
