'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/components/AuthProvider'
import { useLanguage } from '@/components/LanguageProvider'
import { t } from '@/lib/translations'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Send, MessageCircle, CheckCircle, Loader2, Trash2, ArrowRight } from 'lucide-react'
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

function StarRating({ rating, hoverRating, onRate, onHover, onLeave, size = 32 }: {
    rating: number, hoverRating?: number, onRate?: (n: number) => void,
    onHover?: (n: number) => void, onLeave?: () => void, size?: number
}) {
    return (
        <div className="flex gap-1.5">
            {[1, 2, 3, 4, 5].map(star => {
                const filled = star <= (hoverRating ?? rating)
                return onRate ? (
                    <button key={star} type="button"
                        onClick={() => onRate(star)}
                        onMouseEnter={() => onHover?.(star)}
                        onMouseLeave={() => onLeave?.()}
                        style={{ transition: 'transform 120ms' }}
                        onMouseDown={e => (e.currentTarget.style.transform = 'scale(0.9)')}
                        onMouseUp={e => (e.currentTarget.style.transform = 'scale(1)')}
                    >
                        <Star size={size} strokeWidth={1.5}
                            style={{ color: filled ? '#f59e0b' : '#d0d0cc', fill: filled ? '#f59e0b' : 'transparent', transition: 'color 120ms, fill 120ms' }}
                        />
                    </button>
                ) : (
                    <Star key={star} size={size} strokeWidth={1.5}
                        style={{ color: filled ? '#f59e0b' : '#e8e8e4', fill: filled ? '#f59e0b' : 'transparent' }}
                    />
                )
            })}
        </div>
    )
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

    useEffect(() => { fetchReviews() }, [])

    const fetchReviews = async () => {
        try {
            const { data, error } = await supabase.from('reviews').select('*').order('created_at', { ascending: false })
            if (error) throw error
            if (data) setReviews(data)
        } catch (e) { console.error(e) } finally { setFetching(false) }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!user || rating === 0 || !comment.trim()) return
        setSubmitting(true)
        try {
            const userName = user.user_metadata?.full_name || user.email?.split('@')[0] || 'Anonymous'
            const { data, error } = await supabase.from('reviews').insert({
                user_id: user.id, user_name: userName, rating, comment: comment.trim()
            }).select().single()
            if (error) throw error
            if (data) {
                setReviews([data, ...reviews])
                setRating(0); setComment(''); setShowSuccess(true)
                setTimeout(() => setShowSuccess(false), 3000)
            }
        } catch (e) {
            console.error(e)
            alert(t('review.errorSending', language) || 'Error sending review')
        } finally { setSubmitting(false) }
    }

    const handleDelete = async (reviewId: string) => {
        if (!user) return
        if (!confirm('Delete this review?')) return
        try {
            const { error } = await supabase.from('reviews').delete().eq('id', reviewId).eq('user_id', user.id)
            if (error) throw error
            setReviews(reviews.filter(r => r.id !== reviewId))
        } catch (e) { console.error(e) }
    }

    // Rating label helper
    const ratingLabels = ['', '★ Poor', '★★ Fair', '★★★ Good', '★★★★ Very Good', '★★★★★ Excellent']
    const activeRating = hoverRating || rating

    const inputStyle: React.CSSProperties = {
        width: '100%', padding: '0.75rem 1rem', fontSize: '0.9375rem',
        color: '#0f0f0e', backgroundColor: '#fafaf8',
        border: '1px solid #e8e8e4', borderRadius: '6px', outline: 'none',
        transition: 'border-color 200ms', resize: 'none',
    }

    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#fafaf8' }}>
            <PageHeader
                title={t('review.title', language)}
                accentText={t('review.title', language).split(' ')[1] || 'Reviews'}
                description={t('review.description', language)}
            />

            <section className="py-20 px-6">
                <div className="container mx-auto" style={{ maxWidth: '900px' }}>

                    {/* ── Submission form ── */}
                    {!loading && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4 }}
                            className="mb-16"
                        >
                            {user ? (
                                <div
                                    style={{
                                        backgroundColor: '#ffffff',
                                        border: '1px solid #e8e8e4',
                                        borderRadius: '6px',
                                        padding: '2.5rem',
                                    }}
                                >
                                    <div className="flex items-center gap-3 mb-6">
                                        <MessageCircle size={20} strokeWidth={1.5} style={{ color: '#0050e6' }} />
                                        <h2 style={{ fontSize: '1.125rem', fontWeight: 700, color: '#0f0f0e' }}>
                                            {t('review.leaveReview', language)}
                                        </h2>
                                    </div>

                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        {/* Star rating */}
                                        <div>
                                            <div className="label mb-3">{t('review.yourRating', language)}</div>
                                            <div className="flex items-center gap-4">
                                                <StarRating
                                                    rating={rating} hoverRating={hoverRating}
                                                    onRate={setRating} onHover={setHoverRating} onLeave={() => setHoverRating(0)}
                                                    size={30}
                                                />
                                                {activeRating > 0 && (
                                                    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#6b6b68', letterSpacing: '0.05em' }}>
                                                        {ratingLabels[activeRating]}
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        {/* Comment */}
                                        <div>
                                            <label htmlFor="comment" className="label" style={{ display: 'block', marginBottom: '0.5rem' }}>
                                                {t('review.yourReview', language)}
                                            </label>
                                            <textarea
                                                id="comment" value={comment}
                                                onChange={e => setComment(e.target.value)}
                                                required rows={4}
                                                placeholder={t('review.placeholder', language)}
                                                style={inputStyle}
                                                onFocus={e => (e.currentTarget.style.borderColor = '#0050e6')}
                                                onBlur={e => (e.currentTarget.style.borderColor = '#e8e8e4')}
                                            />
                                        </div>

                                        {/* Success banner */}
                                        <AnimatePresence>
                                            {showSuccess && (
                                                <motion.div
                                                    initial={{ opacity: 0, height: 0 }}
                                                    animate={{ opacity: 1, height: 'auto' }}
                                                    exit={{ opacity: 0, height: 0 }}
                                                    className="flex items-center gap-3 py-3 px-4"
                                                    style={{
                                                        backgroundColor: '#f0fff4',
                                                        border: '1px solid #bbf7d0',
                                                        borderRadius: '4px',
                                                        overflow: 'hidden',
                                                    }}
                                                >
                                                    <CheckCircle size={16} style={{ color: '#1a8a5a', flexShrink: 0 }} />
                                                    <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#1a8a5a' }}>
                                                        {t('review.successMessage', language)}
                                                    </span>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>

                                        {/* Submit */}
                                        <button
                                            type="submit"
                                            disabled={submitting || rating === 0 || !comment.trim()}
                                            className="group btn btn-primary w-full justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
                                            style={{ height: 52 }}
                                        >
                                            {submitting
                                                ? <><Loader2 size={16} className="animate-spin" /> {t('review.submitting', language)}</>
                                                : <><Send size={16} /> {t('review.submitReview', language)}</>
                                            }
                                        </button>
                                    </form>
                                </div>
                            ) : (
                                /* Not logged in */
                                <div
                                    className="text-center py-14 px-8"
                                    style={{
                                        backgroundColor: '#ffffff',
                                        border: '1px solid #e8e8e4',
                                        borderRadius: '6px',
                                    }}
                                >
                                    <div
                                        className="w-14 h-14 flex items-center justify-center mx-auto mb-5"
                                        style={{ backgroundColor: '#f0f4ff', borderRadius: '4px', border: '1px solid #e0e9ff' }}
                                    >
                                        <MessageCircle size={22} strokeWidth={1.5} style={{ color: '#0050e6' }} />
                                    </div>
                                    <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: '#0f0f0e', marginBottom: '0.5rem' }}>
                                        {t('review.signInPrompt', language)}
                                    </h3>
                                    <p style={{ color: '#6b6b68', marginBottom: '1.75rem', fontSize: '0.875rem', lineHeight: 1.6 }}>
                                        {t('review.signInMessage', language)}
                                    </p>
                                    <div className="flex gap-3 justify-center">
                                        <Link href="/login" className="btn btn-outline px-6" style={{ height: 44 }}>
                                            {t('nav.login', language)}
                                        </Link>
                                        <Link href="/register" className="group btn btn-primary inline-flex items-center gap-2 px-6" style={{ height: 44 }}>
                                            {t('review.createAccount', language)}
                                            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
                                        </Link>
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    )}

                    {/* ── Reviews list ── */}
                    <div>
                        <div className="flex items-center justify-between mb-8">
                            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.01em', color: '#0f0f0e' }}>
                                {t('review.customerSay', language)}
                            </h2>
                            {!fetching && reviews.length > 0 && (
                                <span className="label">{reviews.length} {t('review.title', language).toLowerCase()}</span>
                            )}
                        </div>

                        {fetching ? (
                            <div className="flex justify-center py-16">
                                <Loader2 size={20} className="animate-spin" style={{ color: '#6b6b68' }} />
                            </div>
                        ) : reviews.length === 0 ? (
                            <div className="text-center py-14"
                                style={{ backgroundColor: '#ffffff', border: '1px solid #e8e8e4', borderRadius: '6px' }}>
                                <p style={{ color: '#6b6b68', fontSize: '0.875rem' }}>
                                    {t('messages.noConversations', language)?.replace('conversations', 'reviews') || 'No reviews yet — be the first!'}
                                </p>
                            </div>
                        ) : (
                            <div style={{ border: '1px solid #e8e8e4', borderRadius: '6px', overflow: 'hidden' }}>
                                {reviews.map((review, i) => (
                                    <motion.div
                                        key={review.id}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: i * 0.05 }}
                                        className="group relative"
                                        style={{
                                            backgroundColor: i % 2 === 0 ? '#ffffff' : '#fafaf8',
                                            borderBottom: i < reviews.length - 1 ? '1px solid #e8e8e4' : 'none',
                                            padding: '1.5rem 2rem',
                                            transition: 'background-color 200ms',
                                        }}
                                        onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#f4f4f2')}
                                        onMouseLeave={e => (e.currentTarget.style.backgroundColor = i % 2 === 0 ? '#ffffff' : '#fafaf8')}
                                    >
                                        {/* Delete button */}
                                        {user && user.id === review.user_id && (
                                            <button
                                                onClick={() => handleDelete(review.id)}
                                                className="absolute top-4 right-4 p-1.5 opacity-0 group-hover:opacity-100 transition-all"
                                                style={{ color: '#6b6b68', borderRadius: '4px' }}
                                                onMouseEnter={e => { e.currentTarget.style.color = '#c53030'; e.currentTarget.style.backgroundColor = '#fff5f5' }}
                                                onMouseLeave={e => { e.currentTarget.style.color = '#6b6b68'; e.currentTarget.style.backgroundColor = 'transparent' }}
                                                title="Delete review"
                                            >
                                                <Trash2 size={14} />
                                            </button>
                                        )}

                                        <div className="flex items-start justify-between mb-3 gap-4">
                                            {/* Author + date */}
                                            <div>
                                                <h3 style={{ fontWeight: 700, color: '#0f0f0e', fontSize: '0.9375rem', marginBottom: '0.2rem' }}>
                                                    {review.user_name}
                                                </h3>
                                                <p style={{ fontSize: '0.6875rem', color: '#6b6b68', fontWeight: 500 }}>
                                                    {new Date(review.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                                                </p>
                                            </div>
                                            {/* Stars (right-aligned) */}
                                            <StarRating rating={review.rating} size={16} />
                                        </div>

                                        <p style={{ fontSize: '0.875rem', color: '#6b6b68', lineHeight: 1.7, margin: 0 }}>
                                            {review.comment}
                                        </p>
                                    </motion.div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </div>
    )
}
