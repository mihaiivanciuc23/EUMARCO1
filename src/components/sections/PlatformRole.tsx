'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useLanguage } from '../LanguageProvider'
import { t } from '@/lib/translations'

export default function PlatformRole() {
    const { language } = useLanguage()

    return (
        <section className="py-24 bg-white relative">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Content */}
                    <div className="order-2 lg:order-1">
                        <span className="text-blue-600 font-bold tracking-widest uppercase mb-4 block text-sm">
                            {t('platformRole.badge', language)}
                        </span>
                        <h2 className="text-4xl md:text-5xl font-bold text-navy-950 mb-8">
                            {t('platformRole.title', language)} <br />
                            <span className="text-accent">{t('platformRole.subtitle', language)}</span>
                        </h2>
                        <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                            <p>
                                {t('platformRole.intro', language)}
                            </p>
                            <p>
                                <strong>{t('platformRole.sellers', language)}</strong> {t('platformRole.sellersDesc', language)}
                            </p>
                            <p>
                                <strong>{t('platformRole.investors', language)}</strong> {t('platformRole.investorsDesc', language)}
                            </p>
                            <p>
                                {t('platformRole.closing', language)}
                            </p>
                        </div>

                        <div className="mt-10">
                            <Link
                                href="/info"
                                className="inline-flex items-center gap-2 text-navy-950 font-bold border-b-2 border-accent hover:text-accent transition-colors pb-1"
                            >
                                {t('platformRole.cta', language)} <ArrowRight size={18} />
                            </Link>
                        </div>
                    </div>

                    {/* Visual / Image Placeholder */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="order-1 lg:order-2 relative"
                    >
                        <div className="aspect-[4/3] rounded-[2rem] overflow-hidden bg-gray-100 relative shadow-2xl">
                            {/* Placeholder for "Team" or "Office" image */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-blue-900 to-accent opacity-80" />
                            <div className="absolute inset-0 flex items-center justify-center p-12 text-center">
                                <div>
                                    <div className="text-6xl font-black text-white/20 mb-4">EUMARCO</div>
                                    <p className="text-white font-medium text-xl">{t('platformRole.imageText1', language)}</p>
                                </div>
                            </div>
                        </div>

                        {/* Floating stats card */}
                        <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-2xl shadow-xl max-w-xs hidden md:block">
                            <div className="text-4xl font-black text-blue-600 mb-2">EU-Wide</div>
                            <p className="text-gray-500 font-medium">Operative network across all major European markets.</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
