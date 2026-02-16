'use client'

import { motion } from 'framer-motion'
import { Crown, Zap, Globe, Shield, BarChart, Rocket } from 'lucide-react'

const services = [
    {
        icon: Crown,
        title: "Premium Engineering",
        description: "State-of-the-art structural solutions tailored for luxury and durability."
    },
    {
        icon: Zap,
        title: "Rapid Execution",
        description: "Accelerated project timelines without compromising on the meticulous detail."
    },
    {
        icon: Globe,
        title: "Global Standards",
        description: "Adhering to international benchmarks for safety, sustainability, and design."
    },
    {
        icon: Shield,
        title: "Secure Infrastructure",
        description: "Advanced systems ensuring the longevity and security of your assets."
    },
    {
        icon: BarChart,
        title: "Strategic Planning",
        description: "Data-driven insights to maximize efficiency and investment returns."
    },
    {
        icon: Rocket,
        title: "Innovation Labs",
        description: "Pioneering new technologies in construction and design methodology."
    }
]

export default function Services() {
    return (
        <section id="services" className="py-24 relative bg-navy-900 overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-1/2 left-0 w-full h-[500px] bg-accent/5 -skew-y-12 pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Elite Capabilities
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Our comprehensive suite of services combines technical expertise with aesthetic excellence to deliver unparalleled results.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="glass p-8 rounded-2xl hover:bg-white/10 transition-colors group"
                        >
                            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-all text-accent">
                                <service.icon size={24} />
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-accent-light transition-colors">
                                {service.title}
                            </h3>
                            <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
