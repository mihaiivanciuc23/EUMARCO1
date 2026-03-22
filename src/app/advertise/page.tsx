'use client'

import PageHeader from '@/components/layout/PageHeader'
import { motion } from 'framer-motion'
import { Check, Lock, Brain, Plus, ShoppingCart, ArrowRight } from 'lucide-react'
import { useLanguage } from '@/components/LanguageProvider'
import { t } from '@/lib/translations'
import { useAuth } from '@/components/AuthProvider'
import { useState, useEffect } from 'react'
import AddListingModal from '@/components/dashboard/listings/AddListingModal'
import { ListingFormData } from '@/types/dashboard'
import { createClient } from '@/utils/supabase/client'
import Link from 'next/link'
import { useAdmin } from '@/hooks/useAdmin'

const supabase = createClient()

export default function AdvertisePage() {
    const { language } = useLanguage()
    const { user } = useAuth()
    const { isAdmin } = useAdmin()
    const [isAddModalOpen, setIsAddModalOpen] = useState(false)
    const [isBuyerOnly, setIsBuyerOnly] = useState(false)
    const [hasBuyerPackage, setHasBuyerPackage] = useState(false)
    const [hasSellerAddon, setHasSellerAddon] = useState(false)
    const [sellerLimit, setSellerLimit] = useState(0)
    const [buyerLimit, setBuyerLimit] = useState(0)
    const [sellerCount, setSellerCount] = useState(0)
    const [investorCount, setInvestorCount] = useState(0)
    const [modalCategory, setModalCategory] = useState('companies')
    const [checkingRole, setCheckingRole] = useState(true)
    const [existingSellerListing, setExistingSellerListing] = useState<any | null>(null)
    const [existingInvestorListing, setExistingInvestorListing] = useState<any | null>(null)
    const [editingListing, setEditingListing] = useState<any | null>(null)

    useEffect(() => {
        async function checkRoleAndLimit() {
            if (!user) { setCheckingRole(false); return }
            const { data: subs } = await supabase
                .from('subscriptions').select('package_id, has_seller_addon')
                .eq('user_id', user.id).eq('status', 'active').gt('end_date', new Date().toISOString())
            
            let sellerLimit = 0
            let buyerLimit = 0

            subs?.forEach(s => {
                if (s.package_id.includes('franchise-premium')) {
                    sellerLimit += 5
                    buyerLimit += 5
                } else if (s.package_id.includes('franchise-standard')) {
                    sellerLimit += 1
                    buyerLimit += 1
                } else if (s.package_id.includes('seller')) {
                    sellerLimit += 1
                } else if (s.package_id.includes('buyer')) {
                    buyerLimit += 1
                }
                if (s.has_seller_addon) sellerLimit += 1
            })

            const { data: activeListings } = await supabase
                .from('listings').select('id, category, title, status')
                .eq('user_id', user.id)
                .in('status', ['active', 'pending'])

            const sellerCount = activeListings ? activeListings.filter(l => l.category !== 'investors').length : 0
            const investorCount = activeListings ? activeListings.filter(l => l.category === 'investors').length : 0

            setHasBuyerPackage(buyerLimit > 0)
            setHasSellerAddon(subs?.some(s => s.has_seller_addon) || false)
            setIsBuyerOnly(buyerLimit > 0 && sellerLimit === 0)
            setExistingSellerListing(activeListings?.find(l => l.category !== 'investors') || null)
            setExistingInvestorListing(activeListings?.find(l => l.category === 'investors') || null)
            
            // Store total counts/limits for UI logic
            setSellerLimit(sellerLimit)
            setBuyerLimit(buyerLimit)
            setSellerCount(sellerCount)
            setInvestorCount(investorCount)
            
            setCheckingRole(false)
        }
        checkRoleAndLimit()
    }, [user])

    const handleEditSubmit = async (data: ListingFormData) => {
        if (!editingListing) return
        const { error } = await supabase.from('listings').update({
            title: { en: data.title }, description: { en: data.description }, price: data.price,
            location: { en: data.location }, industry: { en: data.industry }, category: data.category,
            company_name: data.company_name, cui: data.cui,
            years_in_business: data.years_in_business ? parseInt(data.years_in_business.toString().replace('range', ''), 10) : null,
            revenue_annual: data.revenue_annual, ebitda: data.ebitda,
            employees: data.employees ? parseInt(data.employees.toString().replace('range', ''), 10) : null,
            image_url: data.image, visibility: data.visibility || 'public', gallery_urls: data.gallery_urls,
        }).eq('id', editingListing.id)
        if (error) alert('Error: ' + error.message)
        else { alert('Updated!'); setIsAddModalOpen(false); setEditingListing(null) }
    }

    const handleAddListing = async (data: ListingFormData) => {
        if (!user) { alert('Please log in.'); return }
        const isInvestor = data.category === 'investors'
        
        try {
            const res = await fetch('/api/listings/create', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            })
            const result = await res.json()
            if (!res.ok) throw new Error(result.error || 'Failed to create listing')
            
            alert('Submitted! Pending approval.');
            window.location.reload(); // Refresh to update limits/listings
        } catch (error: any) {
            alert('Error: ' + error.message)
        }
    }

    const cards = [
        {
            label: 'SELLER',
            icon: Plus,
            iconColor: '#0050e6',
            iconBg: '#f0f4ff',
            titleKey: 'advertisePage.sellBusiness',
            descKey: 'advertisePage.sellBusinessDesc',
            footerKey: 'advertisePage.requiresSeller',
            renderCTA: () => {
                if (!user) return (
                    <Link href="/register" className="btn btn-primary w-full justify-center" style={{ height: 48 }}>
                        {t('advertisePage.startNowBtn', language)}
                    </Link>
                )
                if (isBuyerOnly) return (
                    <div className="py-3 px-4 text-xs font-semibold text-center"
                        style={{ backgroundColor: '#fffbeb', border: '1px solid #fde68a', borderRadius: '4px', color: '#92400e' }}>
                        {t('advertisePage.buyerRoleWarning', language)}
                    </div>
                )
                if (sellerCount >= sellerLimit && sellerLimit > 0 && existingSellerListing) return (
                    <div className="space-y-2 w-full">
                        <div className="py-2 px-3 text-xs font-semibold text-center"
                            style={{ backgroundColor: '#f0f4ff', border: '1px solid #c7d7ff', borderRadius: '4px', color: '#0050e6' }}>
                            {t('advertisePage.activeListingNotice', language)}
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <a href={`/listings?id=${existingSellerListing.id}`} target="_blank" rel="noopener noreferrer"
                                className="btn btn-outline text-xs h-10 justify-center">
                                {t('advertisePage.viewListingBtn', language)}
                            </a>
                            <button onClick={() => { setModalCategory('companies'); setEditingListing(existingSellerListing); setIsAddModalOpen(true) }}
                                className="btn btn-primary text-xs h-10 justify-center">
                                {t('advertisePage.editListingBtn', language)}
                            </button>
                        </div>
                    </div>
                )
                return (
                    <button
                        onClick={() => { setModalCategory('companies'); setEditingListing(null); setIsAddModalOpen(true) }}
                        className="btn btn-primary w-full justify-center" style={{ height: 48 }}>
                        {t('listings.postListing', language)}
                    </button>
                )
            }
        },
        {
            label: 'FRANCHISE',
            icon: Brain,
            iconColor: '#0050e6',
            iconBg: '#f4f4f2',
            titleKey: 'advertisePage.expandFranchise',
            descKey: 'advertisePage.expandFranchiseDesc',
            footerKey: 'advertisePage.dedicatedFranchisors',
            dark: true,
            renderCTA: () => (
                <Link href="/packages" className="btn w-full justify-center" style={{ height: 48, backgroundColor: '#fafaf8', color: '#0f0f0e' }}>
                    {t('advertisePage.viewFranchisePackagesBtn', language)}
                </Link>
            )
        },
        {
            label: 'BUYER / INVESTOR',
            icon: ShoppingCart,
            iconColor: '#1a8a5a',
            iconBg: '#f0fff4',
            titleKey: 'advertisePage.areYouInvestor',
            descKey: 'advertisePage.investorDesc',
            footerKey: 'advertisePage.requiresBuyer',
            renderCTA: () => {
                if (user && hasBuyerPackage) {
                    if (investorCount >= buyerLimit && buyerLimit > 0 && existingInvestorListing) return (
                        <div className="space-y-2 w-full">
                            <div className="py-2 px-3 text-xs font-semibold text-center"
                                style={{ backgroundColor: '#f0fff4', border: '1px solid #bbf7d0', borderRadius: '4px', color: '#1a8a5a' }}>
                                {t('advertisePage.activeListingNotice', language)}
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                                <Link href="/listings?tab=investors" className="btn btn-outline text-xs h-10 justify-center">
                                    {t('advertisePage.viewOffersBtn', language)}
                                </Link>
                                <button onClick={() => { setModalCategory('investors'); setEditingListing(existingInvestorListing); setIsAddModalOpen(true) }}
                                    className="btn btn-primary text-xs h-10 justify-center" style={{ backgroundColor: '#1a8a5a' }}>
                                    {t('advertisePage.editListingBtn', language)}
                                </button>
                            </div>
                        </div>
                    )
                    return (
                        <div className="space-y-2 w-full">
                            <button
                                onClick={() => { setModalCategory('investors'); setEditingListing(null); setIsAddModalOpen(true) }}
                                className="btn btn-primary w-full justify-center" style={{ height: 48 }}>
                                {t('advertisePage.postInvestorAdBtn', language)}
                            </button>
                            <Link href="/listings" className="btn btn-outline w-full justify-center text-xs" style={{ height: 40 }}>
                                {t('advertisePage.viewOffersBtn', language)}
                            </Link>
                        </div>
                    )
                }
                return (
                    <Link href="/packages" className="btn btn-primary w-full justify-center" style={{ height: 48 }}>
                        {t('advertisePage.discoverPackagesBtn', language)}
                    </Link>
                )
            }
        },
    ]

    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#fafaf8' }}>
            <PageHeader
                title={t('advertise.title', language)}
                accentText={t('advertise.badge', language)}
                description={t('advertise.description', language)}
            />

            {/* Benefits strip */}
            <div style={{ backgroundColor: '#f4f4f2', borderBottom: '1px solid #e8e8e4' }}>
                <div className="container mx-auto px-6" style={{ maxWidth: '1320px' }}>
                    <div className="grid grid-cols-1 md:grid-cols-3">
                        {[
                            { icon: Check, text: t('advertise.benefit1', language), color: '#1a8a5a' },
                            { icon: Lock, text: t('advertise.benefit2', language), color: '#6b6b68' },
                            { icon: Brain, text: t('advertise.benefit3', language), color: '#0050e6' },
                        ].map(({ icon: Icon, text, color }, i) => (
                            <div
                                key={i}
                                className="flex items-center gap-3 py-5 px-6"
                                style={{ borderRight: i < 2 ? '1px solid #e8e8e4' : 'none' }}
                            >
                                <Icon size={16} style={{ color, flexShrink: 0 }} strokeWidth={1.5} />
                                <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#0f0f0e' }}>{text}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Path cards */}
            <section className="py-20 px-6">
                <div className="container mx-auto" style={{ maxWidth: '1320px' }}>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {cards.map((card, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.08, duration: 0.4 }}
                                className="flex flex-col"
                                style={{
                                    backgroundColor: card.dark ? '#0f0f0e' : '#ffffff',
                                    border: `1px solid ${card.dark ? '#2a2a28' : '#e8e8e4'}`,
                                    borderRadius: '6px',
                                    padding: '2rem',
                                    transition: 'box-shadow 200ms, transform 200ms',
                                }}
                                onMouseEnter={e => {
                                    (e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 32px rgba(0,0,0,0.08)'
                                        ; (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)'
                                }}
                                onMouseLeave={e => {
                                    (e.currentTarget as HTMLDivElement).style.boxShadow = 'none'
                                        ; (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'
                                }}
                            >
                                {/* Icon */}
                                <div
                                    className="w-12 h-12 flex items-center justify-center mb-5 flex-shrink-0"
                                    style={{ backgroundColor: card.dark ? '#1a1a18' : card.iconBg, borderRadius: '4px', border: `1px solid ${card.dark ? '#2a2a28' : '#e8e8e4'}` }}
                                >
                                    <card.icon size={20} strokeWidth={1.5} style={{ color: card.dark ? '#6b6b68' : card.iconColor }} />
                                </div>

                                <span
                                    className={card.dark ? '' : 'label'}
                                    style={card.dark ? { fontSize: '0.6875rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#6b6b68', marginBottom: '1rem', display: 'block' } : { marginBottom: '1rem', display: 'block' }}
                                >
                                    {card.label}
                                </span>

                                <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: card.dark ? '#fafaf8' : '#0f0f0e', letterSpacing: '-0.01em', marginBottom: '0.75rem' }}>
                                    {t(card.titleKey, language)}
                                </h3>

                                <p style={{ fontSize: '0.875rem', color: '#6b6b68', lineHeight: 1.7, marginBottom: '1.75rem', flexGrow: 1 }}>
                                    {t(card.descKey, language)}
                                </p>

                                <div className="mt-auto space-y-3">
                                    {card.renderCTA()}
                                </div>

                                <p style={{ fontSize: '0.6875rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#6b6b68', marginTop: '1rem', textAlign: 'center' }}>
                                    {((card.label === 'SELLER' && sellerLimit > 0) || (card.label === 'BUYER / INVESTOR' && buyerLimit > 0)) 
                                        ? (language === 'ro' ? 'Pachet Activ' : 'Active Package')
                                        : t(card.footerKey, language)}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <AddListingModal
                isOpen={isAddModalOpen}
                onClose={() => { setIsAddModalOpen(false); setEditingListing(null) }}
                onSubmit={editingListing ? handleEditSubmit : handleAddListing}
                initialData={editingListing ? {
                    title: editingListing.title?.en || editingListing.title,
                    description: editingListing.description?.en || editingListing.description,
                    price: editingListing.price,
                    location: editingListing.location?.en || editingListing.location,
                    industry: editingListing.industry?.en || editingListing.industry,
                    category: editingListing.category || 'Business for Sale',
                    company_name: editingListing.company_name,
                    cui: editingListing.cui,
                    years_in_business: editingListing.years_in_business ? `range${editingListing.years_in_business.toString().replace('range', '')}` : undefined,
                    revenue_annual: editingListing.revenue_annual,
                    ebitda: editingListing.ebitda,
                    employees: editingListing.employees ? `range${editingListing.employees.toString().replace('range', '')}` : undefined,
                    image: editingListing.image_url,
                    visibility: editingListing.visibility || 'public',
                    gallery_urls: editingListing.gallery_urls,
                } : undefined}
                isEditing={!!editingListing}
                hasSellerAddon={hasSellerAddon}
                defaultCategory={modalCategory}
            />
        </div>
    )
}
