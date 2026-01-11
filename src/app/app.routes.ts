import { Routes } from '@angular/router';
import { LandingComponent } from './features/landing/landing.component';
import { ProductDetailComponent } from './features/product-detail/product-detail.component';
import { CartComponent } from './features/cart/cart.component';
import { AdminComponent } from './features/admin/admin.component';
import { ProductFormComponent } from './features/admin/product-form/product-form.component';

export const routes: Routes = [
    { path: '', component: LandingComponent },
    { path: 'product/:id', component: ProductDetailComponent },
    { path: 'cart', component: CartComponent },
    { path: 'admin', component: AdminComponent },
    { path: 'admin/product/new', component: ProductFormComponent },
    { path: 'admin/product/edit/:id', component: ProductFormComponent },
    { path: '**', redirectTo: '' }
];
