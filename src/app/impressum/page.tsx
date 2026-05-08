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
                title={t('impressum', language) || 'Impressum'}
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
                            {/* GERMAN SECTION */}
                            <h2 className="text-3xl font-bold mb-8 text-[#0f0f0e] border-b pb-4">Impressum</h2>
                            
                            <div className="space-y-10 text-[#6b6b68]">
                                <section>
                                    <h3 className="text-xl font-bold text-[#0f0f0e] mb-4">Angaben gemäß §5 TMG</h3>
                                    <div className="space-y-1">
                                        <p className="text-lg font-bold text-[#0f0f0e]">EUMARCO SRL</p>
                                        <p>Pavel Roșca Str. Nr. 4, Ap. 28</p>
                                        <p>400118 Cluj-Napoca</p>
                                        <p>Rumänien</p>
                                    </div>
                                    <div className="mt-4 space-y-1">
                                        <p>Handelsregister: J2025079633001</p>
                                        <p>Registergericht: Handelsregister Cluj, Rumänien</p>
                                    </div>
                                    <div className="mt-4">
                                        <p className="font-bold text-[#0f0f0e]">Vertreten durch:</p>
                                        <p>Andrei Muntean</p>
                                    </div>
                                </section>

                                <hr className="border-[#e8e8e4]" />

                                <section>
                                    <h3 className="text-xl font-bold text-[#0f0f0e] mb-4">Kontakt</h3>
                                    <div className="space-y-1">
                                        <p><span className="font-bold text-[#0f0f0e]">E-Mail:</span> office@eumarco.com</p>
                                        <p><span className="font-bold text-[#0f0f0e]">Website:</span> <a href="https://www.eumarco.com" className="text-[#0050e6] hover:underline">www.eumarco.com</a></p>
                                        <p><span className="font-bold text-[#0f0f0e]">Tel:</span> +49 176 56169534</p>
                                    </div>
                                </section>

                                <hr className="border-[#e8e8e4]" />

                                <section>
                                    <h3 className="text-xl font-bold text-[#0f0f0e] mb-4">Verantwortlich für den Inhalt gemäß §18 Abs. 2 MStV</h3>
                                    <div className="space-y-1">
                                        <p className="font-bold text-[#0f0f0e]">Andrei Muntean</p>
                                        <p>Pavel Roșca Str. Nr. 4, Ap. 28</p>
                                        <p>400118 Cluj-Napoca</p>
                                        <p>Rumänien</p>
                                    </div>
                                </section>

                                <hr className="border-[#e8e8e4]" />

                                <section>
                                    <h3 className="text-xl font-bold text-[#0f0f0e] mb-4">Umsatzsteuer</h3>
                                    <p>Umsatzsteuer-Identifikationsnummer gemäß Art. 316 nicht vorhanden</p>
                                </section>

                                <hr className="border-[#e8e8e4]" />

                                <section>
                                    <h3 className="text-xl font-bold text-[#0f0f0e] mb-4">EU-Streitschlichtung</h3>
                                    <p>Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer" className="text-[#0050e6] underline">https://ec.europa.eu/consumers/odr/</a>.</p>
                                    <p className="mt-2">Wir sind nicht verpflichtet und nicht bereit, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
                                </section>

                                <hr className="border-[#e8e8e4]" />

                                <section>
                                    <h3 className="text-xl font-bold text-[#0f0f0e] mb-4">Haftung für Inhalte</h3>
                                    <p>Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen. Als Diensteanbieter sind wir gemäß den allgemeinen Gesetzen für eigene Inhalte auf diesen Seiten verantwortlich. Nach den gesetzlichen Vorschriften sind wir jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen.</p>
                                </section>

                                <hr className="border-[#e8e8e4]" />

                                <section>
                                    <h3 className="text-xl font-bold text-[#0f0f0e] mb-4">Haftung für Links</h3>
                                    <p>Unsere Website enthält Links zu externen Websites Dritter. Auf deren Inhalte haben wir keinen Einfluss. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen.</p>
                                </section>

                                <hr className="border-[#e8e8e4]" />

                                <section>
                                    <h3 className="text-xl font-bold text-[#0f0f0e] mb-4">Urheberrecht</h3>
                                    <p>Die durch die Seitenbetreiber erstellten Inhalte und Werke auf dieser Website unterliegen dem Urheberrecht. Die Vervielfältigung, Bearbeitung und Verbreitung außerhalb der Grenzen des Urheberrechts bedürfen der schriftlichen Zustimmung des jeweiligen Autors.</p>
                                </section>

                                <div className="py-20">
                                    <div className="h-px bg-[#e8e8e4] w-full mb-20"></div>
                                    <h2 className="text-3xl font-bold mb-8 text-[#0f0f0e] border-b pb-4 text-center">ROMANA</h2>
                                </div>

                                {/* ROMANIAN SECTION */}
                                <h2 className="text-3xl font-bold mb-8 text-[#0f0f0e] border-b pb-4">Impressum / Informații legale</h2>

                                <section>
                                    <h3 className="text-xl font-bold text-[#0f0f0e] mb-4">Informații conform §5 TMG (Germania)</h3>
                                    <div className="space-y-1">
                                        <p className="text-lg font-bold text-[#0f0f0e]">EUMARCO SRL</p>
                                        <p>Str. Pavel Roșca nr. 4, ap. 28</p>
                                        <p>400118 Cluj-Napoca</p>
                                        <p>România</p>
                                    </div>
                                    <div className="mt-4 space-y-1">
                                        <p>Număr de înregistrare la Registrul Comerțului: J2025079633001</p>
                                        <p>Registrul Comerțului: Cluj, România</p>
                                    </div>
                                    <div className="mt-4">
                                        <p className="font-bold text-[#0f0f0e]">Reprezentată de:</p>
                                        <p>Andrei Muntean</p>
                                    </div>
                                </section>

                                <hr className="border-[#e8e8e4]" />

                                <section>
                                    <h3 className="text-xl font-bold text-[#0f0f0e] mb-4">Contact</h3>
                                    <div className="space-y-1">
                                        <p><span className="font-bold text-[#0f0f0e]">E-mail:</span> office@eumarco.com</p>
                                        <p><span className="font-bold text-[#0f0f0e]">Website:</span> <a href="https://www.eumarco.com" className="text-[#0050e6] hover:underline">www.eumarco.com</a></p>
                                        <p><span className="font-bold text-[#0f0f0e]">Tel:</span> +49 176 56169534</p>
                                    </div>
                                </section>

                                <hr className="border-[#e8e8e4]" />

                                <section>
                                    <h3 className="text-xl font-bold text-[#0f0f0e] mb-4">Responsabil pentru conținut conform §18 alin. 2 MStV</h3>
                                    <div className="space-y-1">
                                        <p className="font-bold text-[#0f0f0e]">Andrei Muntean</p>
                                        <p>Str. Pavel Roșca nr. 4, ap. 28</p>
                                        <p>400118 Cluj-Napoca</p>
                                        <p>România</p>
                                    </div>
                                </section>

                                <hr className="border-[#e8e8e4]" />

                                <section>
                                    <h3 className="text-xl font-bold text-[#0f0f0e] mb-4">TVA</h3>
                                    <p>inexistent</p>
                                </section>

                                <hr className="border-[#e8e8e4]" />

                                <section>
                                    <h3 className="text-xl font-bold text-[#0f0f0e] mb-4">Soluționarea litigiilor la nivelul UE</h3>
                                    <p>Comisia Europeană pune la dispoziție o platformă pentru soluționarea online a litigiilor (SOL): <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer" className="text-[#0050e6] underline">https://ec.europa.eu/consumers/odr/</a>.</p>
                                    <p className="mt-2">Nu suntem obligați și nici dispuși să participăm la proceduri de soluționare a litigiilor în fața unei entități de soluționare alternativă a litigiilor pentru consumatori.</p>
                                </section>

                                <hr className="border-[#e8e8e4]" />

                                <section>
                                    <h3 className="text-xl font-bold text-[#0f0f0e] mb-4">Răspundere pentru conținut</h3>
                                    <p>Conținutul paginilor noastre a fost creat cu cea mai mare atenție. Cu toate acestea, nu putem garanta corectitudinea, completitudinea sau actualitatea informațiilor. În calitate de furnizor de servicii, suntem responsabili pentru propriul conținut de pe aceste pagini conform legislației generale aplicabile. Totuși, nu suntem obligați să monitorizăm informațiile transmise sau stocate de terți.</p>
                                </section>

                                <hr className="border-[#e8e8e4]" />

                                <section>
                                    <h3 className="text-xl font-bold text-[#0f0f0e] mb-4">Răspundere pentru linkuri</h3>
                                    <p>Website-ul nostru conține linkuri către site-uri externe ale unor terți asupra cărora nu avem niciun control. Prin urmare, nu putem fi responsabili pentru conținutul acestor site-uri externe.</p>
                                </section>

                                <hr className="border-[#e8e8e4]" />

                                <section>
                                    <h3 className="text-xl font-bold text-[#0f0f0e] mb-4">Drepturi de autor</h3>
                                    <p>Conținutul și materialele de pe acest website sunt protejate de legea drepturilor de autor. Reproducerea, prelucrarea și distribuirea în afara limitelor legii drepturilor de autor necesită acordul scris al autorului respectiv.</p>
                                </section>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>
        </main>
    )
}
