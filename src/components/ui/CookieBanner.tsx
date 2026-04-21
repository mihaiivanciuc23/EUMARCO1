'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Cookie } from 'lucide-react'
import Link from 'next/link'
import { useLanguage } from '../LanguageProvider'
import { t } from '@/lib/translations'
import PrivacyPolicyModal from './PrivacyPolicyModal'

export default function CookieBanner() {
    const { language } = useLanguage()
    const [isVisible, setIsVisible] = useState(false)
    const [isPolicyOpen, setIsPolicyOpen] = useState(false)

    useEffect(() => {
        // Check if user has already made a choice
        const consent = localStorage.getItem('cookie-consent')
        console.log('Cookie consent status:', consent)

        if (!consent) {
            // Show banner after a small delay
            const timer = setTimeout(() => {
                setIsVisible(true)
            }, 500)
            return () => clearTimeout(timer)
        }
    }, [])

    const updateGtagConsent = (granted: boolean) => {
        if (typeof window !== 'undefined' && typeof (window as any).gtag === 'function') {
            (window as any).gtag('consent', 'update', {
                ad_storage: granted ? 'granted' : 'denied',
                ad_user_data: granted ? 'granted' : 'denied',
                ad_personalization: granted ? 'granted' : 'denied',
                analytics_storage: granted ? 'granted' : 'denied',
            })
        }
    }

    const handleAccept = () => {
        localStorage.setItem('cookie-consent', 'accepted')
        updateGtagConsent(true)
        setIsVisible(false)
    }

    const handleDecline = () => {
        localStorage.setItem('cookie-consent', 'declined')
        updateGtagConsent(false)
        setIsVisible(false)
    }

    return (
        <>
            <AnimatePresence>
                {isVisible && (
                    <motion.div
                        key="cookie-banner"
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 100, opacity: 0 }}
                        transition={{ duration: 0.5, ease: "circOut" }}
                        className="fixed bottom-4 left-4 right-4 md:left-auto md:right-8 md:bottom-8 z-[100] max-w-md w-full"
                    >
                        <div className="bg-navy-900/95 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-2xl relative overflow-hidden">
                            {/* Background Glow */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/20 rounded-full blur-[50px] pointer-events-none -translate-y-1/2 translate-x-1/2" />

                            <div className="flex items-start gap-4 reltive z-10">
                                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0 text-accent">
                                    <Cookie size={20} />
                                </div>

                                <div className="space-y-3">
                                    <h3 className="text-white font-bold text-lg">{t('cookie.title', language)}</h3>
                                    <p className="text-gray-300 text-sm leading-relaxed">
                                        {t('cookie.text', language)}
                                        <br />
                                        <button
                                            onClick={() => setIsPolicyOpen(true)}
                                            className="text-accent hover:text-accent-light underline underline-offset-2 mt-1 inline-block"
                                        >
                                            {t('cookie.policyLink', language)}
                                        </button>
                                    </p>

                                    <div className="flex gap-3 pt-2">
                                        <button
                                            onClick={handleAccept}
                                            className="flex-1 bg-accent hover:bg-accent-dark text-white text-sm font-bold py-2.5 px-4 rounded-xl transition-colors shadow-lg shadow-accent/20"
                                        >
                                            {t('cookie.accept', language)}
                                        </button>
                                        <button
                                            onClick={handleDecline}
                                            className="flex-1 bg-white/5 hover:bg-white/10 text-white text-sm font-bold py-2.5 px-4 rounded-xl transition-colors border border-white/10"
                                        >
                                            {t('cookie.decline', language)}
                                        </button>
                                    </div>
                                </div>

                                <button
                                    onClick={() => setIsVisible(false)}
                                    className="text-gray-400 hover:text-white transition-colors p-1"
                                >
                                    <X size={18} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Privacy Policy Modal */}
            <PrivacyPolicyModal
                isOpen={isPolicyOpen}
                onClose={() => setIsPolicyOpen(false)}
            />
        </>
    )
}
