'use client'

import { motion } from 'framer-motion'
import { MapPin, Briefcase, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useLanguage } from '@/components/LanguageProvider'
import { t } from '@/lib/translations'
import { listings } from '@/data/listings'

export default function ListingsList() {
    const { language } = useLanguage()

    return (
        <section
            className="py-28"
            style={{ backgroundColor: '#fafaf8', borderTop: '1px solid #e8e8e4' }}
        >
            <div className="container mx-auto px-6" style={{ maxWidth: '1320px' }}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-16">
                    <motion.div
                        className="lg:col-span-5"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="label mb-6 inline-block">
                            {t('listings.currentListings', language)}
                        </span>
                        <h2 style={{ color: '#0f0f0e', letterSpacing: '-0.02em', lineHeight: 1.15, margin: 0 }}>
                            {t('listings.currentListingsTitle', language)}
                        </h2>
                    </motion.div>
                    <motion.div
                        className="lg:col-span-7 lg:pt-10"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        <p style={{ fontSize: '1.125rem', color: '#6b6b68', lineHeight: 1.7, margin: 0 }}>
                            {t('listings.currentListingsDesc', language)}
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {listings.map((listing, i) => (
                        <motion.div
                            key={listing.id}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: i * 0.06 }}
                            className="group card flex flex-col h-full p-7"
                        >
                            {/* Tags */}
                            <div className="flex flex-wrap gap-2 mb-4">
                                <span
                                    className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 flex items-center gap-1"
                                    style={{
                                        backgroundColor: '#f4f4f2',
                                        border: '1px solid #e8e8e4',
                                        borderRadius: '4px',
                                        color: '#6b6b68',
                                    }}
                                >
                                    <MapPin size={9} /> {listing.location}
                                </span>
                                <span
                                    className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 flex items-center gap-1"
                                    style={{
                                        backgroundColor: '#f4f4f2',
                                        border: '1px solid #e8e8e4',
                                        borderRadius: '4px',
                                        color: '#6b6b68',
                                    }}
                                >
                                    <Briefcase size={9} /> {listing.industry}
                                </span>
                            </div>

                            <h3
                                className="group-hover:text-[#0050e6] transition-colors duration-200"
                                style={{
                                    fontSize: '1.0625rem',
                                    fontWeight: 600,
                                    letterSpacing: '-0.01em',
                                    color: '#0f0f0e',
                                    marginBottom: '0.75rem',
                                    lineHeight: 1.3,
                                }}
                            >
                                {listing.title[language] || listing.title['en']}
                            </h3>

                            <p
                                style={{
                                    fontSize: '0.875rem',
                                    color: '#6b6b68',
                                    lineHeight: 1.7,
                                    flexGrow: 1,
                                    margin: 0,
                                }}
                            >
                                {listing.description[language] || listing.description['en']}
                            </p>

                            <div
                                className="mt-6 pt-5 flex items-center justify-between"
                                style={{ borderTop: '1px solid #e8e8e4' }}
                            >
                                <span
                                    style={{
                                        fontSize: '0.75rem',
                                        fontWeight: 600,
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.08em',
                                        color: '#6b6b68',
                                    }}
                                >
                                    {t('listings.price', language)}:{' '}
                                    <span style={{ color: '#0f0f0e' }}>
                                        {t('listings.priceOnRequest', language)}
                                    </span>
                                </span>
                                <Link
                                    href="/contact"
                                    className="group/btn inline-flex items-center gap-1.5 text-xs font-semibold transition-colors"
                                    style={{ color: '#0050e6' }}
                                >
                                    {t('listings.viewDetails', language)}
                                    <ArrowRight size={12} className="group-hover/btn:translate-x-1 transition-transform duration-200" />
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
