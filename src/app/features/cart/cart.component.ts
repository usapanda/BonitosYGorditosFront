import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CartService } from '../../core/services/cart.service';
import { HeaderComponent } from '../../shared/components/header/header.component';

@Component({
    selector: 'app-cart',
    standalone: true,
    imports: [CommonModule, HeaderComponent],
    templateUrl: './cart.component.html',
    styleUrl: './cart.component.css'
})
export class CartComponent {
    cartService = inject(CartService);
    private router = inject(Router);

    updateQuantity(productId: number, newQuantity: number): void {
        this.cartService.updateQuantity(productId, newQuantity);
    }

    removeItem(productId: number): void {
        this.cartService.removeFromCart(productId);
    }

    checkout(): void {
        if (this.cartService.items().length > 0) {
            alert('Checkout functionality will be implemented soon! Total: $' + this.cartService.total().toFixed(2));
            this.cartService.clearCart();
            this.router.navigate(['/']);
        }
    }

    continueShopping(): void {
        this.router.navigate(['/']);
    }
}
