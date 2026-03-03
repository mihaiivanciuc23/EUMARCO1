'use client'

import { motion } from 'framer-motion'

const partners = [
    { code: 'DE', name: 'ANDREI MUNTEAN' },
    { code: 'ES', name: 'MONETA ABOGADOS' },
    { code: 'PT', name: 'MONETA ABOGADOS' },
]

// Duplicate the list to create a seamless loop
const marqueeItems = [...partners, ...partners, ...partners, ...partners]

export default function PartnersMarquee() {
    return (
        <div
            className="overflow-hidden py-6 border-y"
            style={{
                backgroundColor: '#0f0f0e',
                borderColor: '#1a1a18',
            }}
        >
            <motion.div
                className="flex whitespace-nowrap"
                animate={{
                    x: [0, -1200], // Increased for better overlap
                }}
                transition={{
                    duration: 35, // Slightly slower for elegance
                    repeat: Infinity,
                    ease: "linear"
                }}
            >
                {marqueeItems.map((partner, i) => (
                    <div
                        key={i}
                        className="flex items-center gap-6 px-16"
                    >
                        <div className="flex items-center gap-3">
                            <span style={{
                                color: '#6b6b68',
                                fontSize: '0.8125rem',
                                fontWeight: 800,
                                letterSpacing: '0.15em',
                            }}>
                                {partner.code}
                            </span>
                            <div style={{ width: 1, height: 12, backgroundColor: '#333' }} />
                            <span style={{
                                color: '#e8e8e4',
                                fontSize: '0.9375rem',
                                fontWeight: 700,
                                letterSpacing: '0.05em',
                            }}>
                                {partner.name}
                            </span>
                        </div>
                        <div style={{
                            width: 5,
                            height: 5,
                            borderRadius: '50%',
                            backgroundColor: '#0050e6',
                            opacity: 0.4,
                            marginLeft: '2rem'
                        }} />
                    </div>
                ))}
            </motion.div>
        </div>
    )
}
