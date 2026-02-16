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
        <section className="py-24 bg-navy-950 border-t border-white/5 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 -right-64 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-1/4 -left-64 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px]" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 text-center max-w-3xl mx-auto"
                >
                    <span className="text-accent text-sm font-bold tracking-widest uppercase mb-4 block">
                        {t('listings.currentListings', language)}
                    </span>
                    <h2 className="text-3xl md:text-5xl font-black text-white mb-6">
                        {t('listings.currentListingsTitle', language)}
                    </h2>
                    <p className="text-blue-100/60 text-lg">
                        {t('listings.currentListingsDesc', language)}
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {listings.map((listing, index) => (
                        <motion.div
                            key={listing.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-accent/30 transition-all group flex flex-col h-full"
                        >
                            <div className="flex gap-3 mb-4">
                                <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold border border-blue-500/20 flex items-center gap-1">
                                    <MapPin size={12} /> {listing.location}
                                </span>
                                <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-bold border border-purple-500/20 flex items-center gap-1">
                                    <Briefcase size={12} /> {listing.industry}
                                </span>
                            </div>

                            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-accent transition-colors">
                                {listing.title[language] || listing.title['en']}
                            </h3>

                            <p className="text-blue-100/60 text-sm mb-6 flex-grow leading-relaxed">
                                {listing.description[language] || listing.description['en']}
                            </p>

                            <div className="mt-auto pt-6 border-t border-white/10 flex items-center justify-between">
                                <span className="text-white/40 text-xs font-bold uppercase tracking-wider">
                                    {t('listings.price', language)}: <span className="text-white">{t('listings.priceOnRequest', language)}</span>
                                </span>
                                <Link
                                    href="/contact"
                                    className="flex items-center gap-2 text-white font-bold text-sm bg-accent/80 hover:bg-accent px-4 py-2 rounded-lg transition-all"
                                >
                                    {t('listings.viewDetails', language)} <ArrowRight size={14} />
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
