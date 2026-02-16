'use client'

import PageHeader from '@/components/layout/PageHeader'
import { motion } from 'framer-motion'
import { Filter, Lock, Globe, Check } from 'lucide-react'
import Link from 'next/link'
import { useLanguage } from '@/components/LanguageProvider'
import { t } from '@/lib/translations'

import PublicListingsView from '@/components/listings/PublicListingsView'
import AddListingModal from '@/components/dashboard/listings/AddListingModal'
import { ListingFormData } from '@/types/dashboard'
import { useAuth } from '@/components/AuthProvider'
import { Loader2, Plus } from 'lucide-react'
import { useEffect, useState, Suspense } from 'react'
import { createClient } from '@/utils/supabase/client'
import { ListingSkeleton } from '@/components/ui/Skeleton'

const supabase = createClient()

export default function ListingsPage() {
    const { language } = useLanguage()
    const { user } = useAuth()
    const [listings, setListings] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [activeTab, setActiveTab] = useState<'companies' | 'real-estate' | 'partnerships'>('companies')

    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        const directId = urlParams.get('id');
        fetchListings(directId)
    }, [])

    const fetchListings = async (directId?: string | null) => {
        setLoading(true)

        // Base query
        let query = supabase
            .from('listings')
            .select('*')
            .eq('status', 'active')

        // If no direct ID, only show public listings
        if (!directId) {
            query = query.eq('visibility', 'public')
        }

        const { data, error } = await query.order('created_at', { ascending: false })

        if (error) {
            console.error('Error fetching listings:', error)
        } else if (data) {
            setListings(data.map(l => ({
                id: l.id,
                title: l.title,
                description: l.description,
                price: l.price,
                location: l.location,
                industry: l.industry,
                is_verified: l.is_verified,
                image: l.image_url,
                visibility: l.visibility,
                company_name: l.company_name,
                cui: l.cui,
                years_in_business: l.years_in_business,
                revenue_annual: l.revenue_annual,
                ebitda: l.ebitda,
                employees: l.employees,
                user_id: l.user_id,
                views: l.views || 0,
                inquiries: l.inquiries || 0,
            })))
        }
        setLoading(false)
    }



    const filteredListings = listings.filter(listing => {
        const ind = typeof listing.industry === 'string' ? listing.industry : listing.industry?.['en'] || '';
        if (activeTab === 'companies') return ind !== 'Real Estate' && ind !== 'Partnership';
        if (activeTab === 'real-estate') return ind === 'Real Estate';
        if (activeTab === 'partnerships') return ind === 'Partnership';
        return true;
    })

    const sections = [
        // ... sections array stays same ...
        {
            title: t('listings.section1Title', language),
            description: t('listings.section1Desc', language),
            features: [
                t('listings.section1Feature1', language),
                t('listings.section1Feature2', language),
                t('listings.section1Feature3', language)
            ],
            target: t('listings.section1Target', language)
        },
        // ...
        {
            title: t('listings.section2Title', language),
            description: t('listings.section2Desc', language),
            features: [
                t('listings.section2Feature1', language),
                t('listings.section2Feature2', language),
                t('listings.section2Feature3', language)
            ],
            target: t('listings.section2Target', language)
        },
        // ...
        {
            title: t('listings.section3Title', language),
            description: t('listings.section3Desc', language),
            features: [
                t('listings.section3Feature1', language),
                t('listings.section3Feature2', language),
                t('listings.section3Feature3', language)
            ],
            target: t('listings.section3Target', language)
        }
    ]

    return (
        <div className="min-h-screen bg-navy-950">
            <PageHeader
                title={t('listings.title', language)}
                accentText={t('listings.badge', language)}
                description={t('listings.description', language)}
            />

            <section className="pb-24 px-6 container mx-auto">
                {/* Stats Pills - Keep these, user didn't ask to remove */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 -mt-8 relative z-20">
                    <div className="bg-white p-6 rounded-2xl flex items-center gap-4 shadow-xl shadow-black/10 border border-gray-100">
                        <Check className="text-green-500" /> <span className="text-black font-bold">{t('listings.pill1', language)}</span>
                    </div>
                    <div className="bg-white p-6 rounded-2xl flex items-center gap-4 shadow-xl shadow-black/10 border border-gray-100">
                        <Lock className="text-gray-600" /> <span className="text-black font-bold">{t('listings.pill2', language)}</span>
                    </div>
                    <div className="bg-white p-6 rounded-2xl flex items-center gap-4 shadow-xl shadow-black/10 border border-gray-100">
                        <Globe className="text-blue-500" /> <span className="text-black font-bold">{t('listings.pill3', language)}</span>
                    </div>
                </div>

                {/* Main Content Area */}
                <div className="space-y-16">

                    {/* Interactive Tabbed Listings Section (Replaces Static List) */}
                    <div id="listings-view" className="scroll-mt-32">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
                            <div className="text-left">
                                <h2 className="text-3xl md:text-5xl font-black text-white mb-4">{t('listings.exploreOpportunities', language)}</h2>
                                <p className="text-blue-100/60 text-lg max-w-2xl">
                                    {loading ? t('listings.loadingOpportunities', language) : `${filteredListings.length} ${t('listings.foundOpportunities', language)}`}
                                </p>
                            </div>


                        </div>

                        {/* Custom Tabs */}
                        <div className="flex flex-wrap justify-center gap-4 mb-10">
                            {[
                                { id: 'companies', label: t('listings.catCompanies', language) },
                                { id: 'real-estate', label: t('listings.catRealEstate', language) },
                                { id: 'partnerships', label: t('listings.catPartnerships', language) }
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id as any)}
                                    className={`px-8 py-4 rounded-xl font-bold text-sm uppercase tracking-wider transition-all shadow-lg ${activeTab === tab.id
                                        ? 'bg-accent text-white shadow-accent/25 scale-105 ring-2 ring-accent ring-offset-2 ring-offset-navy-900'
                                        : 'bg-white/10 text-white hover:bg-white/20 backdrop-blur-md'
                                        }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        {/* Dynamic Listings View */}
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            {loading ? (
                                <div className="space-y-6">
                                    <ListingSkeleton />
                                    <ListingSkeleton />
                                    <ListingSkeleton />
                                </div>
                            ) : (
                                <Suspense fallback={<div className="flex justify-center p-12"><Loader2 className="animate-spin text-white" /></div>}>
                                    <PublicListingsView listings={filteredListings} />
                                </Suspense>
                            )}
                        </motion.div>
                    </div>

                    {/* Information Sections (Moved below listings) */}
                    <div className="space-y-10">
                        {sections.map((section, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="bg-white p-10 md:p-14 rounded-[32px] md:flex items-center justify-between gap-12 shadow-2xl shadow-black/20 hover:shadow-accent/5 transition-all group"
                            >
                                <div className="flex-1">
                                    <span className="text-accent text-sm font-bold tracking-widest uppercase mb-4 block">{t('listings.targetGroup', language)}: {section.target}</span>
                                    <h3 className="text-3xl md:text-4xl font-black text-blue-950 mb-6">{section.title}</h3>
                                    <p className="text-blue-900/60 mb-8 text-xl leading-relaxed font-medium">{section.description}</p>
                                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                                        {section.features.map((feature, i) => (
                                            <li key={i} className="flex items-start gap-3 text-blue-900/60 font-semibold text-sm">
                                                <div className="mt-1 w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                                                    <Check className="text-accent" size={14} />
                                                </div>
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>


        </div>
    )
}
