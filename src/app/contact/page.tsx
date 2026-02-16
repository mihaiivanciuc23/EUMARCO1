'use client'

import { useState } from 'react'

import PageHeader from '@/components/layout/PageHeader'
import { useLanguage } from '@/components/LanguageProvider'
import { t } from '@/lib/translations'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react'

export default function ContactPage() {
    const { language } = useLanguage()
    const [submitting, setSubmitting] = useState(false)
    const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    })

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setSubmitting(true)
        setStatus('idle')

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            })

            if (!res.ok) throw new Error('Failed to send message')

            setStatus('success')
            setFormData({ name: '', email: '', phone: '', message: '' })
        } catch (error) {
            console.error(error)
            setStatus('error')
        } finally {
            setSubmitting(false)
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#1a1442] via-[#2d1b69] to-[#4a5fd9] relative overflow-hidden">
            {/* Animated Background Orbs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[100px]"
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 180, 360],
                    }}
                    transition={{
                        duration: 15,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                />
                <motion.div
                    className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-[100px]"
                    animate={{
                        scale: [1, 1.3, 1],
                        rotate: [360, 180, 0],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                />
            </div>

            <PageHeader
                title={t('contact.title', language)}
                accentText={t('nav.contact', language)}
                description={t('contact.subtitle', language)}
            />

            <section className="pb-24 px-6 container mx-auto relative z-10">
                <div className="max-w-5xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                        {/* Contact Info Cards */}
                        <motion.a
                            href="mailto:office@eumarco.com"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="backdrop-blur-xl bg-white/10 p-8 rounded-3xl border border-white/20 shadow-2xl text-center hover:bg-blue-500/20 hover:border-blue-400/50 transition-all duration-300 cursor-pointer group"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center mx-auto mb-4 shadow-xl group-hover:scale-110 transition-transform">
                                <Mail className="text-white" size={28} />
                            </div>
                            <h3 className="text-white font-bold text-lg mb-2">{t('contact.email', language)}</h3>
                            <p className="text-white/70">office@eumarco.com</p>
                        </motion.a>

                        <motion.a
                            href="tel:+491625914470"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="backdrop-blur-xl bg-white/10 p-8 rounded-3xl border border-white/20 shadow-2xl text-center hover:bg-purple-500/20 hover:border-purple-400/50 transition-all duration-300 cursor-pointer group"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center mx-auto mb-4 shadow-xl group-hover:scale-110 transition-transform">
                                <Phone className="text-white" size={28} />
                            </div>
                            <h3 className="text-white font-bold text-lg mb-2">{t('contact.phone', language)}</h3>
                            <p className="text-white/70">+49 162 5914470</p>
                        </motion.a>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="backdrop-blur-xl bg-white/10 p-8 rounded-3xl border border-white/20 shadow-2xl text-center"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mx-auto mb-4 shadow-xl">
                                <MapPin className="text-white" size={28} />
                            </div>
                            <h3 className="text-white font-bold text-lg mb-2">{t('contact.location', language)}</h3>
                            <p className="text-white/70">Europe-wide</p>
                        </motion.div>

                        {/* WhatsApp Card */}
                        <motion.a
                            href="https://wa.me/491625914470"
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="backdrop-blur-xl bg-white/10 p-8 rounded-3xl border border-white/20 shadow-2xl text-center hover:bg-green-500/20 hover:border-green-400/50 transition-all duration-300 cursor-pointer group"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center mx-auto mb-4 shadow-xl group-hover:scale-110 transition-transform">
                                <MessageCircle className="text-white" size={28} />
                            </div>
                            <h3 className="text-white font-bold text-lg mb-2">{t('contact.whatsapp', language)}</h3>
                            <p className="text-white/70">+49 162 5914470</p>
                        </motion.a>
                    </div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="backdrop-blur-2xl bg-white/5 border border-white/10 rounded-[40px] p-12 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]"
                    >
                        <h2 className="text-3xl font-black text-white mb-8 text-center">{t('contact.subtitle', language).split('.')[0]}</h2>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-white/80 font-bold mb-2">{t('contact.name', language)} *</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-6 py-4 rounded-2xl backdrop-blur-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-cyan-400 transition-colors"
                                        placeholder={t('contact.namePlaceholder', language)}
                                    />
                                </div>
                                <div>
                                    <label className="block text-white/80 font-bold mb-2">{t('auth.email', language)} *</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-6 py-4 rounded-2xl backdrop-blur-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-cyan-400 transition-colors"
                                        placeholder={t('auth.emailPlaceholder', language)}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-white/80 font-bold mb-2">{t('contact.phone', language)} *</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-6 py-4 rounded-2xl backdrop-blur-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-cyan-400 transition-colors"
                                    placeholder="+49 162 5914470"
                                />
                            </div>

                            <div>
                                <label className="block text-white/80 font-bold mb-2">{t('contact.message', language)} *</label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows={6}
                                    className="w-full px-6 py-4 rounded-2xl backdrop-blur-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-cyan-400 transition-colors resize-none"
                                    placeholder={t('contact.messagePlaceholder', language)}
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={submitting}
                                className="w-full py-5 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-black text-lg shadow-2xl hover:scale-105 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {submitting ? 'Sending...' : t('contact.send', language)} <Send size={20} />
                            </button>

                            {status === 'success' && (
                                <p className="text-green-400 text-center font-bold">Message sent successfully! We'll get back to you soon.</p>
                            )}
                            {status === 'error' && (
                                <p className="text-red-400 text-center font-bold">Failed to send message. Please try again.</p>
                            )}
                        </form>
                    </motion.div>
                </div>
            </section>
        </div>
    )
}
