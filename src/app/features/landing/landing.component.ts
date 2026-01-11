import { Component, OnInit, HostListener, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../core/models/product.model';
import { ApiService } from '../../core/services/api.service';
import { HeaderComponent } from '../../shared/components/header/header.component';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';

@Component({
    selector: 'app-landing',
    standalone: true,
    imports: [CommonModule, HeaderComponent, ProductCardComponent],
    templateUrl: './landing.component.html',
    styleUrl: './landing.component.css'
})
export class LandingComponent implements OnInit {
    private apiService = inject(ApiService);

    products = signal<Product[]>([]);
    currentPage = 0;
    pageSize = 8;
    isLoading = signal(false);
    hasMore = signal(true);
    searchQuery = signal('');

    ngOnInit(): void {
        this.loadProducts();

        // Listen for search events from header
        if (window) {
            window.addEventListener('product-search', (event: Event) => {
                const customEvent = event as CustomEvent;
                this.searchQuery.set(customEvent.detail);
                this.resetAndSearch();
            });
        }
    }

    loadProducts(): void {
        if (this.isLoading() || !this.hasMore()) return;

        this.isLoading.set(true);
        this.apiService.getProducts(this.currentPage, this.pageSize, this.searchQuery() || undefined)
            .subscribe({
                next: (newProducts) => {
                    if (newProducts.length < this.pageSize) {
                        this.hasMore.set(false);
                    }
                    this.products.update(current => [...current, ...newProducts]);
                    this.currentPage++;
                    this.isLoading.set(false);
                },
                error: (error) => {
                    console.error('Error loading products:', error);
                    this.isLoading.set(false);
                }
            });
    }

    resetAndSearch(): void {
        this.products.set([]);
        this.currentPage = 0;
        this.hasMore.set(true);
        this.loadProducts();
    }

    @HostListener('window:scroll', [])
    onScroll(): void {
        if (window) {
            const scrollPosition = window.innerHeight + window.scrollY;
            const documentHeight = document.documentElement.scrollHeight;
            // Load more when user is 200px from bottom
            if (scrollPosition >= documentHeight - 200 && !this.isLoading() && this.hasMore()) {
                this.loadProducts();
            }
        }
    }
}
