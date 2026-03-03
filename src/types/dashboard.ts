
export type ListingStatus = 'active' | 'pending' | 'sold' | 'inactive';

export interface DashboardListing {
    id: string;
    title: string;
    description: string;
    price: string;
    location: string;
    industry: string;
    category?: string;
    status: ListingStatus;
    is_verified: boolean;
    company_name?: string;
    cui?: string;
    years_in_business?: number;
    revenue_annual?: string;
    ebitda?: string;
    employees?: number;
    views: number;
    inquiries: number;
    createdAt: string;
    image?: string;
    visibility: 'public' | 'unlisted';
    gallery_urls?: string[];
    verification_document_urls?: string[];
    user?: {
        full_name: string;
        email: string;
    };
}

export interface ListingFormData {
    title: string;
    description: string;
    price: string;
    location: string;
    city?: string;
    country?: string;
    industry: string;
    category: string;
    visibility?: 'public' | 'unlisted';
    company_name?: string;
    cui?: string;
    years_in_business?: string;
    revenue_annual?: string;
    ebitda?: string;
    employees?: string;
    image?: string;
    gallery_urls?: string[];
    verification_document_urls?: string[];
}
