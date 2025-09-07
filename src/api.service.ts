import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { searchResult } from './models/searchResult';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private http = inject(HttpClient)
  constructor() { }
  private API = `https://dummyjson.com/products`;

  searchProducts(searchTerm: string): Observable<searchResult[]> {
    return this.http.get<searchResult[]>(`${this.API}/search?q=${searchTerm}`)
  }

  fetchProducts(): Observable<searchResult[]> {
    return this.http.get<searchResult[]>(`${this.API}?limit=500`)
  }
}
