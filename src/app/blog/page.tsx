'use client'

import PageHeader from '@/components/layout/PageHeader'
import { useEffect } from 'react'

export default function BlogPage() {
    useEffect(() => {
        const s = document.createElement('script');
        const p = new URLSearchParams(window.location.search);
        let u = 'https://app.trysoro.com/api/embed/20248aae-8162-46ba-afaa-9d028ca605b9';
        if (p.get('post')) u += '?post=' + encodeURIComponent(p.get('post') || '');
        s.src = u;
        s.async = true;
        
        const container = document.getElementById('soro-blog');
        if (container && !document.querySelector(`script[src^="https://app.trysoro.com/api/embed/20248aae-8162-46ba-afaa-9d028ca605b9"]`)) {
            container.appendChild(s);
        }
    }, []);

    return (
        <div className="min-h-screen bg-navy-950">
            <PageHeader
                title="News & Updates"
                accentText="Blog"
                description="What's new at EUMARCO? Updates, changes and important information – short & clear."
            />

            <section className="pb-24 px-6 container mx-auto">
                <div className="bg-white rounded-2xl shadow-sm min-h-[500px] p-4 lg:p-8 relative z-20 -mt-8">
                    <div id="soro-blog"></div>
                </div>
            </section>
        </div>
    )
}
