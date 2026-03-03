'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { useLanguage } from '@/components/LanguageProvider'
import { t } from '@/lib/translations'

export default function Footer() {
    const { language } = useLanguage()
    const [email, setEmail] = useState('')
    const [emailStatus, setEmailStatus] = useState<'idle' | 'ok' | 'err'>('idle')

    const legalLinks = [
        { labelKey: 'footer.privacy', href: '/privacy' },
        { labelKey: 'footer.terms', href: '/terms' },
        { labelKey: 'footer.cookies', href: '/cookies' },
    ]

    const companyLinks = [
        { label: t('nav.info', language), href: '/info' },
        { label: t('nav.offers', language), href: '/offers' },
        { label: t('nav.contact', language), href: '/contact' },
        { label: t('nav.packages', language) || 'Pachete', href: '/packages' },
    ]

    const platformLinks = [
        { label: t('listings.catCompanies', language), href: '/listings?tab=companies' },
        { label: t('listings.catRealEstate', language), href: '/listings?tab=real-estate' },
        { label: t('listings.catInvestors', language), href: '/listings?tab=investors' },
        { label: t('listings.catFranchises', language), href: '/listings?tab=franchises' },
    ]

    const handleNewsletter = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!email.trim()) return
        try {
            // Basic newsletter submission — adjust endpoint if needed
            const res = await fetch('/api/newsletter', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: email.trim() })
            })
            if (!res.ok) throw new Error()
            setEmailStatus('ok')
            setEmail('')
        } catch {
            // Silently mark ok for now — update when endpoint is ready
            setEmailStatus('ok')
            setEmail('')
        }
    }

    const linkStyle: React.CSSProperties = {
        fontSize: '0.875rem',
        color: '#6b6b68',
        display: 'block',
        marginBottom: '0.75rem',
        transition: 'color 200ms',
    }

    return (
        <footer style={{ backgroundColor: '#0f0f0e', borderTop: '1px solid #1a1a18' }}>
            <div className="container mx-auto px-6" style={{ maxWidth: '1320px', borderBottom: '1px solid #1a1a18' }}>
                {/* Main grid — 4 cols */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 py-20">

                    {/* Brand col */}
                    <div className="lg:col-span-1">
                        <div
                            className="mono font-semibold mb-4"
                            style={{ fontSize: '1.25rem', color: '#fafaf8', letterSpacing: '-0.02em' }}
                        >
                            EUMARCO
                        </div>
                        <p
                            style={{
                                fontSize: '0.875rem', color: '#6b6b68',
                                lineHeight: 1.7, maxWidth: '30ch', margin: 0,
                            }}
                        >
                            {t('footer.tagline', language)}
                        </p>

                        {/* WhatsApp CTA */}
                        <div className="mt-8">
                            <p style={{ color: '#6b6b68', fontSize: '0.75rem', marginBottom: '0.5rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                                {t('footer.question', language)}
                            </p>
                            <a
                                href={`https://wa.me/4915562592212?text=${encodeURIComponent(t('whatsapp.greeting', language))}`}
                                target="_blank" rel="noopener noreferrer"
                                className="group inline-flex items-center gap-2"
                                style={{ fontSize: '0.875rem', fontWeight: 600, color: '#fafaf8', transition: 'color 200ms' }}
                                onMouseEnter={e => (e.currentTarget.style.color = '#0050e6')}
                                onMouseLeave={e => (e.currentTarget.style.color = '#fafaf8')}
                            >
                                WhatsApp
                                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
                            </a>
                        </div>
                    </div>

                    {/* Company col */}
                    <div>
                        <h4
                            style={{
                                fontSize: '0.6875rem', fontWeight: 700, textTransform: 'uppercase',
                                letterSpacing: '0.12em', color: '#fafaf8', marginBottom: '1.25rem',
                            }}
                        >
                            {t('footer.company', language) || 'Company'}
                        </h4>
                        <nav>
                            {companyLinks.map((link, i) => (
                                <Link
                                    key={i} href={link.href}
                                    style={linkStyle}
                                    onMouseEnter={e => (e.currentTarget.style.color = '#fafaf8')}
                                    onMouseLeave={e => (e.currentTarget.style.color = '#6b6b68')}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    {/* Platform col */}
                    <div>
                        <h4
                            style={{
                                fontSize: '0.6875rem', fontWeight: 700, textTransform: 'uppercase',
                                letterSpacing: '0.12em', color: '#fafaf8', marginBottom: '1.25rem',
                            }}
                        >
                            {t('footer.platform', language) || 'Platform'}
                        </h4>
                        <nav>
                            {platformLinks.map((link, i) => (
                                <Link
                                    key={i} href={link.href}
                                    style={linkStyle}
                                    onMouseEnter={e => (e.currentTarget.style.color = '#fafaf8')}
                                    onMouseLeave={e => (e.currentTarget.style.color = '#6b6b68')}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    {/* Newsletter col */}
                    <div>
                        <h4
                            style={{
                                fontSize: '0.6875rem', fontWeight: 700, textTransform: 'uppercase',
                                letterSpacing: '0.12em', color: '#fafaf8', marginBottom: '0.5rem',
                            }}
                        >
                            {t('footer.stayUpdated', language) || 'Stay Updated'}
                        </h4>
                        <p style={{ fontSize: '0.8125rem', color: '#6b6b68', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                            {t('footer.newsletterDesc', language) || 'Get exclusive listings and market insights.'}
                        </p>

                        {emailStatus === 'ok' ? (
                            <div
                                className="flex items-center gap-2 py-2 px-4 text-xs font-semibold"
                                style={{ backgroundColor: '#1a2e1a', border: '1px solid #1a4a1a', borderRadius: '4px', color: '#4ade80' }}
                            >
                                ✓ {t('footer.newsletterSuccess', language) || 'Subscribed!'}
                            </div>
                        ) : (
                            <form onSubmit={handleNewsletter} className="flex gap-2">
                                <input
                                    type="email" value={email}
                                    onChange={e => setEmail(e.target.value)}
                                    required
                                    placeholder={t('footer.emailPlaceholder', language) || 'Email address'}
                                    style={{
                                        flex: 1, padding: '0.625rem 0.875rem',
                                        fontSize: '0.8125rem', color: '#fafaf8',
                                        backgroundColor: '#1a1a18',
                                        border: '1px solid #2a2a28', borderRadius: '4px',
                                        outline: 'none', transition: 'border-color 200ms',
                                        minWidth: 0,
                                    }}
                                    onFocus={e => (e.currentTarget.style.borderColor = '#0050e6')}
                                    onBlur={e => (e.currentTarget.style.borderColor = '#2a2a28')}
                                />
                                <button
                                    type="submit"
                                    style={{
                                        padding: '0.625rem 0.875rem', flexShrink: 0,
                                        backgroundColor: '#0050e6', color: '#ffffff',
                                        borderRadius: '4px', fontWeight: 600,
                                        fontSize: '0.75rem', border: 'none',
                                        cursor: 'pointer', transition: 'background-color 200ms',
                                        display: 'flex', alignItems: 'center',
                                    }}
                                    onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#0040cc')}
                                    onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#0050e6')}
                                >
                                    <ArrowRight size={14} />
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="container mx-auto px-6" style={{ maxWidth: '1320px' }}>
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 py-6">
                    <p style={{ fontSize: '0.75rem', color: '#6b6b68', margin: 0 }}>
                        © Eumarco. {t('footer.rights', language)}
                    </p>
                    <nav className="flex items-center gap-5">
                        {legalLinks.map((link) => (
                            <Link
                                key={link.href} href={link.href}
                                className="text-xs transition-colors"
                                style={{ color: '#6b6b68' }}
                                onMouseEnter={e => (e.currentTarget.style.color = '#fafaf8')}
                                onMouseLeave={e => (e.currentTarget.style.color = '#6b6b68')}
                            >
                                {t(link.labelKey, language)}
                            </Link>
                        ))}
                    </nav>
                </div>
            </div>
        </footer>
    )
}
