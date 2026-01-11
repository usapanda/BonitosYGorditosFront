import { Product } from '../models/product.model';
import { Sale } from '../models/sale.model';

export const MOCK_PRODUCTS: Product[] = [
    {
        id: 1,
        name: 'Wireless Headphones',
        description: 'Premium noise-cancelling wireless headphones with 30-hour battery life',
        price: 199.99,
        stock: 45,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop'
    },
    {
        id: 2,
        name: 'Smart Watch',
        description: 'Fitness tracker with heart rate monitor and GPS',
        price: 299.99,
        stock: 32,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop'
    },
    {
        id: 3,
        name: 'Laptop Stand',
        description: 'Ergonomic aluminum laptop stand for better posture',
        price: 49.99,
        stock: 78,
        image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop'
    },
    {
        id: 4,
        name: 'Mechanical Keyboard',
        description: 'RGB backlit mechanical keyboard with blue switches',
        price: 129.99,
        stock: 56,
        image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop'
    },
    {
        id: 5,
        name: 'Wireless Mouse',
        description: 'Ergonomic wireless mouse with precision tracking',
        price: 39.99,
        stock: 120,
        image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop'
    },
    {
        id: 6,
        name: 'USB-C Hub',
        description: '7-in-1 USB-C hub with HDMI, USB 3.0, and SD card reader',
        price: 59.99,
        stock: 64,
        image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=400&fit=crop'
    },
    {
        id: 7,
        name: 'Webcam HD',
        description: '1080p HD webcam with auto-focus and built-in microphone',
        price: 79.99,
        stock: 41,
        image: 'https://images.unsplash.com/photo-1593642532400-2682810df593?w=400&h=400&fit=crop'
    },
    {
        id: 8,
        name: 'Phone Case',
        description: 'Protective phone case with shock absorption',
        price: 24.99,
        stock: 200,
        image: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&h=400&fit=crop'
    },
    {
        id: 9,
        name: 'Portable Charger',
        description: '20000mAh portable charger with fast charging',
        price: 44.99,
        stock: 88,
        image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&h=400&fit=crop'
    },
    {
        id: 10,
        name: 'Bluetooth Speaker',
        description: 'Waterproof Bluetooth speaker with 360° sound',
        price: 89.99,
        stock: 52,
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop'
    },
    {
        id: 11,
        name: 'Desk Lamp',
        description: 'LED desk lamp with adjustable brightness and color temperature',
        price: 34.99,
        stock: 95,
        image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop'
    },
    {
        id: 12,
        name: 'Monitor 27"',
        description: '27-inch 4K UHD monitor with HDR support',
        price: 399.99,
        stock: 23,
        image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=400&fit=crop'
    },
    {
        id: 13,
        name: 'Gaming Chair',
        description: 'Ergonomic gaming chair with lumbar support',
        price: 249.99,
        stock: 18,
        image: 'https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=400&h=400&fit=crop'
    },
    {
        id: 14,
        name: 'Drawing Tablet',
        description: 'Digital drawing tablet with pressure sensitivity',
        price: 179.99,
        stock: 34,
        image: 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=400&h=400&fit=crop'
    },
    {
        id: 15,
        name: 'External SSD',
        description: '1TB portable SSD with USB 3.2 Gen 2',
        price: 119.99,
        stock: 67,
        image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&h=400&fit=crop'
    },
    {
        id: 16,
        name: 'Cable Organizer',
        description: 'Silicone cable organizer set for desk management',
        price: 14.99,
        stock: 150,
        image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=400&fit=crop'
    },
    {
        id: 17,
        name: 'Ring Light',
        description: '10-inch LED ring light with tripod stand',
        price: 54.99,
        stock: 72,
        image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=400&h=400&fit=crop'
    },
    {
        id: 18,
        name: 'Microphone',
        description: 'USB condenser microphone for streaming and podcasting',
        price: 99.99,
        stock: 44,
        image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=400&h=400&fit=crop'
    },
    {
        id: 19,
        name: 'Screen Protector',
        description: 'Tempered glass screen protector with anti-glare coating',
        price: 19.99,
        stock: 180,
        image: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&h=400&fit=crop'
    },
    {
        id: 20,
        name: 'Laptop Bag',
        description: 'Water-resistant laptop bag with multiple compartments',
        price: 69.99,
        stock: 58,
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop'
    },
    {
        id: 21,
        name: 'Wireless Earbuds',
        description: 'True wireless earbuds with active noise cancellation',
        price: 149.99,
        stock: 91,
        image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop'
    },
    {
        id: 22,
        name: 'Tablet Stand',
        description: 'Adjustable tablet stand for hands-free viewing',
        price: 29.99,
        stock: 105,
        image: 'https://images.unsplash.com/photo-1585790050230-5dd28404f869?w=400&h=400&fit=crop'
    },
    {
        id: 23,
        name: 'Fitness Tracker',
        description: 'Activity tracker with sleep monitoring and heart rate sensor',
        price: 79.99,
        stock: 63,
        image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&h=400&fit=crop'
    },
    {
        id: 24,
        name: 'Smart Plug',
        description: 'WiFi smart plug with voice control compatibility',
        price: 24.99,
        stock: 140,
        image: 'https://images.unsplash.com/photo-1558089687-e5e5e5d8e3f7?w=400&h=400&fit=crop'
    },
    {
        id: 25,
        name: 'Desk Organizer',
        description: 'Bamboo desk organizer with multiple compartments',
        price: 39.99,
        stock: 82,
        image: 'https://images.unsplash.com/photo-1587467512961-120760940315?w=400&h=400&fit=crop'
    },
    {
        id: 26,
        name: 'Cooling Pad',
        description: 'Laptop cooling pad with adjustable fan speed',
        price: 34.99,
        stock: 71,
        image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=400&fit=crop'
    },
    {
        id: 27,
        name: 'HDMI Cable',
        description: '6ft HDMI 2.1 cable with 8K support',
        price: 19.99,
        stock: 200,
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop'
    },
    {
        id: 28,
        name: 'Mousepad',
        description: 'Extended gaming mousepad with non-slip rubber base',
        price: 24.99,
        stock: 125,
        image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=400&h=400&fit=crop'
    },
    {
        id: 29,
        name: 'Phone Holder',
        description: 'Magnetic car phone holder with 360° rotation',
        price: 19.99,
        stock: 156,
        image: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&h=400&fit=crop'
    },
    {
        id: 30,
        name: 'Surge Protector',
        description: '12-outlet surge protector with USB charging ports',
        price: 44.99,
        stock: 89,
        image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=400&fit=crop'
    },
    {
        id: 31,
        name: 'Webcam Cover',
        description: 'Privacy webcam cover slider for laptops and tablets',
        price: 9.99,
        stock: 250,
        image: 'https://images.unsplash.com/photo-1593642532400-2682810df593?w=400&h=400&fit=crop'
    },
    {
        id: 32,
        name: 'Graphics Tablet',
        description: 'Professional graphics tablet with 8192 pressure levels',
        price: 349.99,
        stock: 15,
        image: 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=400&h=400&fit=crop'
    },
    {
        id: 33,
        name: 'Monitor Arm',
        description: 'Adjustable monitor arm with gas spring for easy positioning',
        price: 89.99,
        stock: 42,
        image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=400&fit=crop'
    },
    {
        id: 34,
        name: 'Keyboard Wrist Rest',
        description: 'Memory foam keyboard wrist rest for comfort',
        price: 19.99,
        stock: 134,
        image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop'
    },
    {
        id: 35,
        name: 'USB Flash Drive',
        description: '128GB USB 3.0 flash drive with keychain design',
        price: 24.99,
        stock: 175,
        image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&h=400&fit=crop'
    },
    {
        id: 36,
        name: 'Laptop Sleeve',
        description: '15-inch laptop sleeve with soft interior lining',
        price: 29.99,
        stock: 98,
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop'
    },
    {
        id: 37,
        name: 'Stylus Pen',
        description: 'Precision stylus pen for tablets and touchscreens',
        price: 34.99,
        stock: 87,
        image: 'https://images.unsplash.com/photo-1585790050230-5dd28404f869?w=400&h=400&fit=crop'
    },
    {
        id: 38,
        name: 'Document Scanner',
        description: 'Portable document scanner with OCR software',
        price: 159.99,
        stock: 28,
        image: 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=400&h=400&fit=crop'
    },
    {
        id: 39,
        name: 'LED Strip Lights',
        description: '16ft RGB LED strip lights with remote control',
        price: 29.99,
        stock: 112,
        image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=400&h=400&fit=crop'
    },
    {
        id: 40,
        name: 'Printer Paper',
        description: '500 sheets of premium white printer paper',
        price: 14.99,
        stock: 220,
        image: 'https://images.unsplash.com/photo-1587467512961-120760940315?w=400&h=400&fit=crop'
    },
    {
        id: 41,
        name: 'Wireless Charger',
        description: 'Fast wireless charging pad for smartphones',
        price: 29.99,
        stock: 103,
        image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&h=400&fit=crop'
    },
    {
        id: 42,
        name: 'Headset Stand',
        description: 'RGB headset stand with USB hub',
        price: 39.99,
        stock: 76,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop'
    },
    {
        id: 43,
        name: 'Portable Monitor',
        description: '15.6-inch portable USB-C monitor',
        price: 199.99,
        stock: 31,
        image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=400&fit=crop'
    },
    {
        id: 44,
        name: 'Cable Clips',
        description: 'Adhesive cable clips for cable management',
        price: 9.99,
        stock: 280,
        image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=400&fit=crop'
    },
    {
        id: 45,
        name: 'Laptop Privacy Screen',
        description: 'Anti-spy privacy screen filter for 15.6-inch laptops',
        price: 39.99,
        stock: 54,
        image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop'
    },
    {
        id: 46,
        name: 'Cleaning Kit',
        description: 'Electronics cleaning kit with microfiber cloths',
        price: 19.99,
        stock: 145,
        image: 'https://images.unsplash.com/photo-1587467512961-120760940315?w=400&h=400&fit=crop'
    },
    {
        id: 47,
        name: 'Docking Station',
        description: 'Universal laptop docking station with dual monitor support',
        price: 179.99,
        stock: 26,
        image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=400&fit=crop'
    },
    {
        id: 48,
        name: 'Presentation Clicker',
        description: 'Wireless presentation remote with laser pointer',
        price: 24.99,
        stock: 92,
        image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop'
    },
    {
        id: 49,
        name: 'Anti-Fatigue Mat',
        description: 'Ergonomic anti-fatigue standing desk mat',
        price: 49.99,
        stock: 61,
        image: 'https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=400&h=400&fit=crop'
    },
    {
        id: 50,
        name: 'Smart Light Bulb',
        description: 'WiFi smart LED bulb with color changing',
        price: 19.99,
        stock: 167,
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop'
    }
];

export const MOCK_SALES: Sale[] = [
    {
        id: 1,
        date: '2026-01-09T10:30:00',
        invoiceNumber: 'INV-2026-001',
        customer: 'John Doe',
        total: 449.98,
        status: 'completed',
        details: [
            {
                product: MOCK_PRODUCTS[0],
                quantity: 2,
                unitPrice: 199.99,
                subtotal: 399.98
            },
            {
                product: MOCK_PRODUCTS[4],
                quantity: 1,
                unitPrice: 39.99,
                subtotal: 39.99
            }
        ]
    },
    {
        id: 2,
        date: '2026-01-09T14:15:00',
        invoiceNumber: 'INV-2026-002',
        customer: 'Jane Smith',
        total: 299.99,
        status: 'completed',
        details: [
            {
                product: MOCK_PRODUCTS[1],
                quantity: 1,
                unitPrice: 299.99,
                subtotal: 299.99
            }
        ]
    }
];
