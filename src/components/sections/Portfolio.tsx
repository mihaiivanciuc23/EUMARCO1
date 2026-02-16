'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'

// Using placeholders for now. In a real app, these would be valid image paths
const projects = [
    {
        title: "Skyline Tower",
        category: "Commercial High-Rise",
        image: "/api/placeholder/800/600" // We don't have images, so we'll use a colored div fallback in render if needed or next/image with a placeholder
    },
    {
        title: "Eco-Hub Center",
        category: "Sustainable Office",
        image: "/api/placeholder/800/800"
    },
    {
        title: "Azure Marina",
        category: "Waterfront Development",
        image: "/api/placeholder/800/600"
    },
    {
        title: "Nexus Bridge",
        category: "Infrastructure",
        image: "/api/placeholder/800/800"
    },
    {
        title: "Vertex Logistics",
        category: "Industrial Complex",
        image: "/api/placeholder/800/600"
    },
    {
        title: "Zenith Residence",
        category: "Luxury Living",
        image: "/api/placeholder/800/800"
    }
]

export default function Portfolio() {
    return (
        <section id="portfolio" className="py-24 bg-navy-900">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                            Selected Works
                        </h2>
                        <p className="text-gray-400">
                            Showcasing our signature projects across the globe.
                        </p>
                    </motion.div>

                    <motion.button
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="px-6 py-3 border border-white/20 rounded-full text-white hover:bg-white hover:text-navy-900 transition-colors"
                    >
                        View All Projects
                    </motion.button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-navy-800 cursor-pointer"
                        >
                            {/* Fallback for image since we don't have real assets */}
                            <div className={`w-full h-full bg-navy-700/50 group-hover:scale-110 transition-transform duration-700 ease-out`} />

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                                <span className="text-accent-light text-sm font-medium mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    {project.category}
                                </span>
                                <div className="flex items-center justify-between translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                                    <h3 className="text-2xl font-bold text-white">
                                        {project.title}
                                    </h3>
                                    <ArrowUpRight className="text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
