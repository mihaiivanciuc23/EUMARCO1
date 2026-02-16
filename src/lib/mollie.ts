import { createMollieClient, PaymentMethod } from '@mollie/api-client';

if (!process.env.MOLLIE_API_KEY) {
    throw new Error('MOLLIE_API_KEY is not set in environment variables');
}

export const mollieClient = createMollieClient({
    apiKey: process.env.MOLLIE_API_KEY,
});

export interface PackageData {
    type: 'seller' | 'buyer' | 'franchise'
    tier: string
    price: string
    duration: string
}

export const PACKAGE_PRICES: Record<string, number> = {
    // Seller packages
    'seller-premium': 450,
    'seller-pro': 250,
    'seller-standard': 100,

    // Buyer packages
    'buyer-premium': 500,
    'buyer-pro': 300,
    'buyer-standard': 150,

    // Franchise packages
    'franchise-premium': 3600,
    'franchise-standard': 1050,
}

export const SELLER_ADDON_PRICES: Record<string, number> = {
    'buyer-premium': 200,
    'buyer-pro': 100,
    'buyer-standard': 50,
}

export const PACKAGE_DURATIONS: Record<string, number> = {
    // Seller packages (months)
    'seller-premium': 6,
    'seller-pro': 3,
    'seller-standard': 1,

    // Buyer packages (months)
    'buyer-premium': 6,
    'buyer-pro': 3,
    'buyer-standard': 1,

    // Franchise packages (months)
    'franchise-premium': 12,
    'franchise-standard': 6,
}
