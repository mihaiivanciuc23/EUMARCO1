'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/components/AuthProvider'
import { useLanguage } from '@/components/LanguageProvider'
import { t } from '@/lib/translations'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Send, MessageCircle, CheckCircle, Loader2, Trash2 } from 'lucide-react'
import Link from 'next/link'
import PageHeader from '@/components/layout/PageHeader'
import { createClient } from '@/utils/supabase/client'

interface Review {
    id: string
    user_id: string
    user_name: string
    rating: number
    comment: string
    created_at: string
}

export default function ReviewPage() {
    const { user, loading } = useAuth()
    const { language } = useLanguage()
    const [reviews, setReviews] = useState<Review[]>([])
    const [rating, setRating] = useState(0)
    const [hoverRating, setHoverRating] = useState(0)
    const [comment, setComment] = useState('')
    const [submitting, setSubmitting] = useState(false)
    const [showSuccess, setShowSuccess] = useState(false)
    const [fetching, setFetching] = useState(true)

    const supabase = createClient()

    useEffect(() => {
        fetchReviews()
    }, [])

    const fetchReviews = async () => {
        try {
            const { data, error } = await supabase
                .from('reviews')
                .select('*')
                .order('created_at', { ascending: false })

            if (error) throw error
            if (data) setReviews(data)
        } catch (error) {
            console.error('Error fetching reviews:', error)
        } finally {
            setFetching(false)
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!user) return
        if (rating === 0 || comment.trim() === '') return

        setSubmitting(true)

        try {
            // Get user name (from metadata or email)
            const userName = user.user_metadata?.full_name || user.email?.split('@')[0] || 'Anonymous'

            const { data, error } = await supabase
                .from('reviews')
                .insert({
                    user_id: user.id,
                    user_name: userName,
                    rating,
                    comment: comment.trim()
                })
                .select()
                .single()

            if (error) throw error

            if (data) {
                setReviews([data, ...reviews])
                setRating(0)
                setComment('')
                setShowSuccess(true)
                setTimeout(() => setShowSuccess(false), 3000)
            }
        } catch (error) {
            console.error('Error submitting review:', error)
            alert(t('review.errorSending', language) || 'Error sending review')
        } finally {
            setSubmitting(false)
        }
    }

    // Function to delete own review (optional, if we want inline deletion)
    const handleDelete = async (reviewId: string) => {
        if (!user) return
        if (!confirm('Are you sure you want to delete this review?')) return

        try {
            const { error } = await supabase
                .from('reviews')
                .delete()
                .eq('id', reviewId)
                .eq('user_id', user.id) // Security check

            if (error) throw error

            setReviews(reviews.filter(r => r.id !== reviewId))
        } catch (error) {
            console.error('Error deleting review:', error)
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#1a1442] via-[#2d1b69] to-[#4a5fd9] relative overflow-hidden">
            {/* Animated Background Orbs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    className="absolute top-1/4 -left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[100px]"
                    animate={{
                        scale: [1, 1.2, 1],
                        x: [0, 50, 0],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
            </div>

            <PageHeader
                title={t('review.title', language)}
                accentText={t('review.title', language).split(' ')[1] || 'Reviews'}
                description={t('review.description', language)}
            />

            <section className="pb-24 px-6 container mx-auto relative z-10">
                <div className="max-w-4xl mx-auto">

                    {/* Review Submission Form */}
                    {!loading && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mb-16"
                        >
                            {user ? (
                                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20">
                                    <div className="flex items-center gap-3 mb-6">
                                        <MessageCircle className="text-purple-400" size={28} />
                                        <h2 className="text-2xl font-bold text-white">{t('review.leaveReview', language)}</h2>
                                    </div>

                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        {/* Star Rating */}
                                        <div>
                                            <label className="block text-sm font-medium mb-3 text-white">
                                                {t('review.yourRating', language)}
                                            </label>
                                            <div className="flex gap-2">
                                                {[1, 2, 3, 4, 5].map((star) => (
                                                    <button
                                                        key={star}
                                                        type="button"
                                                        onClick={() => setRating(star)}
                                                        onMouseEnter={() => setHoverRating(star)}
                                                        onMouseLeave={() => setHoverRating(0)}
                                                        className="transition-transform hover:scale-110"
                                                    >
                                                        <Star
                                                            size={40}
                                                            className={`${star <= (hoverRating || rating)
                                                                ? 'fill-yellow-400 text-yellow-400'
                                                                : 'text-white/30'
                                                                } transition-colors`}
                                                        />
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Comment */}
                                        <div>
                                            <label htmlFor="comment" className="block text-sm font-medium mb-2 text-white">
                                                {t('review.yourReview', language)}
                                            </label>
                                            <textarea
                                                id="comment"
                                                value={comment}
                                                onChange={(e) => setComment(e.target.value)}
                                                required
                                                rows={4}
                                                placeholder={t('review.placeholder', language)}
                                                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-purple-400 focus:ring-2 focus:ring-purple-400/50 outline-none transition-all text-white placeholder-white/40"
                                            />
                                        </div>

                                        {/* Submit Button */}
                                        <button
                                            type="submit"
                                            disabled={submitting || rating === 0 || comment.trim() === ''}
                                            className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold hover:from-purple-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                                        >
                                            {submitting ? (
                                                <>
                                                    <Loader2 className="animate-spin" size={20} />
                                                    {t('review.submitting', language)}
                                                </>
                                            ) : (
                                                <>
                                                    <Send size={20} />
                                                    {t('review.submitReview', language)}
                                                </>
                                            )}
                                        </button>
                                    </form>

                                    {/* Success Message */}
                                    <AnimatePresence>
                                        {showSuccess && (
                                            <motion.div
                                                initial={{ opacity: 0, y: -10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                className="mt-4 p-4 rounded-lg bg-green-500/20 border border-green-500/50 flex items-center gap-3"
                                            >
                                                <CheckCircle className="text-green-400" size={24} />
                                                <span className="text-green-200 font-semibold">{t('review.successMessage', language)}</span>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ) : (
                                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20 text-center">
                                    <MessageCircle className="w-16 h-16 mx-auto mb-4 text-purple-400" />
                                    <h3 className="text-2xl font-bold text-white mb-3">{t('review.signInPrompt', language)}</h3>
                                    <p className="text-white/70 mb-6">
                                        {t('review.signInMessage', language)}
                                    </p>
                                    <div className="flex gap-4 justify-center">
                                        <Link
                                            href="/login"
                                            className="px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold transition-all border border-white/20"
                                        >
                                            {t('nav.login', language)}
                                        </Link>
                                        <Link
                                            href="/register"
                                            className="px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg"
                                        >
                                            {t('review.createAccount', language)}
                                        </Link>
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    )}

                    {/* Reviews List */}
                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold text-white mb-8">
                            {t('review.customerSay', language)}
                        </h2>

                        {fetching ? (
                            <div className="flex justify-center py-12">
                                <Loader2 className="animate-spin text-white/50" size={32} />
                            </div>
                        ) : reviews.length === 0 ? (
                            <div className="text-center py-10 text-white/50">
                                {t('messages.noConversations', language)?.replace('conversations', 'reviews') || 'No reviews yet.'}
                            </div>
                        ) : (
                            reviews.map((review, index) => (
                                <motion.div
                                    key={review.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="bg-white/10 backdrop-blur-lg rounded-xl p-6 shadow-xl border border-white/20 hover:bg-white/15 transition-all group relative"
                                >
                                    {/* Delete button (only for author) */}
                                    {user && user.id === review.user_id && (
                                        <button
                                            onClick={() => handleDelete(review.id)}
                                            className="absolute top-4 right-4 p-2 text-white/30 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                                            title="Delete Message"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    )}

                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h3 className="text-xl font-bold text-white">{review.user_name}</h3>
                                            <p className="text-white/60 text-sm">
                                                {new Date(review.created_at).toLocaleDateString()}
                                            </p>
                                        </div>
                                        <div className="flex gap-1">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <Star
                                                    key={star}
                                                    size={20}
                                                    className={`${star <= review.rating
                                                        ? 'fill-yellow-400 text-yellow-400'
                                                        : 'text-white/30'
                                                        }`}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                    <p className="text-white/80 leading-relaxed">{review.comment}</p>
                                </motion.div>
                            ))
                        )}
                    </div>
                </div>
            </section>
        </div>
    )
}
