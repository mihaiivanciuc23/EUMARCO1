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
}

export default function AddListingModal({ isOpen, onClose, onSubmit, initialData, isEditing = false, hasSellerAddon = false }: AddListingModalProps) {
    const { language } = useLanguage()
    const [formData, setFormData] = useState<ListingFormData>({
        title: initialData?.title || '',
        description: initialData?.description || '',
        price: initialData?.price?.toString() || '',
        location: initialData?.location || '',
        industry: initialData?.industry || '',
        category: initialData?.category || 'Business for Sale',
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
    const fileInputRef = useRef<HTMLInputElement>(null)
    const supabase = createClient()

    useEffect(() => {
        async function checkLimits() {
            if (!isOpen || isEditing) return // Don't check limits when editing

            setLimitLoading(true)
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) return

            // 1. Get limit from SQL function
            const { data: limit, error: limitError } = await supabase
                .rpc('get_user_listing_limit', { user_uuid: user.id })

            // 2. Count existing listings
            const { count, error: countError } = await supabase
                .from('listings')
                .select('*', { count: 'exact', head: true })
                .eq('user_id', user.id)

            const finalLimit = hasSellerAddon ? Math.max(limit || 0, 1) : (limit || 0)
            setListingLimit(finalLimit)
            setCurrentListingCount(count || 0)
            setIsLimitReached((count || 0) >= finalLimit)
            setLimitLoading(false)
        }

        checkLimits()
    }, [isOpen, isEditing])

    useEffect(() => {
        if (isOpen) {
            if (initialData) {
                setFormData({
                    title: initialData.title || '',
                    description: initialData.description || '',
                    price: initialData.price?.toString() || '',
                    location: initialData.location || '',
                    industry: initialData.industry || '',
                    category: initialData.category || 'Business for Sale',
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
            }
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
        onSubmit(formData)
        setFormData({
            title: '',
            description: '',
            price: '',
            location: '',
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
                    className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]"
                >
                    <div className="flex items-center justify-between p-6 border-b border-gray-100">
                        <h2 className="text-xl font-bold text-gray-900">
                            {isEditing ? (language === 'ro' ? 'Editează Anunț' : 'Edit Listing') : t('listings.postListing', language)}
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
                                    {language === 'ro' ? 'Limită de anunțuri atinsă' : 'Listing limit reached'}
                                </h3>
                                <p className="text-orange-700 text-sm mb-4">
                                    {language === 'ro'
                                        ? `Pachetul tău permite maxim ${listingLimit} anunțuri active. Ai deja ${currentListingCount} publicate.`
                                        : `Your package allows a maximum of ${listingLimit} active listings. You already have ${currentListingCount} published.`}
                                </p>
                                <Link
                                    href="/packages"
                                    className="inline-block bg-orange-600 text-white px-6 py-2 rounded-xl font-bold text-sm hover:bg-orange-700 transition-colors"
                                >
                                    {language === 'ro' ? 'Upgrade Pachet' : 'Upgrade Package'}
                                </Link>
                            </div>
                        ) : null}

                        <form id="add-listing-form" onSubmit={handleSubmit} className={`space-y-6 ${isLimitReached && !isEditing ? 'opacity-50 pointer-events-none' : ''}`}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">{t('listing', language) || 'Listing'} {t('review.titleInp', language) || 'Title'}</label>
                                    <input
                                        type="text"
                                        name="title"
                                        value={formData.title}
                                        onChange={handleChange}
                                        placeholder="e.g. Established IT Firm"
                                        className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-900"
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">{language === 'ro' ? 'Industrie' : 'Industry'}</label>
                                    <input
                                        type="text"
                                        name="industry"
                                        value={formData.industry}
                                        onChange={handleChange}
                                        placeholder="e.g. Technology"
                                        className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-900"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">{t('listings.price', language)}</label>
                                    <input
                                        type="text"
                                        name="price"
                                        value={formData.price}
                                        onChange={handleChange}
                                        placeholder="e.g. €500,000"
                                        className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-900"
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">{language === 'ro' ? 'Locație' : 'Location'}</label>
                                    <input
                                        type="text"
                                        name="location"
                                        value={formData.location}
                                        onChange={handleChange}
                                        placeholder="e.g. Berlin, Germany"
                                        className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-900"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">{t('category', language) || 'Category'}</label>
                                <select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-900"
                                >
                                    <option>{t('listings.catCompanies', language)}</option>
                                    <option>{t('listings.catRealEstate', language)}</option>
                                    <option>{t('listings.catPartnerships', language)}</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">{language === 'ro' ? 'Vizibilitate' : 'Visibility'}</label>
                                <div className="flex gap-4">
                                    <label className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-xl border-2 cursor-pointer transition-all ${formData.visibility === 'public' ? 'border-blue-500 bg-blue-50 text-blue-700 font-bold' : 'border-gray-100 text-gray-400 font-medium hover:border-gray-200'}`}>
                                        <input
                                            type="radio"
                                            name="visibility"
                                            value="public"
                                            checked={formData.visibility === 'public'}
                                            onChange={handleChange}
                                            className="hidden"
                                        />
                                        <span>{language === 'ro' ? 'Public' : 'Public'}</span>
                                    </label>
                                    <label className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-xl border-2 cursor-pointer transition-all ${formData.visibility === 'unlisted' ? 'border-blue-500 bg-blue-50 text-blue-700 font-bold' : 'border-gray-100 text-gray-400 font-medium hover:border-gray-200'}`}>
                                        <input
                                            type="radio"
                                            name="visibility"
                                            value="unlisted"
                                            checked={formData.visibility === 'unlisted'}
                                            onChange={handleChange}
                                            className="hidden"
                                        />
                                        <span>{language === 'ro' ? 'Privat' : 'Unlisted'}</span>
                                    </label>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">{t('listings.overview', language)}</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    rows={4}
                                    className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-900"
                                    required
                                />
                            </div>

                            <div className="pt-6 border-t border-gray-100">
                                <h3 className="text-lg font-bold text-gray-900 mb-4">{t('listings.verificationData', language)}</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">{t('listings.company', language)}</label>
                                        <input
                                            type="text"
                                            name="company_name"
                                            value={formData.company_name}
                                            onChange={handleChange}
                                            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-900"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">{t('listings.cui', language)}</label>
                                        <input
                                            type="text"
                                            name="cui"
                                            value={formData.cui}
                                            onChange={handleChange}
                                            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-900"
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-700">{t('listings.yearsActive', language)}</label>
                                            <input
                                                type="number"
                                                name="years_in_business"
                                                value={formData.years_in_business}
                                                onChange={handleChange}
                                                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-900"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-700">{t('listings.employees', language)}</label>
                                            <input
                                                type="number"
                                                name="employees"
                                                value={formData.employees}
                                                onChange={handleChange}
                                                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-900"
                                            />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-700">{t('listings.revenue', language)}</label>
                                            <input
                                                type="text"
                                                name="revenue_annual"
                                                value={formData.revenue_annual}
                                                onChange={handleChange}
                                                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-900"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-700">{t('listings.ebitda', language)}</label>
                                            <input
                                                type="text"
                                                name="ebitda"
                                                value={formData.ebitda}
                                                onChange={handleChange}
                                                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-900"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <label className="text-sm font-medium text-gray-700">{language === 'ro' ? 'Fotografii' : 'Photos'}</label>
                                <div
                                    onClick={() => !uploading && fileInputRef.current?.click()}
                                    className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-center transition-colors cursor-pointer relative overflow-hidden ${formData.image ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:bg-gray-50'}`}
                                >
                                    <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
                                    {uploading ? <Loader2 className="animate-spin text-blue-500" /> : <Upload className="text-gray-400" />}
                                    <span className="mt-2 text-sm text-gray-500">{formData.image ? (language === 'ro' ? 'Poză încărcată' : 'Photo uploaded') : (language === 'ro' ? 'Încarcă poză principală' : 'Upload main photo')}</span>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <label className="text-sm font-medium text-gray-700">{language === 'ro' ? 'Galerie' : 'Gallery'}</label>
                                <div className="grid grid-cols-4 gap-4">
                                    {formData.gallery_urls?.map((url, i) => (
                                        <div key={i} className="relative aspect-square rounded-xl overflow-hidden border border-gray-200">
                                            <img src={url} className="w-full h-full object-cover" />
                                            <button type="button" onClick={() => removeGalleryImage(i)} className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full"><X size={12} /></button>
                                        </div>
                                    ))}
                                    <label className="aspect-square border-2 border-dashed border-gray-200 rounded-xl flex items-center justify-center cursor-pointer hover:bg-gray-50">
                                        <input type="file" multiple onChange={handleGalleryUpload} className="hidden" />
                                        <Upload size={20} className="text-gray-400" />
                                    </label>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <label className="text-sm font-medium text-gray-700">{language === 'ro' ? 'Documente Verificare' : 'Verification Docs'}</label>
                                <div className="grid grid-cols-4 gap-4">
                                    {formData.verification_document_urls?.map((url, i) => (
                                        <div key={i} className="relative aspect-square border border-blue-100 bg-blue-50 rounded-xl flex items-center justify-center">
                                            <Check className="text-blue-500" />
                                            <button type="button" onClick={() => removeVerificationDoc(i)} className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full"><X size={12} /></button>
                                        </div>
                                    ))}
                                    <label className="aspect-square border-2 border-dashed border-gray-200 rounded-xl flex items-center justify-center cursor-pointer hover:bg-gray-50">
                                        <input type="file" multiple onChange={handleVerificationDocsUpload} className="hidden" />
                                        <Upload size={20} className="text-gray-400" />
                                    </label>
                                </div>
                            </div>
                        </form>
                    </div>

                    <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
                        <button onClick={onClose} className="px-4 py-2 text-gray-600 font-medium">{t('listings.close', language)}</button>
                        <button
                            type="submit"
                            form="add-listing-form"
                            disabled={isLimitReached && !isEditing}
                            className="px-6 py-2 bg-blue-600 text-white font-bold rounded-lg shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isEditing ? (language === 'ro' ? 'Salvează' : 'Save') : t('listings.postListing', language)}
                        </button>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    )
}
