'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/components/AuthProvider'
import { useLanguage } from '@/components/LanguageProvider'
import { t } from '@/lib/translations'
import { motion } from 'framer-motion'

export default function RegisterPage() {
    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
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
                    body: JSON.stringify({ email, password, firstName }),
                })
            } catch (err) {
                console.error('Failed to send welcome email:', err)
            }

            router.push('/packages')
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-20">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md"
            >
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20">
                    <h1 className="text-3xl font-bold mb-2 text-center">{t('auth.register', language)}</h1>
                    <p className="text-white/70 text-center mb-8">{t('auth.registerSubtitle', language)}</p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-3 text-sm text-red-200">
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
                            <input
                                id="password"
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-[#4a5fd9] focus:ring-2 focus:ring-[#4a5fd9]/50 outline-none transition-all"
                                placeholder={t('auth.passwordPlaceholder', language)}
                            />
                        </div>

                        <div>
                            <label htmlFor="confirmPassword" className="block text-sm font-medium mb-2">
                                {t('auth.confirmPassword', language)}
                            </label>
                            <input
                                id="confirmPassword"
                                type="password"
                                required
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-[#4a5fd9] focus:ring-2 focus:ring-[#4a5fd9]/50 outline-none transition-all"
                                placeholder={t('auth.passwordPlaceholder', language)}
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 px-6 rounded-lg bg-gradient-to-r from-[#4a5fd9] to-[#7c3aed] hover:from-[#5a6fe9] hover:to-[#8c4afd] disabled:opacity-50 disabled:cursor-not-allowed font-semibold transition-all shadow-lg hover:shadow-xl"
                        >
                            {loading ? t('auth.creatingAccount', language) : t('auth.register', language)}
                        </button>
                    </form>

                    <p className="mt-6 text-center text-white/70 text-sm">
                        {t('auth.alreadyHaveAccount', language)}{' '}
                        <Link href="/login" className="text-[#4a5fd9] hover:text-[#5a6fe9] font-semibold">
                            {t('auth.login', language)}
                        </Link>
                    </p>
                </div>
            </motion.div>
        </div>
    )
}
