'use client'

import { useState } from 'react'
import PageHeader from '@/components/layout/PageHeader'
import { useLanguage } from '@/components/LanguageProvider'
import { t } from '@/lib/translations'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, MessageCircle, ArrowRight } from 'lucide-react'

import Image from 'next/image'

export default function ContactPage() {
    const { language } = useLanguage()
    const [submitting, setSubmitting] = useState(false)
    const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' })

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setSubmitting(true)
        setStatus('idle')
        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            })
            if (!res.ok) throw new Error('Failed to send message')
            setStatus('success')
            setFormData({ name: '', email: '', phone: '', message: '' })
        } catch {
            setStatus('error')
        } finally {
            setSubmitting(false)
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const contactItems = [
        { href: 'mailto:office@eumarco.com', icon: Mail, label: t('contact.email', language), value: 'office@eumarco.com', color: '#0050e6' },
        { href: 'tel:+4917656169534', icon: Phone, label: t('contact.phone', language), value: '+49 176 56169534', color: '#1a8a5a' },
        { href: undefined, icon: MapPin, label: t('contact.location', language), value: 'Europe-wide', color: '#6b6b68' },
        { href: `https://wa.me/4917656169534?text=${encodeURIComponent(t('whatsapp.greeting', language))}`, icon: MessageCircle, label: 'WhatsApp', value: '+49 176 56169534', color: '#1a8a5a', external: true },
    ]

    const inputStyle: React.CSSProperties = {
        width: '100%',
        padding: '0.75rem 1rem',
        fontSize: '0.9375rem',
        color: '#0f0f0e',
        backgroundColor: '#fafaf8',
        border: '1px solid #e8e8e4',
        borderRadius: '6px',
        outline: 'none',
        transition: 'border-color 200ms',
    }

    const labelStyle: React.CSSProperties = {
        display: 'block',
        fontSize: '0.6875rem',
        fontWeight: 700,
        textTransform: 'uppercase',
        letterSpacing: '0.1em',
        color: '#6b6b68',
        marginBottom: '0.5rem',
    }

    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#fafaf8' }}>
            <PageHeader
                title={t('contact.title', language)}
                accentText={t('nav.contact', language)}
                description={t('contact.subtitle', language)}
            >
                <div className="flex flex-col items-center lg:items-end text-center lg:text-right">
                    <div
                        className="relative w-32 h-32 lg:w-40 lg:h-40 rounded-2xl overflow-hidden mb-4 shadow-xl"
                        style={{ border: '4px solid #ffffff' }}
                    >
                        <Image
                            src="/images/ceo-andrei.jpg"
                            alt="Andrei - CEO Eumarco"
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div>
                        <div style={{ fontWeight: 700, fontSize: '1.25rem', color: '#0f0f0e', marginBottom: '0.25rem' }}>ANDREI</div>
                        <div style={{ fontSize: '0.8125rem', color: '#6b6b68', fontWeight: 500, maxWidth: '24ch', lineHeight: 1.4 }}>
                            {t('contact.ceoRole', language)}
                        </div>
                    </div>
                </div>
            </PageHeader>

            <section className="py-20 px-6">
                <div className="container mx-auto" style={{ maxWidth: '1320px' }}>
                    {/* Contact method cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px mb-16" style={{ backgroundColor: '#e8e8e4' }}>
                        {contactItems.map(({ href, icon: Icon, label, value, color, external }, i) => {
                            const content = (
                                <>
                                    <div className="mb-4" style={{ color }}>
                                        <Icon size={22} strokeWidth={1.5} />
                                    </div>
                                    <div className="label mb-1">{label}</div>
                                    <div style={{ fontWeight: 600, color: '#0f0f0e', fontSize: '0.9375rem' }}>{value}</div>
                                </>
                            )

                            const sharedStyle: React.CSSProperties = {
                                backgroundColor: '#ffffff',
                                padding: '2rem',
                                display: 'block',
                                transition: 'background-color 200ms',
                                cursor: href ? 'pointer' : 'default',
                            }

                            if (href) {
                                return (
                                    <motion.a
                                        key={i}
                                        href={href}
                                        target={external ? '_blank' : undefined}
                                        rel={external ? 'noopener noreferrer' : undefined}
                                        initial={{ opacity: 0, y: 16 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.07, duration: 0.4 }}
                                        style={sharedStyle}
                                        onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#fafaf8')}
                                        onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#ffffff')}
                                    >
                                        {content}
                                    </motion.a>
                                )
                            }
                            return (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 16 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.07, duration: 0.4 }}
                                    style={sharedStyle}
                                >
                                    {content}
                                </motion.div>
                            )
                        })}
                    </div>

                    {/* Contact form */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                        {/* Left — explainer */}
                        <motion.div
                            className="lg:col-span-4"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <span className="label mb-5 inline-block">{t('nav.contact', language)}</span>
                            <h2 style={{ fontSize: '1.75rem', fontWeight: 700, letterSpacing: '-0.02em', color: '#0f0f0e', lineHeight: 1.2, marginBottom: '1.25rem' }}>
                                {t('contact.subtitle', language).split('.')[0]}
                            </h2>
                            <p style={{ color: '#6b6b68', lineHeight: 1.7, fontSize: '0.9375rem', marginBottom: '2rem' }}>
                                {t('contact.subtitle', language)}
                            </p>
                        </motion.div>

                        {/* Right — form */}
                        <motion.div
                            className="lg:col-span-8"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            style={{
                                backgroundColor: '#ffffff',
                                border: '1px solid #e8e8e4',
                                borderRadius: '6px',
                                padding: '2.5rem',
                            }}
                        >
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div>
                                        <label style={labelStyle}>{t('contact.name', language)} *</label>
                                        <input
                                            type="text" name="name" value={formData.name}
                                            onChange={handleChange} required
                                            style={inputStyle} placeholder={t('contact.namePlaceholder', language)}
                                            onFocus={e => (e.currentTarget.style.borderColor = '#0050e6')}
                                            onBlur={e => (e.currentTarget.style.borderColor = '#e8e8e4')}
                                        />
                                    </div>
                                    <div>
                                        <label style={labelStyle}>{t('auth.email', language)} *</label>
                                        <input
                                            type="email" name="email" value={formData.email}
                                            onChange={handleChange} required
                                            style={inputStyle} placeholder={t('auth.emailPlaceholder', language)}
                                            onFocus={e => (e.currentTarget.style.borderColor = '#0050e6')}
                                            onBlur={e => (e.currentTarget.style.borderColor = '#e8e8e4')}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label style={labelStyle}>{t('contact.phone', language)} *</label>
                                    <input
                                        type="tel" name="phone" value={formData.phone}
                                        onChange={handleChange} required
                                        style={inputStyle} placeholder="+49 176 56169534"
                                        onFocus={e => (e.currentTarget.style.borderColor = '#0050e6')}
                                        onBlur={e => (e.currentTarget.style.borderColor = '#e8e8e4')}
                                    />
                                </div>

                                <div>
                                    <label style={labelStyle}>{t('contact.message', language)} *</label>
                                    <textarea
                                        name="message" value={formData.message}
                                        onChange={handleChange} required rows={5}
                                        style={{ ...inputStyle, resize: 'none' }}
                                        placeholder={t('contact.messagePlaceholder', language)}
                                        onFocus={e => (e.currentTarget.style.borderColor = '#0050e6')}
                                        onBlur={e => (e.currentTarget.style.borderColor = '#e8e8e4')}
                                    />
                                </div>

                                {/* Status messages */}
                                {status === 'success' && (
                                    <p
                                        className="text-sm font-semibold py-3 px-4 text-center"
                                        style={{ backgroundColor: '#f0fff4', border: '1px solid #bbf7d0', borderRadius: '4px', color: '#1a8a5a' }}
                                    >
                                        {t('contact.successMsg', language) || 'Message sent! We\'ll reply soon.'}
                                    </p>
                                )}
                                {status === 'error' && (
                                    <p
                                        className="text-sm font-semibold py-3 px-4 text-center"
                                        style={{ backgroundColor: '#fff5f5', border: '1px solid #fecaca', borderRadius: '4px', color: '#d32f2f' }}
                                    >
                                        {t('contact.errorMsg', language) || 'Failed to send. Try again.'}
                                    </p>
                                )}

                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="group btn btn-primary w-full justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                    style={{ height: 52 }}
                                >
                                    <Send size={16} />
                                    {submitting ? '...' : t('contact.send', language)}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    )
}
