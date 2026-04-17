'use client'

import PageHeader from '@/components/layout/PageHeader'
import { motion } from 'framer-motion'
import { Filter, Lock, Globe, Check } from 'lucide-react'
import Link from 'next/link'
import { useLanguage } from '@/components/LanguageProvider'
import { t } from '@/lib/translations'

import PublicListingsView from '@/components/listings/PublicListingsView'
import { Loader2 } from 'lucide-react'
import { useEffect, useState, Suspense } from 'react'
import { createClient } from '@/utils/supabase/client'
import { ListingSkeleton } from '@/components/ui/Skeleton'

const supabase = createClient()

export default function ListingsPage() {
    const { language } = useLanguage()
    const [listings, setListings] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [activeTab, setActiveTab] = useState<'companies' | 'real-estate' | 'investors' | 'franchises'>('companies')
    const [searchText, setSearchText] = useState('')
    const [filterLocation, setFilterLocation] = useState('')
    const [filterPrice, setFilterPrice] = useState('')
    const [filterIndustry, setFilterIndustry] = useState('')
    const [filtersOpen, setFiltersOpen] = useState(false)

    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search)
        const directId = urlParams.get('id')
        fetchListings(directId)
    }, [])

    const fetchListings = async (directId?: string | null) => {
        setLoading(true)
        let query = supabase.from('listings').select('*').eq('status', 'active')
        if (!directId) query = query.eq('visibility', 'public')
        const { data, error } = await query.order('created_at', { ascending: false })

        if (!error && data) {
            setListings(data.map(l => ({
                id: l.id, title: l.title, description: l.description, price: l.price,
                location: l.location, industry: l.industry, category: l.category,
                is_verified: l.is_verified, image: l.image_url, visibility: l.visibility,
                company_name: l.company_name, cui: l.cui, years_in_business: l.years_in_business,
                revenue_annual: l.revenue_annual, ebitda: l.ebitda, employees: l.employees,
                user_id: l.user_id, views: l.views || 0, gallery_urls: l.gallery_urls,
            })))
        }
        setLoading(false)
    }

    // Static data for filters to match ad publishing
    const industryKeys = ['food', 'medicine', 'technology', 'realEstate', 'manufacturing', 'retail', 'services', 'energy', 'construction', 'logistics', 'other']
    const countryKeys = [
        'albania', 'andorra', 'austria', 'belarus', 'belgium', 'bosnia', 'bulgaria', 'croatia', 'cyprus', 'czechia', 'denmark', 'estonia', 'finland', 'france', 'germany', 'greece', 'hungary', 'iceland', 'ireland', 'italy', 'kosovo', 'latvia', 'liechtenstein', 'lithuania', 'luxembourg', 'malta', 'moldova', 'monaco', 'montenegro', 'netherlands', 'north_macedonia', 'norway', 'poland', 'portugal', 'romania', 'san_marino', 'serbia', 'slovakia', 'slovenia', 'spain', 'sweden', 'switzerland', 'ukraine', 'uk'
    ]

    const filteredListings = listings.filter(listing => {
        // --- Category tab filter ---
        let cat = listing.category || ''
        const catLower = cat.toLowerCase()
        if (catLower.includes('compan') || catLower.includes('unternehmen') || catLower.includes('aziende') || catLower.includes('empresas') || cat === 'Business for Sale') cat = 'companies'
        else if (catLower.includes('real estate') || catLower.includes('imobiliare') || catLower.includes('immobilien') || catLower.includes('immobiliare') || catLower.includes('bienes raíces')) cat = 'real-estate'
        else if (catLower.includes('investor') || catLower.includes('investori') || catLower.includes('investoren') || cat === 'investors') cat = 'investors'
        else if (catLower.includes('franchise') || catLower.includes('francize') || catLower.includes('franquicias')) cat = 'franchises'
        if (!cat) {
            const ind = typeof listing.industry === 'string' ? listing.industry : listing.industry?.['en'] || ''
            if (activeTab === 'companies') { if (ind === 'Real Estate' || ind === 'Investor') return false }
            else if (activeTab === 'real-estate') { if (ind !== 'Real Estate') return false }
            else if (activeTab === 'investors') { if (ind !== 'Investor') return false }
            else if (activeTab === 'franchises') { if (ind !== 'Franchise') return false }
        } else if (cat !== activeTab) return false

        // --- Search text filter ---
        if (searchText.trim()) {
            const q = searchText.toLowerCase()
            const title = typeof listing.title === 'string' ? listing.title : listing.title?.en || ''
            const desc = typeof listing.description === 'string' ? listing.description : listing.description?.en || ''
            const company = listing.company_name || ''
            if (!title.toLowerCase().includes(q) && !desc.toLowerCase().includes(q) && !company.toLowerCase().includes(q)) return false
        }

        // --- Location filter ---
        if (filterLocation.trim()) {
            const loc = typeof listing.location === 'string' ? listing.location : listing.location?.en || ''
            if (!loc.toLowerCase().includes(filterLocation.toLowerCase())) return false
        }

        // --- Industry filter ---
        if (filterIndustry) {
            const ind = typeof listing.industry === 'string' ? listing.industry : listing.industry?.en || ''
            if (ind !== filterIndustry) return false
        }

        // --- Price filter ---
        if (filterPrice) {
            const priceMap: Record<string, [number, number]> = {
                'under100k': [0, 100000],
                '100k-500k': [100000, 500000],
                '500k-1m': [500000, 1000000],
                '1m-5m': [1000000, 5000000],
                'over5m': [5000000, Infinity],
            }
            const range = priceMap[filterPrice]
            if (range && listing.price) {
                const p = parseFloat(listing.price.toString().replace(/[^0-9.]/g, ''))
                if (!isNaN(p) && (p < range[0] || p > range[1])) return false
            }
        }

        return true
    })

    const hasActiveFilters = searchText || filterLocation || filterPrice || filterIndustry
    const clearFilters = () => { setSearchText(''); setFilterLocation(''); setFilterPrice(''); setFilterIndustry('') }

    const tabs = [
        { id: 'companies', label: t('listings.catCompanies', language) },
        { id: 'real-estate', label: t('listings.catRealEstate', language) },
        { id: 'investors', label: t('listings.catInvestors', language) },
        { id: 'franchises', label: t('listings.catFranchises', language) },
    ]

    const sections = [
        {
            title: t('listings.section1Title', language), description: t('listings.section1Desc', language),
            features: [t('listings.section1Feature1', language), t('listings.section1Feature2', language), t('listings.section1Feature3', language)],
            target: t('listings.section1Target', language)
        },
        {
            title: t('listings.section2Title', language), description: t('listings.section2Desc', language),
            features: [t('listings.section2Feature1', language), t('listings.section2Feature2', language), t('listings.section2Feature3', language)],
            target: t('listings.section2Target', language)
        },
        {
            title: t('listings.section3Title', language), description: t('listings.section3Desc', language),
            features: [t('listings.section3Feature1', language), t('listings.section3Feature2', language), t('listings.section3Feature3', language)],
            target: t('listings.section3Target', language)
        },
    ]

    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#fafaf8' }}>
            <PageHeader
                title={t('listings.title', language)}
                accentText={t('listings.badge', language)}
                description={t('listings.description', language)}
            />

            {/* Stats strip — replaces pills that clashed */}
            <div style={{ backgroundColor: '#f4f4f2', borderBottom: '1px solid #e8e8e4' }}>
                <div className="container mx-auto px-6" style={{ maxWidth: '1320px' }}>
                    <div className="grid grid-cols-1 md:grid-cols-3 divide-x" style={{ borderColor: '#e8e8e4' }}>
                        {[
                            { icon: Check, text: t('listings.pill1', language), color: '#1a8a5a' },
                            { icon: Lock, text: t('listings.pill2', language), color: '#6b6b68' },
                            { icon: Globe, text: t('listings.pill3', language), color: '#0050e6' },
                        ].map(({ icon: Icon, text, color }, i) => (
                            <div
                                key={i}
                                className="flex items-center gap-3 py-5 px-6"
                                style={{ borderColor: '#e8e8e4' }}
                            >
                                <Icon size={16} style={{ color, flexShrink: 0 }} strokeWidth={1.5} />
                                <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#0f0f0e' }}>{text}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Main content */}
            <section className="py-20 px-6">
                <div className="container mx-auto" style={{ maxWidth: '1320px' }}>

                    {/* Control section (Header, Tabs, Filters) — more central */}
                    <div className="max-w-5xl mx-auto flex flex-col items-center w-full">
                        {/* Tab section header */}
                        <div className="mb-10 text-center">
                            <h2
                                style={{
                                    fontSize: 'clamp(1.75rem, 3vw, 2.25rem)',
                                    fontWeight: 700,
                                    letterSpacing: '-0.02em',
                                    color: '#0f0f0e',
                                    marginBottom: '0.5rem',
                                }}
                            >
                                {t('listings.exploreOpportunities', language)}
                            </h2>
                            <p style={{ color: '#6b6b68', fontSize: '0.875rem' }}>
                                {loading
                                    ? t('listings.loadingOpportunities', language)
                                    : `${filteredListings.length} ${t('listings.foundOpportunities', language)}`
                                }
                            </p>
                        </div>

                        {/* Tabs — centered */}
                        <div
                            className="flex flex-wrap gap-1 mb-8 p-1.5"
                            style={{
                                backgroundColor: '#f8f8f6',
                                border: '1px solid #e0e0db',
                                borderRadius: '8px',
                                display: 'inline-flex',
                                boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.02)',
                            }}
                        >
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id as any)}
                                    className="transition-all hover:text-[#0f0f0e]"
                                    style={{
                                        padding: '0.6rem 1.5rem',
                                        fontSize: '0.75rem',
                                        fontWeight: 700,
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.08em',
                                        borderRadius: '6px',
                                        color: activeTab === tab.id ? '#ffffff' : '#6b6b68',
                                        backgroundColor: activeTab === tab.id ? '#1a1a1a' : 'transparent',
                                        boxShadow: activeTab === tab.id ? '0 4px 12px rgba(0,0,0,0.1)' : 'none',
                                        border: activeTab === tab.id ? '1px solid #1a1a1a' : '1px solid transparent',
                                        transition: 'all 200ms ease-out',
                                    }}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        {/* Filter bar — centered */}
                        <div style={{ marginBottom: '1.5rem', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            {/* Toggle button */}
                            <div className="flex items-center justify-center gap-3 mb-3">
                                <button
                                    onClick={() => setFiltersOpen(v => !v)}
                                    style={{
                                        display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                                        padding: '0.5rem 1rem', fontSize: '0.8rem', fontWeight: 600,
                                        border: hasActiveFilters ? '1px solid #0050e6' : '1px solid #e8e8e4',
                                        borderRadius: '6px', cursor: 'pointer', transition: 'all 150ms',
                                        backgroundColor: hasActiveFilters ? '#eff4ff' : '#fff',
                                        color: hasActiveFilters ? '#0050e6' : '#6b6b68',
                                    }}
                                >
                                    <Filter size={14} />
                                    {t('listings.filters', language) || 'Filtre'}
                                    {hasActiveFilters && (
                                        <span style={{ background: '#0050e6', color: '#fff', borderRadius: '999px', fontSize: '0.65rem', padding: '0 5px', lineHeight: '16px', fontWeight: 700 }}>
                                            {[searchText, filterLocation, filterPrice, filterIndustry].filter(Boolean).length}
                                        </span>
                                    )}
                                </button>
                                {hasActiveFilters && (
                                    <button onClick={clearFilters} style={{ fontSize: '0.75rem', color: '#6b6b68', cursor: 'pointer', textDecoration: 'underline', background: 'none', border: 'none' }}>
                                        {t('listings.clearFilters', language) || 'Șterge filtre'}
                                    </button>
                                )}
                            </div>

                            {/* Filter panel */}
                            {filtersOpen && (
                                <div style={{
                                    display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem',
                                    padding: '1rem', background: '#f9f9f7', border: '1px solid #e8e8e4', borderRadius: '8px',
                                    width: '100%',
                                }}>
                                    {/* Search */}
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                        <label style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#6b6b68' }}>
                                            {t('listings.filterSearch', language) || 'Caută'}
                                        </label>
                                        <input
                                            type="text" value={searchText} onChange={e => setSearchText(e.target.value)}
                                            placeholder="ex: IT company, FD SRL…"
                                            style={{ padding: '0.5rem 0.75rem', border: '1px solid #e8e8e4', borderRadius: '6px', fontSize: '0.85rem', background: '#fff', color: '#0f0f0e', outline: 'none' }}
                                        />
                                    </div>

                                    {/* Location */}
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                        <label style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#6b6b68' }}>
                                            {t('listings.filterLocation', language) || 'Locație'}
                                        </label>
                                        <select value={filterLocation} onChange={e => setFilterLocation(e.target.value)}
                                            style={{ padding: '0.5rem 0.75rem', border: '1px solid #e8e8e4', borderRadius: '6px', fontSize: '0.85rem', background: '#fff', color: '#0f0f0e', outline: 'none' }}>
                                            <option value="">{language === 'ro' ? '-- Orice țară --' : '-- Any country --'}</option>
                                            {countryKeys.map(key => (
                                                <option key={key} value={key}>{t(`countriesList.${key}`, language)}</option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* Price range */}
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                        <label style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#6b6b68' }}>
                                            {t('listings.filterPrice', language) || 'Preț'}
                                        </label>
                                        <select value={filterPrice} onChange={e => setFilterPrice(e.target.value)}
                                            style={{ padding: '0.5rem 0.75rem', border: '1px solid #e8e8e4', borderRadius: '6px', fontSize: '0.85rem', background: '#fff', color: '#0f0f0e', outline: 'none' }}>
                                            <option value="">-- Orice preț --</option>
                                            <option value="under100k">Sub 100.000 €</option>
                                            <option value="100k-500k">100.000 – 500.000 €</option>
                                            <option value="500k-1m">500.000 – 1.000.000 €</option>
                                            <option value="1m-5m">1M – 5M €</option>
                                            <option value="over5m">Peste 5M €</option>
                                        </select>
                                    </div>

                                    {/* Industry */}
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                        <label style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#6b6b68' }}>
                                            {t('listings.filterIndustry', language) || 'Industrie'}
                                        </label>
                                        <select value={filterIndustry} onChange={e => setFilterIndustry(e.target.value)}
                                            style={{ padding: '0.5rem 0.75rem', border: '1px solid #e8e8e4', borderRadius: '6px', fontSize: '0.85rem', background: '#fff', color: '#0f0f0e', outline: 'none' }}>
                                            <option value="">{language === 'ro' ? '-- Orice industrie --' : '-- Any industry --'}</option>
                                            {industryKeys.map(key => (
                                                <option key={key} value={key}>{t(`industries.${key}`, language)}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Listings table + per-tab info section */}
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25 }}
                    >
                        {loading ? (
                            <div className="space-y-4">
                                <ListingSkeleton /><ListingSkeleton /><ListingSkeleton />
                            </div>
                        ) : (
                            <Suspense fallback={
                                <div className="flex justify-center p-12">
                                    <Loader2 size={20} className="animate-spin" style={{ color: '#6b6b68' }} />
                                </div>
                            }>
                                <PublicListingsView listings={filteredListings} />
                            </Suspense>
                        )}

                        {/* Per-tab info section */}
                        {(() => {
                            const tabSectionMap: Record<string, number> = {
                                'companies': 0,
                                'real-estate': 0,
                                'investors': 1,
                                'franchises': 2,
                            }
                            const section = sections[tabSectionMap[activeTab] ?? 0]
                            if (!section) return null
                            return (
                                <div
                                    className="mt-10"
                                    style={{
                                        backgroundColor: '#ffffff',
                                        border: '1px solid #e8e8e4',
                                        borderRadius: '6px',
                                        overflow: 'hidden',
                                    }}
                                >
                                    {/* Header bar */}
                                    <div
                                        className="px-8 py-4 flex items-center gap-3"
                                        style={{ backgroundColor: '#f4f4f2', borderBottom: '1px solid #e8e8e4' }}
                                    >
                                        <span className="label-accent">
                                            {t('listings.targetGroup', language)}: {section.target}
                                        </span>
                                    </div>

                                    {/* 2-col body */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                                        {/* Left — title + description */}
                                        <div
                                            className="px-8 py-8"
                                            style={{ borderRight: '1px solid #e8e8e4' }}
                                        >
                                            <h3
                                                style={{
                                                    fontSize: '1.25rem',
                                                    fontWeight: 700,
                                                    letterSpacing: '-0.01em',
                                                    color: '#0f0f0e',
                                                    marginBottom: '0.75rem',
                                                    lineHeight: 1.3,
                                                }}
                                            >
                                                {section.title}
                                            </h3>
                                            <p style={{ fontSize: '0.875rem', color: '#6b6b68', lineHeight: 1.75 }}>
                                                {section.description}
                                            </p>
                                        </div>

                                        {/* Right — features */}
                                        <div className="px-8 py-8">
                                            <ul className="space-y-4">
                                                {section.features.map((feature, j) => (
                                                    <li key={j} className="flex items-start gap-3">
                                                        <div
                                                            className="mt-0.5 flex-shrink-0 w-4 h-4 flex items-center justify-center"
                                                            style={{ border: '1.5px solid #1a8a5a', borderRadius: '2px' }}
                                                        >
                                                            <Check size={9} style={{ color: '#1a8a5a' }} />
                                                        </div>
                                                        <span style={{ fontSize: '0.875rem', color: '#0f0f0e', fontWeight: 500, lineHeight: 1.6 }}>
                                                            {feature}
                                                        </span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            )
                        })()}
                    </motion.div>
                </div>
            </section>
        </div>
    )
}
