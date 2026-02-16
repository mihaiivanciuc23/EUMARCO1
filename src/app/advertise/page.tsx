'use client'

import PageHeader from '@/components/layout/PageHeader'
import { motion } from 'framer-motion'
import { Check, Lock, Brain, LogIn, UserPlus, Plus, ShoppingCart } from 'lucide-react'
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
    const [hasSellerAddon, setHasSellerAddon] = useState(false)
    const [checkingRole, setCheckingRole] = useState(true)

    const [listingCount, setListingCount] = useState<number | null>(null)
    const [existingListing, setExistingListing] = useState<any | null>(null)

    useEffect(() => {
        async function checkRoleAndLimit() {
            if (!user) {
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
                setHasSellerAddon(data.some(s => s.has_seller_addon))
                setIsBuyerOnly(hasBuyer && !hasSeller)
            }
            setCheckingRole(false)

            // 2. Check Listing Limit
            const { data: listings, count, error } = await supabase
                .from('listings')
                .select('*', { count: 'exact' })
                .eq('user_id', user.id)
                .limit(1)

            if (!error && count !== null) {
                setListingCount(count)
                if (listings && listings.length > 0) {
                    setExistingListing(listings[0])
                }
                console.log('[AdvertisePage] Listing count:', count)
            }
        }
        checkRoleAndLimit()
    }, [user])

    const handleEditSubmit = async (data: ListingFormData) => {
        if (!existingListing) return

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
                years_in_business: data.years_in_business ? parseInt(data.years_in_business) : null,
                revenue_annual: data.revenue_annual,
                ebitda: data.ebitda,
                employees: data.employees ? parseInt(data.employees) : null,
                image_url: data.image,
                visibility: data.visibility || 'public',
                gallery_urls: data.gallery_urls
            })
            .eq('id', existingListing.id)

        if (error) {
            console.error('Error updating listing:', error)
            alert('Error updating listing: ' + error.message)
        } else {
            alert('Listing updated successfully!')
            setIsAddModalOpen(false)
            // Refresh data logic could be here if needed
        }
    }

    const handleAddListing = async (data: ListingFormData) => {
        if (!user) {
            alert('Please log in to submit a listing.')
            return
        }

        if (!isAdmin && listingCount !== null && listingCount >= 1) {
            alert(language === 'ro' ? 'Limita de anunțuri atinsă (Max 1).' : 'Listing limit reached (Max 1).')
            return
        }

        const { error } = await supabase
            .from('listings')
            .insert({
                user_id: user.id,
                title: { en: data.title },
                description: { en: data.description },
                price: data.price,
                location: { en: data.location },
                industry: { en: data.industry },
                category: data.category, // Ensure category is passed if it exists in schema, otherwise might error if column missing. Assuming it exists or is optional.
                status: 'pending',
                is_verified: false,
                company_name: data.company_name,
                cui: data.cui,
                years_in_business: data.years_in_business ? parseInt(data.years_in_business) : null,
                revenue_annual: data.revenue_annual,
                ebitda: data.ebitda,
                employees: data.employees ? parseInt(data.employees) : null,
                image_url: data.image,
                visibility: data.visibility || 'public',
                gallery_urls: data.gallery_urls
            })

        if (error) {
            console.error('Error adding listing:', error)
            alert('Error adding listing: ' + error.message)
        } else {
            alert('Listing submitted successfully! It will appear on the site once approved.')
            setIsAddModalOpen(false)
        }
    }

    return (
        <div className="min-h-screen bg-navy-950">
            <PageHeader
                title={t('advertise.title', language)}
                accentText={t('advertise.badge', language)}
                description={t('advertise.description', language)}
            />

            <section className="pb-24 px-6 container mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 -mt-8 relative z-20">
                    <div className="bg-white p-6 rounded-xl flex items-center gap-4 shadow-lg border border-slate-100">
                        <Check className="text-green-500" /> <span className="text-blue-950 font-bold">{t('advertise.benefit1', language)}</span>
                    </div>
                    <div className="bg-white p-6 rounded-xl flex items-center gap-4 shadow-lg border border-slate-100">
                        <Lock className="text-blue-900/40" /> <span className="text-blue-950 font-bold">{t('advertise.benefit2', language)}</span>
                    </div>
                    <div className="bg-white p-6 rounded-xl flex items-center gap-4 shadow-lg border border-slate-100">
                        <Brain className="text-purple-500" /> <span className="text-blue-950 font-bold">{t('advertise.benefit3', language)}</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
                    {/* Seller Path */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl flex flex-col items-center text-center"
                    >
                        <div className="w-20 h-20 bg-blue-100 rounded-3xl flex items-center justify-center text-blue-600 mb-6">
                            <Plus size={40} strokeWidth={2.5} />
                        </div>
                        <h3 className="text-2xl font-black text-blue-950 mb-4">
                            {language === 'ro' ? 'Vinde o Afacere' : 'Sell a Business'}
                        </h3>
                        <p className="text-blue-900/60 mb-8 font-medium">
                            {language === 'ro'
                                ? 'Cauți un investitor strategic sau vrei să vinzi compania? Publică un anunț și ajunge la mii de investitori verificați.'
                                : 'Looking for a strategic investor or want to sell your company? Post an ad and reach thousands of verified investors.'}
                        </p>
                        {user ? (
                            <div className="w-full">
                                {isBuyerOnly ? (
                                    <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-2xl text-yellow-800 text-sm font-medium mb-2">
                                        {language === 'ro'
                                            ? 'Contul tău are rol de Cumpărător. Doar Vânzătorii pot publica anunțuri.'
                                            : 'Your account has a Buyer role. Only Sellers can post listings.'}
                                    </div>
                                ) : (
                                    <div className="flex flex-col gap-2">
                                        <motion.button
                                            whileHover={!isAdmin && listingCount && listingCount >= 1 ? {} : { scale: 1.05 }}
                                            whileTap={!isAdmin && listingCount && listingCount >= 1 ? {} : { scale: 0.95 }}
                                            onClick={() => setIsAddModalOpen(true)}
                                            disabled={!!(!isAdmin && listingCount && listingCount >= 1 && !existingListing)}
                                            className={`w-full py-4 rounded-2xl font-black shadow-lg transition-all ${!isAdmin && listingCount && listingCount >= 1
                                                ? 'hidden'
                                                : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-blue-500/20'
                                                }`}
                                        >
                                            {t('listings.postListing', language)}
                                        </motion.button>

                                        {listingCount && listingCount >= 1 && existingListing && (
                                            <div className="flex flex-col gap-2 w-full">
                                                <div className="p-3 bg-blue-50 border border-blue-100 rounded-xl mb-2 text-center">
                                                    <p className="text-xs text-blue-800 font-bold">
                                                        {language === 'ro' ? 'Ai deja un anunț activ.' : 'You already have an active listing.'}
                                                    </p>
                                                </div>

                                                <div className="grid grid-cols-2 gap-2">
                                                    <a
                                                        href={`/listings?id=${existingListing.id}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="flex items-center justify-center gap-2 py-3 bg-white border-2 border-blue-600 text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition-colors"
                                                    >
                                                        {language === 'ro' ? 'Vezi' : 'View'}
                                                    </a>
                                                    <button
                                                        onClick={() => setIsAddModalOpen(true)}
                                                        className="flex items-center justify-center gap-2 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20"
                                                    >
                                                        {language === 'ro' ? 'Editează' : 'Edit'}
                                                    </button>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        ) : (
                            <Link href="/register" className="w-full bg-blue-600 text-white py-4 rounded-2xl font-black shadow-lg shadow-blue-500/20 text-center">
                                {language === 'ro' ? 'Începe Acum' : 'Start Now'}
                            </Link>
                        )}
                        <p className="mt-4 text-[10px] text-blue-900/40 uppercase tracking-widest font-black">
                            {language === 'ro' ? 'Necesită Pachet Seller' : 'Requires Seller Package'}
                        </p>
                    </motion.div>

                    {/* Franchisor Path */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-navy-900 p-8 rounded-[2.5rem] border border-white/5 shadow-xl flex flex-col items-center text-center text-white"
                    >
                        <div className="w-20 h-20 bg-accent/20 rounded-3xl flex items-center justify-center text-accent mb-6">
                            <Brain size={40} strokeWidth={2.5} />
                        </div>
                        <h3 className="text-2xl font-black mb-4">
                            {language === 'ro' ? 'Extinde o Franciză' : 'Expand a Franchise'}
                        </h3>
                        <p className="text-blue-100/60 mb-8 font-medium">
                            {language === 'ro'
                                ? 'Ai un concept de succes și vrei să-l transformi într-o rețea europeană? Găsește parteneri de franciză aici.'
                                : 'Have a successful concept and want to turn it into a European network? Find franchise partners here.'}
                        </p>
                        <Link href="/packages" className="w-full bg-white text-navy-950 py-4 rounded-2xl font-black shadow-lg shadow-white/10 text-center">
                            {language === 'ro' ? 'Vezi Pachete Franciză' : 'View Franchise Packages'}
                        </Link>
                        <p className="mt-4 text-[10px] text-accent font-black uppercase tracking-widest">
                            {language === 'ro' ? 'Dedicated Franchisors' : 'Dedicated Franchisors'}
                        </p>
                    </motion.div>
                </div>

                {/* Buyer Role Prompt */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-3xl mx-auto bg-blue-50/50 p-8 rounded-3xl text-center border border-blue-100"
                >
                    <div className="flex items-center justify-center gap-3 mb-4 text-blue-600">
                        <ShoppingCart size={24} />
                        <h3 className="text-xl font-bold">
                            {language === 'ro' ? 'Ești Investitor?' : 'Are you an Investor?'}
                        </h3>
                    </div>
                    <p className="text-blue-900/60 mb-6 font-medium text-sm">
                        {language === 'ro'
                            ? 'Dacă vrei să vezi datele financiare detaliate ale companiilor și să contactezi vnzătorii, ai nevoie de un pachet de Cumpărător (Buyer).'
                            : 'If you want to view detailed financial data of companies and contact sellers, you need a Buyer package.'}
                    </p>
                    <Link href="/packages" className="inline-flex items-center gap-2 text-blue-600 font-black hover:gap-3 transition-all">
                        {language === 'ro' ? 'Vezi Oferte Investitori' : 'View Investor Offers'}
                        <span className="text-xl">→</span>
                    </Link>
                </motion.div>
            </section>

            <AddListingModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                onSubmit={existingListing ? handleEditSubmit : handleAddListing}
                initialData={existingListing ? {
                    title: existingListing.title?.en || existingListing.title,
                    description: existingListing.description?.en || existingListing.description,
                    price: existingListing.price,
                    location: existingListing.location?.en || existingListing.location,
                    industry: existingListing.industry?.en || existingListing.industry,
                    category: existingListing.category || 'Business for Sale',
                    company_name: existingListing.company_name,
                    cui: existingListing.cui,
                    years_in_business: existingListing.years_in_business?.toString(),
                    revenue_annual: existingListing.revenue_annual,
                    ebitda: existingListing.ebitda,
                    employees: existingListing.employees?.toString(),
                    image: existingListing.image_url,
                    visibility: existingListing.visibility || 'public',
                    gallery_urls: existingListing.gallery_urls
                } : undefined}
                isEditing={!!existingListing}
                hasSellerAddon={hasSellerAddon}
            />
        </div>
    )
}
