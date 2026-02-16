'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, User, ChevronDown, LogOut, Globe, MessageSquare } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Logo from '../ui/Logo'
import { useAuth } from '../AuthProvider'
import { useLanguage } from '../LanguageProvider'
import { useAdmin } from '@/hooks/useAdmin'
import { t, languages, Language } from '@/lib/translations'

export default function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [isLangMenuOpen, setIsLangMenuOpen] = useState(false)
    const { user, logout } = useAuth()
    const { language, setLanguage } = useLanguage()
    const { isAdmin } = useAdmin()
    const pathname = usePathname()

    const navLinks = [
        { name: t('nav.review', language), href: '/review' },
        { name: t('nav.listings', language), href: '/listings' },
        { name: t('nav.advertise', language), href: '/advertise' },
        { name: t('nav.packages', language), href: '/packages' },
        { name: t('nav.offers', language), href: '/offers' },
        { name: t('nav.info', language), href: '/info' },
    ]

    const handleLogout = async () => {
        await logout()
    }

    if (pathname?.startsWith('/dashboard')) return null

    // Fallback for office@eumarco.com just in case DB role hasn't synced yet, but prioritize isAdmin
    const isActuallyAdmin = isAdmin || user?.email?.toLowerCase() === 'office@eumarco.com'

    return (
        <>
            <motion.header
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm h-20 lg:h-24 border-b border-gray-100"
            >
                <div className="container mx-auto px-4 lg:px-6 h-full flex items-center justify-between">
                    {/* Left: Logo */}
                    <div className="flex items-center flex-shrink-0">
                        <Link href="/" className="flex-shrink-0">
                            <Logo />
                        </Link>
                    </div>

                    {/* Center: Nav Links */}
                    <div className="hidden lg:flex items-center justify-center flex-1 px-8">
                        <nav className="flex items-center gap-8">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`text-xs font-bold transition-all tracking-widest uppercase hover:text-blue-600 relative group py-2
                                        ${pathname === link.href ? 'text-blue-600' : 'text-gray-800'}
                                    `}
                                >
                                    {link.name}
                                    <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 transform origin-left transition-transform duration-300 ${pathname === link.href ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
                                </Link>
                            ))}
                            <Link
                                href="/contact"
                                className={`text-xs font-bold transition-all tracking-widest uppercase hover:text-blue-600 relative group py-2
                                    ${pathname === '/contact' ? 'text-blue-600' : 'text-blue-600'}
                                `}
                            >
                                {t('nav.contact', language)}
                                <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 transform origin-left transition-transform duration-300 ${pathname === '/contact' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
                            </Link>
                        </nav>
                    </div>

                    {/* Right: Language & User */}
                    <div className="hidden lg:flex items-center gap-6 flex-shrink-0">
                        {/* Language Selector */}
                        <div className="relative">
                            <button
                                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors text-gray-700"
                            >
                                <span className="text-lg">{languages[language].flag}</span>
                                <span className="text-xs font-bold uppercase tracking-wider">{languages[language].name.substring(0, 2)}</span>
                                <ChevronDown size={14} className={`text-gray-400 transition-transform ${isLangMenuOpen ? 'rotate-180' : ''}`} />
                            </button>

                            <AnimatePresence>
                                {isLangMenuOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                        className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50 origin-top-right"
                                    >
                                        {(Object.keys(languages) as Language[]).map((lang) => (
                                            <button
                                                key={lang}
                                                onClick={() => {
                                                    setLanguage(lang)
                                                    setIsLangMenuOpen(false)
                                                }}
                                                className={`w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left ${language === lang ? 'bg-blue-50/50 text-blue-600' : 'text-gray-700'
                                                    }`}
                                            >
                                                <span className="text-xl">{languages[lang].flag}</span>
                                                <span className="text-sm font-medium">{languages[lang].name}</span>
                                            </button>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        <div className="h-8 w-px bg-gray-200" />

                        {user ? (
                            <div className="flex items-center gap-4">
                                <Link
                                    href="/messages"
                                    className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-blue-600 transition-colors relative"
                                    title={t('nav.messages', language)}
                                >
                                    <MessageSquare size={20} />
                                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                                </Link>

                                <div className="flex items-center gap-3 pl-2">
                                    <Link
                                        href={isActuallyAdmin ? '/dashboard' : '/account'}
                                        className="text-right hidden xl:block hover:bg-gray-50 p-2 rounded-lg transition-colors cursor-pointer group"
                                    >
                                        <div className="text-xs font-bold text-gray-900 leading-none mb-1 group-hover:text-blue-600 transition-colors">
                                            {isActuallyAdmin ? 'Dashboard' : 'My Account'}
                                        </div>
                                        <div className="text-[10px] font-medium text-gray-500 leading-none truncate max-w-[100px]">{user.email}</div>
                                    </Link>
                                    <button
                                        onClick={handleLogout}
                                        className="p-2 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"
                                        title={t('nav.logout', language)}
                                    >
                                        <LogOut size={20} />
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="flex items-center gap-3">
                                <Link
                                    href="/login"
                                    className="text-sm font-bold text-gray-600 hover:text-blue-600 transition-colors px-2"
                                >
                                    {t('nav.login', language)}
                                </Link>
                                <Link
                                    href="/register"
                                    className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white transition-all shadow-lg shadow-blue-600/20 hover:shadow-blue-600/30 text-sm font-bold tracking-wide"
                                >
                                    {t('nav.register', language)}
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="lg:hidden text-gray-800 p-2"
                        onClick={() => setIsMobileMenuOpen(true)}
                    >
                        <Menu />
                    </button>
                </div>
            </motion.header>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-[60] bg-navy-900/95 backdrop-blur-xl flex flex-col items-center justify-center"
                    >
                        <button
                            className="absolute top-6 right-6 text-white p-2"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            <X size={32} />
                        </button>

                        {/* Language Selector - Mobile */}
                        <div className="absolute top-6 left-6">
                            <button
                                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                                className="flex items-center gap-2 px-3 py-2 bg-white/10 rounded-lg"
                            >
                                <span className="text-xl">{languages[language].flag}</span>
                                <ChevronDown size={16} className={`text-white transition-transform ${isLangMenuOpen ? 'rotate-180' : ''}`} />
                            </button>
                            {isLangMenuOpen && (
                                <div className="mt-2 bg-white rounded-xl shadow-2xl overflow-hidden max-h-48 overflow-y-auto">
                                    {(Object.keys(languages) as Language[]).map((lang) => (
                                        <button
                                            key={lang}
                                            onClick={() => {
                                                setLanguage(lang)
                                                setIsLangMenuOpen(false)
                                            }}
                                            className={`w-full flex items-center gap-3 px-4 py-2 hover:bg-blue-50 transition-colors ${language === lang ? 'bg-blue-50' : ''
                                                }`}
                                        >
                                            <span className="text-xl text-black">{languages[lang].flag}</span>
                                            <span className="text-sm font-medium text-gray-800">{languages[lang].name}</span>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        <nav className="flex flex-col items-center gap-8">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="text-2xl font-medium text-white hover:text-accent transition-colors"
                                >
                                    {link.name}
                                </Link>
                            ))}
                            {user ? (
                                <>
                                    <Link
                                        href={isActuallyAdmin ? '/dashboard' : '/account'}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="text-2xl font-medium text-white hover:text-accent transition-colors"
                                    >
                                        {isActuallyAdmin ? 'Dashboard' : 'My Account'}
                                    </Link>
                                    <button
                                        onClick={() => {
                                            handleLogout()
                                            setIsMobileMenuOpen(false)
                                        }}
                                        className="text-2xl font-medium text-red-400 hover:text-red-300 transition-colors"
                                    >
                                        {t('nav.logout', language)}
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link
                                        href="/login"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="text-2xl font-medium text-white hover:text-accent transition-colors"
                                    >
                                        {t('nav.login', language)}
                                    </Link>
                                    <Link
                                        href="/register"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="text-2xl font-medium text-blue-400 hover:text-blue-300 transition-colors"
                                    >
                                        {t('nav.register', language)}
                                    </Link>
                                </>
                            )}
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
