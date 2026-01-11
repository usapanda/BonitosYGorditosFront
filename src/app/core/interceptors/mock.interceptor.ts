import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { of, delay } from 'rxjs';
import { MOCK_PRODUCTS, MOCK_SALES } from '../data/mock-data';

export const mockInterceptor: HttpInterceptorFn = (req, next) => {
    const { url, method } = req;

    // Mock GET /api/products with pagination and search
    if (url.includes('/api/products') && method === 'GET' && !url.match(/\/api\/products\/\d+$/)) {
        const urlParams = new URL(url, 'http://localhost').searchParams;
        const page = parseInt(urlParams.get('page') || '0');
        const size = parseInt(urlParams.get('size') || '8');
        const search = urlParams.get('search') || '';

        let filteredProducts = MOCK_PRODUCTS;

        // Apply search filter
        if (search) {
            const searchLower = search.toLowerCase();
            filteredProducts = MOCK_PRODUCTS.filter(p =>
                p.name.toLowerCase().includes(searchLower) ||
                p.description.toLowerCase().includes(searchLower)
            );
        }

        // Apply pagination
        const start = page * size;
        const end = start + size;
        const paginatedProducts = filteredProducts.slice(start, end);

        return of(new HttpResponse({ status: 200, body: paginatedProducts }));
    }

    // Mock GET /api/products/:id
    if (url.match(/\/api\/products\/\d+$/) && method === 'GET') {
        const id = parseInt(url.split('/').pop() || '0');
        const product = MOCK_PRODUCTS.find(p => p.id === id);

        if (product) {
            return of(new HttpResponse({ status: 200, body: product }));
        } else {
            return of(new HttpResponse({ status: 404, body: { error: 'Product not found' } }));
        }
    }

    // Mock POST /api/products
    if (url.includes('/api/products') && method === 'POST') {
        const newProduct = {
            id: MOCK_PRODUCTS.length + 1,
            ...req.body as any
        };
        MOCK_PRODUCTS.push(newProduct);
        return of(new HttpResponse({ status: 201, body: newProduct }));
    }

    // Mock PUT /api/products/:id
    if (url.match(/\/api\/products\/\d+$/) && method === 'PUT') {
        const id = parseInt(url.split('/').pop() || '0');
        const index = MOCK_PRODUCTS.findIndex(p => p.id === id);

        if (index > -1) {
            MOCK_PRODUCTS[index] = { ...MOCK_PRODUCTS[index], ...req.body as any };
            return of(new HttpResponse({ status: 200, body: MOCK_PRODUCTS[index] }));
        } else {
            return of(new HttpResponse({ status: 404, body: { error: 'Product not found' } }));
        }
    }

    // Mock DELETE /api/products/:id
    if (url.match(/\/api\/products\/\d+$/) && method === 'DELETE') {
        const id = parseInt(url.split('/').pop() || '0');
        const index = MOCK_PRODUCTS.findIndex(p => p.id === id);

        if (index > -1) {
            MOCK_PRODUCTS.splice(index, 1);
            return of(new HttpResponse({ status: 204 }));
        } else {
            return of(new HttpResponse({ status: 404, body: { error: 'Product not found' } }));
        }
    }

    // Mock GET /api/sales
    if (url.includes('/api/sales') && method === 'GET') {
        return of(new HttpResponse({ status: 200, body: MOCK_SALES }));
    }

    // Mock POST /api/sales
    if (url.includes('/api/sales') && method === 'POST') {
        const newSale = {
            id: MOCK_SALES.length + 1,
            ...req.body as any
        };
        MOCK_SALES.push(newSale);
        return of(new HttpResponse({ status: 201, body: newSale }));
    }

    // Pass through any other requests
    return next(req);
};
