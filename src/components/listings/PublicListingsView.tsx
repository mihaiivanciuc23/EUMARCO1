'use client'

import { useState, useEffect } from 'react'
import { Eye, MapPin, Briefcase, Check, X, Building2, Landmark, Users2, LineChart, PieChart, MessageSquare, Lock, ChevronLeft, ChevronRight, Expand } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Listing } from '@/data/listings'
import Link from 'next/link'
import Image from 'next/image'
import { useLanguage } from '@/components/LanguageProvider'
import { t } from '@/lib/translations'
import { useAuth } from '@/components/AuthProvider'
import { useRouter, useSearchParams } from 'next/navigation'
import { createClient } from '@/utils/supabase/client'
import { ArrowRight } from 'lucide-react'

const supabase = createClient()

interface PublicListingsViewProps {
    listings: any[];
}

const getListingImage = (index: number) => {
    const images = [
        'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1565514020125-69b5502b5b32?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1504384764586-bb4cdc1707b0?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800',
    ]
    return images[index % images.length]
}

export default function PublicListingsView({ listings }: PublicListingsViewProps) {
    const { language } = useLanguage()
    const { user } = useAuth()
    const router = useRouter()
    const searchParams = useSearchParams()
    const [selectedListing, setSelectedListing] = useState<any | null>(null)
    const [chatLoading, setChatLoading] = useState(false)
    const [hasBuyerRole, setHasBuyerRole] = useState(false)
    const [checkingRole, setCheckingRole] = useState(true)
    const [galleryIndex, setGalleryIndex] = useState(0)
    const [lightboxOpen, setLightboxOpen] = useState(false)

    const supabaseClient = createClient()

    useEffect(() => {
        const id = searchParams.get('id')
        if (id && listings.length > 0) {
            const found = listings.find(l => l.id === id)
            if (found) setSelectedListing(found)
        }
    }, [searchParams, listings])

    useEffect(() => {
        async function checkRole() {
            if (!user) { setCheckingRole(false); return }
            const { data } = await supabaseClient
                .from('subscriptions').select('package_id')
                .eq('user_id', user.id).eq('status', 'active')
                .gt('end_date', new Date().toISOString())
            // Grant access to ANY paying subscriber (buyer, seller, franchise, etc.) OR the admin email
            if ((data && data.length > 0) || user.email === 'office@eumarco.com') setHasBuyerRole(true)
            setCheckingRole(false)
        }
        checkRole()
    }, [user])

    const handleStartChat = async (listing: any) => {
        if (!user) { router.push('/login'); return }
        if (user.id === listing.user_id) { alert(t('publicListings.ownListingAlert', language)); return }
        if (!listing.user_id) { alert(t('publicListings.ownerNotFoundAlert', language)); return }
        setChatLoading(true)
        try {
            const res = await fetch('/api/conversations/create', {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ listing_id: listing.id, seller_id: listing.user_id })
            })
            const result = await res.json()
            if (!res.ok) throw new Error(result.error || 'Failed to create conversation')
            router.push(`/messages?id=${result.conversation.id}`)
        } catch (err: any) {
            alert(`${t('publicListings.chatErrorAlert', language)}: ${err.message || 'Error'}`)
        } finally { setChatLoading(false) }
    }

    const handleViewDetails = async (listing: any) => {
        if (!user) { router.push('/register'); return }
        setSelectedListing(listing)
        try {
            await supabaseClient.rpc('increment_listing_views', { listing_id: listing.id })
        } catch { }
    }

    if (listings.length === 0) {
        return (
            <div
                className="py-16 text-center"
                style={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e8e8e4',
                    borderRadius: '6px',
                }}
            >
                <p style={{ color: '#6b6b68', fontSize: '0.875rem' }}>
                    {t('listings.noListingsFound', language)}
                </p>
            </div>
        )
    }

    return (
        <>
            {/* ── Grid Layout ── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {listings.map((listing, index) => {
                    const image = (listing as any).image || getListingImage(index)
                    const title = typeof listing.title === 'string' ? listing.title : (listing.title?.[language] || listing.title?.['en'] || 'Untitled')
                    const description = typeof listing.description === 'string' ? listing.description : (listing.description?.[language] || listing.description?.['en'] || '')
                    const locationRaw = typeof listing.location === 'string' ? listing.location : (listing.location?.[language] || listing.location?.['en'] || '')
                    const industryRaw = typeof listing.industry === 'string' ? listing.industry : (listing.industry?.[language] || listing.industry?.['en'] || '')

                    // Try to translate if they are keys
                    const industry = t(`industries.${industryRaw}`, language) !== `industries.${industryRaw}`
                        ? t(`industries.${industryRaw}`, language)
                        : industryRaw

                    const location = t(`countriesList.${locationRaw.toLowerCase()}`, language) !== `countriesList.${locationRaw.toLowerCase()}`
                        ? t(`countriesList.${locationRaw.toLowerCase()}`, language)
                        : locationRaw

                    return (
                        <motion.div
                            key={listing.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.04 }}
                            className="group flex flex-col bg-white overflow-hidden rounded-xl border border-[#e8e8e4] hover:shadow-[0_12px_40px_rgba(0,0,0,0.06)] hover:border-[#1a1a1a] transition-all duration-300 relative"
                            style={{ cursor: user ? 'pointer' : 'default' }}
                            onClick={() => { if(user) handleViewDetails(listing) }}
                        >
                            {/* Card Image */}
                            <div className="relative w-full aspect-[4/3] bg-[#f4f4f2] overflow-hidden">
                                {image ? (
                                    <Image src={image} alt={title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="(max-width: 768px) 100vw, 20vw" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-[10px] font-bold text-[#6b6b68]">IMG</div>
                                )}
                                {/* Badges */}
                                <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                                    {listing.is_verified && (
                                        <div className="bg-white/95 backdrop-blur-sm text-[#0050e6] font-bold text-[9px] uppercase tracking-widest px-2 py-1 rounded-sm shadow-sm flex items-center gap-1">
                                            <Check size={10} strokeWidth={3} /> {t('listings.verified', language)}
                                        </div>
                                    )}
                                </div>
                                
                                <div className="absolute bottom-3 right-3 bg-black/50 backdrop-blur-md rounded-md px-2 py-1 text-[9px] font-bold text-white flex items-center gap-1 shadow-sm">
                                    <Eye size={10} /> {listing.views || 0}
                                </div>
                            </div>
                            
                            {/* Card Body */}
                            <div className="p-5 flex flex-col flex-1">
                                <h4 className="font-bold text-[#0f0f0e] text-[15px] leading-tight mb-3 line-clamp-2 group-hover:text-[#0050e6] transition-colors">{title}</h4>
                                
                                <div className="space-y-1.5 mb-4 mt-auto">
                                    {location && (
                                        <div className="flex items-center gap-2 text-[#6b6b68] text-[11px] font-medium">
                                            <MapPin size={12} /> <span className="truncate">{location}</span>
                                        </div>
                                    )}
                                    {industry && (
                                        <div className="flex items-center gap-2 text-[#6b6b68] text-[11px] font-medium">
                                            <Briefcase size={12} /> <span className="truncate">{industry}</span>
                                        </div>
                                    )}
                                </div>
                                
                                <div className="pt-4 mt-auto border-t border-[#f4f4f2] flex items-center justify-between">
                                    <div className="mono font-bold text-[#0f0f0e] text-[14px]">
                                        {listing.price ? t(`priceRanges.${listing.price}`, language) : ''}
                                    </div>
                                    {user ? (
                                        <div className="text-[10px] font-bold uppercase tracking-widest text-[#0050e6] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                                            {t('listings.viewDetails', language)} <ArrowRight size={10} />
                                        </div>
                                    ) : (
                                        <Link href="/register" onClick={(e) => e.stopPropagation()} className="text-[9px] font-bold uppercase tracking-widest text-white bg-[#1a1a1a] px-3 py-1.5 rounded-sm hover:bg-[#0050e6] transition-colors">
                                            {t('listings.signUpToView', language)}
                                        </Link>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    )
                })}
            </div>

            {/* ── Detail Modal ── */}
            <AnimatePresence>
                {selectedListing && (
                    <div
                        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
                        onClick={() => setSelectedListing(null)}
                    >
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0"
                            style={{ backgroundColor: 'rgba(15,15,14,0.5)', backdropFilter: 'blur(4px)' }}
                        />

                        <motion.div
                            initial={{ opacity: 0, y: 20, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 20, scale: 0.97 }}
                            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                            onClick={e => e.stopPropagation()}
                            className="relative w-full max-w-2xl overflow-hidden overflow-y-auto"
                            style={{
                                backgroundColor: '#ffffff',
                                border: '1px solid #e8e8e4',
                                borderRadius: '8px',
                                boxShadow: '0 40px 100px rgba(0,0,0,0.16)',
                                maxHeight: '90vh',
                            }}
                        >
                            {/* Hero image with slider */}
                            {(() => {
                                const allImages = [
                                    ...(selectedListing.image ? [selectedListing.image] : []),
                                    ...(selectedListing.gallery_urls || [])
                                ]
                                const currentImg = allImages[galleryIndex] || getListingImage(0)
                                const total = allImages.length

                                return (
                                    <div className="relative overflow-hidden" style={{ height: 260, backgroundColor: '#0f0f0e' }}>
                                        {/* Main image */}
                                        <div
                                            className="absolute inset-0 bg-cover bg-center cursor-zoom-in"
                                            style={{ backgroundImage: `url(${currentImg})`, transition: 'background-image 300ms ease' }}
                                            onClick={() => setLightboxOpen(true)}
                                        />
                                        {/* Dark gradient */}
                                        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, transparent 40%, rgba(0,0,0,0.3) 100%)' }} />

                                        {/* Close button */}
                                        <button onClick={() => setSelectedListing(null)} className="absolute top-4 right-4 p-2 transition-all" style={{ backgroundColor: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '4px', color: 'white' }}>
                                            <X size={16} />
                                        </button>

                                        {/* Expand/lightbox button */}
                                        <button onClick={() => setLightboxOpen(true)} className="absolute top-4 right-14 p-2 transition-all" style={{ backgroundColor: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '4px', color: 'white' }}>
                                            <Expand size={16} />
                                        </button>

                                        {/* Left arrow */}
                                        {total > 1 && (
                                            <button
                                                onClick={() => setGalleryIndex(i => (i - 1 + total) % total)}
                                                className="absolute left-3 top-1/2 -translate-y-1/2 p-2 transition-all"
                                                style={{ backgroundColor: 'rgba(0,0,0,0.55)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '50%', color: 'white' }}
                                            >
                                                <ChevronLeft size={20} />
                                            </button>
                                        )}

                                        {/* Right arrow */}
                                        {total > 1 && (
                                            <button
                                                onClick={() => setGalleryIndex(i => (i + 1) % total)}
                                                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 transition-all"
                                                style={{ backgroundColor: 'rgba(0,0,0,0.55)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '50%', color: 'white' }}
                                            >
                                                <ChevronRight size={20} />
                                            </button>
                                        )}

                                        {/* Dot indicators */}
                                        {total > 1 && (
                                            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
                                                {allImages.map((_: string, i: number) => (
                                                    <button key={i} onClick={() => setGalleryIndex(i)} style={{ width: i === galleryIndex ? 20 : 6, height: 6, borderRadius: '3px', backgroundColor: i === galleryIndex ? 'white' : 'rgba(255,255,255,0.45)', transition: 'all 300ms', border: 'none', padding: 0, cursor: 'pointer' }} />
                                                ))}
                                            </div>
                                        )}

                                        {/* Counter badge */}
                                        {total > 1 && (
                                            <div className="absolute bottom-4 right-4 text-white text-xs font-bold" style={{ backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: '4px', padding: '2px 8px' }}>
                                                {galleryIndex + 1} / {total}
                                            </div>
                                        )}

                                        {/* Lightbox overlay */}
                                        <AnimatePresence>
                                            {lightboxOpen && (
                                                <motion.div
                                                    initial={{ opacity: 0 }}
                                                    animate={{ opacity: 1 }}
                                                    exit={{ opacity: 0 }}
                                                    className="fixed inset-0 z-[100] flex items-center justify-center"
                                                    style={{ backgroundColor: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(8px)' }}
                                                    onClick={() => setLightboxOpen(false)}
                                                >
                                                    <motion.img
                                                        key={galleryIndex}
                                                        initial={{ scale: 0.9, opacity: 0 }}
                                                        animate={{ scale: 1, opacity: 1 }}
                                                        exit={{ scale: 0.9, opacity: 0 }}
                                                        transition={{ duration: 0.2 }}
                                                        src={currentImg}
                                                        alt="Listing photo"
                                                        className="max-w-[90vw] max-h-[85vh] object-contain"
                                                        style={{ borderRadius: '6px', boxShadow: '0 30px 80px rgba(0,0,0,0.5)' }}
                                                        onClick={e => e.stopPropagation()}
                                                    />
                                                    {/* Lightbox close */}
                                                    <button onClick={() => setLightboxOpen(false)} className="absolute top-6 right-6 p-3" style={{ backgroundColor: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '50%', color: 'white' }}>
                                                        <X size={20} />
                                                    </button>
                                                    {/* Lightbox arrows */}
                                                    {total > 1 && (
                                                        <>
                                                            <button onClick={e => { e.stopPropagation(); setGalleryIndex(i => (i - 1 + total) % total) }} className="absolute left-6 top-1/2 -translate-y-1/2 p-3" style={{ backgroundColor: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '50%', color: 'white' }}>
                                                                <ChevronLeft size={24} />
                                                            </button>
                                                            <button onClick={e => { e.stopPropagation(); setGalleryIndex(i => (i + 1) % total) }} className="absolute right-6 top-1/2 -translate-y-1/2 p-3" style={{ backgroundColor: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '50%', color: 'white' }}>
                                                                <ChevronRight size={24} />
                                                            </button>
                                                        </>
                                                    )}
                                                    {/* Lightbox thumbnails */}
                                                    {total > 1 && (
                                                        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                                                            {allImages.map((imgUrl: string, i: number) => (
                                                                <img key={i} src={imgUrl} alt="" onClick={e => { e.stopPropagation(); setGalleryIndex(i) }}
                                                                    className="cursor-pointer object-cover"
                                                                    style={{ width: 52, height: 52, borderRadius: '4px', border: i === galleryIndex ? '2px solid white' : '2px solid rgba(255,255,255,0.3)', opacity: i === galleryIndex ? 1 : 0.6, transition: 'all 200ms' }}
                                                                />
                                                            ))}
                                                        </div>
                                                    )}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                )
                            })()}

                            {/* Body */}
                            <div className="px-6 md:px-8 py-8">
                                {/* Title + price */}
                                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-8">
                                    <div>
                                        {selectedListing.is_verified && (
                                            <span className="label-accent mb-3 inline-flex items-center gap-1">
                                                <Check size={9} strokeWidth={3} /> {t('listings.verifiedBusiness', language)}
                                            </span>
                                        )}
                                        <h2
                                            style={{
                                                fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                                                fontWeight: 700,
                                                letterSpacing: '-0.02em',
                                                color: '#0f0f0e',
                                                lineHeight: 1.2,
                                            }}
                                        >
                                            {typeof selectedListing.title === 'string' ? selectedListing.title : (selectedListing.title?.[language] || selectedListing.title?.['en'])}
                                        </h2>
                                    </div>
                                    <div className="text-right flex-shrink-0">
                                        <div className="label mb-1">{t('listings.askingPrice', language)}</div>
                                        <div className="mono font-semibold" style={{ fontSize: '1.75rem', color: '#0050e6', letterSpacing: '-0.02em' }}>
                                            {selectedListing.price?.startsWith('range') || selectedListing.price === 'onRequest'
                                                ? t(`priceRanges.${selectedListing.price}`, language)
                                                : (selectedListing.price || t('priceRanges.onRequest', language))}
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    {/* Left col */}
                                    <div className="space-y-6">
                                        {/* Location + industry */}
                                        <div
                                            className="p-5 space-y-3"
                                            style={{ backgroundColor: '#fafaf8', border: '1px solid #e8e8e4', borderRadius: '6px' }}
                                        >
                                            <div className="label mb-3">{t('advertise.createAdDesc', language).split('.')[0]}</div>
                                            <div className="flex items-center gap-3">
                                                <div style={{ width: 32, height: 32, backgroundColor: '#f0f4ff', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                    <MapPin size={14} style={{ color: '#0050e6' }} />
                                                </div>
                                                <span style={{ fontWeight: 600, color: '#0f0f0e', fontSize: '0.9375rem' }}>
                                                    {(() => {
                                                        const locRaw = typeof selectedListing.location === 'string' ? selectedListing.location : (selectedListing.location?.[language] || selectedListing.location?.['en'])
                                                        return t(`countriesList.${locRaw?.toLowerCase()}`, language) !== `countriesList.${locRaw?.toLowerCase()}`
                                                            ? t(`countriesList.${locRaw?.toLowerCase()}`, language)
                                                            : locRaw
                                                    })()}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <div style={{ width: 32, height: 32, backgroundColor: '#f0f4ff', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                    <Briefcase size={14} style={{ color: '#0050e6' }} />
                                                </div>
                                                <span style={{ fontWeight: 600, color: '#0f0f0e', fontSize: '0.9375rem' }}>
                                                    {(() => {
                                                        const indRaw = typeof selectedListing.industry === 'string' ? selectedListing.industry : (selectedListing.industry?.[language] || selectedListing.industry?.['en'])
                                                        return t(`industries.${indRaw}`, language) !== `industries.${indRaw}`
                                                            ? t(`industries.${indRaw}`, language)
                                                            : indRaw
                                                    })()}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Description */}
                                        <div>
                                            <div className="label mb-3">{t('listings.overview', language)}</div>
                                            <p style={{ fontSize: '0.875rem', color: '#6b6b68', lineHeight: 1.7 }}>
                                                {typeof selectedListing.description === 'string' ? selectedListing.description : (selectedListing.description?.[language] || selectedListing.description?.['en'])}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Right col — verification data */}
                                    <div className="relative">
                                        <div className="label mb-3">
                                            {selectedListing.category === 'investors'
                                                ? (language === 'ro' ? 'DATE INVESTIȚIE' : t('addListingModal.investorDescription', language).split(' ')[0])
                                                : t('listings.verificationData', language)}
                                        </div>
                                        <div className="space-y-2">
                                            {[
                                                { id: 'company', icon: <Building2 size={14} />, label: t('listings.company', language), value: selectedListing.company_name },
                                                { id: 'cui', icon: <Landmark size={14} />, label: t('listings.cui', language), value: selectedListing.cui },
                                                { id: 'employees', icon: <Users2 size={14} />, label: selectedListing.category === 'investors' ? t('addListingModal.targetEmployees', language) || t('listings.employees', language) : t('listings.employees', language), value: (() => { const v = selectedListing.employees; if (!v && v !== 0) return ''; const key = `employeeRanges.range${v}`; const translated = t(key, language); return (selectedListing.category === 'investors' && translated !== key) ? translated : String(v); })() },
                                                { id: 'years', icon: <Briefcase size={14} />, label: selectedListing.category === 'investors' ? t('addListingModal.targetYearsActive', language) || t('listings.yearsActive', language) : t('listings.yearsActive', language), value: (() => { const v = selectedListing.years_in_business; if (!v && v !== 0) return ''; const key = `yearsInBusinessRanges.range${v}`; const translated = t(key, language); return (selectedListing.category === 'investors' && translated !== key) ? translated : String(v); })() },
                                                { id: 'revenue', icon: <LineChart size={14} />, label: selectedListing.category === 'investors' ? t('addListingModal.targetRevenue', language) || t('listings.revenue', language) : t('listings.revenue', language), value: (selectedListing.revenue_annual?.startsWith('range') ? t(`revenueRanges.${selectedListing.revenue_annual}`, language) : (selectedListing.revenue_annual ? `${selectedListing.revenue_annual} €` : '')) },
                                                { id: 'ebitda', icon: <PieChart size={14} />, label: selectedListing.category === 'investors' ? t('addListingModal.targetEbitda', language) || t('listings.ebitda', language) : t('listings.ebitda', language), value: (selectedListing.ebitda?.startsWith('range') ? t(`ebitdaRanges.${selectedListing.ebitda}`, language) : (selectedListing.ebitda ? `${selectedListing.ebitda} €` : '')) },
                                            ].filter(item => {
                                                if (selectedListing.category === 'investors' && (item.id === 'company' || item.id === 'cui')) {
                                                    return false;
                                                }
                                                return true;
                                            }).map(({ icon, label, value }, i) => (
                                                <DataPoint key={i} icon={icon} label={label} value={value}
                                                    isLocked={!hasBuyerRole && user?.id !== selectedListing.user_id} />
                                            ))}
                                        </div>

                                        {/* Access blur overlay */}
                                        {!hasBuyerRole && !checkingRole && user?.id !== selectedListing.user_id && (
                                            <motion.div
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
                                                style={{
                                                    backgroundColor: 'rgba(250,250,248,0.85)',
                                                    backdropFilter: 'blur(3px)',
                                                    borderRadius: '6px',
                                                    paddingTop: '3rem',
                                                }}
                                            >
                                                <div
                                                    className="w-10 h-10 flex items-center justify-center mb-4"
                                                    style={{ backgroundColor: '#ffffff', border: '1px solid #e8e8e4', borderRadius: '6px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}
                                                >
                                                    <Lock size={18} style={{ color: '#6b6b68' }} />
                                                </div>
                                                <h4 style={{ fontWeight: 600, color: '#0f0f0e', marginBottom: '0.5rem', fontSize: '0.9375rem' }}>
                                                    {t('publicListings.restrictedData', language)}
                                                </h4>
                                                <p style={{ fontSize: '0.75rem', color: '#6b6b68', marginBottom: '1.25rem', maxWidth: '22ch', lineHeight: 1.5 }}>
                                                    {t('publicListings.restrictedDesc', language)}
                                                </p>
                                                <Link
                                                    href="/packages"
                                                    className="btn btn-primary h-9 px-5 text-xs uppercase tracking-wider"
                                                >
                                                    {t('publicListings.viewPackages', language)}
                                                </Link>
                                            </motion.div>
                                        )}
                                    </div>
                                </div>

                                {/* Footer CTAs */}
                                <div
                                    className="mt-8 pt-6 flex flex-col sm:flex-row gap-3"
                                    style={{ borderTop: '1px solid #e8e8e4' }}
                                >
                                    {!hasBuyerRole && !checkingRole && user?.id !== selectedListing.user_id && (
                                        <p
                                            className="text-xs font-semibold text-center py-2 px-3 mb-2 w-full"
                                            style={{
                                                backgroundColor: '#fffbeb',
                                                border: '1px solid #fde68a',
                                                borderRadius: '4px',
                                                color: '#92400e',
                                            }}
                                        >
                                            {t('publicListings.requiresBuyerContact', language)}
                                        </p>
                                    )}
                                    <div className="flex-1 flex flex-col gap-3">
                                        {user?.id !== selectedListing.user_id ? (
                                            <button
                                                onClick={() => {
                                                    if (!hasBuyerRole) { alert(t('publicListings.needsBuyerAlert', language)); return }
                                                    handleStartChat(selectedListing)
                                                }}
                                                disabled={chatLoading}
                                                className="w-full btn btn-primary justify-center disabled:opacity-50"
                                                style={{ height: 52, fontSize: '0.875rem', filter: !hasBuyerRole ? 'grayscale(1)' : 'none', opacity: !hasBuyerRole ? 0.65 : 1 }}
                                            >
                                                <MessageSquare size={18} />
                                                {chatLoading ? t('publicListings.chatLoading', language) : t('listings.sendPrivateMessage', language)}
                                            </button>
                                        ) : (
                                            <div
                                                className="w-full flex items-center justify-center gap-2 font-semibold"
                                                style={{
                                                    height: 52, fontSize: '0.875rem',
                                                    backgroundColor: '#f0fff4',
                                                    border: '1px solid #bbf7d0',
                                                    borderRadius: '6px',
                                                    color: '#1a8a5a',
                                                }}
                                            >
                                                <Check size={18} />
                                                {t('publicListings.yourListing', language)}
                                            </div>
                                        )}
                                    </div>

                                    <button
                                        onClick={() => setSelectedListing(null)}
                                        className="btn btn-outline px-8"
                                        style={{ height: 52 }}
                                    >
                                        {t('listings.close', language)}
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    )
}

function DataPoint({ icon, label, value, isLocked }: { icon: any, label: string, value: any, isLocked?: boolean }) {
    if (!value && !isLocked) return null
    return (
        <div
            className="group py-2.5 px-4 transition-colors"
            style={{
                backgroundColor: '#fafaf8',
                border: '1px solid #e8e8e4',
                borderRadius: '4px',
                transition: 'border-color 200ms',
                display: 'grid',
                gridTemplateColumns: 'auto 1fr',
                alignItems: 'center',
                gap: '8px',
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = '#0050e6')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = '#e8e8e4')}
        >
            {/* Label side */}
            <div className={`flex items-center gap-2 ${isLocked ? 'blur-[5px] select-none' : ''}`} style={{ minWidth: 0 }}>
                <span style={{ color: '#6b6b68', flexShrink: 0 }}>{icon}</span>
                <span style={{ fontSize: '0.7rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em', color: '#6b6b68', whiteSpace: 'nowrap' }}>
                    {label}
                </span>
            </div>
            {/* Value side */}
            <div className="flex items-center justify-end gap-2" style={{ minWidth: 0 }}>
                {isLocked && <Lock size={12} style={{ color: '#d0d0cc', flexShrink: 0 }} />}
                <span
                    className={`mono font-semibold ${isLocked ? 'blur-[5px] select-none' : ''}`}
                    style={{ color: '#0f0f0e', fontSize: '0.875rem', textAlign: 'right', wordBreak: 'break-word' }}
                >
                    {isLocked ? '██████' : value}
                </span>
            </div>
        </div>
    )
}
