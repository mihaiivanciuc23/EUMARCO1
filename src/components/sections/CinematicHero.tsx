'use client'

import { useLanguage } from '../LanguageProvider'
import { t } from '@/lib/translations'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

export default function CinematicHero() {
    const { language } = useLanguage()

    const headline = t('hero.heading', language) as string
    // Split headline into words for staggered reveal
    const words = headline.split(' ')

    return (
        <section
            className="relative min-h-screen flex items-center overflow-hidden"
            style={{ backgroundColor: '#fafaf8', paddingTop: '7rem', paddingBottom: '7rem' }}
        >
            {/* Subtle grid pattern — very refined */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    backgroundImage: `
                        linear-gradient(#e8e8e4 1px, transparent 1px),
                        linear-gradient(to right, #e8e8e4 1px, transparent 1px)
                    `,
                    backgroundSize: '60px 60px',
                    opacity: 0.4,
                }}
            />
            {/* Fade grid at edges */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: `radial-gradient(ellipse 70% 70% at 50% 50%, transparent 30%, #fafaf8 100%)`,
                }}
            />

            <div
                className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center"
                style={{ maxWidth: '1320px' }}
            >
                {/* ── Left: Editorial content ── */}
                <div className="lg:col-span-7">
                    {/* Eyebrow label */}
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
                        className="mb-8"
                    >
                        <span className="label-accent">
                            {t('hero.badge', language)}
                        </span>
                    </motion.div>

                    {/* Kinetic headline — word by word */}
                    <h1
                        style={{
                            marginBottom: '2rem',
                            lineHeight: 1.05,
                        }}
                    >
                        {words.map((word, i) => (
                            <motion.span
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 0.5,
                                    ease: [0.16, 1, 0.3, 1],
                                    delay: 0.2 + i * 0.04,
                                }}
                                style={{ display: 'inline-block', marginRight: '0.3em' }}
                            >
                                {word}
                            </motion.span>
                        ))}
                    </h1>

                    {/* Subtitle */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                        style={{
                            color: '#6b6b68',
                            fontSize: '1.125rem',
                            lineHeight: 1.7,
                            maxWidth: '50ch',
                            marginBottom: '3rem',
                        }}
                    >
                        {t('hero.subtitle', language)}
                    </motion.p>

                    {/* Contact us for more details */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.7 }}
                        className="mb-8"
                        style={{
                            color: '#6b6b68',
                            fontSize: '0.875rem',
                            fontWeight: 500,
                            letterSpacing: '0.01em',
                        }}
                    >
                        {t('hero.contactFocus', language)}
                    </motion.div>

                    {/* CTAs */}
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="flex flex-wrap items-center gap-4"
                    >
                        <Link
                            href="/packages"
                            className="group btn btn-primary"
                            style={{ gap: '0.5rem' }}
                        >
                            {t('hero.cta', language)}
                            <ArrowRight
                                size={16}
                                style={{ transition: 'transform 200ms ease-out' }}
                                className="group-hover:translate-x-1"
                            />
                        </Link>

                        <a
                            href={`https://wa.me/4917656169534?text=${encodeURIComponent(t('whatsapp.greeting', language))}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-outline group"
                        >
                            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" style={{ color: '#1a8a5a' }}>
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                            </svg>
                            {t('hero.whatsapp', language)}
                        </a>
                    </motion.div>

                    {/* Trust indicators */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.9 }}
                        className="flex items-center gap-6 mt-10 pt-10"
                        style={{ borderTop: '1px solid #e8e8e4' }}
                    >
                        {[
                            { value: '500+', label: t('hero.stat1', language) },
                            { value: '7', label: t('hero.stat2', language) },
                            { value: '98%', label: t('hero.stat3', language) },
                        ].map((stat, i) => (
                            <div key={i} className="flex-1 first:pl-0">
                                <div
                                    className="mono font-semibold"
                                    style={{ fontSize: '1.5rem', color: '#0f0f0e', letterSpacing: '-0.02em' }}
                                >
                                    {stat.value}
                                </div>
                                <div className="text-[11px] font-medium uppercase tracking-wider mt-0.5" style={{ color: '#6b6b68' }}>
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* ── Right: Editorial visual ── */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="lg:col-span-5 hidden lg:flex items-center justify-center"
                >
                    <div className="relative w-full" style={{ aspectRatio: '4/5' }}>
                        {/* Main card */}
                        <div
                            className="absolute inset-0"
                            style={{
                                backgroundColor: '#ffffff',
                                border: '1px solid #e8e8e4',
                                borderRadius: '8px',
                                boxShadow: '0 32px 80px rgba(0,0,0,0.08)',
                            }}
                        >
                            {/* Inner grid — like Figma/Linear aesthetic */}
                            <div className="p-8 h-full flex flex-col justify-between">
                                <div>
                                    <div className="label mb-8">EUMARCO Platform</div>
                                    {[
                                        { label: t('hero.stat1', language), val: '500+', w: '75%' },
                                        { label: t('hero.verifiedSellers', language), val: '+40', w: '55%' },
                                        { label: t('hero.stat2', language), val: '7', w: '40%' },
                                    ].map((item, i) => (
                                        <div key={i} className="mb-6">
                                            <div className="flex justify-between items-center mb-1.5">
                                                <span style={{ fontSize: '0.75rem', color: '#6b6b68', fontWeight: 500 }}>
                                                    {item.label}
                                                </span>
                                                <span className="mono" style={{ fontSize: '0.75rem', color: '#0f0f0e', fontWeight: 600 }}>
                                                    {item.val}
                                                </span>
                                            </div>
                                            <div style={{ height: '3px', backgroundColor: '#f4f4f2', borderRadius: '0' }}>
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: item.w }}
                                                    transition={{ duration: 1.2, delay: 0.6 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                                                    style={{ height: '100%', backgroundColor: '#0050e6' }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Bottom quote */}
                                <div style={{ borderTop: '1px solid #e8e8e4', paddingTop: '1.5rem' }}>
                                    <p style={{ fontSize: '0.8125rem', color: '#6b6b68', lineHeight: 1.6, fontStyle: 'italic' }}>
                                        "{t('hero.slogan', language)}"
                                    </p>
                                    <div className="flex items-center gap-2 mt-3">
                                        <div style={{ width: 28, height: 28, backgroundColor: '#0050e6', borderRadius: '50%' }} />
                                        <div>
                                            <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#0f0f0e' }}>EUMARCO</div>
                                            <div style={{ fontSize: '0.6875rem', color: '#6b6b68' }}>{t('hero.team', language)}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Floating accent card */}
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 1.1, ease: 'easeOut' }}
                            style={{
                                position: 'absolute',
                                bottom: -20,
                                right: -20,
                                backgroundColor: '#0050e6',
                                borderRadius: '6px',
                                padding: '0.875rem 1.25rem',
                                boxShadow: '0 12px 32px rgba(0,80,230,0.2)',
                            }}
                        >
                            <div className="mono text-2xl font-semibold text-white">98%</div>
                            <div style={{ fontSize: '0.6875rem', color: 'rgba(255,255,255,0.7)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                                {t('hero.stat3', language)}
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4, duration: 0.5 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
            >
                <motion.div
                    animate={{ y: [0, 6, 0] }}
                    transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
                    style={{ width: '1px', height: '40px', backgroundColor: '#e8e8e4' }}
                />
            </motion.div>
        </section>
    )
}
