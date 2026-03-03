'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Maximize2, X, AlertCircle } from 'lucide-react'
import Link from 'next/link'
import { useLanguage } from '../LanguageProvider'
import { t } from '@/lib/translations'

const activeCountries = [
    { id: 'ro', name: 'Romania', x: 600, y: 693, color: '#ef4444' },
    { id: 'de', name: 'Germany', x: 365, y: 604, color: '#ef4444' },
    { id: 'it', name: 'Italy', x: 421, y: 748, color: '#ef4444' },
    { id: 'es', name: 'Spain', x: 156, y: 761, color: '#ef4444' },
    { id: 'fr', name: 'France', x: 265, y: 657, color: '#ef4444' },
    { id: 'pt', name: 'Portugal', x: 86, y: 745, color: '#ef4444' },
    { id: 'uk', name: 'United Kingdom', x: 237, y: 506, color: '#ef4444' }
]

export default function PlatformRole() {
    const { language } = useLanguage()
    const [isInteractive, setIsInteractive] = useState(false)


    return (
        <section
            className="py-28"
            style={{ backgroundColor: '#fafaf8', borderTop: '1px solid #e8e8e4' }}
        >
            <div className="container mx-auto px-6" style={{ maxWidth: '1320px' }}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
                    {/* Content */}
                    <div className="order-2 lg:order-1 lg:col-span-5">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <span className="label mb-6 inline-block">
                                {t('platformRole.badge', language)}
                            </span>

                            <h2 style={{ color: '#0f0f0e', letterSpacing: '-0.02em', lineHeight: 1.15, marginBottom: '1.5rem' }}>
                                {t('platformRole.title', language)}{' '}
                                <em style={{ fontStyle: 'normal', color: '#0050e6' }}>
                                    {t('platformRole.subtitle', language)}
                                </em>
                            </h2>

                            <div style={{ color: '#6b6b68', fontSize: '1rem', lineHeight: 1.7 }}>
                                <p>{t('platformRole.intro', language)}</p>
                                <p>
                                    <strong style={{ color: '#0f0f0e', fontWeight: 600 }}>{t('platformRole.sellers', language)}</strong>{' '}
                                    {t('platformRole.sellersDesc', language)}
                                </p>
                                <p>
                                    <strong style={{ color: '#0f0f0e', fontWeight: 600 }}>{t('platformRole.investors', language)}</strong>{' '}
                                    {t('platformRole.investorsDesc', language)}
                                </p>
                                <p>{t('platformRole.closing', language)}</p>
                            </div>

                            <Link
                                href="/info"
                                className="group inline-flex items-center gap-2 mt-8 text-sm font-semibold"
                                style={{
                                    color: '#0f0f0e',
                                    borderBottom: '2px solid #e8e8e4',
                                    paddingBottom: '2px',
                                    transition: 'border-color 200ms, color 200ms',
                                }}
                                onMouseEnter={e => {
                                    (e.currentTarget as HTMLAnchorElement).style.borderColor = '#0050e6'
                                        ; (e.currentTarget as HTMLAnchorElement).style.color = '#0050e6'
                                }}
                                onMouseLeave={e => {
                                    (e.currentTarget as HTMLAnchorElement).style.borderColor = '#e8e8e4'
                                        ; (e.currentTarget as HTMLAnchorElement).style.color = '#0f0f0e'
                                }}
                            >
                                {t('platformRole.cta', language)}
                                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
                            </Link>
                        </motion.div>
                    </div>

                    {/* Visual */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="order-1 lg:order-2 lg:col-span-7"
                    >
                        <div
                            className={`aspect-[16/10] relative flex items-center justify-center overflow-hidden transition-all duration-700 cursor-pointer group/map ${isInteractive ? 'bg-[#1a1a1a]' : 'bg-[#f4f4f2]'}`}
                            style={{
                                border: '1px solid #e8e8e4',
                                borderRadius: '6px',
                            }}
                        >
                            {/* Unified Interaction Layer */}
                            <div className="absolute inset-0 z-10 w-full h-full overflow-hidden">
                                <svg
                                    width="100%"
                                    height="100%"
                                    viewBox="0 0 1000 1000"
                                    preserveAspectRatio="xMidYMid slice"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                    onClick={() => !isInteractive && setIsInteractive(true)}
                                >

                                    {/* Base Map Image - scales exactly with pins */}
                                    <g className={`transition-all duration-700 origin-center ${isInteractive ? 'scale-110 opacity-100' : 'scale-[1.25] opacity-20 grayscale brightness-125'}`} style={{ transformOrigin: '50% 50%' }}>
                                        <image href="/images/europe-physical.png" width="1000" height="1000" x="0" y="0" preserveAspectRatio="xMidYMid slice" />
                                        {/* Overlay for better contrast when interactive */}
                                        {isInteractive && (
                                            <rect width="1000" height="1000" fill="rgba(0,0,0,0.1)" className="transition-opacity duration-700" />
                                        )}
                                    </g>

                                    {activeCountries.map((country) => {
                                        return (
                                            <motion.g
                                                key={country.id}
                                                initial={false}
                                                animate={isInteractive ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0.7 }}
                                                whileHover={isInteractive ? { scale: 1.15 } : {}}
                                                className={`cursor-pointer ${!isInteractive ? 'pointer-events-none' : ''}`}
                                                style={{ transformOrigin: `${country.x}px ${country.y}px` }}
                                            >
                                                {/* Pulsing ring */}
                                                <circle cx={country.x} cy={country.y} r="15" stroke={country.color} strokeWidth="1.5" fill="none">
                                                    <animate attributeName="r" from="12" to="25" dur="3s" repeatCount="indefinite" />
                                                    <animate attributeName="opacity" from="0.6" to="0" dur="3s" repeatCount="indefinite" />
                                                </circle>

                                                {/* Main Pin Dot */}
                                                <circle
                                                    cx={country.x}
                                                    cy={country.y}
                                                    r={isInteractive ? "6" : "5"}
                                                    fill={country.color}
                                                    stroke="white"
                                                    strokeWidth="2"
                                                    className={!isInteractive ? "animate-pulse" : "shadow-xl drop-shadow-md"}
                                                />

                                                {/* Location Tag when interactive */}
                                                <AnimatePresence>
                                                    {isInteractive && (
                                                        <motion.g
                                                            initial={{ opacity: 0, scale: 0.8, y: 10 }}
                                                            animate={{ opacity: 1, scale: 1, y: 0 }}
                                                            exit={{ opacity: 0, scale: 0.8 }}
                                                        >
                                                            {/* Backdrop for the name */}
                                                            <rect
                                                                x={country.x - 60}
                                                                y={country.y - 45}
                                                                width="120"
                                                                height="24"
                                                                rx="12"
                                                                fill={'white'}
                                                                className="shadow-xl"
                                                                stroke="rgba(0,0,0,0.05)"
                                                            />
                                                            <text
                                                                x={country.x}
                                                                y={country.y - 28}
                                                                textAnchor="middle"
                                                                fill={'#1a1a1a'}
                                                                fontSize="11"
                                                                fontWeight="800"
                                                                className="font-sans uppercase tracking-tight"
                                                            >
                                                                {country.name}
                                                            </text>
                                                        </motion.g>
                                                    )}
                                                </AnimatePresence>
                                            </motion.g>
                                        )
                                    })}
                                </svg>
                            </div>

                            {/* Center content - Hidden when interactive */}
                            <AnimatePresence>
                                {!isInteractive && (
                                    <motion.div
                                        initial={{ opacity: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        className="relative text-center p-12 bg-white/60 backdrop-blur-md rounded-[6px] border border-[#e8e8e4] shadow-sm z-20 pointer-events-none"
                                    >
                                        <div
                                            className="mono text-5xl font-semibold select-none bg-gradient-to-br from-[#1a1a1a] to-[#6b6b68] bg-clip-text text-transparent"
                                            style={{ letterSpacing: '-0.04em' }}
                                        >
                                            EUMARCO
                                        </div>
                                        <p className="mt-4 text-xs font-serif italic" style={{ color: '#6b6b68' }}>
                                            {t('platformRole.imageText1', language)}
                                        </p>
                                        <div className="mt-6 flex items-center justify-center gap-2 text-[10px] font-bold text-[#0050e6] uppercase tracking-widest opacity-0 group-hover/map:opacity-100 transition-opacity">
                                            <Maximize2 size={12} />
                                            Explore Physical Map
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Close button when interactive */}
                            {isInteractive && (
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        setIsInteractive(false)
                                    }}
                                    className="absolute top-5 right-5 p-3 bg-white hover:bg-gray-100 rounded-full border border-[#e8e8e4] text-[#1a1a1a] transition-all z-40 shadow-2xl scale-110 active:scale-95"
                                >
                                    <X size={20} strokeWidth={3} />
                                </button>
                            )}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
