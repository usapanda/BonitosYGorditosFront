import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../../../core/services/api.service';
import { HeaderComponent } from '../../../shared/components/header/header.component';

@Component({
    selector: 'app-product-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, HeaderComponent],
    templateUrl: './product-form.component.html',
    styleUrl: './product-form.component.css'
})
export class ProductFormComponent implements OnInit {
    private fb = inject(FormBuilder);
    private route = inject(ActivatedRoute);
    private router = inject(Router);
    private apiService = inject(ApiService);

    productForm!: FormGroup;
    isEditMode = signal(false);
    productId = signal<number | null>(null);
    isSubmitting = signal(false);

    ngOnInit(): void {
        this.initForm();

        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.isEditMode.set(true);
            this.productId.set(parseInt(id));
            this.loadProduct(this.productId()!);
        }
    }

    initForm(): void {
        this.productForm = this.fb.group({
            name: ['', [Validators.required, Validators.minLength(3)]],
            description: ['', [Validators.required, Validators.minLength(5)]],
            price: [0, [Validators.required, Validators.min(0.01)]],
            stock: [0, [Validators.required, Validators.min(0)]],
            image: ['https://images.unsplash.com/photo-1690985210992-3a5f9e1aaaaf?w=400&h=400&fit=crop', [Validators.required]]
        });
    }

    loadProduct(id: number): void {
        this.apiService.getProductById(id).subscribe({
            next: (product) => {
                this.productForm.patchValue(product);
            },
            error: (error) => {
                console.error('Error loading product:', error);
                this.router.navigate(['/admin']);
            }
        });
    }

    onSubmit(): void {
        if (this.productForm.valid && !this.isSubmitting()) {
            this.isSubmitting.set(true);
            const formValue = this.productForm.value;
            console.log(formValue);

            if (this.isEditMode() && this.productId()) {
                this.apiService.updateProduct(this.productId()!, formValue).subscribe({
                    next: () => {
                        this.router.navigate(['/admin']);
                    },
                    error: (error) => {
                        console.error('Error updating product:', error);
                        this.isSubmitting.set(false);
                    }
                });
            } else {
                this.apiService.createProduct(formValue).subscribe({
                    next: () => {
                        this.router.navigate(['/admin']);
                    },
                    error: (error) => {
                        console.error('Error creating product:', error);
                        this.isSubmitting.set(false);
                    }
                });
            }
        } else {
            // Mark all fields as touched to show validation errors
            Object.keys(this.productForm.controls).forEach(key => {
                this.productForm.get(key)?.markAsTouched();
            });
        }
    }

    onCancel(): void {
        this.router.navigate(['/admin']);
    }

    getErrorMessage(fieldName: string): string {
        const control = this.productForm.get(fieldName);
        if (control?.hasError('required')) {
            return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`;
        }
        if (control?.hasError('minLength')) {
            return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} must be at least ${control.errors?.['minLength'].requiredLength} characters`;
        }
        if (control?.hasError('min')) {
            return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} must be at least ${control.errors?.['min'].min}`;
        }
        return '';
    }
}
