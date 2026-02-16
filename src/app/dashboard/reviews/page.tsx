'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/utils/supabase/client'
import { useAuth } from '@/components/AuthProvider'
import { Loader2, Trash2, Star, MessageSquare } from 'lucide-react'
import { useLanguage } from '@/components/LanguageProvider'
import { t } from '@/lib/translations'

interface Review {
    id: string
    user_id: string
    user_name: string
    rating: number
    comment: string
    created_at: string
}

export default function DashboardReviewsPage() {
    const { user } = useAuth()
    const { language } = useLanguage()
    const [reviews, setReviews] = useState<Review[]>([])
    const [loading, setLoading] = useState(true)
    const supabase = createClient()

    useEffect(() => {
        if (user) {
            fetchReviews()
        }
    }, [user])

    const fetchReviews = async () => {
        try {
            const { data, error } = await supabase
                .from('reviews')
                .select('*')
                .eq('user_id', user!.id)
                .order('created_at', { ascending: false })

            if (error) throw error
            if (data) setReviews(data)
        } catch (error) {
            console.error('Error fetching reviews:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this review?')) return

        try {
            const { error } = await supabase
                .from('reviews')
                .delete()
                .eq('id', id)
                .eq('user_id', user!.id)

            if (error) throw error

            setReviews(reviews.filter(r => r.id !== id))
        } catch (error) {
            console.error('Error deleting review:', error)
            alert('Error deleting review')
        }
    }

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <Loader2 className="animate-spin text-blue-600" size={32} />
            </div>
        )
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">
                    {t('nav.review', language) || 'Reviews'}
                </h1>
                <p className="text-gray-500">Manage the reviews you have posted.</p>
            </div>

            {reviews.length === 0 ? (
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
                    <MessageSquare className="mx-auto text-gray-300 mb-4" size={48} />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No reviews yet</h3>
                    <p className="text-gray-500">You haven't posted any reviews yet.</p>
                </div>
            ) : (
                <div className="grid gap-6">
                    {reviews.map((review) => (
                        <div
                            key={review.id}
                            className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col md:flex-row justify-between gap-4"
                        >
                            <div className="space-y-3">
                                <div className="flex items-center gap-2">
                                    <div className="flex gap-1">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <Star
                                                key={star}
                                                size={18}
                                                className={`${star <= review.rating
                                                    ? 'fill-yellow-400 text-yellow-400'
                                                    : 'text-gray-300'
                                                    }`}
                                            />
                                        ))}
                                    </div>
                                    <span className="text-gray-400 text-sm border-l border-gray-200 pl-2 ml-2">
                                        {new Date(review.created_at).toLocaleDateString()}
                                    </span>
                                </div>

                                <p className="text-gray-700 leading-relaxed">
                                    {review.comment}
                                </p>
                            </div>

                            <div className="flex items-start">
                                <button
                                    onClick={() => handleDelete(review.id)}
                                    className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors text-sm font-medium"
                                >
                                    <Trash2 size={18} />
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
