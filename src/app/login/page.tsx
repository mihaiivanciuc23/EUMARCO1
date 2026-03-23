'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/components/AuthProvider'
import { useLanguage } from '@/components/LanguageProvider'
import { t } from '@/lib/translations'
import { motion } from 'framer-motion'
import { Eye, EyeOff } from 'lucide-react'

export default function LoginPage() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const { login, user, loading: authLoading } = useAuth()
    const { language } = useLanguage()
    const router = useRouter()

    const [checkingRole, setCheckingRole] = useState(false)

    useEffect(() => {
        if (!authLoading && user) {
            async function redirectUser() {
                if (!user) return
                const currentUser = user
                setCheckingRole(true)
                try {
                    const { createClient } = await import('@/utils/supabase/client')
                    const supabase = createClient()
                    const { data: profile } = await supabase
                        .from('profiles')
                        .select('role')
                        .eq('id', currentUser.id)
                        .single()

                    const isAdmin = profile?.role === 'admin' || currentUser.email?.toLowerCase() === 'office@eumarco.com'

                    if (isAdmin) {
                        router.push('/dashboard')
                    } else {
                        router.push('/packages')
                    }
                } catch (err) {
                    console.error('Error in login redirect:', err)
                    router.push('/packages') // Fallback
                }
            }
            redirectUser()
        }
    }, [user, authLoading, router])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (loading) return

        setError('')
        setLoading(true)

        try {
            const { error } = await login(email.trim(), password)

            if (error) {
                setError(error.message)
                setLoading(false)
            }
            // Redirection is handled by the useEffect watching 'user'
        } catch (err: any) {
            setError(err.message || 'An error occurred during login')
            setLoading(false)
        }
    }

    if (authLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
            </div>
        )
    }

    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-20 bg-[#fafaf8]">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md"
            >
                <div className="bg-white rounded-2xl p-8 shadow-2xl border border-[#e8e8e4]">
                    <h1 className="text-3xl font-bold mb-2 text-center text-[#0f0f0e]">{t('auth.welcomeBack', language)}</h1>
                    <p className="text-[#6b6b68] text-center mb-8">{t('auth.signInSubtitle', language)}</p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-900 font-semibold mb-6">
                                {error}
                            </div>
                        )}

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium mb-2 text-[#0f0f0e]">
                                {t('auth.email', language)}
                            </label>
                            <input
                                id="email"
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-3 rounded-lg bg-[#f4f4f2] border border-[#e8e8e4] focus:border-[#0050e6] focus:ring-2 focus:ring-[#0050e6]/20 outline-none transition-all text-[#0f0f0e]"
                                placeholder={t('auth.emailPlaceholder', language)}
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium mb-2 text-[#0f0f0e]">
                                {t('auth.password', language)}
                            </label>
                            <div className="relative">
                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full px-4 py-3 rounded-lg bg-[#f4f4f2] border border-[#e8e8e4] focus:border-[#0050e6] focus:ring-2 focus:ring-[#0050e6]/20 outline-none transition-all pr-12 text-[#0f0f0e]"
                                    placeholder={t('auth.passwordPlaceholder', language)}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6b6b68] hover:text-[#0f0f0e] transition-colors focus:outline-none"
                                >
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 px-6 rounded-lg bg-[#1a1a1a] hover:bg-black text-white disabled:opacity-50 disabled:cursor-not-allowed font-semibold transition-all shadow-lg hover:shadow-xl uppercase tracking-wider text-sm"
                        >
                            {loading ? t('auth.signingIn', language) : t('auth.login', language)}
                        </button>
                    </form>

                    <p className="mt-6 text-center text-[#6b6b68] text-sm">
                        {t('auth.noAccount', language)}{' '}
                        <Link href="/register" className="text-[#0050e6] hover:underline font-semibold">
                            {t('auth.signUp', language)}
                        </Link>
                    </p>
                </div>
            </motion.div>
        </div>
    )
}
