'use client'

import { useEffect, useState, useRef, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { createClient } from '@/utils/supabase/client'
import { useAuth } from '@/components/AuthProvider'
import { Send, User as UserIcon, Building2, Loader2, Search, MessageSquare } from 'lucide-react'
import { t } from '@/lib/translations'
import { useLanguage } from '@/components/LanguageProvider'
import { ChatSkeleton } from '@/components/ui/Skeleton'

const supabase = createClient()

interface Conversation {
    id: string;
    listing_id: string;
    buyer_id: string;
    seller_id: string;
    created_at: string;
    listing: {
        title: any;
        image_url: string;
    };
    participants: {
        id: string;
        full_name: string;
        email: string;
    }[];
}

interface Message {
    id: string;
    conversation_id: string;
    sender_id: string;
    content: string;
    created_at: string;
    is_read: boolean;
}

function MessagesContent() {
    const { user } = useAuth()
    const { language } = useLanguage()
    const searchParams = useSearchParams()
    const initialConvId = searchParams.get('id')

    const [conversations, setConversations] = useState<any[]>([])
    const [selectedConv, setSelectedConv] = useState<any | null>(null)
    const [messages, setMessages] = useState<Message[]>([])
    const [newMessage, setNewMessage] = useState('')
    const [loading, setLoading] = useState(true)
    const [sending, setSending] = useState(false)
    const messagesContainerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (user) {
            fetchConversations()
        }
    }, [user])

    useEffect(() => {
        if (selectedConv) {
            fetchMessages(selectedConv.id)
            subscribeToMessages(selectedConv.id)
        }
    }, [selectedConv])

    useEffect(() => {
        scrollToBottom()
    }, [messages])

    // Auto-select first conversation if none selected and list is available
    useEffect(() => {
        if (!selectedConv && conversations.length > 0 && !loading) {
            setSelectedConv(conversations[0])
        }
    }, [conversations, selectedConv, loading])

    const scrollToBottom = () => {
        if (messagesContainerRef.current) {
            const { scrollHeight, clientHeight } = messagesContainerRef.current
            messagesContainerRef.current.scrollTo({
                top: scrollHeight - clientHeight,
                behavior: 'smooth'
            })
        }
    }

    const fetchConversations = async () => {
        setLoading(true)
        try {
            // Fetch conversations where user is buyer OR seller
            const { data, error } = await supabase
                .from('conversations')
                .select(`
                    *,
                    listing:listings(title, image_url),
                    buyer:profiles!buyer_id(full_name, email),
                    seller:profiles!seller_id(full_name, email)
                `)
                .or(`buyer_id.eq.${user?.id},seller_id.eq.${user?.id}`)
                .order('created_at', { ascending: false })

            if (error) throw error

            setConversations(data)

            // If we have an ID from params, select it
            if (initialConvId) {
                const found = data.find(c => c.id === initialConvId)
                if (found) {
                    setSelectedConv(found)
                } else if (data.length > 0) {
                    // Fallback: ID not found, select first
                    setSelectedConv(data[0])
                }
            } else if (data.length > 0) {
                // No ID provided, select first
                setSelectedConv(data[0])
            }
        } catch (err: any) {
            console.error('Error fetching conversations details:', {
                message: err.message,
                details: err.details,
                hint: err.hint,
                code: err.code,
                full: err
            })
        } finally {
            setLoading(false)
        }
    }

    const fetchMessages = async (convId: string) => {
        const { data, error } = await supabase
            .from('messages')
            .select('*')
            .eq('conversation_id', convId)
            .order('created_at', { ascending: true })

        if (error) {
            console.error('Error fetching messages:', error)
        } else {
            setMessages(data)
        }
    }

    const subscribeToMessages = (convId: string) => {
        console.log(`Subscribing to messages for conversation: ${convId}`)
        const channel = supabase
            .channel(`conv_${convId}`)
            .on('postgres_changes', {
                event: 'INSERT',
                schema: 'public',
                table: 'messages',
                filter: `conversation_id=eq.${convId}`
            }, (payload) => {
                console.log('Realtime message received:', payload.new)
                // Check if message already exists (to avoid duplicates with optimistic update)
                setMessages(prev => {
                    const exists = prev.find(m => m.id === (payload.new as Message).id)
                    if (exists) return prev
                    return [...prev, payload.new as Message]
                })
            })
            .subscribe((status) => {
                console.log(`Subscription status for ${convId}:`, status)
            })

        return () => {
            console.log(`Unsubscribing from ${convId}`)
            supabase.removeChannel(channel)
        }
    }

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!newMessage.trim() || !selectedConv || !user || sending) return

        const content = newMessage.trim()
        setNewMessage('') // Clear input immediately

        // Optimistic update
        const temporaryId = crypto.randomUUID()
        const optimisticMessage: Message = {
            id: temporaryId,
            conversation_id: selectedConv.id,
            sender_id: user.id,
            content: content,
            created_at: new Date().toISOString(),
            is_read: false
        }
        setMessages(prev => [...prev, optimisticMessage])

        setSending(true)
        try {
            const res = await fetch('/api/messages/send', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    conversation_id: selectedConv.id,
                    content: content
                })
            })

            const result = await res.json()

            if (!res.ok) {
                // Remove optimistic message on error
                setMessages(prev => prev.filter(m => m.id !== temporaryId))
                throw new Error(result.error || 'Failed to send message')
            }

            // Replace optimistic message with real message from DB (to get real ID/timestamp)
            setMessages(prev => prev.map(m => m.id === temporaryId ? result.message : m))

        } catch (err: any) {
            console.error('Error sending message:', err)
            alert(`${t('messages.errorSending', language)}: ${err.message || 'Eroare necunoscută'}`)
        } finally {
            setSending(false)
        }
    }

    if (loading && !selectedConv) {
        return (
            <main className="min-h-screen pt-32 px-6 max-w-7xl mx-auto">
                <ChatSkeleton />
            </main>
        )
    }

    return (
        <main className="min-h-screen pt-32 px-6 max-w-7xl mx-auto bg-transparent">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden flex h-[calc(100vh-200px)] min-h-[500px]">
                {/* Sidebar */}
                <div className="w-80 border-r border-gray-100 flex flex-col bg-gray-50/30">
                    <div className="p-4 border-b border-gray-100 bg-white">
                        <h2 className="font-bold text-gray-900 text-lg">{t('messages.title', language)}</h2>
                        <div className="mt-2 relative">
                            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                placeholder={t('messages.search', language)}
                                className="w-full pl-9 pr-4 py-2 bg-gray-100 border-none rounded-lg text-sm text-gray-900 focus:ring-2 focus:ring-blue-500/20 outline-none"
                            />
                        </div>
                    </div>
                    <div className="flex-1 overflow-y-auto">
                        {conversations.length > 0 ? (
                            conversations.map((conv) => {
                                const isSelected = selectedConv?.id === conv.id
                                const otherParticipant = user?.id === conv.buyer_id ? conv.seller : conv.buyer
                                const listingTitle = typeof conv.listing.title === 'string' ? conv.listing.title : (conv.listing.title[language] || conv.listing.title['en'])

                                return (
                                    <button
                                        key={conv.id}
                                        onClick={() => setSelectedConv(conv)}
                                        className={`w-full p-4 flex gap-3 text-left transition-colors border-b border-gray-100/50 ${isSelected ? 'bg-white border-l-4 border-l-blue-600 shadow-sm' : 'hover:bg-gray-100/50'}`}
                                    >
                                        <div className="w-12 h-12 rounded-lg bg-gray-200 bg-cover bg-center flex-shrink-0" style={{ backgroundImage: `url(${conv.listing.image_url || 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=200'})` }}></div>
                                        <div className="flex-1 min-w-0">
                                            <div className="font-bold text-gray-900 truncate text-sm">{listingTitle}</div>
                                            <div className="text-xs text-blue-600 font-medium truncate mb-1">{otherParticipant?.full_name || t('messages.user', language)}</div>
                                            <div className="text-[10px] text-gray-400 uppercase tracking-wider">{new Date(conv.created_at).toLocaleDateString()}</div>
                                        </div>
                                    </button>
                                )
                            })
                        ) : (
                            <div className="p-8 text-center text-gray-400 text-sm">
                                {t('messages.noConversations', language)}
                            </div>
                        )}
                    </div>
                </div>

                {/* Chat Area */}
                {selectedConv ? (
                    <div className="flex-1 flex flex-col bg-white">
                        {/* Chat Header */}
                        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                                    <Building2 size={20} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 leading-tight">
                                        {typeof selectedConv.listing.title === 'string' ? selectedConv.listing.title : (selectedConv.listing.title[language] || selectedConv.listing.title['en'])}
                                    </h3>
                                    <p className="text-xs text-gray-500">
                                        {t('messages.chatWith', language)} <span className="text-blue-600 font-bold">{(user?.id === selectedConv.buyer_id ? selectedConv.seller : selectedConv.buyer)?.full_name || t('messages.user', language)}</span>
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Messages List */}
                        <div
                            ref={messagesContainerRef}
                            className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/20 scroll-smooth"
                        >
                            {messages.map((msg) => {
                                const isMe = msg.sender_id === user?.id
                                return (
                                    <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                                        <div className={`max-w-[70%] p-3 rounded-2xl text-sm ${isMe ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-white text-gray-800 border border-gray-100 shadow-sm rounded-tl-none'}`}>
                                            {msg.content}
                                            <div className={`text-[10px] mt-1 ${isMe ? 'text-blue-100' : 'text-gray-400'}`}>
                                                {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>

                        {/* Input Area */}
                        <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-100 flex gap-2">
                            <input
                                type="text"
                                value={newMessage}
                                onChange={(e) => setNewMessage(e.target.value)}
                                placeholder={t('messages.placeholder', language)}
                                className="flex-1 px-4 py-3 rounded-xl bg-gray-100 border-none outline-none focus:ring-2 focus:ring-blue-500/20 text-sm text-gray-900"
                            />
                            <button
                                type="submit"
                                disabled={!newMessage.trim() || sending}
                                className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl transition-all shadow-lg shadow-blue-600/20 disabled:opacity-50"
                            >
                                <Send size={20} />
                            </button>
                        </form>
                    </div>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                        <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center text-gray-300 mb-4">
                            <MessageSquare size={40} />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900">{t('messages.selectConversation', language)}</h3>
                        <p className="text-sm text-gray-500 max-w-xs">
                            {t('messages.selectInstructions', language)}
                        </p>
                    </div>
                )}
            </div>
        </main>
    )
}

export default function MessagesPage() {
    return (
        <Suspense fallback={
            <main className="min-h-screen pt-32 px-6 max-w-7xl mx-auto bg-transparent">
                <ChatSkeleton />
            </main>
        }>
            <MessagesContent />
        </Suspense>
    )
}
