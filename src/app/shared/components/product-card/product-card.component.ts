import { Component, Input, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Product } from '../../../core/models/product.model';
import { CartService } from '../../../core/services/cart.service';

@Component({
    selector: 'app-product-card',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './product-card.component.html',
    styleUrl: './product-card.component.css'
})
export class ProductCardComponent {
    @Input({ required: true }) product!: Product;

    private router = inject(Router);
    private cartService = inject(CartService);

    navigateToDetail(): void {
        this.router.navigate(['/product', this.product.id]);
    }

    addToCart(event: Event): void {
        event.stopPropagation(); // Prevent navigation when clicking add to cart
        this.cartService.addToCart(this.product);
    }
}
