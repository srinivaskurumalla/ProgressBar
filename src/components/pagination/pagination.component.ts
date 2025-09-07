import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { searchResult } from '../../models/searchResult';
import { ApiService } from '../../api.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pagination.component.html',
  styleUrl: './pagination.component.css'
})
export class PaginationComponent implements OnInit {
  readonly PAGE_SIZE = 20;
 readonly MAX_VISIBLE_PAGES = 5; // Show max 5 page numbers
  //sigals
  allProducts = signal<searchResult[]>([]);
  currentPage = signal<number>(0);


  apiService = inject(ApiService);


  //derived values
  start = computed(() => this.currentPage() * this.PAGE_SIZE);
  end = computed(() => this.start() + this.PAGE_SIZE);


  // Products to display for current page
  result = computed(() =>
    this.allProducts().slice(this.start(), this.end())
  );

  // Pagination info
  totalProducts = computed(() => this.allProducts().length);
  noOfPages = computed(() => Math.ceil(this.totalProducts() / this.PAGE_SIZE));


  // Array of page numbers [0, 1, 2, ...]
  pageNumbers = computed(() =>
    Array.from({ length: this.noOfPages() }, (_, i) => i)
  );

  ngOnInit(): void {
    this.fetchProducts();
  }

  fetchProducts() {
    this.apiService.fetchProducts().subscribe({
      next: (res: any) => {
        this.allProducts.set(res.products);//store all products once
        console.log(this.result());

      },
      error(err) {
        console.error(err);

      },
    })
  }


  previousPage() {
    if (this.currentPage() > 0) {
      this.currentPage.set(this.currentPage() - 1);
    }
  }
  goToPage(page: number) {
    if (page >= 0 && page < this.noOfPages()) {
      this.currentPage.set(page);
    }
    console.log(page);


  }

  nextPage() {
    if (this.currentPage() < this.noOfPages() - 1) {
      this.currentPage.set(this.currentPage() + 1);
    }
  }
}

