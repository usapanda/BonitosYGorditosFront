import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../../core/services/cart.service';

@Component({
    selector: 'app-header',
    standalone: true,
    imports: [CommonModule, RouterLink, FormsModule],
    templateUrl: './header.component.html',
    styleUrl: './header.component.css'
})
export class HeaderComponent {
    cartService = inject(CartService);
    searchQuery = '';

    onSearch(event: Event): void {
        const input = event.target as HTMLInputElement;
        this.searchQuery = input.value;
        // Emit search event - will be handled by parent component
        if (window) {
            window.dispatchEvent(new CustomEvent('product-search', { detail: this.searchQuery }));
        }
    }
}
