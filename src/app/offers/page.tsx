'use client'

import PageHeader from '@/components/layout/PageHeader'
import { motion } from 'framer-motion'
import { Check, TrendingUp, Users, Target, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useLanguage } from '@/components/LanguageProvider'
import { t } from '@/lib/translations'

export default function OffersPage() {
    const { language } = useLanguage()

    const offers = [
        { icon: TrendingUp, titleKey: 'offers.offer1Title', descKey: 'offers.offer1Desc', features: ['offers.offer1Feature1', 'offers.offer1Feature2', 'offers.offer1Feature3', 'offers.offer1Feature4'] },
        { icon: Users, titleKey: 'offers.offer2Title', descKey: 'offers.offer2Desc', features: ['offers.offer2Feature1', 'offers.offer2Feature2', 'offers.offer2Feature3', 'offers.offer2Feature4'] },
        { icon: Target, titleKey: 'offers.offer3Title', descKey: 'offers.offer3Desc', features: ['offers.offer3Feature1', 'offers.offer3Feature2', 'offers.offer3Feature3', 'offers.offer3Feature4'] },
    ]

    // Background per offer card
    const bgs = ['#ffffff', '#fafaf8', '#ffffff']

    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#fafaf8' }}>
            <PageHeader
                title={t('offers.title', language)}
                accentText={t('offers.badge', language)}
                description={t('offers.description', language)}
            />

            {/* Pills strip */}
            <div style={{ backgroundColor: '#f4f4f2', borderBottom: '1px solid #e8e8e4' }}>
                <div className="container mx-auto px-6" style={{ maxWidth: '1320px' }}>
                    <div className="grid grid-cols-1 md:grid-cols-3" style={{ borderColor: '#e8e8e4' }}>
                        {(['offers.pill1', 'offers.pill2', 'offers.pill3'] as const).map((key, i) => (
                            <div
                                key={i}
                                className="flex items-center gap-3 py-5 px-6"
                                style={{ borderRight: i < 2 ? '1px solid #e8e8e4' : 'none' }}
                            >
                                <div
                                    className="w-4 h-4 flex items-center justify-center flex-shrink-0"
                                    style={{ border: '1.5px solid #1a8a5a', borderRadius: '2px' }}
                                >
                                    <Check size={9} style={{ color: '#1a8a5a' }} />
                                </div>
                                <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#0f0f0e' }}>
                                    {t(key, language)}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Offer cards */}
            <section className="py-20 px-6">
                <div className="container mx-auto space-y-5" style={{ maxWidth: '1320px' }}>
                    {offers.map((offer, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.07, duration: 0.4 }}
                            className="group"
                            style={{
                                backgroundColor: bgs[i],
                                border: '1px solid #e8e8e4',
                                borderRadius: '6px',
                                padding: '2.5rem',
                                display: 'flex',
                                flexWrap: 'wrap',
                                gap: '2.5rem',
                                alignItems: 'flex-start',
                                transition: 'box-shadow 200ms, transform 200ms',
                            }}
                            onMouseEnter={e => {
                                (e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 32px rgba(0,0,0,0.07)'
                                    ; (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)'
                            }}
                            onMouseLeave={e => {
                                (e.currentTarget as HTMLDivElement).style.boxShadow = 'none'
                                    ; (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'
                            }}
                        >
                            {/* Icon */}
                            <div
                                className="flex-shrink-0 w-12 h-12 flex items-center justify-center group-hover:text-[#0050e6] transition-colors duration-200"
                                style={{ color: '#6b6b68', border: '1px solid #e8e8e4', borderRadius: '6px' }}
                            >
                                <offer.icon size={22} strokeWidth={1.5} />
                            </div>

                            {/* Content */}
                            <div className="flex-1" style={{ minWidth: 240 }}>
                                <h3
                                    style={{
                                        fontSize: '1.25rem',
                                        fontWeight: 700,
                                        letterSpacing: '-0.01em',
                                        color: '#0f0f0e',
                                        marginBottom: '0.5rem',
                                    }}
                                >
                                    {t(offer.titleKey, language)}
                                </h3>
                                <p style={{ fontSize: '0.875rem', color: '#6b6b68', lineHeight: 1.7, marginBottom: '1.25rem' }}>
                                    {t(offer.descKey, language)}
                                </p>
                                <ul className="space-y-2">
                                    {offer.features.map((key, j) => (
                                        <li key={j} className="flex items-start gap-2.5">
                                            <div
                                                className="mt-0.5 flex-shrink-0 w-4 h-4 flex items-center justify-center"
                                                style={{ border: '1.5px solid #1a8a5a', borderRadius: '2px' }}
                                            >
                                                <Check size={9} style={{ color: '#1a8a5a' }} />
                                            </div>
                                            <span style={{ fontSize: '0.875rem', color: '#0f0f0e', fontWeight: 500, lineHeight: 1.5 }}>
                                                {t(key, language)}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* CTA */}
                            <div className="flex-shrink-0 self-end">
                                <Link
                                    href="/contact"
                                    className="group/btn inline-flex items-center gap-2 font-semibold transition-colors"
                                    style={{ fontSize: '0.875rem', color: '#0050e6' }}
                                >
                                    {t('offers.learnMore', language)}
                                    <ArrowRight size={15} className="group-hover/btn:translate-x-1 transition-transform duration-200" />
                                </Link>
                            </div>
                        </motion.div>
                    ))}

                    {/* Bottom CTA */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center pt-12"
                    >
                        <Link href="/contact" className="group btn btn-primary inline-flex items-center gap-2">
                            {t('offers.requestConsultation', language)}
                            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    )
}
