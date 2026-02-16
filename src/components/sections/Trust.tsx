'use client'

import { motion } from 'framer-motion'
// Using placeholders for logos as text for now, but in real app would use Images
const logos = [
    "Global Tech", "Stark Industries", "Wayne Ent", "Cyberyne", "Umbrella Corp", "Massive Dynamic", "Aperture"
]

export default function Trust() {
    return (
        <section className="py-20 border-y border-white/10 bg-transparent overflow-hidden relative">
            {/* Subtle center glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-white/5 blur-[120px] pointer-events-none" />

            <div className="flex relative z-10">
                <motion.div
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{
                        x: {
                            repeat: Infinity,
                            repeatType: "loop",
                            duration: 50,
                            ease: "linear",
                        },
                    }}
                    className="flex gap-24 whitespace-nowrap px-16"
                >
                    {[...logos, ...logos].map((logo, index) => (
                        <div key={index} className="flex items-center justify-center">
                            <span className="text-2xl font-black text-white/10 uppercase tracking-[0.3em] hover:text-white/30 transition-colors cursor-default select-none">
                                {logo}
                            </span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
