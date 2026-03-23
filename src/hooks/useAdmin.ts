import { useState, useEffect } from 'react'
import { createClient } from '@/utils/supabase/client'
import { useAuth } from '@/components/AuthProvider'

export function useAdmin() {
    const { user } = useAuth()
    const [isAdmin, setIsAdmin] = useState(false)
    const [loading, setLoading] = useState(true)
    const supabase = createClient()

    useEffect(() => {
        async function getProfile() {
            if (!user) {
                setIsAdmin(false)
                setLoading(false)
                return
            }

            try {
                const { data, error } = await supabase
                    .from('profiles')
                    .select('role')
                    .eq('id', user.id)
                    .single()

                if ((data && data.role === 'admin') || user.email === 'office@eumarco.com') {
                    setIsAdmin(true)
                } else {
                    setIsAdmin(false)
                }
            } catch (error) {
                console.error('Error fetching profile for admin check:', error)
                setIsAdmin(false)
            } finally {
                setLoading(false)
            }
        }

        getProfile()
    }, [user])

    return { isAdmin, loading }
}
