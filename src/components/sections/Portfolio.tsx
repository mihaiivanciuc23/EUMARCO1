'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const projects = [
    { title: 'Skyline Tower', category: 'Commercial High-Rise', accent: '#f0f4ff' },
    { title: 'Eco-Hub Center', category: 'Sustainable Office', accent: '#f0fff8' },
    { title: 'Azure Marina', category: 'Waterfront Development', accent: '#fff4f0' },
    { title: 'Nexus Bridge', category: 'Infrastructure', accent: '#f8f0ff' },
    { title: 'Vertex Logistics', category: 'Industrial Complex', accent: '#fffff0' },
    { title: 'Zenith Residence', category: 'Luxury Living', accent: '#f0f8ff' },
]

export default function Portfolio() {
    return (
        <section
            id="portfolio"
            className="py-28"
            style={{ backgroundColor: '#ffffff', borderTop: '1px solid #e8e8e4' }}
        >
            <div className="container mx-auto px-6" style={{ maxWidth: '1320px' }}>
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="label mb-6 inline-block">Portfolio</span>
                        <h2 style={{ color: '#0f0f0e', letterSpacing: '-0.02em', lineHeight: 1.15, margin: 0 }}>
                            Selected Works
                        </h2>
                    </motion.div>

                    <motion.button
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="btn btn-outline flex-shrink-0"
                    >
                        View All
                    </motion.button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: i * 0.06 }}
                            className="group relative aspect-[4/3] overflow-hidden cursor-pointer"
                            style={{
                                border: '1px solid #e8e8e4',
                                borderRadius: '6px',
                                backgroundColor: project.accent,
                                transition: 'box-shadow 200ms ease-out, transform 200ms ease-out',
                            }}
                            onMouseEnter={e => {
                                (e.currentTarget as HTMLDivElement).style.boxShadow = '0 12px 40px rgba(0,0,0,0.1)'
                                    ; (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-3px)'
                            }}
                            onMouseLeave={e => {
                                (e.currentTarget as HTMLDivElement).style.boxShadow = 'none'
                                    ; (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'
                            }}
                        >
                            {/* Content — always visible, slides up on hover */}
                            <div className="absolute inset-0 flex flex-col justify-end p-6">
                                <motion.div layout>
                                    <span
                                        className="text-[10px] font-bold uppercase tracking-[0.12em] block mb-1.5"
                                        style={{ color: '#6b6b68' }}
                                    >
                                        {project.category}
                                    </span>
                                    <div className="flex items-center justify-between">
                                        <h3
                                            style={{
                                                fontSize: '1.0625rem',
                                                fontWeight: 600,
                                                color: '#0f0f0e',
                                                letterSpacing: '-0.01em',
                                            }}
                                        >
                                            {project.title}
                                        </h3>
                                        <ArrowUpRight
                                            size={18}
                                            style={{ color: '#0050e6', transition: 'transform 200ms', transform: 'translateX(0)' }}
                                            className="group-hover:translate-x-1 group-hover:-translate-y-1"
                                        />
                                    </div>
                                </motion.div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
