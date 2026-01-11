import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Product } from '../models/product.model';
import { Sale } from '../models/sale.model';

@Injectable({
    providedIn: 'root'
})
export class ApiService {
    private apiUrl = environment.apiUrl;

    constructor(private http: HttpClient) { }

    // Product endpoints
    getProducts(page: number = 0, size: number = 8, search?: string): Observable<Product[]> {
        let params = new HttpParams()
            .set('page', page.toString())
            .set('size', size.toString());

        if (search) {
            params = params.set('search', search);
        }

        return this.http.get<Product[]>(`${this.apiUrl}/api/products`, { params });
    }

    getProductById(id: number): Observable<Product> {
        return this.http.get<Product>(`${this.apiUrl}/api/products/${id}`);
    }

    createProduct(product: Omit<Product, 'id'>): Observable<Product> {
        return this.http.post<Product>(`${this.apiUrl}/api/products`, product);
    }

    updateProduct(id: number, product: Partial<Product>): Observable<Product> {
        return this.http.put<Product>(`${this.apiUrl}/api/products/${id}`, product);
    }

    deleteProduct(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/api/products/${id}`);
    }

    // Sale endpoints
    getSales(): Observable<Sale[]> {
        return this.http.get<Sale[]>(`${this.apiUrl}/api/sales`);
    }

    createSale(sale: Omit<Sale, 'id'>): Observable<Sale> {
        return this.http.post<Sale>(`${this.apiUrl}/api/sales`, sale);
    }

    getSalesSummary(startDate: string, endDate: string): Observable<any[]> {
        const params = new HttpParams()
            .set('startDate', startDate)
            .set('endDate', endDate);
        return this.http.get<any[]>(`${this.apiUrl}/api/products/sales-summary`, { params });
    }

    recordSaleViaSP(saleData: {
        invoiceNumber: string,
        customer: string,
        status: string,
        notes?: string,
        productId: number,
        quantity: number
    }): Observable<string> {
        let params = new HttpParams()
            .set('invoiceNumber', saleData.invoiceNumber)
            .set('customer', saleData.customer)
            .set('status', saleData.status)
            .set('productId', saleData.productId.toString())
            .set('quantity', saleData.quantity.toString());

        if (saleData.notes) {
            params = params.set('notes', saleData.notes);
        }

        return this.http.post(`${this.apiUrl}/api/products/record-sale-sp`, null, {
            params,
            responseType: 'text'
        });
    }
}
