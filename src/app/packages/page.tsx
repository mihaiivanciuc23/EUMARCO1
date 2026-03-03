'use client'

import PageHeader from '@/components/layout/PageHeader'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Sparkles, Shield, Zap, ShoppingCart, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useAuth } from '@/components/AuthProvider'
import { useLanguage } from '@/components/LanguageProvider'
import { t } from '@/lib/translations'
import { useState } from 'react'
import { createClient } from '@/utils/supabase/client'

const sellerPricing = [
    { id: "seller-premium", name: "PREMIUM", months: 6, listingsCount: 1, listingType: "listing", price: "450€", priceValue: 450, recommended: false, benefitsKeys: ["sellerPremium.b1", "sellerPremium.b2", "sellerPremium.b3", "sellerPremium.b4", "sellerPremium.b5"] },
    { id: "seller-pro", name: "PRO", months: 3, listingsCount: 1, listingType: "listing", price: "250€", priceValue: 250, recommended: true, benefitsKeys: ["sellerPro.b1", "sellerPro.b2", "sellerPro.b3", "sellerPro.b4", "sellerPro.b5"] },
    { id: "seller-standard", name: "STANDARD", months: 1, listingsCount: 1, listingType: "listing", price: "100€", priceValue: 100, recommended: false, benefitsKeys: ["sellerStandard.b1", "sellerStandard.b2", "sellerStandard.b3", "sellerStandard.b4", "sellerStandard.b5"] },
]
const buyerPricing = [
    { id: "buyer-premium", name: "PREMIUM", months: 6, listingsCount: 0, listingType: "listing", price: "500€", priceValue: 500, recommended: false, sellerAddonPrice: 200, benefitsKeys: ["buyerPremium.b1", "buyerPremium.b2", "buyerPremium.b3", "buyerPremium.b4", "buyerPremium.b5"] },
    { id: "buyer-pro", name: "PRO", months: 3, listingsCount: 0, listingType: "listing", price: "300€", priceValue: 300, recommended: true, sellerAddonPrice: 100, benefitsKeys: ["buyerPro.b1", "buyerPro.b2", "buyerPro.b3", "buyerPro.b4", "buyerPro.b5"] },
    { id: "buyer-standard", name: "STANDARD", months: 1, listingsCount: 0, listingType: "listing", price: "150€", priceValue: 150, recommended: false, sellerAddonPrice: 50, benefitsKeys: ["buyerStandard.b1", "buyerStandard.b2", "buyerStandard.b3", "buyerStandard.b4", "buyerStandard.b5"] },
]
const franchisePricing = [
    { id: "franchise-premium", name: "FRANCHISE PREMIUM", months: 12, listingsCount: 5, listingType: "listings", price: "3.600€", priceValue: 3600, recommended: false, benefitsKeys: ["franchisePremium.b1", "franchisePremium.b2", "franchisePremium.b3", "franchisePremium.b4", "franchisePremium.b5"] },
    { id: "franchise-standard", name: "FRANCHISE STANDARD", months: 6, listingsCount: 1, listingType: "listing", price: "1.050€", priceValue: 1050, recommended: true, benefitsKeys: ["franchiseStandard.b1", "franchiseStandard.b2", "franchiseStandard.b3", "franchiseStandard.b4", "franchiseStandard.b5"] },
]

type Package = (typeof sellerPricing)[0] | (typeof buyerPricing)[0] | (typeof franchisePricing)[0];

function PricingTable({ pricing, onSelectPackage, isAuthenticated }: { pricing: Package[], onSelectPackage: (pkg: Package) => void, isAuthenticated: boolean }) {
    const { language } = useLanguage()

    const getDuration = (plan: Package) => {
        const m = plan.months === 1 ? t('packages.month', language) : t('packages.months', language)
        if (plan.listingsCount === 0) return `${plan.months} ${m}`
        const l = plan.listingType === 'listings' ? t('packages.listings', language) : t('packages.listing', language)
        return `${plan.months} ${m}, ${plan.listingsCount} ${l}`
    }

    return (
        <div className="divide-y" style={{ borderTop: '1px solid #e8e8e4', borderBottom: '1px solid #e8e8e4' }}>
            {pricing.map((plan, i) => (
                <div
                    key={plan.id}
                    onClick={() => { if (!isAuthenticated) { window.location.href = '/login'; return; } onSelectPackage(plan); }}
                    className="group relative flex items-center justify-between py-4 px-5 cursor-pointer transition-colors"
                    style={{ backgroundColor: 'transparent' }}
                    onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#f4f4f2')}
                    onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
                >
                    {plan.recommended && (
                        <span
                            className="absolute left-0 top-0 bottom-0 w-0.5"
                            style={{ backgroundColor: '#0050e6' }}
                        />
                    )}
                    <div className="pl-1">
                        <div
                            className="text-sm font-semibold uppercase tracking-wider"
                            style={{ color: plan.recommended ? '#0050e6' : '#0f0f0e' }}
                        >
                            {plan.name}
                            {plan.recommended && (
                                <span className="ml-2 label-accent" style={{ fontSize: '9px', padding: '1px 6px' }}>
                                    {t('packages.recommended', language)}
                                </span>
                            )}
                        </div>
                        <div className="text-xs mt-0.5" style={{ color: '#6b6b68' }}>{getDuration(plan)}</div>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="mono font-semibold" style={{ color: '#0f0f0e', fontSize: '1.125rem' }}>
                            {plan.price}
                        </span>
                        <ArrowRight size={14} style={{ color: '#6b6b68' }} className="group-hover:translate-x-1 transition-transform duration-200" />
                    </div>
                </div>
            ))}
        </div>
    )
}

export default function PackagesPage() {
    const { user, loading } = useAuth()
    const { language } = useLanguage()
    const supabase = createClient()

    const [selectedPackage, setSelectedPackage] = useState<Package | null>(null)
    const [selectedPackageTitle, setSelectedPackageTitle] = useState<string>('')
    const [includeSellerAddon, setIncludeSellerAddon] = useState(false)
    const [voucherCode, setVoucherCode] = useState('')
    const [discount, setDiscount] = useState(0)
    const [isValidatingVoucher, setIsValidatingVoucher] = useState(false)
    const [voucherError, setVoucherError] = useState('')
    const [loadingPackage, setLoadingPackage] = useState<string | null>(null)

    const pricingPackages = [
        { title: t('packages.seller', language), description: t('packages.sellerDesc', language), label: 'SELLER', pricing: sellerPricing },
        { title: t('packages.buyers', language), description: t('packages.buyersDesc', language), label: 'BUYER / INVESTOR', featured: true, pricing: buyerPricing },
        { title: t('packages.franchise', language), description: t('packages.franchiseDesc', language), label: 'FRANCHISE', pricing: franchisePricing },
    ]

    const handlePurchase = async (pkg: Package) => {
        if (!user) return
        setLoadingPackage(pkg.id)
        try {
            let finalPrice = pkg.priceValue
            if (includeSellerAddon && 'sellerAddonPrice' in pkg) finalPrice += pkg.sellerAddonPrice!
            if (discount > 0) finalPrice = finalPrice * (1 - discount / 100)

            const response = await fetch('/api/payment/create', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ packageId: pkg.id, userId: user.id, userEmail: user.email, amount: finalPrice.toString(), includeSellerAddon, voucherCode: discount > 0 ? voucherCode : undefined }),
            })
            const data = await response.json()
            if (data.checkoutUrl) window.location.href = data.checkoutUrl
            else if (data.success && !data.checkoutUrl) { alert(t('packagesPage.packageActivated', language)); window.location.href = '/dashboard' }
        } catch { setLoadingPackage(null) }
    }

    const validateVoucher = async () => {
        if (!voucherCode.trim()) return
        setIsValidatingVoucher(true); setVoucherError('')
        try {
            const { data, error } = await supabase.from('vouchers').select('discount_percent, active').eq('code', voucherCode.toUpperCase().trim()).single()
            if (error || !data) { setVoucherError(t('packagesPage.invalidCode', language)); setDiscount(0) }
            else if (!data.active) { setVoucherError(t('packagesPage.expiredCode', language)); setDiscount(0) }
            else { setDiscount(data.discount_percent); setVoucherError('') }
        } catch { } finally { setIsValidatingVoucher(false) }
    }

    const closeModal = () => { setSelectedPackage(null); setSelectedPackageTitle(''); setIncludeSellerAddon(false); setVoucherCode(''); setDiscount(0); setVoucherError('') }

    const getDuration = (plan: Package) => {
        const m = plan.months === 1 ? t('packages.month', language) : t('packages.months', language)
        if (plan.listingsCount === 0) return `${plan.months} ${m}`
        const l = plan.listingType === 'listings' ? t('packages.listings', language) : t('packages.listing', language)
        return `${plan.months} ${m}, ${plan.listingsCount} ${l}`
    }

    if (loading) {
        return (
            <main style={{ minHeight: '100vh', backgroundColor: '#fafaf8' }}
                className="flex items-center justify-center">
                <div className="label">Loading...</div>
            </main>
        )
    }

    return (
        <main style={{ minHeight: '100vh', backgroundColor: '#fafaf8' }}>
            <PageHeader
                title={t('packages.title', language)}
                description={t('packages.description', language)}
            />

            {/* Package categories */}
            <section className="py-24" style={{ backgroundColor: '#fafaf8' }}>
                <div className="container mx-auto px-6" style={{ maxWidth: '1320px' }}>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {pricingPackages.map((pkg, i) => (
                            <motion.div
                                key={pkg.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1, duration: 0.4 }}
                                style={{
                                    backgroundColor: '#ffffff',
                                    border: `1px solid ${pkg.featured ? '#0050e6' : '#e8e8e4'}`,
                                    borderRadius: '6px',
                                    overflow: 'hidden',
                                }}
                            >
                                {/* Card header */}
                                <div
                                    className="px-6 py-5 flex items-center justify-between"
                                    style={{ borderBottom: '1px solid #e8e8e4' }}
                                >
                                    <div>
                                        <span
                                            className={pkg.featured ? 'label-accent' : 'label'}
                                        >
                                            {pkg.label}
                                        </span>
                                        <h3 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#0f0f0e', marginTop: '0.5rem', marginBottom: 0 }}>
                                            {pkg.title}
                                        </h3>
                                    </div>
                                    {pkg.featured && (
                                        <span className="text-[9px] font-bold uppercase tracking-widest" style={{ color: '#0050e6' }}>
                                            {t('packages.recommended', language)}
                                        </span>
                                    )}
                                </div>

                                <p style={{ fontSize: '0.8125rem', color: '#6b6b68', lineHeight: 1.65, padding: '1.25rem 1.5rem', borderBottom: '1px solid #f4f4f2', margin: 0 }}>
                                    {pkg.description}
                                </p>

                                <div className="pb-2">
                                    <PricingTable
                                        pricing={pkg.pricing}
                                        onSelectPackage={(plan) => { setSelectedPackage(plan); setSelectedPackageTitle(pkg.title) }}
                                        isAuthenticated={!!user}
                                    />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why choose us — alternating #f4f4f2 */}
            <section className="py-24" style={{ backgroundColor: '#f4f4f2', borderTop: '1px solid #e8e8e4' }}>
                <div className="container mx-auto px-6" style={{ maxWidth: '1320px' }}>
                    <div className="mb-12">
                        <span className="label mb-5 inline-block">{t('packages.whyChooseUs', language)}</span>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px" style={{ backgroundColor: '#e8e8e4' }}>
                            {[
                                { icon: Sparkles, title: t('packages.benefit1', language) },
                                { icon: Shield, title: t('packages.benefit2', language) },
                                { icon: Zap, title: t('packages.benefit3', language) },
                                { icon: Check, title: t('packages.benefit4', language) },
                            ].map((b, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 12 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.07 }}
                                    className="p-7 group"
                                    style={{ backgroundColor: '#ffffff', transition: 'background-color 200ms' }}
                                    onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#fafaf8')}
                                    onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#ffffff')}
                                >
                                    <div className="mb-4 group-hover:text-[#0050e6] transition-colors duration-200" style={{ color: '#6b6b68' }}>
                                        <b.icon size={20} strokeWidth={1.5} />
                                    </div>
                                    <h4 style={{ fontSize: '0.9375rem', fontWeight: 600, color: '#0f0f0e', margin: 0 }}>{b.title}</h4>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Modal */}
            <AnimatePresence>
                {selectedPackage && (
                    <div
                        className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
                        style={{ backgroundColor: 'rgba(15,15,14,0.5)' }}
                        onClick={closeModal}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 16, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 16, scale: 0.98 }}
                            transition={{ duration: 0.2 }}
                            onClick={e => e.stopPropagation()}
                            className="w-full max-w-md overflow-hidden cursor-default max-h-[90vh] overflow-y-auto"
                            style={{
                                backgroundColor: '#ffffff',
                                border: '1px solid #e8e8e4',
                                borderRadius: '6px',
                                boxShadow: '0 32px 80px rgba(0,0,0,0.16)',
                            }}
                        >
                            {/* Modal header */}
                            <div
                                className="px-6 py-5 flex items-center justify-between"
                                style={{ borderBottom: '1px solid #e8e8e4', backgroundColor: '#fafaf8' }}
                            >
                                <div>
                                    <div className="label mb-1">{selectedPackageTitle}</div>
                                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f0f0e', letterSpacing: '-0.02em', margin: 0 }}>
                                        {selectedPackage.name}
                                    </h3>
                                    <p style={{ fontSize: '0.75rem', color: '#6b6b68', margin: 0 }}>{getDuration(selectedPackage)}</p>
                                </div>
                                <button
                                    onClick={closeModal}
                                    className="p-2 transition-colors"
                                    style={{ color: '#6b6b68', border: '1px solid #e8e8e4', borderRadius: '4px' }}
                                    onMouseEnter={e => (e.currentTarget.style.color = '#0f0f0e')}
                                    onMouseLeave={e => (e.currentTarget.style.color = '#6b6b68')}
                                >
                                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                        <path d="M11 3L3 11M3 3L11 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                    </svg>
                                </button>
                            </div>

                            <div className="p-6 space-y-5">
                                {/* Benefits */}
                                <div>
                                    <div className="label mb-4">{t('packages.benefitsTitle', language)}</div>
                                    <ul className="space-y-2.5">
                                        {selectedPackage.benefitsKeys.map((key, i) => (
                                            <li key={i} className="flex items-start gap-3">
                                                <div
                                                    className="mt-0.5 flex-shrink-0 w-4 h-4 flex items-center justify-center"
                                                    style={{ border: '1.5px solid #1a8a5a', borderRadius: '2px' }}
                                                >
                                                    <Check size={9} style={{ color: '#1a8a5a' }} />
                                                </div>
                                                <span style={{ fontSize: '0.875rem', color: '#0f0f0e', lineHeight: 1.5 }}>
                                                    {t(`packages.benefits.${key}` as any, language)}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Seller Addon */}
                                {'sellerAddonPrice' in selectedPackage && (
                                    <div className="p-4 rounded" style={{ border: '1px solid #e8e8e4', borderRadius: '6px' }}>
                                        <div className="flex items-start gap-3">
                                            <input type="checkbox" id="sellerAddon" checked={includeSellerAddon}
                                                onChange={e => setIncludeSellerAddon(e.target.checked)}
                                                className="mt-1 cursor-pointer" style={{ accentColor: '#0050e6' }} />
                                            <label htmlFor="sellerAddon" className="cursor-pointer flex-1">
                                                <div className="flex justify-between items-center mb-0.5">
                                                    <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#0f0f0e' }}>{t('packages.sellerAddon', language)}</span>
                                                    <span className="mono font-semibold" style={{ color: '#0050e6' }}>+{selectedPackage.sellerAddonPrice}€</span>
                                                </div>
                                                <p style={{ fontSize: '0.75rem', color: '#6b6b68', margin: 0 }}>{t('packages.sellerAddonDesc', language)}</p>
                                            </label>
                                        </div>
                                    </div>
                                )}

                                {/* Voucher */}
                                <div className="p-4" style={{ border: '1px solid #e8e8e4', borderRadius: '6px' }}>
                                    <label className="label mb-3 block">{t('packagesPage.havePromoCode', language)}</label>
                                    <input
                                        type="text" placeholder="CODE99" value={voucherCode}
                                        onChange={e => setVoucherCode(e.target.value.toUpperCase())}
                                        className="w-full px-3 py-2.5 text-sm font-bold tracking-wider focus:outline-none transition-colors"
                                        style={{ backgroundColor: '#f4f4f2', border: '1px solid #e8e8e4', borderRadius: '4px', color: '#0f0f0e' }}
                                        onFocus={e => (e.currentTarget.style.borderColor = '#0050e6')}
                                        onBlur={e => (e.currentTarget.style.borderColor = '#e8e8e4')}
                                    />
                                    <div className="flex items-center justify-between mt-2">
                                        <div>
                                            {voucherError && <p style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: '#d32f2f' }}>{voucherError}</p>}
                                            {discount > 0 && !voucherError && <p style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: '#1a8a5a' }}>{discount}% {t('packagesPage.discountApplied', language)}</p>}
                                        </div>
                                        <button type="button" onClick={validateVoucher} disabled={isValidatingVoucher || !voucherCode.trim()}
                                            className="text-[10px] font-black uppercase tracking-widest px-3 py-1.5 transition-colors disabled:opacity-40"
                                            style={{ border: '1px solid #e8e8e4', borderRadius: '4px', color: '#6b6b68', backgroundColor: 'transparent' }}
                                            onMouseEnter={e => (e.currentTarget.style.borderColor = '#6b6b68')}
                                            onMouseLeave={e => (e.currentTarget.style.borderColor = '#e8e8e4')}
                                        >
                                            {isValidatingVoucher ? '...' : t('packagesPage.applyBtn', language)}
                                        </button>
                                    </div>
                                </div>

                                {/* Price + buy */}
                                <div className="pt-2 space-y-4">
                                    <div className="flex justify-between items-end pt-4" style={{ borderTop: '1px solid #e8e8e4' }}>
                                        <span className="label">TOTAL</span>
                                        <div className="text-right">
                                            {discount > 0 && (
                                                <span className="line-through text-sm mr-3" style={{ color: '#6b6b68' }}>
                                                    {selectedPackage.priceValue + (includeSellerAddon && 'sellerAddonPrice' in selectedPackage ? selectedPackage.sellerAddonPrice! : 0)}€
                                                </span>
                                            )}
                                            <span className="mono" style={{ fontSize: '2rem', fontWeight: 600, color: '#0f0f0e' }}>
                                                {((selectedPackage.priceValue + (includeSellerAddon && 'sellerAddonPrice' in selectedPackage ? selectedPackage.sellerAddonPrice! : 0)) * (1 - discount / 100)).toFixed(2)}€
                                            </span>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => handlePurchase(selectedPackage)}
                                        disabled={loadingPackage === selectedPackage.id}
                                        className="w-full py-4 font-semibold text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-colors disabled:opacity-50 group"
                                        style={{ backgroundColor: '#1a1a1a', color: '#fafaf8', borderRadius: '6px' }}
                                        onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#2a2a28')}
                                        onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#1a1a1a')}
                                    >
                                        {loadingPackage === selectedPackage.id ? t('packages.processing', language) : (
                                            <>
                                                <ShoppingCart size={16} />
                                                {!user ? t('packages.signIn', language) : t('packages.purchaseNow', language)}
                                                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-200" />
                                            </>
                                        )}
                                    </button>
                                    <p className="text-center" style={{ fontSize: '11px', color: '#6b6b68' }}>
                                        Prin cumpărare, ești de acord cu Termenii și Condițiile platformei Eumarco.
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </main>
    )
}
