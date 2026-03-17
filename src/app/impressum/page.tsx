'use client'

import PageHeader from '@/components/layout/PageHeader'
import { useLanguage } from '@/components/LanguageProvider'
import { t } from '@/lib/translations'
import { motion } from 'framer-motion'

export default function ImpressumPage() {
    const { language } = useLanguage()

    return (
        <main className="min-h-screen pt-20" style={{ backgroundColor: '#fafaf8' }}>
            <PageHeader 
                title={t('impressum', language)}
                accentText="EU MARCO"
                description="Legal Information & Company Details"
            />

            <section className="py-20 px-6">
                <div className="max-w-4xl mx-auto">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white border border-[#e8e8e4] rounded-lg p-10 md:p-16 shadow-[0_32px_80px_rgba(0,0,0,0.04)]"
                    >
                        <div className="prose prose-slate max-w-none">
                            <h2 className="text-2xl font-bold mb-6 text-[#0f0f0e]">Informationen gemäß § 5 TMG</h2>
                            <div className="space-y-8 text-[#6b6b68]">
                                <div>
                                    <h3 className="text-sm font-bold uppercase tracking-wider text-[#0f0f0e] mb-2">Company Name</h3>
                                    <p className="text-lg font-medium text-[#0f0f0e]">EUMARCO PLATFORM SRL</p>
                                </div>

                                <div>
                                    <h3 className="text-sm font-bold uppercase tracking-wider text-[#0f0f0e] mb-2">Address</h3>
                                    <p>Strada Exemplu Nr. 123</p>
                                    <p>Bucharest, Romania</p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div>
                                        <h3 className="text-sm font-bold uppercase tracking-wider text-[#0f0f0e] mb-2">Contact</h3>
                                        <p>Email: contact@eumarco.com</p>
                                        <p>Phone: +40 000 000 000</p>
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-bold uppercase tracking-wider text-[#0f0f0e] mb-2">Represented by</h3>
                                        <p>Mihai Ivanciuc</p>
                                    </div>
                                </div>

                                <hr className="border-[#e8e8e4]" />

                                <div>
                                    <h3 className="text-sm font-bold uppercase tracking-wider text-[#0f0f0e] mb-2">Register Entry</h3>
                                    <p>Registry Court: Bucharest</p>
                                    <p>Registration Number: J00/0000/2024</p>
                                </div>

                                <div>
                                    <h3 className="text-sm font-bold uppercase tracking-wider text-[#0f0f0e] mb-2">VAT ID</h3>
                                    <p>VAT identification number according to § 27 a of the Value Added Tax Act: RO00000000</p>
                                </div>

                                <div>
                                    <h3 className="text-sm font-bold uppercase tracking-wider text-[#0f0f0e] mb-2">Dispute Resolution</h3>
                                    <p>The European Commission provides a platform for online dispute resolution (OS): <a href="https://ec.europa.eu/consumers/odr" className="text-[#0050e6] underline">https://ec.europa.eu/consumers/odr</a>.</p>
                                    <p className="mt-2">We are not willing or obliged to participate in dispute resolution proceedings before a consumer arbitration board.</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>
        </main>
    )
}
