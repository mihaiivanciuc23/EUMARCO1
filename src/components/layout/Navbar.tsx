'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronDown, LogOut, MessageSquare, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Logo from '../ui/Logo'
import { useAuth } from '../AuthProvider'
import { useLanguage } from '../LanguageProvider'
import { useAdmin } from '@/hooks/useAdmin'
import { t, languages, Language } from '@/lib/translations'
import PrivacyPolicyModal from '../ui/PrivacyPolicyModal'
import { createClient } from '@/utils/supabase/client'

export default function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [isLangMenuOpen, setIsLangMenuOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const [isPolicyOpen, setIsPolicyOpen] = useState(false)

    const { user, logout } = useAuth()
    const { language, setLanguage } = useLanguage()
    const { isAdmin } = useAdmin()
    const pathname = usePathname()
    const supabase = createClient()
    const [hoveredLang, setHoveredLang] = useState<string | null>(null)
    const [hasUnread, setHasUnread] = useState(false)

    // Scroll-triggered navbar — becomes solid on scroll
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20)
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    // Fetch unread messages
    useEffect(() => {
        if (!user) {
            setHasUnread(false)
            return
        }

        const checkUnread = async () => {
            try {
                // Find conversations where user is buyer or seller
                const { data: convs } = await supabase
                    .from('conversations')
                    .select('id')
                    .or(`buyer_id.eq.${user.id},seller_id.eq.${user.id}`)

                if (!convs || convs.length === 0) return

                const convIds = convs.map(c => c.id)

                // Check for unread messages not sent by the user in those conversations
                const { count, error } = await supabase
                    .from('messages')
                    .select('*', { count: 'exact', head: true })
                    .in('conversation_id', convIds)
                    .neq('sender_id', user.id)
                    .eq('is_read', false)

                if (!error && count && count > 0) {
                    setHasUnread(true)
                } else {
                    setHasUnread(false)
                }
            } catch (err) {
                console.error("Error fetching unread messages:", err)
            }
        }

        checkUnread()

        // Listen for new messages
        const channel = supabase
            .channel('navbar_messages')
            .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, (payload) => {
                const msg = payload.new
                if (msg.sender_id !== user.id && msg.is_read === false) {
                    // Could optionally check if conversation belongs to user,
                    // but usually RLS secures it or the sender_id check is a good hint.
                    setHasUnread(true)
                }
            })
            .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'messages' }, (payload) => {
                checkUnread() // Recheck when messages are read
            })
            .subscribe()

        return () => {
            supabase.removeChannel(channel)
        }
    }, [user])

    const navLinks = [
        { name: t('nav.review', language), href: '/review' },
        { name: t('nav.listings', language), href: '/listings' },
        { name: t('nav.advertise', language), href: '/advertise' },
        { name: t('nav.packages', language), href: '/packages' },
        { name: t('nav.offers', language), href: '/offers' },
        { name: t('nav.info', language), action: () => setIsPolicyOpen(true) },
        { name: t('nav.contact', language), href: '/contact' },
    ]

    if (pathname?.startsWith('/dashboard')) return null

    const isActuallyAdmin = isAdmin || user?.email?.toLowerCase() === 'office@eumarco.com'

    return (
        <>
            <header
                className="fixed top-0 left-0 right-0 z-50 h-20"
                style={{
                    backgroundColor: scrolled ? 'rgba(250,250,248,0.96)' : 'transparent',
                    borderBottom: scrolled ? '1px solid #e8e8e4' : '1px solid transparent',
                    backdropFilter: scrolled ? 'blur(12px)' : 'none',
                    transition: 'background-color 300ms ease-out, border-color 300ms ease-out, backdrop-filter 300ms ease-out',
                }}
            >
                <div className="container mx-auto px-6 h-full flex items-center justify-between" style={{ maxWidth: '1320px' }}>

                    {/* Logo */}
                    <Link href="/" className="flex-shrink-0">
                        <Logo />
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden lg:flex items-center gap-8">
                        {navLinks.map((link, idx) => {
                            if (link.action) {
                                return (
                                    <button
                                        key={idx}
                                        onClick={link.action}
                                        className="relative text-[12px] font-bold uppercase tracking-[0.08em] py-2 group whitespace-nowrap"
                                        style={{ color: '#0f0f0e', background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
                                        onMouseEnter={e => (e.currentTarget.style.color = '#0050e6')}
                                        onMouseLeave={e => (e.currentTarget.style.color = '#0f0f0e')}
                                    >
                                        {link.name}
                                        {/* Underline — expands from left */}
                                        <span
                                            style={{
                                                position: 'absolute',
                                                bottom: 0,
                                                left: 0,
                                                height: '1.5px',
                                                backgroundColor: '#0050e6',
                                                width: '0%',
                                                transition: 'width 200ms ease-out',
                                            }}
                                            className="group-hover:w-full"
                                        />
                                    </button>
                                )
                            }

                            const isActive = pathname === link.href
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href!}
                                    className="relative text-[12px] font-bold uppercase tracking-[0.08em] py-2 group whitespace-nowrap"
                                    style={{ color: isActive ? '#0050e6' : '#0f0f0e' }}
                                    onMouseEnter={e => (e.currentTarget.style.color = '#0050e6')}
                                    onMouseLeave={e => (e.currentTarget.style.color = isActive ? '#0050e6' : '#0f0f0e')}
                                >
                                    {link.name}
                                    {/* Underline — expands from left */}
                                    <span
                                        style={{
                                            position: 'absolute',
                                            bottom: 0,
                                            left: 0,
                                            height: '1.5px',
                                            backgroundColor: '#0050e6',
                                            width: isActive ? '100%' : '0%',
                                            transition: 'width 200ms ease-out',
                                        }}
                                        className="group-hover:w-full"
                                    />
                                </Link>
                            )
                        })}
                    </nav>

                    {/* Right Zone */}
                    <div className="hidden lg:flex items-center gap-5 flex-shrink-0">
                        {/* Language */}
                        <div className="relative">
                            <button
                                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                                className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider py-1 px-2"
                                style={{ color: '#6b6b68', transition: 'color 200ms' }}
                                onMouseEnter={e => (e.currentTarget.style.color = '#0f0f0e')}
                                onMouseLeave={e => (e.currentTarget.style.color = '#6b6b68')}
                            >
                                <span>{languages[language].flag}</span>
                                <span>{languages[language].name.substring(0, 2)}</span>
                                <ChevronDown size={11} style={{ transition: 'transform 200ms', transform: isLangMenuOpen ? 'rotate(180deg)' : 'rotate(0deg)' }} />
                            </button>

                            <AnimatePresence>
                                {isLangMenuOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 6 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 6 }}
                                        transition={{ duration: 0.15 }}
                                        className="absolute right-0 mt-1 w-44 overflow-hidden z-50"
                                        style={{
                                            backgroundColor: '#ffffff',
                                            border: '1px solid #e8e8e4',
                                            borderRadius: '6px',
                                            boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
                                        }}
                                    >
                                        {(Object.keys(languages) as Language[]).map((lang) => (
                                            <button
                                                key={lang}
                                                onClick={() => { setLanguage(lang); setIsLangMenuOpen(false) }}
                                                className="w-full flex items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors"
                                                style={{
                                                    backgroundColor: language === lang ? '#f4f4f2' : 'transparent',
                                                    color: language === lang ? '#0050e6' : '#6b6b68',
                                                    fontWeight: language === lang ? 600 : 400,
                                                }}
                                                onMouseEnter={e => { if (language !== lang) (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#f4f4f2' }}
                                                onMouseLeave={e => { if (language !== lang) (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'transparent' }}
                                            >
                                                <span>{languages[lang].flag}</span>
                                                <span>{languages[lang].name}</span>
                                            </button>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        <div style={{ width: '1px', height: '20px', backgroundColor: '#e8e8e4' }} />

                        {user ? (
                            <div className="flex items-center gap-3">
                                <Link
                                    href="/messages"
                                    className="p-2 rounded-md relative flex items-center justify-center"
                                    style={{ color: '#6b6b68' }}
                                    onMouseEnter={e => (e.currentTarget.style.color = '#0050e6')}
                                    onMouseLeave={e => (e.currentTarget.style.color = '#6b6b68')}
                                    title={t('nav.messages', language)}
                                >
                                    <MessageSquare size={18} />
                                    {hasUnread && (
                                        <span
                                            className="absolute top-1 right-1 w-3.5 h-3.5 rounded-full flex items-center justify-center font-bold"
                                            style={{ backgroundColor: '#0050e6', color: '#ffffff', fontSize: '10px', lineHeight: 1 }}
                                        >
                                            !
                                        </span>
                                    )}
                                </Link>

                                <Link
                                    href={isActuallyAdmin ? '/dashboard' : '/account'}
                                    className="hidden xl:block text-right"
                                    onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = '0.7' }}
                                    onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = '1' }}
                                    style={{ transition: 'opacity 200ms' }}
                                >
                                    <div className="text-[11px] font-bold text-[#0f0f0e] leading-none mb-0.5 uppercase tracking-wider">
                                        {isActuallyAdmin ? 'Dashboard' : 'My Account'}
                                    </div>
                                    <div className="text-[10px] text-[#6b6b68] leading-none truncate max-w-[120px]">{user.email}</div>
                                </Link>

                                <button
                                    onClick={logout}
                                    className="p-2 rounded-md"
                                    style={{ color: '#6b6b68' }}
                                    onMouseEnter={e => (e.currentTarget.style.color = '#d32f2f')}
                                    onMouseLeave={e => (e.currentTarget.style.color = '#6b6b68')}
                                    title={t('nav.logout', language)}
                                >
                                    <LogOut size={16} />
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-3">
                                <Link
                                    href="/login"
                                    className="text-[11px] font-semibold uppercase tracking-wider"
                                    style={{ color: '#6b6b68' }}
                                    onMouseEnter={e => (e.currentTarget.style.color = '#0f0f0e')}
                                    onMouseLeave={e => (e.currentTarget.style.color = '#6b6b68')}
                                >
                                    {t('nav.login', language)}
                                </Link>
                                <Link
                                    href="/register"
                                    className="btn btn-primary text-[11px] uppercase tracking-wider h-9 px-5"
                                    style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '0.375rem',
                                    }}
                                >
                                    {t('nav.register', language)}
                                    <ArrowRight size={13} style={{ transition: 'transform 200ms' }}
                                        className="group-hover:translate-x-1"
                                    />
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile Hamburger */}
                    <button
                        className="lg:hidden p-2"
                        style={{ color: '#6b6b68' }}
                        onClick={() => setIsMobileMenuOpen(true)}
                        aria-label="Open menu"
                    >
                        <Menu size={22} />
                    </button>
                </div>
            </header>

            {/* ── Mobile Drawer ── */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-[59]"
                            style={{ backgroundColor: 'rgba(15,15,14,0.4)' }}
                            onClick={() => setIsMobileMenuOpen(false)}
                        />

                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                            className="fixed top-0 right-0 h-full w-full max-w-sm z-[60] flex flex-col"
                            style={{ backgroundColor: '#fafaf8', borderLeft: '1px solid #e8e8e4' }}
                        >
                            <div
                                className="flex items-center justify-between px-6 h-20"
                                style={{ borderBottom: '1px solid #e8e8e4' }}
                            >
                                <Logo />
                                <button
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="p-2"
                                    style={{ color: '#6b6b68' }}
                                >
                                    <X size={22} />
                                </button>
                            </div>

                            <nav className="flex flex-col px-6 py-8 gap-0 flex-1 overflow-y-auto">
                                {navLinks.map((link, idx) => (
                                    link.action ? (
                                        <button
                                            key={idx}
                                            onClick={() => { link.action(); setIsMobileMenuOpen(false); }}
                                            className="text-left py-4 text-base font-semibold transition-colors w-full"
                                            style={{
                                                borderBottom: '1px solid #e8e8e4',
                                                color: '#0f0f0e',
                                                background: 'none',
                                            }}
                                        >
                                            {link.name}
                                        </button>
                                    ) : (
                                        <Link
                                            key={link.href!}
                                            href={link.href!}
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            className="py-4 text-base font-semibold transition-colors"
                                            style={{
                                                borderBottom: '1px solid #e8e8e4',
                                                color: pathname === link.href ? '#0050e6' : '#0f0f0e',
                                            }}
                                        >
                                            {link.name}
                                        </Link>
                                    )
                                ))}

                                {/* Language grid */}
                                <div className="mt-8 pt-6" style={{ borderTop: '1px solid #e8e8e4' }}>
                                    <p className="label mb-4">Language</p>
                                    <div className="grid grid-cols-3 gap-2">
                                        {(Object.keys(languages) as Language[]).map((lang) => (
                                            <button
                                                key={lang}
                                                onClick={() => { setLanguage(lang); setIsMobileMenuOpen(false) }}
                                                className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium transition-all"
                                                style={{
                                                    backgroundColor: language === lang ? '#f0f4ff' : '#ffffff',
                                                    border: `1px solid ${language === lang ? '#c0d4ff' : '#e8e8e4'}`,
                                                    borderRadius: '6px',
                                                    color: language === lang ? '#0050e6' : '#6b6b68',
                                                }}
                                            >
                                                <span>{languages[lang].flag}</span>
                                                <span className="text-[11px] font-bold">{languages[lang].name.substring(0, 2)}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </nav>

                            <div className="px-6 py-6 flex flex-col gap-3" style={{ borderTop: '1px solid #e8e8e4' }}>
                                {user ? (
                                    <>
                                        <Link
                                            href={isActuallyAdmin ? '/dashboard' : '/account'}
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            className="py-3 text-center text-sm font-semibold transition-colors"
                                            style={{ border: '1px solid #e8e8e4', borderRadius: '6px', color: '#0f0f0e' }}
                                        >
                                            {isActuallyAdmin ? 'Dashboard' : 'My Account'}
                                        </Link>
                                        <button
                                            onClick={() => { logout(); setIsMobileMenuOpen(false) }}
                                            className="py-3 text-center text-sm font-semibold"
                                            style={{ border: '1px solid #fde8e8', borderRadius: '6px', color: '#d32f2f', backgroundColor: '#fff8f8' }}
                                        >
                                            {t('nav.logout', language)}
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <Link href="/login" onClick={() => setIsMobileMenuOpen(false)}
                                            className="py-3 text-center text-sm font-semibold"
                                            style={{ border: '1px solid #e8e8e4', borderRadius: '6px', color: '#0f0f0e' }}
                                        >
                                            {t('nav.login', language)}
                                        </Link>
                                        <Link href="/register" onClick={() => setIsMobileMenuOpen(false)}
                                            className="py-3 text-center text-sm font-semibold"
                                            style={{ backgroundColor: '#1a1a1a', borderRadius: '6px', color: '#fafaf8' }}
                                        >
                                            {t('nav.register', language)}
                                        </Link>
                                    </>
                                )}
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            {/* Privacy Policy Modal */}
            <PrivacyPolicyModal
                isOpen={isPolicyOpen}
                onClose={() => setIsPolicyOpen(false)}
            />
        </>
    )
}
