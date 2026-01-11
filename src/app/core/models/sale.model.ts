import { Product } from './product.model';

export interface Sale {
    id: number;
    date: string;
    invoiceNumber: string;
    customer: string;
    total: number;
    status: string;
    details: SaleDetail[];
}

export interface SaleDetail {
    product: Product;
    quantity: number;
    unitPrice: number;
    subtotal: number;
}
