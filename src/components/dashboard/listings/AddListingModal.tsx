'use client'

import { useState, useRef, useEffect } from 'react'
import { X, Upload, Check, Loader2, AlertCircle } from 'lucide-react'
import Link from 'next/link'
import { ListingFormData } from '@/types/dashboard'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '@/components/LanguageProvider'
import { t } from '@/lib/translations'
import { createClient } from '@/utils/supabase/client'

interface AddListingModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (data: ListingFormData) => void;
    initialData?: ListingFormData;
    isEditing?: boolean;
    hasSellerAddon?: boolean;
    defaultCategory?: string;
}

export default function AddListingModal({ isOpen, onClose, onSubmit, initialData, isEditing = false, hasSellerAddon = false, defaultCategory }: AddListingModalProps) {
    const { language } = useLanguage()
    const [formData, setFormData] = useState<ListingFormData>({
        title: initialData?.title || '',
        description: initialData?.description || '',
        price: initialData?.price?.toString() || '',
        location: initialData?.location || '',
        industry: initialData?.industry || '',
        category: initialData?.category || defaultCategory || 'companies',
        company_name: initialData?.company_name || '',
        cui: initialData?.cui || '',
        years_in_business: initialData?.years_in_business?.toString() || '',
        revenue_annual: initialData?.revenue_annual || '',
        ebitda: initialData?.ebitda || '',
        employees: initialData?.employees?.toString() || '',
        image: initialData?.image || '',
        visibility: initialData?.visibility || 'public',
        verification_document_urls: initialData?.verification_document_urls || []
    })
    const [uploading, setUploading] = useState(false)
    const [limitLoading, setLimitLoading] = useState(true)
    const [listingLimit, setListingLimit] = useState<number>(0)
    const [currentListingCount, setCurrentListingCount] = useState<number>(0)
    const [isLimitReached, setIsLimitReached] = useState(false)
    const [agreedToVerification, setAgreedToVerification] = useState(isEditing)
    const fileInputRef = useRef<HTMLInputElement>(null)
    const supabase = createClient()

    useEffect(() => {
        async function checkLimits() {
            if (!isOpen || isEditing) return // Don't check limits when editing

            setLimitLoading(true)
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) return
            
            if (!user || isEditing || !isOpen) {
                setLimitLoading(false)
                return
            }

            const isUnlimitedUser = user.email === 'office@eumarco.com'
            if (isUnlimitedUser) {
                setListingLimit(999)
                setCurrentListingCount(0)
                setIsLimitReached(false)
                setLimitLoading(false)
                return
            }

            let retryCount = 0
            const maxRetries = 3

            const runCheck = async () => {
                const { data: subs } = await supabase
                    .from('subscriptions')
                    .select('package_id, has_seller_addon')
                    .eq('user_id', user.id)
                    .eq('status', 'active')
                    .gt('end_date', new Date().toISOString())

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

                const isInvestorModal = defaultCategory === 'investors' || formData.category === 'investors'
                const currentLimit = isInvestorModal ? buyerLimit : sellerLimit

                // If limit is 0, retry once or twice to wait for sync
                if (currentLimit === 0 && retryCount < maxRetries) {
                    retryCount++
                    setTimeout(runCheck, 2000)
                    return
                }

                const { count } = await supabase
                    .from('listings')
                    .select('*', { count: 'exact', head: true })
                    .eq('user_id', user.id)
                    .in('category', isInvestorModal ? ['investors'] : ['companies', 'franchises', 'Business for Sale', 'Business for sale'])
                    .in('status', ['active', 'pending'])

                setListingLimit(currentLimit)
                setCurrentListingCount(count || 0)
                setIsLimitReached((count || 0) >= currentLimit)
                setLimitLoading(false)
            }

            runCheck()
        }

        checkLimits()
    }, [isOpen, isEditing])

    useEffect(() => {
        if (isOpen) {
            if (initialData) {
                const locParts = initialData.location ? initialData.location.split(',').map(s => s.trim()) : [];
                setFormData({
                    title: initialData.title || '',
                    description: initialData.description || '',
                    price: initialData.price?.toString() || '',
                    location: initialData.location || '',
                    city: locParts[0] || '',
                    country: locParts[1] || '',
                    industry: initialData.industry || '',
                    category: (defaultCategory === 'investors') ? 'investors' : (initialData.category || defaultCategory || 'Business for Sale'),
                    company_name: initialData.company_name || '',
                    cui: initialData.cui || '',
                    years_in_business: initialData.years_in_business?.toString() || '',
                    revenue_annual: initialData.revenue_annual || '',
                    ebitda: initialData.ebitda || '',
                    employees: initialData.employees?.toString() || '',
                    image: initialData.image || '',
                    visibility: initialData.visibility || 'public',
                    gallery_urls: initialData.gallery_urls || []
                })
            } else {
                setFormData({
                    title: '',
                    description: '',
                    price: '',
                    location: '',
                    city: '',
                    country: '',
                    industry: '',
                    category: defaultCategory || 'Business for Sale',
                    company_name: '',
                    cui: '',
                    years_in_business: '',
                    revenue_annual: '',
                    ebitda: '',
                    employees: '',
                    image: '',
                    visibility: 'public',
                    gallery_urls: [],
                    verification_document_urls: []
                })
            }
            // Always reset agreement on modal open unless strictly editing and we want to trust initial state
            // But usually better to force re-agreement for clarity
            setAgreedToVerification(isEditing)
        }
    }, [isOpen, initialData])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        try {
            setUploading(true)

            const fileExt = file.name.split('.').pop()
            const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`
            const filePath = `listing-images/${fileName}`

            const { error: uploadError } = await supabase.storage
                .from('listings')
                .upload(filePath, file)

            if (uploadError) throw uploadError

            const { data: { publicUrl } } = supabase.storage
                .from('listings')
                .getPublicUrl(filePath)

            setFormData(prev => ({ ...prev, image: publicUrl }))
        } catch (error: any) {
            console.error('Error uploading image:', error)
            alert(error.message || 'Error uploading image')
        } finally {
            setUploading(false)
        }
    }

    const handleGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files
        if (!files || files.length === 0) return

        try {
            setUploading(true)
            const newUrls: string[] = []

            for (let i = 0; i < files.length; i++) {
                const file = files[i]
                const fileExt = file.name.split('.').pop()
                const fileName = `gallery/${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`

                const { error: uploadError } = await supabase.storage
                    .from('listings')
                    .upload(fileName, file)

                if (uploadError) throw uploadError

                const { data: { publicUrl } } = supabase.storage
                    .from('listings')
                    .getPublicUrl(fileName)

                newUrls.push(publicUrl)
            }

            setFormData(prev => ({
                ...prev,
                gallery_urls: [...(prev.gallery_urls || []), ...newUrls]
            }))
        } catch (error: any) {
            console.error('Error uploading gallery images:', error)
            alert(error.message || 'Error uploading images')
        } finally {
            setUploading(false)
        }
    }

    const handleVerificationDocsUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files
        if (!files || files.length === 0) return

        try {
            setUploading(true)
            const newUrls: string[] = []

            for (let i = 0; i < files.length; i++) {
                const file = files[i]
                const fileExt = file.name.split('.').pop()
                const fileName = `verification-docs/${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`

                const { error: uploadError } = await supabase.storage
                    .from('listings')
                    .upload(fileName, file)

                if (uploadError) throw uploadError

                const { data: { publicUrl } } = supabase.storage
                    .from('listings')
                    .getPublicUrl(fileName)

                newUrls.push(publicUrl)
            }

            setFormData(prev => ({
                ...prev,
                verification_document_urls: [...(prev.verification_document_urls || []), ...newUrls]
            }))
        } catch (error: any) {
            console.error('Error uploading verification documents:', error)
            alert(error.message || 'Error uploading documents')
        } finally {
            setUploading(false)
        }
    }

    const removeGalleryImage = (indexToRemove: number) => {
        setFormData(prev => ({
            ...prev,
            gallery_urls: prev.gallery_urls?.filter((_, index) => index !== indexToRemove)
        }))
    }

    const removeVerificationDoc = (indexToRemove: number) => {
        setFormData(prev => ({
            ...prev,
            verification_document_urls: prev.verification_document_urls?.filter((_, index) => index !== indexToRemove)
        }))
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        // Final validation for sellers
        if (formData.category !== 'investors' && !agreedToVerification) {
            alert(language === 'ro' ? 'Trebuie să fii de acord cu verificarea datelor pentru a continua.' : 'You must agree to data verification to continue.')
            return
        }

        // Combine city and country for submission
        const locationCombined = formData.city && formData.country ? `${formData.city}, ${formData.country}` : formData.location;
        onSubmit({ ...formData, location: locationCombined });
        setFormData({
            title: '',
            description: '',
            price: '',
            location: '',
            city: '',
            country: '',
            industry: '',
            category: 'Business for Sale',
            company_name: '',
            cui: '',
            years_in_business: '',
            revenue_annual: '',
            ebitda: '',
            employees: '',
            image: '',
            visibility: 'public',
            gallery_urls: [],
            verification_document_urls: []
        })
        onClose()
    }

    if (!isOpen) return null

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white rounded-[6px] border border-[#e8e8e4] shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]"
                >
                    <div className="flex items-center justify-between p-6 border-b border-[#e8e8e4]">
                        <h2 className="text-xl font-semibold text-[#1a1a1a] tracking-tight">
                            {isEditing ? t('addListingModal.editListing', language) : t('listings.postListing', language)}
                        </h2>
                        <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors">
                            <X size={20} />
                        </button>
                    </div>

                    <div className="overflow-y-auto p-6">
                        {isLimitReached && !isEditing ? (
                            <div className="bg-orange-50 border border-orange-100 p-6 rounded-2xl mb-6 text-center">
                                <AlertCircle size={40} className="text-orange-500 mx-auto mb-3" />
                                <h3 className="text-lg font-bold text-orange-900 mb-2">
                                    {t('addListingModal.limitReachedTitle', language)}
                                </h3>
                                <p className="text-orange-700 text-sm mb-4">
                                    {t('addListingModal.limitDesc1', language)}
                                    {listingLimit}
                                    {t('addListingModal.limitDesc2', language)}
                                    {currentListingCount}
                                    {t('addListingModal.limitDesc3', language)}
                                </p>
                                <Link
                                    href="/packages"
                                    className="inline-block bg-orange-600 text-white px-6 py-2 rounded-xl font-bold text-sm hover:bg-orange-700 transition-colors"
                                >
                                    {t('addListingModal.upgradePackage', language)}
                                </Link>
                            </div>
                        ) : null}

                        <form id="add-listing-form" onSubmit={handleSubmit} className={`space-y-6 ${isLimitReached && !isEditing ? 'opacity-50 pointer-events-none' : ''}`}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[11px] font-bold text-[#1a1a1a] uppercase tracking-wider">{t('addListingModal.labelTitle', language)}</label>
                                    <input
                                        type="text"
                                        name="title"
                                        value={formData.title}
                                        onChange={handleChange}
                                        placeholder="Established IT Firm"
                                        className="w-full px-4 py-2.5 rounded-[6px] border border-[#e8e8e4] focus:outline-none focus:ring-1 focus:ring-[#1a1a1a] bg-[#fafaf8] text-[#1a1a1a] text-sm transition-all"
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[11px] font-bold text-[#1a1a1a] uppercase tracking-wider">{t('addListingModal.labelIndustry', language)}</label>
                                    <select
                                        name="industry"
                                        value={formData.industry}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2.5 rounded-[6px] border border-[#e8e8e4] focus:outline-none focus:ring-1 focus:ring-[#1a1a1a] bg-[#fafaf8] text-[#1a1a1a] text-sm transition-all cursor-pointer"
                                        required
                                    >
                                        <option value="">{language === 'ro' ? '-- Selectează Industrie --' : '-- Select Industry --'}</option>
                                        {['food', 'gastronomy', 'medicine', 'technology', 'realEstate', 'industry', 'manufacturing', 'retail', 'services', 'energy', 'construction', 'logistics', 'other'].map(key => (
                                            <option key={key} value={key}>{t(`industries.${key}`, language)}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[11px] font-bold text-[#1a1a1a] uppercase tracking-wider">{formData.category === 'investors' ? t('addListingModal.investmentAmount', language) : t('listings.price', language)}</label>
                                    <select
                                        name="price"
                                        value={formData.price}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2.5 rounded-[6px] border border-[#e8e8e4] focus:outline-none focus:ring-1 focus:ring-[#1a1a1a] bg-[#fafaf8] text-[#1a1a1a] text-sm transition-all cursor-pointer"
                                        required
                                    >
                                        <option value="">--</option>
                                        {['range1', 'range2', 'range3', 'range4', 'range5', 'range6', 'onRequest'].map(key => (
                                            <option key={key} value={key}>{t(`priceRanges.${key}`, language)}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[11px] font-bold text-[#1a1a1a] uppercase tracking-wider">{t('addListingModal.locationCityCountry', language)}</label>
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            name="city"
                                            value={formData.city || ''}
                                            onChange={handleChange}
                                            placeholder={t('addListingModal.cityPlaceholder', language)}
                                            className="w-1/2 px-4 py-2.5 rounded-[6px] border border-[#e8e8e4] focus:outline-none focus:ring-1 focus:ring-[#1a1a1a] bg-[#fafaf8] text-[#1a1a1a] text-sm transition-all"
                                            required
                                        />
                                        <select
                                            name="country"
                                            value={formData.country || ''}
                                            onChange={handleChange}
                                            className="w-1/2 px-4 py-2.5 rounded-[6px] border border-[#e8e8e4] focus:outline-none focus:ring-1 focus:ring-[#1a1a1a] bg-[#fafaf8] text-[#1a1a1a] text-sm transition-all cursor-pointer"
                                            required
                                        >
                                            <option value="">{language === 'ro' ? '--Țară--' : '--Country--'}</option>
                                            {['albania', 'andorra', 'austria', 'belarus', 'belgium', 'bosnia', 'bulgaria', 'croatia', 'cyprus', 'czechia', 'denmark', 'estonia', 'finland', 'france', 'germany', 'greece', 'hungary', 'iceland', 'ireland', 'italy', 'kosovo', 'latvia', 'liechtenstein', 'lithuania', 'luxembourg', 'malta', 'moldova', 'monaco', 'montenegro', 'netherlands', 'north_macedonia', 'norway', 'poland', 'portugal', 'romania', 'san_marino', 'serbia', 'slovakia', 'slovenia', 'spain', 'sweden', 'switzerland', 'ukraine', 'uk'].map(key => (
                                                <option key={key} value={key}>{t(`countriesList.${key}`, language)}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>


                            <div className="space-y-2">
                                <label className="text-[11px] font-bold text-[#1a1a1a] uppercase tracking-wider">{formData.category === 'investors' ? t('addListingModal.investorDescription', language) : t('listings.overview', language)}</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    rows={4}
                                    className="w-full px-4 py-2.5 rounded-[6px] border border-[#e8e8e4] focus:outline-none focus:ring-1 focus:ring-[#1a1a1a] bg-[#fafaf8] text-[#1a1a1a] text-sm transition-all"
                                    required
                                />
                            </div>

                            {formData.category !== 'investors' && (
                                <div className="pt-6 border-t border-gray-100">
                                    <div className="mb-4">
                                        <h3 className="text-lg font-bold text-gray-900 mb-1">{t('listings.verificationData', language)}</h3>
                                        <div className="flex items-start gap-2 bg-blue-50/50 p-3 rounded-xl border border-blue-100 mt-3">
                                            <input
                                                type="checkbox"
                                                id="cuiVisibility"
                                                checked={agreedToVerification}
                                                onChange={(e) => setAgreedToVerification(e.target.checked)}
                                                className="mt-1 w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                                                required
                                            />
                                            <label htmlFor="cuiVisibility" className="text-[11px] text-gray-600 leading-tight cursor-pointer">
                                                {t('addListingModal.verificationAgreement', language)} *
                                            </label>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 border-b border-gray-100 mb-6">
                                        <div className="space-y-2">
                                            <label className="text-[11px] font-bold text-[#1a1a1a] uppercase tracking-wider">{t('listings.company', language)}</label>
                                            <input
                                                type="text"
                                                name="company_name"
                                                value={formData.company_name}
                                                onChange={handleChange}
                                                className="w-full px-4 py-2.5 rounded-[6px] border border-[#e8e8e4] focus:outline-none focus:ring-1 focus:ring-[#1a1a1a] bg-[#fafaf8] text-[#1a1a1a] text-sm transition-all"
                                                required
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[11px] font-bold text-[#1a1a1a] uppercase tracking-wider">{t('listings.cui', language)}</label>
                                            <input
                                                type="text"
                                                name="cui"
                                                value={formData.cui}
                                                onChange={handleChange}
                                                className="w-full px-4 py-2.5 rounded-[6px] border border-[#e8e8e4] focus:outline-none focus:ring-1 focus:ring-[#1a1a1a] bg-[#fafaf8] text-[#1a1a1a] text-sm transition-all"
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-[11px] font-bold text-[#1a1a1a] uppercase tracking-wider">{formData.category === 'investors' ? t('addListingModal.targetYearsActive', language) || t('listings.yearsActive', language) : t('listings.yearsActive', language)}</label>
                                        {formData.category === 'investors' ? (
                                            <select
                                                name="years_in_business"
                                                value={formData.years_in_business}
                                                onChange={handleChange}
                                                className="w-full px-4 py-2.5 rounded-[6px] border border-[#e8e8e4] focus:outline-none focus:ring-1 focus:ring-[#1a1a1a] bg-[#fafaf8] text-[#1a1a1a] text-sm transition-all cursor-pointer"
                                                required
                                            >
                                                <option value="">--</option>
                                                {['range1', 'range2', 'range3', 'range4', 'range5', 'range6'].map(key => (
                                                    <option key={key} value={key}>{t(`yearsInBusinessRanges.${key}`, language)}</option>
                                                ))}
                                            </select>
                                        ) : (
                                            <input
                                                type="number"
                                                name="years_in_business"
                                                value={formData.years_in_business}
                                                onChange={handleChange}
                                                placeholder="ex: 5"
                                                className="w-full px-4 py-2.5 rounded-[6px] border border-[#e8e8e4] focus:outline-none focus:ring-1 focus:ring-[#1a1a1a] bg-[#fafaf8] text-[#1a1a1a] text-sm transition-all"
                                                required
                                            />
                                        )}
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[11px] font-bold text-[#1a1a1a] uppercase tracking-wider">{formData.category === 'investors' ? t('addListingModal.targetEmployees', language) || t('listings.employees', language) : t('listings.employees', language)}</label>
                                        {formData.category === 'investors' ? (
                                            <select
                                                name="employees"
                                                value={formData.employees}
                                                onChange={handleChange}
                                                className="w-full px-4 py-2.5 rounded-[6px] border border-[#e8e8e4] focus:outline-none focus:ring-1 focus:ring-[#1a1a1a] bg-[#fafaf8] text-[#1a1a1a] text-sm transition-all cursor-pointer"
                                                required
                                            >
                                                <option value="">--</option>
                                                {['range1', 'range2', 'range3', 'range4', 'range5', 'range6'].map(key => (
                                                    <option key={key} value={key}>{t(`employeeRanges.${key}`, language)}</option>
                                                ))}
                                            </select>
                                        ) : (
                                            <input
                                                type="number"
                                                name="employees"
                                                value={formData.employees}
                                                onChange={handleChange}
                                                placeholder="ex: 10"
                                                className="w-full px-4 py-2.5 rounded-[6px] border border-[#e8e8e4] focus:outline-none focus:ring-1 focus:ring-[#1a1a1a] bg-[#fafaf8] text-[#1a1a1a] text-sm transition-all"
                                                required
                                            />
                                        )}
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-[11px] font-bold text-[#1a1a1a] uppercase tracking-wider">{formData.category === 'investors' ? t('addListingModal.targetRevenue', language) || t('listings.revenue', language) : t('listings.revenue', language)}</label>
                                        {formData.category === 'investors' ? (
                                            <select
                                                name="revenue_annual"
                                                value={formData.revenue_annual}
                                                onChange={handleChange}
                                                className="w-full px-4 py-2.5 rounded-[6px] border border-[#e8e8e4] focus:outline-none focus:ring-1 focus:ring-[#1a1a1a] bg-[#fafaf8] text-[#1a1a1a] text-sm transition-all cursor-pointer"
                                                required
                                            >
                                                <option value="">--</option>
                                                {['range1', 'range2', 'range3', 'range4', 'range5', 'range6', 'range7'].map(key => (
                                                    <option key={key} value={key}>{t(`revenueRanges.${key}`, language)}</option>
                                                ))}
                                            </select>
                                        ) : (
                                            <div className="relative">
                                                <input
                                                    type="text"
                                                    name="revenue_annual"
                                                    value={formData.revenue_annual}
                                                    onChange={handleChange}
                                                    placeholder="ex: 500.000"
                                                    className="w-full px-4 py-2.5 pr-8 rounded-[6px] border border-[#e8e8e4] focus:outline-none focus:ring-1 focus:ring-[#1a1a1a] bg-[#fafaf8] text-[#1a1a1a] text-sm transition-all"
                                                    required
                                                />
                                                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-[#6b6b68] font-medium pointer-events-none">€</span>
                                            </div>
                                        )}
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[11px] font-bold text-[#1a1a1a] uppercase tracking-wider">{formData.category === 'investors' ? t('addListingModal.targetEbitda', language) || t('listings.ebitda', language) : t('listings.ebitda', language)}</label>
                                        {formData.category === 'investors' ? (
                                            <select
                                                name="ebitda"
                                                value={formData.ebitda}
                                                onChange={handleChange}
                                                className="w-full px-4 py-2.5 rounded-[6px] border border-[#e8e8e4] focus:outline-none focus:ring-1 focus:ring-[#1a1a1a] bg-[#fafaf8] text-[#1a1a1a] text-sm transition-all cursor-pointer"
                                                required
                                            >
                                                <option value="">--</option>
                                                {['range1', 'range2', 'range3', 'range4', 'range5', 'range6'].map(key => (
                                                    <option key={key} value={key}>{t(`ebitdaRanges.${key}`, language)}</option>
                                                ))}
                                            </select>
                                        ) : (
                                            <div className="relative">
                                                <input
                                                    type="text"
                                                    name="ebitda"
                                                    value={formData.ebitda}
                                                    onChange={handleChange}
                                                    placeholder="ex: 50.000"
                                                    className="w-full px-4 py-2.5 pr-8 rounded-[6px] border border-[#e8e8e4] focus:outline-none focus:ring-1 focus:ring-[#1a1a1a] bg-[#fafaf8] text-[#1a1a1a] text-sm transition-all"
                                                    required
                                                />
                                                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-[#6b6b68] font-medium pointer-events-none">€</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <label className="text-[11px] font-bold text-[#1a1a1a] uppercase tracking-wider">{t('addListingModal.photos', language)}</label>
                                <div
                                    onClick={() => !uploading && fileInputRef.current?.click()}
                                    className={`border border-dashed rounded-[6px] h-48 flex flex-col items-center justify-center text-center transition-all cursor-pointer relative overflow-hidden ${formData.image ? 'border-[#1a1a1a] bg-[#f4f4f2]' : 'border-[#e8e8e4] hover:bg-[#fafaf8]'}`}
                                >
                                    <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
                                    {uploading ? (
                                        <Loader2 className="animate-spin text-[#1a1a1a] z-10" />
                                    ) : formData.image ? (
                                        <>
                                            <img
                                                src={typeof formData.image === 'string' ? formData.image : URL.createObjectURL(formData.image as any)}
                                                alt="Main uploaded"
                                                className="absolute inset-0 w-full h-full object-cover opacity-60"
                                            />
                                            <div className="z-10 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-[4px] flex flex-col items-center shadow-sm">
                                                <Upload className="text-[#1a1a1a]/60 mb-1" size={18} />
                                                <span className="text-[10px] font-bold uppercase tracking-widest text-[#1a1a1a]">{t('addListingModal.photoUploaded', language)}</span>
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <Upload className="text-[#1a1a1a]/40" />
                                            <span className="mt-2 text-[10px] font-bold uppercase tracking-widest text-[#1a1a1a]">{t('addListingModal.uploadMainPhoto', language)}</span>
                                        </>
                                    )}
                                </div>
                            </div>

                            <div className="space-y-4">
                                <label className="text-[11px] font-bold text-[#1a1a1a] uppercase tracking-wider">{t('addListingModal.gallery', language)}</label>
                                <div className="grid grid-cols-4 gap-4">
                                    {formData.gallery_urls?.map((url, i) => (
                                        <div key={i} className="relative aspect-square rounded-[6px] overflow-hidden border border-[#e8e8e4]">
                                            <img src={url} className="w-full h-full object-cover" />
                                            <button type="button" onClick={() => removeGalleryImage(i)} className="absolute top-1 right-1 p-1 bg-[#1a1a1a] text-white rounded-full"><X size={10} /></button>
                                        </div>
                                    ))}
                                    <label className="aspect-square border border-dashed border-[#e8e8e4] rounded-[6px] flex items-center justify-center cursor-pointer hover:bg-[#fafaf8] transition-all">
                                        <input type="file" multiple onChange={handleGalleryUpload} className="hidden" />
                                        <Upload size={16} className="text-[#1a1a1a]/40" />
                                    </label>
                                </div>
                            </div>

                            {formData.category !== 'investors' && (
                                <div className="space-y-4">
                                    <label className="text-[11px] font-bold text-[#1a1a1a] uppercase tracking-wider">
                                        {t('addListingModal.verificationDocsLabel', language)}
                                    </label>
                                    <p className="text-[10px] text-[#1a1a1a]/60 italic font-serif -mt-2 mb-2">
                                        {t('addListingModal.verificationDocsHelper', language)}
                                    </p>
                                    <div className="grid grid-cols-4 gap-4">
                                        {formData.verification_document_urls?.map((url, i) => (
                                            <div key={i} className="relative aspect-square border border-[#e8e8e4] bg-[#fafaf8] rounded-[6px] flex items-center justify-center">
                                                <Check className="text-[#1a1a1a]" size={16} />
                                                <button type="button" onClick={() => removeVerificationDoc(i)} className="absolute top-1 right-1 p-1 bg-[#1a1a1a] text-white rounded-full"><X size={10} /></button>
                                            </div>
                                        ))}
                                        <label className="aspect-square border border-dashed border-[#e8e8e4] rounded-[6px] flex items-center justify-center cursor-pointer hover:bg-[#fafaf8] transition-all">
                                            <input type="file" multiple onChange={handleVerificationDocsUpload} className="hidden" />
                                            <Upload size={16} className="text-[#1a1a1a]/40" />
                                        </label>
                                    </div>
                                </div>
                            )}
                        </form>
                    </div>

                    <div className="p-6 border-t border-[#e8e8e4] bg-[#fafaf8] flex justify-end gap-3 rounded-b-[6px]">
                        <button onClick={onClose} className="px-6 py-2.5 text-[#1a1a1a] font-semibold text-sm hover:bg-[#e8e8e4] rounded-[6px] transition-all">{t('listings.close', language)}</button>
                        <button
                            type="submit"
                            form="add-listing-form"
                            disabled={(isLimitReached && !isEditing) || (formData.category !== 'investors' && !agreedToVerification)}
                            className="px-10 py-2.5 bg-[#1a1a1a] text-white font-bold rounded-[6px] shadow-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-black transition-all text-[11px] uppercase tracking-[0.15em]"
                        >
                            {isEditing ? t('addListingModal.save', language) : t('listings.postListing', language)}
                        </button>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    )
}
