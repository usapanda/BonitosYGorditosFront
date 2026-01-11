import { Injectable, signal, computed } from '@angular/core';
import { CartItem } from '../models/cart-item.model';
import { Product } from '../models/product.model';

@Injectable({
    providedIn: 'root'
})
export class CartService {
    private cartItems = signal<CartItem[]>([]);

    // Computed signals for cart calculations
    items = this.cartItems.asReadonly();

    itemCount = computed(() =>
        this.cartItems().reduce((total, item) => total + item.quantity, 0)
    );

    subtotal = computed(() =>
        this.cartItems().reduce((total, item) => total + (item.product.price * item.quantity), 0)
    );

    total = computed(() => this.subtotal());

    constructor() {
        this.loadCartFromStorage();
    }

    addToCart(product: Product, quantity: number = 1): void {
        const currentItems = this.cartItems();
        const existingItemIndex = currentItems.findIndex(item => item.product.id === product.id);

        if (existingItemIndex > -1) {
            // Update quantity if product already in cart
            const updatedItems = [...currentItems];
            updatedItems[existingItemIndex] = {
                ...updatedItems[existingItemIndex],
                quantity: updatedItems[existingItemIndex].quantity + quantity
            };
            this.cartItems.set(updatedItems);
        } else {
            // Add new item to cart
            this.cartItems.set([...currentItems, { product, quantity }]);
        }

        this.saveCartToStorage();
    }

    removeFromCart(productId: number): void {
        this.cartItems.update(items => items.filter(item => item.product.id !== productId));
        this.saveCartToStorage();
    }

    updateQuantity(productId: number, quantity: number): void {
        if (quantity <= 0) {
            this.removeFromCart(productId);
            return;
        }

        this.cartItems.update(items =>
            items.map(item =>
                item.product.id === productId
                    ? { ...item, quantity }
                    : item
            )
        );
        this.saveCartToStorage();
    }

    clearCart(): void {
        this.cartItems.set([]);
        this.saveCartToStorage();
    }

    private saveCartToStorage(): void {
        if (typeof localStorage !== 'undefined') {
            localStorage.setItem('cart', JSON.stringify(this.cartItems()));
        }
    }

    private loadCartFromStorage(): void {
        if (typeof localStorage !== 'undefined') {
            const savedCart = localStorage.getItem('cart');
            if (savedCart) {
                try {
                    this.cartItems.set(JSON.parse(savedCart));
                } catch (e) {
                    console.error('Error loading cart from storage:', e);
                }
            }
        }
    }
}
