'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import MagneticButton from '../ui/MagneticButton'
import Link from 'next/link'

export default function Hero() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3,
            },
        },
    }

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: [0.2, 0.65, 0.3, 0.9] as const },
        },
    }

    return (
        <section className="relative min-h-[95vh] flex items-center justify-center overflow-hidden pt-32 bg-gradient-to-b from-white via-blue-50/30 to-white">
            {/* Elite Blue Side Glows */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute -left-40 top-0 bottom-0 w-80 bg-blue-600/20 blur-[120px] rounded-full" />
                <div className="absolute -right-40 top-0 bottom-0 w-80 bg-blue-600/20 blur-[120px] rounded-full" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-blue-900/5 blur-[150px] rounded-full" />
            </div>

            <div className="container mx-auto px-6 z-10 relative">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="max-w-5xl mx-auto text-center"
                >
                    <motion.div variants={itemVariants} className="mb-10 flex flex-wrap gap-4 justify-center">
                        <span className="px-6 py-3 rounded-2xl bg-white text-black text-xs font-black tracking-[0.2em] uppercase shadow-2xl shadow-black/10 border border-gray-100">
                            30 days for free
                        </span>
                        <span className="px-6 py-3 rounded-2xl bg-white text-black text-xs font-black tracking-[0.2em] uppercase shadow-2xl shadow-black/10 border border-gray-100">
                            No cancellation required
                        </span>
                    </motion.div>

                    <motion.h1
                        variants={itemVariants}
                        className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight text-black mb-10 text-balance leading-[1.1]"
                    >
                        Company sales and <br />
                        <span className="text-accent">investments</span> made easy
                    </motion.h1>

                    <motion.p
                        variants={itemVariants}
                        className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed font-semibold"
                    >
                        Test now: 30 days for free - No notice of termination required.
                    </motion.p>

                    <motion.p
                        variants={itemVariants}
                        className="text-base text-gray-500 mb-14 max-w-2xl mx-auto font-medium"
                    >
                        Reach your goal in 3 easy steps: Buy a package, create an ad or view ads, get in touch.
                    </motion.p>

                    <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <Link
                            href="/packages"
                            className="bg-accent hover:bg-accent-dark text-white px-10 py-5 text-lg w-full sm:w-auto rounded-full font-black shadow-2xl shadow-accent/30 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-3"
                        >
                            Buy the package now <ArrowRight className="w-5 h-5" />
                        </Link>

                        <Link
                            href="/advertise"
                            className="px-10 py-5 rounded-full border-2 border-gray-300 text-black font-black hover:bg-gray-50 transition-all w-full sm:w-auto text-center text-lg hover:border-accent"
                        >
                            Advertise now
                        </Link>
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-xs text-gray-400 uppercase tracking-widest font-bold">Scroll</span>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                    className="w-1 h-12 rounded-full border border-gray-200 flex justify-center pt-2"
                >
                    <div className="w-0.5 h-3 bg-accent rounded-full" />
                </motion.div>
            </motion.div>
        </section>
    )
}
