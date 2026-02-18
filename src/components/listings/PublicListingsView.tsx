'use client'

import { useState, useEffect } from 'react'
import { Eye, MapPin, Briefcase, Check, X, Building2, Landmark, Users2, LineChart, PieChart, MessageSquare, Lock } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Listing } from '@/data/listings'
import Link from 'next/link'
import Image from 'next/image'
import { useLanguage } from '@/components/LanguageProvider'
import { t } from '@/lib/translations'
import { useAuth } from '@/components/AuthProvider'
import { useRouter, useSearchParams } from 'next/navigation'
import { createClient } from '@/utils/supabase/client'

const supabase = createClient()

interface PublicListingsViewProps {
    listings: any[];
}

// Helper to generate mock images (same as dashboard)
const getListingImage = (index: number) => {
    const images = [
        'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800', // Skyscraper
        'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800', // Office
        'https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&q=80&w=800', // Meeting
        'https://images.unsplash.com/photo-1565514020125-69b5502b5b32?auto=format&fit=crop&q=80&w=800', // Stock Market
        'https://images.unsplash.com/photo-1504384764586-bb4cdc1707b0?auto=format&fit=crop&q=80&w=800', // Tech
        'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800', // Manufacturing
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

    const supabase = createClient()

    useEffect(() => {
        const id = searchParams.get('id')
        if (id && listings.length > 0) {
            const found = listings.find(l => l.id === id)
            if (found) {
                setSelectedListing(found)
            }
        }
    }, [searchParams, listings])

    useEffect(() => {
        async function checkRole() {
            if (!user) {
                setCheckingRole(false)
                return
            }

            const { data } = await supabase
                .from('subscriptions')
                .select('package_id')
                .eq('user_id', user.id)
                .eq('status', 'active')
                .gt('end_date', new Date().toISOString())
                .like('package_id', 'buyer%')

            if (data && data.length > 0) {
                setHasBuyerRole(true)
            }
            setCheckingRole(false)
        }

        checkRole()
    }, [user, supabase])

    const handleStartChat = async (listing: any) => {
        if (!user) {
            router.push('/login')
            return
        }

        if (user.id === listing.user_id) {
            alert(language === 'ro' ? "Nu poți începe un chat cu propriul tău anunț." : "You cannot start a chat with your own listing.")
            return
        }

        if (!listing.user_id) {
            console.error('Error: listing.user_id is missing', listing)
            alert(language === 'ro' ? "Eroare: Nu s-a putut identifica proprietarul anunțului." : "Error: Could not identify the listing owner.")
            return
        }

        setChatLoading(true)
        try {
            // Create new conversation via API
            const res = await fetch('/api/conversations/create', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    listing_id: listing.id,
                    seller_id: listing.user_id
                })
            })

            const result = await res.json()

            if (!res.ok) {
                throw new Error(result.error || 'Failed to create conversation')
            }

            router.push(`/messages?id=${result.conversation.id}`)
        } catch (err: any) {
            console.error('Error starting chat details:', err)
            alert(`${language === 'ro' ? 'Nu s-a putut iniția chat-ul' : 'Could not initiate chat'}: ${err.message || 'Error'}`)
        } finally {
            setChatLoading(false)
        }
    }

    const handleViewDetails = async (listing: any) => {
        if (!user) {
            router.push('/register');
            return;
        }
        // Set selected listing immediately for better UX
        setSelectedListing(listing)

        // Increment view count in Supabase via RPC
        try {
            console.log('[Views] Incrementing for listing:', listing.id)
            const { error } = await supabase.rpc('increment_listing_views', {
                listing_id: listing.id
            })
            if (error) {
                console.error('[Views] RPC Error:', error)
            } else {
                console.log('[Views] Successfully incremented')
            }
        } catch (err) {
            console.error('[Views] Unexpected error:', err)
        }
    }

    return (
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden px-2 sm:px-0">
            {/* Table Header */}
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider font-semibold border-b border-gray-100">
                            <th className="px-6 py-5">{t('listings.listing', language)}</th>
                            <th className="px-6 py-5 hidden md:table-cell">{t('listings.details', language)}</th>
                            <th className="px-6 py-5 text-right">{t('listings.price', language)}</th>
                            <th className="px-6 py-5 text-right">{t('listings.action', language)}</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {listings.length > 0 ? (
                            listings.map((listing, index) => {
                                // Use real image if available, else fallback to mock
                                const image = (listing as any).image || getListingImage(index)

                                // Proper multi-lang title/desc extraction
                                const title = typeof listing.title === 'string' ? listing.title : (listing.title?.[language] || listing.title?.['en'] || 'Untitled')
                                const description = typeof listing.description === 'string' ? listing.description : (listing.description?.[language] || listing.description?.['en'] || 'No description available')

                                return (
                                    <tr key={listing.id} className="hover:bg-blue-50/30 transition-colors group">
                                        <td className="px-3 sm:px-6 py-4 sm:py-5">
                                            <div className="flex items-center gap-3 sm:gap-4">
                                                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl bg-gray-100 flex-shrink-0 border border-gray-200 shadow-sm overflow-hidden relative">
                                                    {image ? (
                                                        <Image
                                                            src={image}
                                                            alt={title}
                                                            fill
                                                            className="object-cover"
                                                            sizes="64px"
                                                        />
                                                    ) : (
                                                        <div className="w-full h-full flex items-center justify-center text-gray-300 text-[10px] font-bold uppercase">No Img</div>
                                                    )}
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <h4 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors text-base sm:text-lg line-clamp-1">
                                                            {title}
                                                        </h4>
                                                        {listing.is_verified && (
                                                            <div className="flex items-center gap-1 bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-tighter border border-blue-200">
                                                                <Check size={10} strokeWidth={4} />
                                                                {t('listings.verified', language)}
                                                            </div>
                                                        )}
                                                    </div>
                                                    <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm text-gray-500">
                                                        <span className="flex items-center gap-1 bg-gray-100 px-2 py-0.5 roundedElement">
                                                            <MapPin size={10} className="sm:w-3 sm:h-3" /> {typeof listing.location === 'string' ? listing.location : (listing.location?.[language] || listing.location?.['en'])}
                                                        </span>
                                                        <span className="flex items-center gap-1 bg-gray-100 px-2 py-0.5 roundedElement">
                                                            <Briefcase size={10} className="sm:w-3 sm:h-3" /> {typeof listing.industry === 'string' ? listing.industry : (listing.industry?.[language] || listing.industry?.['en'])}
                                                        </span>
                                                        <span className="hidden sm:flex items-center gap-1 text-xs text-gray-400">
                                                            <Eye size={12} /> {listing.views || 0} {t('listings.views', language)}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5 hidden md:table-cell">
                                            <p className="text-gray-600 text-sm line-clamp-2 leading-relaxed max-w-md">
                                                {description}
                                            </p>
                                        </td>
                                        <td className="px-3 sm:px-6 py-4 sm:py-5 text-right font-bold text-blue-950 whitespace-nowrap text-sm sm:text-base">
                                            {listing.price}
                                        </td>
                                        <td className="px-3 sm:px-6 py-4 sm:py-5 text-right">
                                            {user ? (
                                                <button
                                                    onClick={() => handleViewDetails(listing)}
                                                    className="inline-block px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-lg transition-all shadow-lg shadow-blue-600/20 whitespace-nowrap"
                                                >
                                                    {t('listings.viewDetails', language)}
                                                </button>
                                            ) : (
                                                <Link
                                                    href="/register"
                                                    className="inline-block px-3 sm:px-4 py-2 bg-gray-900 hover:bg-black text-white text-[10px] sm:text-sm font-bold rounded-lg transition-all shadow-lg whitespace-nowrap flex items-center gap-2"
                                                >
                                                    <span>{t('listings.signUpToView', language)}</span>
                                                </Link>
                                            )}
                                        </td>
                                    </tr>
                                )
                            })
                        ) : (
                            <tr>
                                <td colSpan={4} className="px-6 py-12 text-center text-gray-400">
                                    {t('listings.noListingsFound', language)}
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Details Modal */}
            <AnimatePresence>
                {selectedListing && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedListing(null)}
                            className="absolute inset-0 bg-navy-950/80 backdrop-blur-md"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="relative w-full max-w-2xl bg-white rounded-[24px] md:rounded-[32px] shadow-2xl overflow-hidden overflow-y-auto max-h-[90vh]"
                        >
                            {/* Header - Main Image */}
                            <div className="relative h-64 md:h-80 bg-navy-900 overflow-hidden group">
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                                    style={{ backgroundImage: `url(${selectedListing.image || getListingImage(0)})` }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
                                <button
                                    onClick={() => setSelectedListing(null)}
                                    className="absolute top-6 right-6 p-2 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full text-white transition-all z-10"
                                >
                                    <X size={20} />
                                </button>

                                {/* Simple Gallery Strip if multiple images exist */}
                                {selectedListing.gallery_urls && selectedListing.gallery_urls.length > 0 && (
                                    <div className="absolute bottom-4 left-4 right-4 flex gap-2 overflow-x-auto pb-2 scrollbar-hide z-20">
                                        <div
                                            className="w-16 h-16 rounded-lg border-2 border-white/50 overflow-hidden cursor-pointer hover:border-white transition-colors flex-shrink-0"
                                            onClick={() => {/* Maybe switch main image? For now just visual strip */ }}
                                        >
                                            <img src={selectedListing.image || getListingImage(0)} alt="Main" className="w-full h-full object-cover" />
                                        </div>
                                        {selectedListing.gallery_urls.map((url: string, index: number) => (
                                            <div
                                                key={index}
                                                className="w-16 h-16 rounded-lg border-2 border-white/20 overflow-hidden cursor-pointer hover:border-white transition-colors flex-shrink-0"
                                                onClick={() => {
                                                    // Simple implementation: Open image in new tab or specific lightbox? 
                                                    // For MVP, just let them see it exists. Or ideally, make the main image swappable.
                                                    // Let's implement basic main image swapping state inside this component? 
                                                    // Too complex for single replace. Let's just show them as a grid below description.
                                                }}
                                            >
                                                <img src={url} alt={`Gallery ${index}`} className="w-full h-full object-cover" />
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <div className="px-5 md:px-8 pb-10 pt-8 relative">
                                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            {selectedListing.is_verified && (
                                                <div className="flex items-center gap-1 bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider border border-blue-200">
                                                    <Check size={12} strokeWidth={4} />
                                                    {t('listings.verifiedBusiness', language)}
                                                </div>
                                            )}
                                        </div>
                                        <h2 className="text-3xl md:text-4xl font-black text-navy-900 leading-tight">
                                            {typeof selectedListing.title === 'string' ? selectedListing.title : (selectedListing.title?.[language] || selectedListing.title?.['en'])}
                                        </h2>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-sm text-gray-500 font-bold uppercase tracking-wider mb-1">{t('listings.askingPrice', language)}</div>
                                        <div className="text-3xl font-black text-blue-600">{selectedListing.price}</div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                                    <div className="space-y-6">
                                        <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                                            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">{t('advertise.createAdDesc', language).split('.')[0]}</h3>
                                            <div className="space-y-3">
                                                <div className="flex items-center gap-3 text-navy-900 font-bold">
                                                    <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
                                                        <MapPin size={16} />
                                                    </div>
                                                    {typeof selectedListing.location === 'string' ? selectedListing.location : (selectedListing.location?.[language] || selectedListing.location?.['en'])}
                                                </div>
                                                <div className="flex items-center gap-3 text-navy-900 font-bold">
                                                    <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-600">
                                                        <Briefcase size={16} />
                                                    </div>
                                                    {typeof selectedListing.industry === 'string' ? selectedListing.industry : (selectedListing.industry?.[language] || selectedListing.industry?.['en'])}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="prose prose-sm text-gray-600 font-medium leading-relaxed">
                                            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">{t('listings.overview', language)}</h3>
                                            {typeof selectedListing.description === 'string' ? selectedListing.description : (selectedListing.description?.[language] || selectedListing.description?.['en'])}
                                        </div>

                                        {selectedListing.gallery_urls && selectedListing.gallery_urls.length > 0 && (
                                            <div className="mt-6">
                                                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">{t('listings.gallery', language) || (language === 'ro' ? 'Galerie Foto' : 'Photo Gallery')}</h3>
                                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                                    {selectedListing.gallery_urls.map((url: string, index: number) => (
                                                        <div key={index} className="aspect-square rounded-xl overflow-hidden bg-gray-100 border border-gray-200 hover:shadow-lg transition-all cursor-zoom-in" onClick={() => window.open(url, '_blank')}>
                                                            <img src={url} alt={`Gallery ${index}`} className="w-full h-full object-cover" />
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    <div className="space-y-4 relative">
                                        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest px-2">{t('listings.verificationData', language)}</h3>
                                        <div className="grid grid-cols-1 gap-3">
                                            <DataPoint icon={<Building2 size={16} />} label={t('listings.company', language)} value={selectedListing.company_name} isLocked={!hasBuyerRole && user?.id !== selectedListing.user_id} />
                                            <DataPoint icon={<Landmark size={16} />} label={t('listings.cui', language)} value={selectedListing.cui} isLocked={!hasBuyerRole && user?.id !== selectedListing.user_id} />
                                            <DataPoint icon={<LineChart size={16} />} label={t('listings.revenue', language)} value={selectedListing.revenue_annual} isLocked={!hasBuyerRole && user?.id !== selectedListing.user_id} />
                                            <DataPoint icon={<PieChart size={16} />} label={t('listings.ebitda', language)} value={selectedListing.ebitda} isLocked={!hasBuyerRole && user?.id !== selectedListing.user_id} />
                                            <DataPoint icon={<Users2 size={16} />} label={t('listings.employees', language)} value={selectedListing.employees} isLocked={!hasBuyerRole && user?.id !== selectedListing.user_id} />
                                            <DataPoint icon={<Briefcase size={16} />} label={t('listings.yearsActive', language)} value={selectedListing.years_in_business} isLocked={!hasBuyerRole && user?.id !== selectedListing.user_id} />
                                        </div>

                                        {!hasBuyerRole && !checkingRole && user?.id !== selectedListing.user_id && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                className="absolute inset-0 pt-12 flex flex-col items-center justify-center bg-white/40 backdrop-blur-[2px] rounded-2xl p-6 text-center"
                                            >
                                                <div className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-blue-600 mb-4">
                                                    <Lock size={20} />
                                                </div>
                                                <h4 className="font-bold text-navy-900 mb-2">
                                                    {language === 'ro' ? 'Date Restricționate' : 'Restricted Data'}
                                                </h4>
                                                <p className="text-xs text-navy-900/60 font-medium mb-4">
                                                    {language === 'ro'
                                                        ? 'Ai nevoie de un pachet BUYER activ pentru a vedea datele financiare.'
                                                        : 'You need an active BUYER package to view financial data.'}
                                                </p>
                                                <Link
                                                    href="/packages"
                                                    className="px-6 py-2 bg-navy-950 text-white text-xs font-bold rounded-full hover:bg-navy-900 transition-all shadow-md"
                                                >
                                                    {language === 'ro' ? 'Vezi Pachete' : 'View Packages'}
                                                </Link>
                                            </motion.div>
                                        )}
                                    </div>
                                </div>

                                <div className="flex flex-col sm:flex-row gap-4">
                                    <div className="flex-1 flex flex-col gap-2">
                                        {!hasBuyerRole && !checkingRole && user?.id !== selectedListing.user_id && (
                                            <p className="text-[10px] text-yellow-600 font-bold uppercase text-center bg-yellow-50 py-1 rounded-lg border border-yellow-100">
                                                {language === 'ro' ? 'Necesită Pachet Buyer pentru a contacta' : 'Requires Buyer Package to contact'}
                                            </p>
                                        )}
                                        {user?.id !== selectedListing.user_id ? (
                                            <button
                                                onClick={() => {
                                                    if (!hasBuyerRole) {
                                                        alert(language === 'ro' ? "Ai nevoie de un pachet de Cumpărător (Buyer) pentru a contacta vânzătorul." : "You need a Buyer package to contact the seller.")
                                                        return
                                                    }
                                                    handleStartChat(selectedListing)
                                                }}
                                                disabled={chatLoading}
                                                className={`w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-black py-4 rounded-2xl flex items-center justify-center gap-2 shadow-xl shadow-blue-500/20 transition-all scale-100 hover:scale-[1.02] disabled:opacity-50 ${!hasBuyerRole ? 'grayscale opacity-70' : ''}`}
                                            >
                                                <MessageSquare size={20} />
                                                {chatLoading ? (language === 'ro' ? 'Se încarcă...' : 'Loading...') : t('listings.sendPrivateMessage', language)}
                                            </button>
                                        ) : (
                                            <div className="w-full bg-green-50 text-green-700 font-bold py-4 rounded-2xl flex items-center justify-center gap-2 border border-green-200">
                                                <Check size={20} />
                                                {language === 'ro' ? 'Anunțul Tău' : 'Your Listing'}
                                            </div>
                                        )}
                                    </div>
                                    <button
                                        onClick={() => setSelectedListing(null)}
                                        className="px-8 py-4 bg-gray-100 hover:bg-gray-200 text-gray-900 font-bold rounded-2xl transition-all"
                                    >
                                        {t('listings.close', language)}
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div >
    )
}

function DataPoint({ icon, label, value, isLocked }: { icon: any, label: string, value: any, isLocked?: boolean }) {
    if (!value && !isLocked) return null;
    return (
        <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 flex items-center justify-between group hover:border-blue-200 transition-colors relative overflow-hidden">
            <div className={`flex items-center gap-3 ${isLocked ? 'blur-[4px] opacity-40 select-none' : ''}`}>
                <div className="text-blue-500 opacity-60 group-hover:opacity-100 transition-opacity">{icon}</div>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{label}</span>
            </div>
            <span className={`font-bold text-navy-900 group-hover:text-blue-600 transition-colors ${isLocked ? 'blur-[4px] opacity-40 select-none' : ''}`}>
                {isLocked ? 'XXXXXXXXXX' : value}
            </span>
            {isLocked && (
                <div className="absolute inset-0 flex items-center justify-end pr-4 text-gray-300">
                    <Lock size={14} />
                </div>
            )}
        </div>
    )
}

