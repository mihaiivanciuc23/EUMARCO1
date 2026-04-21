'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/components/AuthProvider'
import { useLanguage } from '@/components/LanguageProvider'
import { t } from '@/lib/translations'
import { motion } from 'framer-motion'
import { Eye, EyeOff } from 'lucide-react'

export default function RegisterPage() {
    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const [isRegistered, setIsRegistered] = useState(false)
    const { register } = useAuth()
    const { language } = useLanguage()
    const router = useRouter()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError('')

        if (!firstName || !lastName) {
            setError('Please enter your full name')
            return
        }

        if (password !== confirmPassword) {
            setError('Passwords do not match')
            return
        }

        if (password.length < 6) {
            setError('Password must be at least 6 characters')
            return
        }

        setLoading(true)

        const { error } = await register(email, password, phone, firstName, lastName)

        if (error) {
            setError(error.message)
            setLoading(false)
        } else {
            // Send welcome email
            try {
                await fetch('/api/email/welcome', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, password, firstName, language }),
                })
            } catch (err) {
                console.error('Failed to send welcome email:', err)
            }

            // Google Ads sign_up conversion
            if (typeof window !== 'undefined' && typeof (window as any).gtag === 'function') {
                (window as any).gtag('event', 'sign_up', {
                    send_to: 'AW-18107234724',
                    method: 'email',
                })
            }
            setIsRegistered(true)
            setLoading(false)
        }
    }

    if (isRegistered) {
        return (
            <div className="min-h-screen flex items-center justify-center px-4 py-20">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-full max-w-md"
                >
                    <div className="bg-white rounded-2xl p-8 shadow-2xl border border-[#e8e8e4] text-center">
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                            </svg>
                        </div>
                        <h2 className="text-3xl font-bold mb-4 text-[#0f0f0e]">
                            {t('auth.checkEmail', language)}
                        </h2>
                        <p className="text-[#6b6b68] mb-8">
                            {t('auth.checkEmailDesc', language)}
                        </p>
                        <Link href="/login" className="w-full inline-block py-3 px-6 rounded-lg bg-[#1a1a1a] hover:bg-[#0050e6] font-semibold transition-all shadow-lg text-white">
                            {t('auth.login', language)}
                        </Link>
                    </div>
                </motion.div>
            </div>
        )
    }

    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-20">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md"
            >
                <div className="bg-white rounded-2xl p-8 shadow-2xl border border-[#e8e8e4]">
                    <h1 className="text-3xl font-bold mb-2 text-center text-[#0f0f0e]">{t('auth.register', language)}</h1>
                    <p className="text-[#6b6b68] text-center mb-8">{t('auth.registerSubtitle', language)}</p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-900 font-semibold mb-6">
                                {error}
                            </div>
                        )}

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="firstName" className="block text-sm font-medium mb-2">
                                    {t('auth.firstName', language)}
                                </label>
                                <input
                                    id="firstName"
                                    type="text"
                                    required
                                    value={firstName}
                                    onChange={(e) => setFirstName(e.target.value)}
                                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-[#4a5fd9] focus:ring-2 focus:ring-[#4a5fd9]/50 outline-none transition-all"
                                    placeholder={t('auth.firstNamePlaceholder', language)}
                                />
                            </div>
                            <div>
                                <label htmlFor="lastName" className="block text-sm font-medium mb-2">
                                    {t('auth.lastName', language)}
                                </label>
                                <input
                                    id="lastName"
                                    type="text"
                                    required
                                    value={lastName}
                                    onChange={(e) => setLastName(e.target.value)}
                                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-[#4a5fd9] focus:ring-2 focus:ring-[#4a5fd9]/50 outline-none transition-all"
                                    placeholder={t('auth.lastNamePlaceholder', language)}
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium mb-2">
                                {t('auth.email', language)}
                            </label>
                            <input
                                id="email"
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-[#4a5fd9] focus:ring-2 focus:ring-[#4a5fd9]/50 outline-none transition-all"
                                placeholder={t('auth.emailPlaceholder', language)}
                            />
                        </div>

                        <div>
                            <label htmlFor="phone" className="block text-sm font-medium mb-2">
                                Telefon
                            </label>
                            <input
                                id="phone"
                                type="tel"
                                required
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-[#4a5fd9] focus:ring-2 focus:ring-[#4a5fd9]/50 outline-none transition-all"
                                placeholder="+40 7xx xxx xxx"
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium mb-2">
                                {t('auth.password', language)}
                            </label>
                            <div className="relative">
                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-[#4a5fd9] focus:ring-2 focus:ring-[#4a5fd9]/50 outline-none transition-all pr-12"
                                    placeholder={t('auth.passwordPlaceholder', language)}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors focus:outline-none"
                                >
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                        </div>

                        <div>
                            <label htmlFor="confirmPassword" className="block text-sm font-medium mb-2">
                                {t('auth.confirmPassword', language)}
                            </label>
                            <div className="relative">
                                <input
                                    id="confirmPassword"
                                    type={showConfirmPassword ? "text" : "password"}
                                    required
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-[#4a5fd9] focus:ring-2 focus:ring-[#4a5fd9]/50 outline-none transition-all pr-12"
                                    placeholder={t('auth.passwordPlaceholder', language)}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors focus:outline-none"
                                >
                                    {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 px-6 rounded-lg bg-gradient-to-r from-[#4a5fd9] to-[#7c3aed] hover:from-[#5a6fe9] hover:to-[#8c4afd] disabled:opacity-50 disabled:cursor-not-allowed font-semibold transition-all shadow-lg hover:shadow-xl"
                        >
                            {loading ? t('auth.creatingAccount', language) : t('auth.register', language)}
                        </button>
                    </form>

                    <p className="mt-6 text-center text-[#6b6b68] text-sm">
                        {t('auth.alreadyHaveAccount', language)}{' '}
                        <Link href="/login" className="text-[#0050e6] hover:underline font-semibold">
                            {t('auth.login', language)}
                        </Link>
                    </p>
                </div>
            </motion.div>
        </div>
    )
}
