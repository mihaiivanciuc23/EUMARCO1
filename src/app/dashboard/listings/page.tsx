'use client'

import { Suspense, useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Plus, List, CheckCircle2, AlertCircle, LayoutDashboard, Globe, Lock, Search, Filter, HelpCircle, Briefcase, TrendingUp, LayoutGrid, Edit, Loader2 } from 'lucide-react'
import ListingsTable from '@/components/dashboard/listings/ListingsTable'
import AddListingModal from '@/components/dashboard/listings/AddListingModal'
import { DashboardListing, ListingFormData } from '@/types/dashboard'
import { t } from '@/lib/translations'
import { createClient } from '@/utils/supabase/client'
import { useAuth } from '@/components/AuthProvider'
import { TableRowSkeleton } from '@/components/ui/Skeleton'
import { useAdmin } from '@/hooks/useAdmin'
import { useLanguage } from '@/components/LanguageProvider'

const supabase = createClient()

function DashboardListingsContent() {
    const { user } = useAuth()
    const { isAdmin, loading: adminLoading } = useAdmin()
    const { language } = useLanguage()
    const [listings, setListings] = useState<DashboardListing[]>([])
    const [loading, setLoading] = useState(true)
    const [isAddModalOpen, setIsAddModalOpen] = useState(false)
    const [editingListing, setEditingListing] = useState<DashboardListing | null>(null)
    const [viewMode, setViewMode] = useState<'my-listings' | 'all-listings'>('my-listings')
    const [isBuyerOnly, setIsBuyerOnly] = useState(false)
    const [hasSellerAccess, setHasSellerAccess] = useState(false)
    const [hasBuyerAccess, setHasBuyerAccess] = useState(false)
    const [hasSellerAddon, setHasSellerAddon] = useState(false)
    const [modalCategory, setModalCategory] = useState<'companies' | 'investors' | 'franchises'>('companies')
    const [hasFranchiseAccess, setHasFranchiseAccess] = useState(false)
    const [checkingRole, setCheckingRole] = useState(true)

    const searchParams = useSearchParams()
    const action = searchParams.get('action')

    useEffect(() => {
        async function checkRole() {
            if (!user) {
                setCheckingRole(false)
                return
            }

            if (isAdmin) {
                setIsBuyerOnly(false)
                setCheckingRole(false)
                return
            }

            const { data } = await supabase
                .from('subscriptions')
                .select('package_id, has_seller_addon')
                .eq('user_id', user.id)
                .eq('status', 'active')
                .gt('end_date', new Date().toISOString())

            if (data && data.length > 0) {
                const hasSeller = data.some(s => s.package_id.includes('seller') || s.package_id.includes('franchise') || s.has_seller_addon)
                const hasBuyer = data.some(s => s.package_id.includes('buyer'))
                const hasFranchise = data.some(s => s.package_id.includes('franchise'))
                setHasSellerAccess(hasSeller)
                setHasBuyerAccess(hasBuyer)
                setHasFranchiseAccess(hasFranchise)
                setHasSellerAddon(data.some(s => s.has_seller_addon))
                setIsBuyerOnly(hasBuyer && !hasSeller)
            } else if (data?.length === 0 && !isAdmin) {
                // Failsafe: if no active sub, assume basic free seller access if that's the default, but let's restrict to safe values
                setHasSellerAccess(true) // Free users are sellers
                setHasBuyerAccess(false)
            }
            setCheckingRole(false)
        }
        checkRole()
    }, [user])

    useEffect(() => {
        if (action === 'new-listing' && user && !isAddModalOpen) {
            // Check if user has seller or buyer access to set default category
            async function setInitialCategory() {
                let retryCount = 0
                const maxRetries = 5

                const check = async () => {
                    const { data: subs } = await supabase
                        .from('subscriptions').select('package_id')
                        .eq('user_id', user?.id).eq('status', 'active')

                    const hasSeller = subs?.some(s => s.package_id.includes('seller'))
                    const hasFranchise = subs?.some(s => s.package_id.includes('franchise'))
                    const hasBuyer = subs?.some(s => s.package_id.includes('buyer'))

                    if (hasSeller || hasFranchise || hasBuyer || retryCount >= maxRetries) {
                        if (hasFranchise) setModalCategory('franchises')
                        else if (hasSeller) setModalCategory('companies')
                        else if (hasBuyer) setModalCategory('investors')
                        setIsAddModalOpen(true)
                    } else {
                        retryCount++
                        setTimeout(check, 1000)
                    }
                }
                check()
            }
            setInitialCategory()
        }
    }, [action, user, isAddModalOpen])

    useEffect(() => {
        if (user) {
            fetchListings()
        }
    }, [user, viewMode])

    const fetchListings = async () => {
        setLoading(true)
        let query = supabase
            .from('listings')
            .select('*')
            .order('created_at', { ascending: false })

        if (viewMode === 'my-listings' && user) {
            query = query.eq('user_id', user.id)
        } else if (viewMode === 'all-listings' && !isAdmin) {
            // Guard against non-admins trying to fetch all listings
            query = query.eq('user_id', user?.id)
            setViewMode('my-listings')
        }

        const { data, error } = await query

        if (error) {
            console.error('Error fetching listings:', error)
        } else {
            // Fetch user details for these listings
            const userIds = Array.from(new Set(data.map(l => l.user_id).filter(Boolean)))
            let userMap: Record<string, { full_name: string, email: string }> = {}

            if (userIds.length > 0) {
                const { data: profiles } = await supabase
                    .from('profiles')
                    .select('id, full_name, email')
                    .in('id', userIds)

                if (profiles) {
                    profiles.forEach(p => {
                        userMap[p.id] = { full_name: p.full_name, email: p.email }
                    })
                }
            }

            setListings(data.map(l => ({
                id: l.id,
                title: l.title.en, // Or handle multi-lang if needed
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
                user: l.user_id ? userMap[l.user_id] : undefined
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

            const result = await res.json()

            if (!res.ok) {
                throw new Error(result.error || 'Failed to create listing')
            }

            fetchListings()
            setIsAddModalOpen(false)
            // Optionally add success toast here
        } catch (error: any) {
            console.error('Error adding listing:', error)
            alert('Error adding listing: ' + error.message)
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
        setIsAddModalOpen(true)
    }

    const handleEditSubmit = async (data: ListingFormData) => {
        if (!editingListing) return

        console.log('[Edit] Submitting data:', {
            years_in_business: data.years_in_business,
            employees: data.employees,
            years_parsed: data.years_in_business ? parseInt(data.years_in_business.toString().replace('range', ''), 10) : null,
            employees_parsed: data.employees ? parseInt(data.employees.toString().replace('range', ''), 10) : null,
        })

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
            console.error('Error updating listing:', error)
            alert('Error updating listing: ' + error.message)
        } else {
            fetchListings()
            setIsAddModalOpen(false)
            setEditingListing(null)
        }
    }

    const handleToggleVerification = async (listingId: string, currentStatus: boolean) => {
        if (!isAdmin) return

        const newStatus = !currentStatus
        const { error } = await supabase
            .from('listings')
            .update({
                is_verified: newStatus,
                status: newStatus ? 'active' : 'pending'
            })
            .eq('id', listingId)

        if (error) {
            console.error('Error updating verification:', error)
            alert('Error updating status: ' + error.message)
        } else {
            setListings(listings.map(l => l.id === listingId ? { ...l, is_verified: newStatus, status: newStatus ? 'active' : 'pending' } : l))
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Listings</h1>
                    <p className="text-gray-500">You have {listings.length} listings registered.</p>
                </div>
                {!checkingRole && (
                    <div className="flex flex-col items-end gap-2 sm:flex-row sm:items-center">
                        {/* SELLER BUTTON */}
                        {(hasSellerAccess || isAdmin) && (
                            <div className="flex flex-col items-end gap-1">
                                <button
                                    onClick={() => {
                                        const sellerListings = listings.filter(l => l.category === 'companies' || l.category === 'Business for Sale')
                                        const isUnlimitedUser = user?.email === 'office@eumarco.com'
                                        setModalCategory('companies')
                                        if (!isUnlimitedUser && sellerListings.length >= 1 && !isAdmin) {
                                            openEditModal(sellerListings[0])
                                        } else {
                                            setIsAddModalOpen(true)
                                        }
                                    }}
                                    className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors shadow-lg w-fit bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/20"
                                >
                                    {(user?.email !== 'office@eumarco.com' && listings.filter(l => l.category === 'companies' || l.category === 'Business for Sale').length >= 1 && !isAdmin) ? <Edit size={20} /> : <Plus size={20} />}
                                    {(user?.email !== 'office@eumarco.com' && listings.filter(l => l.category === 'companies' || l.category === 'Business for Sale').length >= 1 && !isAdmin) ? t('addListingModal.editListing', language) : t('dashboardListings.insertAdPublish', language)}
                                </button>
                            </div>
                        )}

                        {/* FRANCHISE BUTTON */}
                        {(hasFranchiseAccess || isAdmin) && (
                            <div className="flex flex-col items-end gap-1">
                                <button
                                    onClick={() => {
                                        const franchiseListings = listings.filter(l => l.category === 'franchises')
                                        const isUnlimitedUser = user?.email === 'office@eumarco.com'
                                        setModalCategory('franchises')
                                        // For franchise, we might allow more, so let's check limit instead of just >= 1
                                        // But if they have 1 and it's a standard package, maybe they only get 1
                                        // For now, let's keep it simple: if admin, always allow add. If user, check if they have any.
                                        setIsAddModalOpen(true)
                                    }}
                                    className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors shadow-lg w-fit bg-orange-600 hover:bg-orange-700 text-white shadow-orange-600/20"
                                >
                                    <Plus size={20} />
                                    {t('dashboardListings.addFranchise', language)}
                                </button>
                            </div>
                        )}

                        {/* INVESTOR BUTTON */}
                        {(hasBuyerAccess || isAdmin || hasSellerAddon) && (
                            <div className="flex flex-col items-end gap-1">
                                <button
                                    onClick={() => {
                                        const investorListings = listings.filter(l => l.category === 'investors')
                                        const isUnlimitedUser = user?.email === 'office@eumarco.com'
                                        setModalCategory('investors')
                                        if (!isUnlimitedUser && investorListings.length >= 1) {
                                            openEditModal(investorListings[0])
                                        } else {
                                            setIsAddModalOpen(true)
                                        }
                                    }}
                                    className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors shadow-lg w-fit bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/20"
                                >
                                    {(user?.email !== 'office@eumarco.com' && listings.filter(l => l.category === 'investors').length >= 1) ? <Edit size={20} /> : <Plus size={20} />}
                                    {(user?.email !== 'office@eumarco.com' && listings.filter(l => l.category === 'investors').length >= 1) ? t('addListingModal.editListing', language) : 'Add Investor Listing'}
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Tabs */}
            <div className="border-b border-gray-200">
                <nav className="-mb-px flex gap-6">
                    <button
                        onClick={() => setViewMode('my-listings')}
                        className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${viewMode === 'my-listings'
                            ? 'border-blue-600 text-blue-600'
                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                            }`}
                    >
                        My Listings
                    </button>
                    {isAdmin && (
                        <button
                            onClick={() => setViewMode('all-listings')}
                            className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${viewMode === 'all-listings'
                                ? 'border-blue-600 text-blue-600'
                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                }`}
                        >
                            All Listings (Admin)
                        </button>
                    )}
                </nav>
            </div>

            {loading ? (
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider font-semibold">
                                <th className="px-6 py-4">Listing</th>
                                <th className="px-6 py-4">Price</th>
                                <th className="px-6 py-4">Stats</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            <TableRowSkeleton cols={5} />
                            <TableRowSkeleton cols={5} />
                            <TableRowSkeleton cols={5} />
                        </tbody>
                    </table>
                </div>
            ) : (
                <ListingsTable
                    listings={listings}
                    onEdit={openEditModal}
                    onDelete={handleDelete}
                    onToggleVerification={handleToggleVerification}
                    viewMode={viewMode}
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

export default function DashboardListingsPage() {
    return (
        <Suspense fallback={
            <div className="flex bg-[#fafaf8] min-h-screen pt-32 pb-24 px-6 items-center justify-center">
                <Loader2 className="animate-spin text-[#1a1a1a]" size={32} />
            </div>
        }>
            <DashboardListingsContent />
        </Suspense>
    )
}
