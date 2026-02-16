'use client'

import PageHeader from '@/components/layout/PageHeader'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Sparkles, Shield, Zap, Lock, ShoppingCart } from 'lucide-react'
import Link from 'next/link'
import { useAuth } from '@/components/AuthProvider'
import { useLanguage } from '@/components/LanguageProvider'
import { t } from '@/lib/translations'
import { useState } from 'react'
import { createClient } from '@/utils/supabase/client'

const sellerPricing = [
    {
        id: "seller-premium",
        name: "PREMIUM",
        months: 6,
        listingsCount: 1,
        listingType: "listing",
        price: "450€",
        priceValue: 450,
        recommended: false,
        benefitsKeys: ["sellerPremium.b1", "sellerPremium.b2", "sellerPremium.b3", "sellerPremium.b4", "sellerPremium.b5"]
    },
    {
        id: "seller-pro",
        name: "PRO",
        months: 3,
        listingsCount: 1,
        listingType: "listing",
        price: "250€",
        priceValue: 250,
        recommended: true,
        benefitsKeys: ["sellerPro.b1", "sellerPro.b2", "sellerPro.b3", "sellerPro.b4", "sellerPro.b5"]
    },
    {
        id: "seller-standard",
        name: "STANDARD",
        months: 1,
        listingsCount: 1,
        listingType: "listing",
        price: "100€",
        priceValue: 100,
        recommended: false,
        benefitsKeys: ["sellerStandard.b1", "sellerStandard.b2", "sellerStandard.b3", "sellerStandard.b4", "sellerStandard.b5"]
    }
]

const buyerPricing = [
    {
        id: "buyer-premium",
        name: "PREMIUM",
        months: 6,
        listingsCount: 0,
        listingType: "listing",
        price: "500€",
        priceValue: 500,
        recommended: false,
        sellerAddonPrice: 200,
        benefitsKeys: ["buyerPremium.b1", "buyerPremium.b2", "buyerPremium.b3", "buyerPremium.b4", "buyerPremium.b5"]
    },
    {
        id: "buyer-pro",
        name: "PRO",
        months: 3,
        listingsCount: 0,
        listingType: "listing",
        price: "300€",
        priceValue: 300,
        recommended: true,
        sellerAddonPrice: 100,
        benefitsKeys: ["buyerPro.b1", "buyerPro.b2", "buyerPro.b3", "buyerPro.b4", "buyerPro.b5"]
    },
    {
        id: "buyer-standard",
        name: "STANDARD",
        months: 1,
        listingsCount: 0,
        listingType: "listing",
        price: "150€",
        priceValue: 150,
        recommended: false,
        sellerAddonPrice: 50,
        benefitsKeys: ["buyerStandard.b1", "buyerStandard.b2", "buyerStandard.b3", "buyerStandard.b4", "buyerStandard.b5"]
    }
]

const franchisePricing = [
    {
        id: "franchise-premium",
        name: "FRANCHISE PREMIUM",
        months: 12,
        listingsCount: 5,
        listingType: "listings",
        price: "3.600€",
        priceValue: 3600,
        recommended: false,
        benefitsKeys: ["franchisePremium.b1", "franchisePremium.b2", "franchisePremium.b3", "franchisePremium.b4", "franchisePremium.b5"]
    },
    {
        id: "franchise-standard",
        name: "FRANCHISE STANDARD",
        months: 6,
        listingsCount: 1,
        listingType: "listing",
        price: "1.050€",
        priceValue: 1050,
        recommended: true,
        benefitsKeys: ["franchiseStandard.b1", "franchiseStandard.b2", "franchiseStandard.b3", "franchiseStandard.b4", "franchiseStandard.b5"]
    }
]

type Package = (typeof sellerPricing)[0] | (typeof buyerPricing)[0] | (typeof franchisePricing)[0];

function PricingTable({ pricing, onSelectPackage, isAuthenticated }: { pricing: Package[], onSelectPackage: (pkg: Package) => void, isAuthenticated: boolean }) {
    const { language } = useLanguage()

    const getDuration = (plan: Package) => {
        const monthsText = plan.months === 1 ? t('packages.month', language) : t('packages.months', language)
        let listingText = ''

        if (plan.listingType === 'listing') {
            if (plan.listingsCount === 0) {
                listingText = ''
            } else {
                listingText = `${plan.listingsCount} ${t('packages.listing', language)}`
            }
        } else if (plan.listingType === 'listings') {
            listingText = `${plan.listingsCount} ${t('packages.listings', language)}`
        } else if (plan.listingType === 'ad') {
            listingText = `${plan.listingsCount} ${t('packages.ad', language)}`
        } else if (plan.listingType === 'ads') {
            listingText = `${plan.listingsCount} ${t('packages.ads', language)}`
        }

        return listingText ? `${plan.months} ${monthsText}, ${listingText}` : `${plan.months} ${monthsText}`
    }

    return (
        <div className="space-y-4">
            {!isAuthenticated && (
                <div className="flex items-center gap-4 p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm">
                    <Lock className="text-white/60" size={32} />
                    <div className="flex-1">
                        <p className="text-white/80 font-medium">{t('packages.signInToView', language)}</p>
                    </div>
                    <Link
                        href="/login"
                        className="px-6 py-2.5 bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700 text-white font-semibold rounded-lg transition-all"
                    >
                        {t('packages.signIn', language)}
                    </Link>
                </div>
            )}

            {pricing.map((plan, index) => (
                <motion.div
                    key={plan.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    onClick={() => onSelectPackage(plan)}
                    className={`p-6 rounded-2xl cursor-pointer hover:scale-[1.01] transition-all duration-300 ${plan.recommended ? `bg-white/10 border-2 border-purple-400/50 shadow-lg shadow-purple-500/10` : 'bg-white/5 border border-white/10'
                        } backdrop-blur-sm relative group`}
                >
                    {plan.recommended && (
                        <span className="absolute -top-2 right-4 px-3 py-1 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold shadow-md">
                            {t('packages.recommended', language)}
                        </span>
                    )}
                    <div className="flex justify-between items-center mb-1">
                        <div>
                            <h4 className="font-bold text-white text-lg group-hover:text-purple-400 transition-colors uppercase Tracking-tight">{plan.name}</h4>
                            <p className="text-white/60 text-sm">{getDuration(plan)}</p>
                        </div>
                        <div className="text-right">
                            <div className="text-2xl font-black text-white">{plan.price}</div>
                        </div>
                    </div>

                    <div className="mt-2 text-xs text-white/40 flex items-center gap-1 group-hover:text-white/60 transition-colors">
                        <Sparkles size={12} className="text-purple-400" />
                        {t('packages.clickForBenefits', language)}
                    </div>
                </motion.div>
            ))}
        </div>
    )
}

export default function PackagesPage() {
    const { user, loading } = useAuth()
    const { language } = useLanguage()
    const supabase = createClient()

    // Modal & Voucher States
    const [selectedPackage, setSelectedPackage] = useState<Package | null>(null)
    const [selectedColor, setSelectedColor] = useState<string>('')
    const [includeSellerAddon, setIncludeSellerAddon] = useState(false)
    const [voucherCode, setVoucherCode] = useState('')
    const [discount, setDiscount] = useState(0)
    const [isValidatingVoucher, setIsValidatingVoucher] = useState(false)
    const [voucherError, setVoucherError] = useState('')
    const [loadingPackage, setLoadingPackage] = useState<string | null>(null)

    const pricingPackages = [
        {
            title: t('packages.seller', language),
            description: t('packages.sellerDesc', language),
            icon: Sparkles,
            color: "from-cyan-500 to-blue-600",
            pricing: sellerPricing
        },
        {
            title: t('packages.buyers', language),
            description: t('packages.buyersDesc', language),
            icon: Shield,
            color: "from-purple-500 to-pink-600",
            featured: true,
            pricing: buyerPricing
        },
        {
            title: t('packages.franchise', language),
            description: t('packages.franchiseDesc', language),
            icon: Zap,
            color: "from-indigo-500 to-purple-600",
            pricing: franchisePricing
        }
    ]

    const handlePurchase = async (pkg: Package) => {
        if (!user) return

        setLoadingPackage(pkg.id)

        try {
            let finalPrice = pkg.priceValue;
            if (includeSellerAddon && 'sellerAddonPrice' in pkg) {
                finalPrice += pkg.sellerAddonPrice!;
            }

            if (discount > 0) {
                finalPrice = finalPrice * (1 - (discount / 100));
            }

            const response = await fetch('/api/payment/create', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    packageId: pkg.id,
                    userId: user.id,
                    userEmail: user.email,
                    amount: finalPrice.toString(),
                    includeSellerAddon: includeSellerAddon,
                    voucherCode: discount > 0 ? voucherCode : undefined
                }),
            })

            const data = await response.json()

            if (data.checkoutUrl) {
                window.location.href = data.checkoutUrl
            } else if (data.success && !data.checkoutUrl) {
                alert(language === 'ro' ? 'Pachet activat cu succes!' : 'Package activated successfully!')
                window.location.href = '/dashboard'
            }
        } catch (error) {
            console.error('Payment error:', error)
            setLoadingPackage(null)
        }
    }

    const validateVoucher = async () => {
        if (!voucherCode.trim()) return;
        setIsValidatingVoucher(true)
        setVoucherError('')

        try {
            const { data, error } = await supabase
                .from('vouchers')
                .select('discount_percent, active')
                .eq('code', voucherCode.toUpperCase().trim())
                .single()

            if (error || !data) {
                setVoucherError(language === 'ro' ? 'Cod invalid' : 'Invalid code')
                setDiscount(0)
            } else if (!data.active) {
                setVoucherError(language === 'ro' ? 'Cod expirat' : 'Expired code')
                setDiscount(0)
            } else {
                setDiscount(data.discount_percent)
                setVoucherError('')
            }
        } catch (err) {
            console.error('Voucher validation error:', err)
        } finally {
            setIsValidatingVoucher(false)
        }
    }

    const closeModal = () => {
        setSelectedPackage(null)
        setSelectedColor('')
        setIncludeSellerAddon(false)
        setVoucherCode('')
        setDiscount(0)
        setVoucherError('')
    }

    const getDuration = (plan: Package) => {
        const monthsText = plan.months === 1 ? t('packages.month', language) : t('packages.months', language)
        let listingText = ''

        if (plan.listingType === 'listing') {
            if (plan.listingsCount === 0) {
                listingText = ''
            } else {
                listingText = `${plan.listingsCount} ${t('packages.listing', language)}`
            }
        } else if (plan.listingType === 'listings') {
            listingText = `${plan.listingsCount} ${t('packages.listings', language)}`
        } else if (plan.listingType === 'ad') {
            listingText = `${plan.listingsCount} ${t('packages.ad', language)}`
        } else if (plan.listingType === 'ads') {
            listingText = `${plan.listingsCount} ${t('packages.ads', language)}`
        }

        return listingText ? `${plan.months} ${monthsText}, ${listingText}` : `${plan.months} ${monthsText}`
    }

    if (loading) {
        return (
            <main className="min-h-screen pt-32 px-6 max-w-7xl mx-auto">
                <div className="text-white text-center">Loading...</div>
            </main>
        )
    }

    return (
        <main className="min-h-screen pt-32 pb-24 px-6 max-w-7xl mx-auto">
            <PageHeader
                title={t('packages.title', language)}
                description={t('packages.description', language)}
                className="px-2"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
                {pricingPackages.map((pkg, index) => (
                    <motion.div
                        key={pkg.title}
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.15, duration: 0.6 }}
                        className={`relative rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-8 backdrop-blur-xl flex flex-col ${pkg.featured
                            ? 'bg-gradient-to-br from-purple-500/20 to-blue-600/20 border-2 border-purple-400/50 shadow-2xl shadow-purple-500/20 lg:scale-[1.02]'
                            : 'bg-white/5 border border-white/10'
                            }`}
                    >
                        {pkg.featured && (
                            <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-2 bg-gradient-to-r from-accent to-purple-600 text-white text-sm font-bold rounded-full shadow-lg z-20">
                                ⭐ {t('packages.recommended', language)}
                            </div>
                        )}

                        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${pkg.color} flex items-center justify-center mb-6 shadow-lg`}>
                            <pkg.icon className="text-white" size={32} />
                        </div>

                        <h3 className="text-3xl font-black text-white mb-3 tracking-tight">
                            {pkg.title}
                        </h3>

                        <p className="text-white/70 mb-8 text-sm leading-relaxed min-h-[60px]">
                            {pkg.description}
                        </p>

                        <div className="mt-auto">
                            <PricingTable
                                pricing={pkg.pricing}
                                onSelectPackage={(plan) => {
                                    setSelectedPackage(plan);
                                    setSelectedColor(pkg.color);
                                }}
                                isAuthenticated={!!user}
                            />
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Why Us Section */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="mt-24 p-8 md:p-12 rounded-[2.5rem] bg-gradient-to-br from-white/10 to-transparent border border-white/10 backdrop-blur-3xl relative overflow-hidden"
            >
                <div className="absolute -top-24 -right-24 w-96 h-96 bg-purple-600/20 blur-[120px] rounded-full" />
                <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full" />

                <div className="relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
                            {t('packages.whyChooseUs', language)}
                        </h2>
                        <div className="h-1.5 w-24 bg-gradient-to-r from-purple-500 to-blue-600 mx-auto rounded-full" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { icon: Sparkles, title: t('packages.benefit1', language), color: "text-yellow-400", bg: "bg-yellow-400/10" },
                            { icon: Shield, title: t('packages.benefit2', language), color: "text-blue-400", bg: "bg-blue-400/10" },
                            { icon: Zap, title: t('packages.benefit3', language), color: "text-purple-400", bg: "bg-purple-400/10" },
                            { icon: Check, title: t('packages.benefit4', language), color: "text-green-400", bg: "bg-green-400/10" }
                        ].map((benefit, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300"
                            >
                                <div className={`w-12 h-12 rounded-xl ${benefit.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                    <benefit.icon className={benefit.color} size={24} />
                                </div>
                                <h4 className="text-white font-bold leading-snug">{benefit.title}</h4>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.div>

            {/* Global Modal */}
            <AnimatePresence>
                {selectedPackage && (
                    <div
                        className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md cursor-pointer"
                        onClick={closeModal}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-lg bg-zinc-900 border border-white/20 rounded-[2rem] md:rounded-[2.5rem] overflow-hidden shadow-2xl relative cursor-default max-h-[90vh] overflow-y-auto"
                        >
                            {/* Header Background */}
                            <div className={`h-32 bg-gradient-to-r ${selectedColor} relative flex items-center px-8`}>
                                <div className="absolute top-6 right-6 z-10">
                                    <button
                                        onClick={closeModal}
                                        className="p-2 bg-black/20 hover:bg-black/40 rounded-full text-white transition-colors"
                                    >
                                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M15 5L5 15M5 5L15 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </button>
                                </div>
                                <div>
                                    <h3 className="text-3xl font-black text-white tracking-tight leading-none">{selectedPackage.name}</h3>
                                    <p className="text-white/80 font-medium mt-1">{getDuration(selectedPackage)}</p>
                                </div>
                            </div>

                            <div className="p-6 md:p-8 space-y-6 md:space-y-8">
                                {/* Benefits List */}
                                <div>
                                    <h4 className="text-white/60 uppercase text-[10px] md:text-xs font-bold tracking-widest mb-4">
                                        {t('packages.benefitsTitle', language)}
                                    </h4>
                                    <ul className="space-y-3">
                                        {selectedPackage.benefitsKeys.map((key, i) => (
                                            <li key={i} className="flex items-start gap-3">
                                                <div className="mt-1 w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                                                    <Check size={12} className="text-green-500" />
                                                </div>
                                                <span className="text-white/90 font-medium leading-tight text-sm md:text-base">{t(`packages.benefits.${key}` as any, language)}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Seller Addon (if available) */}
                                {('sellerAddonPrice' in selectedPackage) && (
                                    <div className="p-5 rounded-3xl bg-white/5 border border-white/10 space-y-3">
                                        <div className="flex items-start gap-4">
                                            <div className="pt-1">
                                                <input
                                                    type="checkbox"
                                                    id="sellerAddon"
                                                    checked={includeSellerAddon}
                                                    onChange={(e) => setIncludeSellerAddon(e.target.checked)}
                                                    className="w-5 h-5 rounded border-zinc-700 bg-zinc-800 text-purple-500 focus:ring-purple-500/40 cursor-pointer"
                                                />
                                            </div>
                                            <label htmlFor="sellerAddon" className="cursor-pointer">
                                                <div className="flex justify-between items-center w-full mb-1">
                                                    <span className="font-bold text-white text-lg">{t('packages.sellerAddon', language)}</span>
                                                    <span className="text-purple-400 font-extrabold text-xl">+{selectedPackage.sellerAddonPrice}€</span>
                                                </div>
                                                <p className="text-white/50 text-xs">{t('packages.sellerAddonDesc', language)}</p>
                                            </label>
                                        </div>
                                    </div>
                                )}

                                {/* Voucher Section */}
                                <div className="p-5 rounded-3xl bg-white/5 border border-white/10 space-y-3">
                                    <label className="text-white/60 uppercase text-[10px] font-black tracking-widest block">
                                        {language === 'ro' ? 'Ai un cod promoțional?' : 'Have a promo code?'}
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="CODE99"
                                        value={voucherCode}
                                        onChange={(e) => setVoucherCode(e.target.value.toUpperCase())}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-white/20 transition-all font-bold tracking-wider"
                                    />

                                    <div className="flex items-center justify-between min-h-[20px]">
                                        <div className="flex-1">
                                            {voucherError && (
                                                <p className="text-red-400 text-[10px] font-bold uppercase tracking-tight">{voucherError}</p>
                                            )}
                                            {discount > 0 && !voucherError && (
                                                <p className="text-green-400 text-[10px] font-bold uppercase tracking-tight">
                                                    {language === 'ro' ? `REDUCERE ${discount}% ACTIVATĂ!` : `${discount}% DISCOUNT APPLIED!`}
                                                </p>
                                            )}
                                        </div>

                                        <button
                                            type="button"
                                            onClick={validateVoucher}
                                            disabled={isValidatingVoucher || !voucherCode.trim()}
                                            className="text-[10px] font-black uppercase tracking-widest bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-lg transition-all disabled:opacity-0"
                                        >
                                            {isValidatingVoucher ? '...' : (language === 'ro' ? 'APLICĂ' : 'APPLY')}
                                        </button>
                                    </div>
                                </div>

                                {/* Price Summary & Button */}
                                <div className="pt-4 space-y-4">
                                    <div className="flex justify-between items-end border-t border-white/10 pt-4">
                                        <span className="text-white/60 font-medium">TOTAL</span>
                                        <div className="text-right">
                                            {discount > 0 && (
                                                <span className="text-white/40 line-through text-sm font-bold mr-3 italic">
                                                    {selectedPackage.priceValue + (includeSellerAddon && 'sellerAddonPrice' in selectedPackage ? selectedPackage.sellerAddonPrice! : 0)}€
                                                </span>
                                            )}
                                            <span className="text-4xl font-black text-white">
                                                {((selectedPackage.priceValue + (includeSellerAddon && 'sellerAddonPrice' in selectedPackage ? selectedPackage.sellerAddonPrice! : 0)) * (1 - discount / 100)).toFixed(2)}€
                                            </span>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => handlePurchase(selectedPackage)}
                                        disabled={loadingPackage === selectedPackage.id}
                                        className={`w-full py-5 rounded-2xl bg-gradient-to-r ${selectedColor} text-white text-xl font-black hover:opacity-90 transition-all flex items-center justify-center gap-3 disabled:opacity-50 shadow-xl`}
                                    >
                                        {loadingPackage === selectedPackage.id ? (
                                            t('packages.processing', language)
                                        ) : (
                                            <>
                                                <ShoppingCart size={24} />
                                                {!user
                                                    ? t('packages.signIn', language)
                                                    : t('packages.purchaseNow', language)
                                                }
                                            </>
                                        )}
                                    </button>

                                    <p className="text-white/30 text-center text-[10px] px-4">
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
