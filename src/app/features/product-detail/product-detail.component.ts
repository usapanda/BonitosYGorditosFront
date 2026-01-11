import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Product } from '../../core/models/product.model';
import { ApiService } from '../../core/services/api.service';
import { CartService } from '../../core/services/cart.service';
import { HeaderComponent } from '../../shared/components/header/header.component';

@Component({
    selector: 'app-product-detail',
    standalone: true,
    imports: [CommonModule, HeaderComponent],
    templateUrl: './product-detail.component.html',
    styleUrl: './product-detail.component.css'
})
export class ProductDetailComponent implements OnInit {
    private route = inject(ActivatedRoute);
    private router = inject(Router);
    private apiService = inject(ApiService);
    private cartService = inject(CartService);

    product = signal<Product | null>(null);
    isLoading = signal(true);
    quantity = signal(1);

    ngOnInit(): void {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.loadProduct(parseInt(id));
        }
    }

    loadProduct(id: number): void {
        this.apiService.getProductById(id).subscribe({
            next: (product) => {
                this.product.set(product);
                this.isLoading.set(false);
            },
            error: (error) => {
                console.error('Error loading product:', error);
                this.isLoading.set(false);
                this.router.navigate(['/']);
            }
        });
    }

    increaseQuantity(): void {
        const product = this.product();
        if (product && this.quantity() < product.stock) {
            this.quantity.update(q => q + 1);
        }
    }

    decreaseQuantity(): void {
        if (this.quantity() > 1) {
            this.quantity.update(q => q - 1);
        }
    }

    addToCart(): void {
        const product = this.product();
        if (product) {
            this.cartService.addToCart(product, this.quantity());
            this.router.navigate(['/cart']);
        }
    }

    goBack(): void {
        this.router.navigate(['/']);
    }
}
