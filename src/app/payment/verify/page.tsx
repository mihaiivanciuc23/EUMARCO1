'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'

const VERIFY_KEY = 'eumarco-ads-2026'

function VerifyContent() {
    const searchParams = useSearchParams()
    const key = searchParams.get('key')
    const [status, setStatus] = useState<'checking' | 'fired' | 'unauthorized'>('checking')

    useEffect(() => {
        if (key !== VERIFY_KEY) {
            setStatus('unauthorized')
            return
        }

        const tryFire = () => {
            if (typeof window !== 'undefined' && typeof (window as any).gtag === 'function') {
                ;(window as any).gtag('event', 'conversion', {
                    send_to: 'AW-18107234724/AEYKCPXAm6AcEKTzmbpD',
                    value: 0,
                    currency: 'EUR',
                    transaction_id: 'verify-' + Date.now(),
                })
                setStatus('fired')
            } else {
                // gtag not ready yet — retry once after a short delay
                setTimeout(() => {
                    if (typeof (window as any).gtag === 'function') {
                        ;(window as any).gtag('event', 'conversion', {
                            send_to: 'AW-18107234724/AEYKCPXAm6AcEKTzmbpD',
                            value: 0,
                            currency: 'EUR',
                            transaction_id: 'verify-' + Date.now(),
                        })
                        setStatus('fired')
                    }
                }, 1500)
            }
        }

        tryFire()
    }, [key])

    if (status === 'unauthorized') {
        return (
            <div style={{ fontFamily: 'monospace', padding: 40 }}>
                <h2>401 — Unauthorized</h2>
                <p>Aceasta pagina necesita cheia corecta.</p>
            </div>
        )
    }

    if (status === 'checking') {
        return (
            <div style={{ fontFamily: 'monospace', padding: 40 }}>
                <p>Se incarca tag-ul...</p>
            </div>
        )
    }

    return (
        <div style={{ fontFamily: 'monospace', padding: 40, maxWidth: 600 }}>
            <h2 style={{ color: '#16a34a' }}>✅ Conversion tag fired</h2>
            <p>Evenimentul <strong>AW-18107234724/AEYKCPXAm6AcEKTzmbpD</strong> a fost trimis catre Google Ads cu valoare 0.</p>
            <hr style={{ margin: '24px 0' }} />
            <p><strong>Urmatorii pasi:</strong></p>
            <ol style={{ lineHeight: 2 }}>
                <li>Deschide extensia <strong>Google Tag Assistant</strong> in Chrome</li>
                <li>Confirma ca tag-ul <code>AW-18107234724</code> apare ca activ</li>
                <li>In Google Ads → Conversii → Kauf → tag-ul va fi marcat ca verificat in maxim 24h</li>
            </ol>
            <p style={{ marginTop: 24, color: '#6b7280', fontSize: 13 }}>
                Aceasta pagina este doar pentru verificarea tag-ului. Conversia are valoare 0 si nu afecteaza rapoartele reale.
            </p>
        </div>
    )
}

export default function VerifyPage() {
    return (
        <Suspense fallback={<div style={{ padding: 40, fontFamily: 'monospace' }}>Se incarca...</div>}>
            <VerifyContent />
        </Suspense>
    )
}
