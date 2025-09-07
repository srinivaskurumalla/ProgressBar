import { Component, inject, OnInit, signal } from '@angular/core';
import { ApiService } from '../../api.service';
import { searchResult } from '../../models/searchResult';
import { Subscription } from 'rxjs';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-auto-complete',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search-auto-complete.component.html',
  styleUrl: './search-auto-complete.component.css'
})
export class SearchAutoCompleteComponent implements OnInit {
  private searchSub?: Subscription;
  showResult: boolean = false;
  searchQuery: string = '';
  result = signal<searchResult[]>([]);
  product!: searchResult
  private apiService = inject(ApiService);

  searchTimeout: any;

  selectedItem = ''

  private cache: { [query: string]: searchResult[] } = {};
  loading = false
  ngOnInit(): void {

  }

  search(event: Event) {
    const target = event.target as HTMLInputElement;

    this.searchQuery = target.value.trim(); // trim spaces

    // Clear previous timeout
    clearTimeout(this.searchTimeout);

    // If input is empty, clear results and cancel subscription
    if (!this.searchQuery) {
      this.result.set([]); // update signal
      this.searchSub?.unsubscribe()
      return;
    }

    this.searchTimeout = setTimeout(() => {
      this.callSearchApi(this.searchQuery)
    }, 300); // 300ms debounce



  }

  private callSearchApi(query: string) {

    //check the cache first
    if (this.cache[query]) {
      console.log("Using cache for:", query);
      this.result.set(this.cache[query]);
      return;
    }
    this.loading = true;
    this.searchSub?.unsubscribe(); // cancel previous request
    console.log("API Call", query);
    this.searchSub = this.apiService.searchProducts(query).subscribe(
      {
        next: (res: any) => {
          console.log(res.products);
          this.loading = false;
          const filtered = res.products
            .filter((p: any) => p.title.toLowerCase().includes(query.toLowerCase()))
            .map((p: any) =>
            ({
              id: p.id,
              title: p.title
            })
            );

          //store in cache
          this.cache[query] = filtered;

          this.result.set(filtered); // update signal
          console.log(this.result);

        },
        error: (err) => {
          console.error('Error fetching products:', err);
        }

      }
    );
  }
  showResults(show: boolean) {
    this.showResult = show;
  }

  selectItem(item: searchResult) {
    this.selectedItem = item.title;
    this.result.set([]);
    this.searchQuery = item.title;
  }
}
