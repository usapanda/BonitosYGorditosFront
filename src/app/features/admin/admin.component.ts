import { Component, OnInit, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormsModule } from '@angular/forms';
import { Product } from '../../core/models/product.model';
import { ApiService } from '../../core/services/api.service';
import { HeaderComponent } from '../../shared/components/header/header.component';

@Component({
    selector: 'app-admin',
    standalone: true,
    imports: [CommonModule, HeaderComponent, ReactiveFormsModule, FormsModule],
    templateUrl: './admin.component.html',
    styleUrl: './admin.component.css'
})
export class AdminComponent implements OnInit {
    private apiService = inject(ApiService);
    private router = inject(Router);
    private fb = inject(FormBuilder);

    products = signal<Product[]>([]);
    isLoading = signal(true);

    // Sales Summary State
    salesSummary = signal<any[]>([]);
    isSummaryLoading = signal(false);
    summaryStartDate = signal(new Date().toISOString().split('T')[0]);
    summaryEndDate = signal(new Date().toISOString().split('T')[0]);

    // Record Sale Form
    saleForm!: FormGroup;
    isRecordingSale = signal(false);

    ngOnInit(): void {
        this.loadProducts();
        this.initSaleForm();
        this.loadSalesSummary();
    }

    initSaleForm(): void {
        this.saleForm = this.fb.group({
            invoiceNumber: ['', [Validators.required]],
            customer: ['', [Validators.required]],
            status: ['COMPLETED', [Validators.required]],
            notes: [''],
            productId: [null, [Validators.required]],
            quantity: [1, [Validators.required, Validators.min(1)]]
        });
    }

    loadProducts(): void {
        this.apiService.getProducts(0, 100).subscribe({
            next: (products) => {
                this.products.set(products);
                this.isLoading.set(false);
            },
            error: (error) => {
                console.error('Error loading products:', error);
                this.isLoading.set(false);
            }
        });
    }

    createProduct(): void {
        this.router.navigate(['/admin/product/new']);
    }

    editProduct(id: number): void {
        this.router.navigate(['/admin/product/edit', id]);
    }

    deleteProduct(id: number): void {
        if (confirm('Are you sure you want to delete this product?')) {
            this.apiService.deleteProduct(id).subscribe({
                next: () => {
                    this.products.update(current => current.filter(p => p.id !== id));
                    // Refresh summary too since data might have changed
                    this.loadSalesSummary();
                },
                error: (error) => {
                    console.error('Error deleting product:', error);
                }
            });
        }
    }

    loadSalesSummary(): void {
        this.isSummaryLoading.set(true);
        this.apiService.getSalesSummary(this.summaryStartDate(), this.summaryEndDate()).subscribe({
            next: (data) => {
                this.salesSummary.set(data);
                this.isSummaryLoading.set(false);
            },
            error: (err) => {
                console.error('Error fetching summary:', err);
                this.isSummaryLoading.set(false);
            }
        });
    }

    onRecordSale(): void {
        if (this.saleForm.valid && !this.isRecordingSale()) {
            this.isRecordingSale.set(true);
            this.apiService.recordSaleViaSP(this.saleForm.value).subscribe({
                next: (response) => {
                    alert(response);
                    this.saleForm.reset({
                        status: 'COMPLETED',
                        quantity: 1
                    });
                    this.isRecordingSale.set(false);
                    this.loadProducts(); // Update stocks
                    this.loadSalesSummary(); // Update summary
                },
                error: (err) => {
                    console.error('Error recording sale:', err);
                    alert('Error: ' + (err.error || 'Check console for details'));
                    this.isRecordingSale.set(false);
                }
            });
        }
    }
}
