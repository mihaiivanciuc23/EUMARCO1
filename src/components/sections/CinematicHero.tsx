'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useLanguage } from '../LanguageProvider'
import { t } from '@/lib/translations'

export default function CinematicHero() {
    const { language } = useLanguage()
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.3,
            },
        },
    }

    const itemVariants = {
        hidden: { opacity: 0, y: 30, scale: 0.95 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 0.8,
                ease: [0.34, 1.56, 0.64, 1], // Bounce effect
            },
        },
    }

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32">
            {/* Cinematic Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#1a1442] via-[#2d1b69] to-[#4a5fd9]" />

            {/* Animated Gradient Orbs */}
            <div className="absolute inset-0 overflow-hidden">
                <motion.div
                    className="absolute top-1/4 -left-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-[100px]"
                    animate={{
                        scale: [1, 1.2, 1],
                        x: [0, 50, 0],
                        y: [0, 30, 0],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
                <motion.div
                    className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-cyan-500/30 rounded-full blur-[100px]"
                    animate={{
                        scale: [1, 1.3, 1],
                        x: [0, -50, 0],
                        y: [0, -30, 0],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
                <motion.div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/20 rounded-full blur-[120px]"
                    animate={{
                        scale: [1, 1.1, 1],
                        rotate: [0, 180, 360],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                />
            </div>

            {/* Content */}
            <div className="container mx-auto px-6 z-10 relative">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="max-w-6xl mx-auto"
                >
                    {/* Glass Morphism Card */}
                    <motion.div
                        className="relative backdrop-blur-2xl bg-white/5 border border-white/10 rounded-[32px] md:rounded-[40px] p-6 sm:p-12 md:p-20 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] group"
                        whileHover={{
                            scale: 1.02,
                            boxShadow: "0 60px 120px -20px rgba(79, 70, 229, 0.4)",
                            transition: { duration: 0.3 }
                        }}
                    >
                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-purple-500/10 rounded-[40px] pointer-events-none" />

                        {/* Animated Glow Effect */}
                        <motion.div
                            className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-[32px] md:rounded-[40px] opacity-0 group-hover:opacity-30 blur-3xl transition-opacity duration-500"
                            animate={{
                                rotate: [0, 360],
                            }}
                            transition={{
                                duration: 10,
                                repeat: Infinity,
                                ease: "linear"
                            }}
                        />

                        {/* Content */}
                        <div className="relative z-10 text-center">
                            <motion.div className="mb-6 md:mb-10 flex flex-wrap gap-3 md:gap-4 justify-center">
                                <motion.span
                                    className="px-4 md:px-8 py-3 md:py-4 rounded-xl md:rounded-2xl bg-white/10 backdrop-blur-xl text-white text-[10px] md:text-sm font-black tracking-[0.2em] uppercase shadow-2xl border border-white/20"
                                    whileHover={{ scale: 1.05, boxShadow: "0 20px 40px -10px rgba(255,255,255,0.3)" }}
                                >
                                    {t('hero.daysFree', language)}
                                </motion.span>
                                <motion.span
                                    className="px-4 md:px-8 py-3 md:py-4 rounded-xl md:rounded-2xl bg-white/10 backdrop-blur-xl text-white text-[10px] md:text-sm font-black tracking-[0.2em] uppercase shadow-2xl border border-white/20"
                                    whileHover={{ scale: 1.05, boxShadow: "0 20px 40px -10px rgba(255,255,255,0.3)" }}
                                >
                                    {t('hero.noCancellation', language)}
                                </motion.span>
                            </motion.div>

                            <motion.h1
                                className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-tight text-white mb-6 md:mb-10 leading-[1.1]"
                                style={{
                                    textShadow: '0 20px 60px rgba(0,0,0,0.5), 0 0 80px rgba(79,70,229,0.3)'
                                }}
                            >
                                {t('hero.mainTitle1', language)} <br />
                                <motion.span
                                    className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent"
                                    animate={{
                                        backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                                    }}
                                    transition={{
                                        duration: 5,
                                        repeat: Infinity,
                                        ease: "linear"
                                    }}
                                    style={{
                                        backgroundSize: '200% 200%'
                                    }}
                                >
                                    {t('hero.mainTitle2', language)}
                                </motion.span>{' '}
                                {t('hero.mainTitle3', language)}
                            </motion.h1>

                            <motion.p
                                className="text-lg md:text-2xl text-white/90 mb-6 md:mb-8 max-w-3xl mx-auto leading-relaxed font-semibold px-2"
                            >
                                {t('hero.subtitle', language)}
                            </motion.p>

                            <motion.p
                                className="text-sm md:text-base text-white/60 mb-10 md:mb-14 max-w-2xl mx-auto font-medium px-4"
                            >
                                {t('hero.description', language)}
                            </motion.p>

                            <motion.div
                                className="flex flex-col sm:flex-row items-center justify-center gap-6"
                            >
                                <Link
                                    href="/packages"
                                    className="group relative px-10 md:px-12 py-5 md:py-6 rounded-full overflow-hidden w-full sm:w-auto"
                                >
                                    {/* Animated gradient background */}
                                    <motion.div
                                        className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600"
                                        whileHover={{ scale: 1.1 }}
                                        transition={{ duration: 0.3 }}
                                    />
                                    <motion.div
                                        className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 blur-xl transition-opacity"
                                        animate={{
                                            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                                        }}
                                        transition={{
                                            duration: 3,
                                            repeat: Infinity,
                                            ease: "linear"
                                        }}
                                        style={{
                                            backgroundSize: '200% 200%'
                                        }}
                                    />

                                    <span className="relative flex items-center gap-3 text-white font-black text-lg">
                                        {t('hero.buyPackage', language)}{' '}
                                        <motion.span
                                            animate={{ x: [0, 5, 0] }}
                                            transition={{ duration: 1.5, repeat: Infinity }}
                                        >
                                            <ArrowRight className="w-5 h-5" />
                                        </motion.span>
                                    </span>
                                </Link>

                                <Link
                                    href="/advertise"
                                    className="w-full sm:w-auto px-10 md:px-12 py-5 md:py-6 rounded-full border-2 border-white/30 backdrop-blur-xl bg-white/5 text-white font-black hover:bg-white/10 hover:border-white/50 transition-all text-lg hover:scale-105"
                                >
                                    {t('hero.advertiseNow', language)}
                                </Link>
                            </motion.div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
            >
                <span className="text-xs text-white/60 uppercase tracking-widest font-bold">{t('hero.scroll', language)}</span>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                    className="w-1 h-12 rounded-full border border-white/30 flex justify-center pt-2"
                >
                    <motion.div
                        className="w-0.5 h-3 rounded-full"
                        style={{
                            background: 'linear-gradient(to bottom, #06B6D4, #8B5CF6)'
                        }}
                        animate={{
                            y: [0, 20, 0],
                        }}
                        transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />
                </motion.div>
            </motion.div>
        </section>
    )
}
