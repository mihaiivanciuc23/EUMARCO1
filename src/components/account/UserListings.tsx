'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/utils/supabase/client'
import { useAuth } from '@/components/AuthProvider'
import { useLanguage } from '@/components/LanguageProvider'
import { t } from '@/lib/translations'
import { DashboardListing, ListingFormData } from '@/types/dashboard'
import ListingsTable from '@/components/dashboard/listings/ListingsTable'
import AddListingModal from '@/components/dashboard/listings/AddListingModal'
import { Loader2, Plus, Edit } from 'lucide-react'

const supabase = createClient()

export default function UserListings() {
    const { user } = useAuth()
    const { language } = useLanguage()
    const [listings, setListings] = useState<DashboardListing[]>([])
    const [loading, setLoading] = useState(true)
    const [isAddModalOpen, setIsAddModalOpen] = useState(false)
    const [editingListing, setEditingListing] = useState<DashboardListing | null>(null)
    const [hasSellerAccess, setHasSellerAccess] = useState(false)
    const [hasBuyerAccess, setHasBuyerAccess] = useState(false)
    const [hasSellerAddon, setHasSellerAddon] = useState(false)
    const [modalCategory, setModalCategory] = useState<'companies' | 'investors'>('companies')

    useEffect(() => {
        if (user) {
            fetchUserAccess()
            fetchListings()
        }
    }, [user])

    const fetchUserAccess = async () => {
        if (!user) return
        const { data } = await supabase
            .from('subscriptions')
            .select('package_id, has_seller_addon')
            .eq('user_id', user.id)
            .eq('status', 'active')
            .gt('end_date', new Date().toISOString())

        if (data && data.length > 0) {
            const hasSeller = data.some(s => s.package_id.includes('seller') || s.package_id.includes('franchise') || s.has_seller_addon)
            const hasBuyer = data.some(s => s.package_id.includes('buyer'))
            setHasSellerAccess(hasSeller)
            setHasBuyerAccess(hasBuyer)
            setHasSellerAddon(data.some(s => s.has_seller_addon))
        } else {
            // Default free access
            setHasSellerAccess(true)
            setHasBuyerAccess(false)
        }
    }

    const fetchListings = async () => {
        if (!user) return
        setLoading(true)
        const { data, error } = await supabase
            .from('listings')
            .select('*')
            .eq('user_id', user.id)
            .order('created_at', { ascending: false })

        if (error) {
            console.error('Error fetching listings:', error)
        } else {
            setListings(data.map(l => ({
                id: l.id,
                title: l.title.en,
                description: l.description.en,
                price: l.price,
                location: l.location,
                industry: l.industry,
                category: l.category,
                status: l.status,
                is_verified: l.is_verified,
                company_name: l.company_name,
                cui: l.cui,
                years_in_business: l.years_in_business,
                revenue_annual: l.revenue_annual,
                ebitda: l.ebitda,
                employees: l.employees,
                views: l.views,
                inquiries: l.inquiries,
                createdAt: l.created_at,
                image: l.image_url,
                visibility: l.visibility,
                verification_document_urls: l.verification_document_urls || [],
                gallery_urls: l.gallery_urls || []
            })))
        }
        setLoading(false)
    }

    const handleAddListing = async (data: ListingFormData) => {
        if (!user) return
        try {
            const res = await fetch('/api/listings/create', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            })
            if (!res.ok) throw new Error('Failed to create listing')
            fetchListings()
            setIsAddModalOpen(false)
        } catch (error: any) {
            alert('Error adding listing: ' + error.message)
        }
    }

    const handleEditSubmit = async (data: ListingFormData) => {
        if (!editingListing) return
        const { error } = await supabase
            .from('listings')
            .update({
                title: { en: data.title },
                description: { en: data.description },
                price: data.price,
                location: { en: data.location },
                industry: { en: data.industry },
                category: data.category,
                company_name: data.company_name,
                cui: data.cui,
                years_in_business: data.category === 'investors' && data.years_in_business?.startsWith('range')
                    ? parseInt(data.years_in_business.replace('range', ''), 10)
                    : (data.years_in_business ? parseInt(data.years_in_business.toString(), 10) : null),
                revenue_annual: data.revenue_annual,
                ebitda: data.ebitda,
                employees: data.category === 'investors' && data.employees?.startsWith('range')
                    ? parseInt(data.employees.replace('range', ''), 10)
                    : (data.employees ? parseInt(data.employees.toString(), 10) : null),
                image_url: data.image,
                gallery_urls: data.gallery_urls,
                verification_document_urls: data.verification_document_urls
            })
            .eq('id', editingListing.id)

        if (error) {
            alert('Error updating listing: ' + error.message)
        } else {
            fetchListings()
            setIsAddModalOpen(false)
            setEditingListing(null)
        }
    }

    const handleDelete = async (id: string) => {
        if (confirm('Are you sure you want to delete this listing?')) {
            const { error } = await supabase
                .from('listings')
                .delete()
                .eq('id', id)

            if (error) {
                console.error('Error deleting listing:', error)
            } else {
                setListings(listings.filter(l => l.id !== id))
            }
        }
    }

    const openEditModal = (listing: DashboardListing) => {
        setEditingListing(listing)
        setModalCategory(listing.category as any || 'companies')
        setIsAddModalOpen(true)
    }

    if (loading) return (
        <div className="flex justify-center p-12">
            <Loader2 className="animate-spin text-blue-600" size={32} />
        </div>
    )

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-gray-900">{t('dashboard.menu.listings', language)}</h3>
                <div className="flex gap-2">
                    {hasSellerAccess && (
                        <button
                            onClick={() => {
                                const sellerListings = listings.filter(l => l.category !== 'investors')
                                setModalCategory('companies')
                                if (sellerListings.length >= 1) {
                                    openEditModal(sellerListings[0])
                                } else {
                                    setIsAddModalOpen(true)
                                }
                            }}
                            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors text-sm"
                        >
                            {listings.filter(l => l.category !== 'investors').length >= 1 ? <Edit size={16} /> : <Plus size={16} />}
                            {listings.filter(l => l.category !== 'investors').length >= 1 ? t('addListingModal.editListing', language) : t('dashboardListings.insertAdPublish', language)}
                        </button>
                    )}
                    {(hasBuyerAccess || hasSellerAddon) && (
                        <button
                            onClick={() => {
                                const investorListings = listings.filter(l => l.category === 'investors')
                                setModalCategory('investors')
                                if (investorListings.length >= 1) {
                                    openEditModal(investorListings[0])
                                } else {
                                    setIsAddModalOpen(true)
                                }
                            }}
                            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 text-white font-medium hover:bg-emerald-700 transition-colors text-sm"
                        >
                            {listings.filter(l => l.category === 'investors').length >= 1 ? <Edit size={16} /> : <Plus size={16} />}
                            {listings.filter(l => l.category === 'investors').length >= 1 ? t('addListingModal.editListing', language) : 'Add Investor Listing'}
                        </button>
                    )}
                </div>
            </div>

            {listings.length === 0 ? (
                <div className="bg-gray-50 border border-dashed border-gray-200 rounded-xl p-12 text-center">
                    <p className="text-gray-500">You don't have any active listings yet.</p>
                </div>
            ) : (
                <ListingsTable
                    listings={listings}
                    onEdit={openEditModal}
                    onDelete={handleDelete}
                    viewMode="my-listings"
                />
            )}

            <AddListingModal
                isOpen={isAddModalOpen}
                onClose={() => {
                    setIsAddModalOpen(false)
                    setEditingListing(null)
                }}
                onSubmit={editingListing ? handleEditSubmit : handleAddListing}
                initialData={editingListing ? {
                    title: editingListing.title,
                    description: editingListing.description,
                    price: editingListing.price,
                    location: editingListing.location,
                    industry: editingListing.industry,
                    category: editingListing.category || 'companies',
                    company_name: editingListing.company_name,
                    cui: editingListing.cui,
                    years_in_business: editingListing.years_in_business?.toString(),
                    revenue_annual: editingListing.revenue_annual,
                    ebitda: editingListing.ebitda,
                    employees: editingListing.employees?.toString(),
                    image: editingListing.image,
                    gallery_urls: (editingListing as any).gallery_urls,
                    verification_document_urls: (editingListing as any).verification_document_urls
                } : undefined}
                isEditing={!!editingListing}
                hasSellerAddon={hasSellerAddon}
                defaultCategory={modalCategory}
            />
        </div>
    )
}
