import { useLanguage } from '../LanguageProvider'

export default function PolicyModalContent() {
    const { language } = useLanguage()

    if (language === 'ro') {
        return (
            <div className="space-y-8 text-sm text-[#4a4a48] leading-relaxed">
                <section>
                    <h2 className="text-xl font-bold text-[#0f0f0e] mb-4">1. Politica de Confidențialitate (GDPR)</h2>
                    
                    <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">1. Informații generale</h3>
                    <p>Protecția datelor dumneavoastră cu caracter personal este importantă pentru noi. Această politică de confidențialitate explică modul în care EUMARCO SRL colectează, utilizează și protejează datele personale ale utilizatorilor platformei www.eumarco.com.</p>
                    <div className="mt-2 text-sm bg-gray-50 p-4 rounded-lg">
                        <strong>Operatorul datelor:</strong><br/>
                        EUMARCO SRL<br/>
                        Str. Pavel Roșca nr. 4, ap. 28<br/>
                        400118 Cluj-Napoca<br/>
                        România<br/>
                        Reprezentant: Andrei Muntean<br/>
                        Email: contact@eumarco.com
                    </div>

                    <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">2. Ce date colectăm</h3>
                    <p>Putem colecta următoarele tipuri de date:</p>
                    <ul className="list-disc pl-5 mt-2 space-y-1">
                        <li>nume și prenume</li>
                        <li>adresă email</li>
                        <li>număr de telefon</li>
                        <li>informații despre companie</li>
                        <li>informații financiare privind compania listată</li>
                        <li>adresa IP</li>
                        <li>date privind utilizarea platformei</li>
                    </ul>

                    <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">3. Scopul prelucrării datelor</h3>
                    <p>Datele sunt colectate pentru:</p>
                    <ul className="list-disc pl-5 mt-2 space-y-1">
                        <li>crearea și administrarea conturilor de utilizator</li>
                        <li>publicarea anunțurilor de vânzare de companii</li>
                        <li>conectarea vânzătorilor cu investitori</li>
                        <li>comunicarea cu utilizatorii</li>
                        <li>îmbunătățirea serviciilor platformei</li>
                        <li>prevenirea fraudelor</li>
                    </ul>

                    <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">4. Temeiul legal</h3>
                    <p>Prelucrarea datelor se bazează pe:</p>
                    <ul className="list-disc pl-5 mt-2 space-y-1">
                        <li>consimțământul utilizatorului</li>
                        <li>executarea unui contract</li>
                        <li>obligații legale</li>
                        <li>interesul legitim al operatorului</li>
                    </ul>

                    <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">5. Partajarea datelor</h3>
                    <p>Datele pot fi partajate cu:</p>
                    <ul className="list-disc pl-5 mt-2 space-y-1">
                        <li>investitori sau cumpărători interesați</li>
                        <li>consultanți sau parteneri ai platformei</li>
                        <li>furnizori de servicii IT</li>
                        <li>autorități publice dacă este necesar legal</li>
                    </ul>
                    <p className="mt-2 font-medium">EUMARCO nu vinde datele personale către terți.</p>

                    <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">6. Perioada de stocare</h3>
                    <p>Datele sunt păstrate:</p>
                    <ul className="list-disc pl-5 mt-2 space-y-1">
                        <li>pe durata utilizării platformei</li>
                        <li>atât timp cât este necesar pentru scopurile descrise</li>
                        <li>conform obligațiilor legale</li>
                    </ul>

                    <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">7. Drepturile utilizatorilor</h3>
                    <p>Conform GDPR aveți dreptul la:</p>
                    <ul className="list-disc pl-5 mt-2 space-y-1">
                        <li>acces la date</li>
                        <li>rectificare</li>
                        <li>ștergere</li>
                        <li>restricționarea prelucrării</li>
                        <li>portabilitatea datelor</li>
                        <li>opoziție</li>
                    </ul>
                    <p className="mt-2">Pentru exercitarea acestor drepturi ne puteți contacta la: <a href="mailto:contact@eumarco.com" className="text-blue-600 hover:underline">contact@eumarco.com</a></p>

                    <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">8. Securitatea datelor</h3>
                    <p>Luăm măsuri tehnice și organizatorice pentru a proteja datele împotriva accesului neautorizat.</p>

                    <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">9. Modificări</h3>
                    <p>Ne rezervăm dreptul de a modifica această politică de confidențialitate.</p>
                </section>

                <hr className="border-gray-200" />

                <section>
                    <h2 className="text-xl font-bold text-[#0f0f0e] mb-4">2. Termeni și Condiții de Utilizare</h2>
                    
                    <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">1. Descrierea platformei</h3>
                    <p>Eumarco este o platformă online care facilitează conexiunea dintre:</p>
                    <ul className="list-disc pl-5 mt-2 space-y-1">
                        <li>proprietari de companii care doresc să vândă</li>
                        <li>investitori</li>
                        <li>consultanți și profesioniști în domeniul M&A</li>
                    </ul>
                    <p className="mt-2">Platforma funcționează exclusiv ca intermediar digital.</p>

                    <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">2. Crearea contului</h3>
                    <p>Utilizatorii trebuie să:</p>
                    <ul className="list-disc pl-5 mt-2 space-y-1">
                        <li>furnizeze informații corecte</li>
                        <li>păstreze confidențialitatea datelor de acces</li>
                        <li>utilizeze platforma conform legii</li>
                    </ul>

                    <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">3. Publicarea anunțurilor</h3>
                    <p>Utilizatorii pot publica anunțuri privind:</p>
                    <ul className="list-disc pl-5 mt-2 space-y-1">
                        <li>vânzarea unei companii</li>
                        <li>căutarea de investiții</li>
                        <li>oportunități de parteneriat</li>
                    </ul>
                    <p className="mt-2">Utilizatorul este responsabil pentru exactitatea informațiilor furnizate.</p>

                    <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">4. Pachete și servicii</h3>
                    <p>Eumarco poate oferi servicii plătite, inclusiv:</p>
                    <ul className="list-disc pl-5 mt-2 space-y-1">
                        <li>publicarea premium a anunțurilor</li>
                        <li>promovarea listărilor</li>
                        <li>servicii de consultanță</li>
                    </ul>
                    <p className="mt-2">Prețurile și condițiile sunt publicate pe platformă.</p>

                    <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">5. Comunicarea între utilizatori</h3>
                    <p>Eumarco facilitează contactul între utilizatori, dar nu este parte directă în tranzacțiile realizate între aceștia.</p>

                    <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">6. Suspendarea conturilor</h3>
                    <p>Eumarco își rezervă dreptul de a suspenda conturi care:</p>
                    <ul className="list-disc pl-5 mt-2 space-y-1">
                        <li>furnizează informații false</li>
                        <li>încalcă legislația</li>
                        <li>utilizează platforma în mod abuziv</li>
                    </ul>

                    <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">7. Limitarea răspunderii</h3>
                    <p>Eumarco nu garantează:</p>
                    <ul className="list-disc pl-5 mt-2 space-y-1">
                        <li>finalizarea tranzacțiilor</li>
                        <li>acuratețea informațiilor publicate de utilizatori</li>
                        <li>succesul investițiilor</li>
                    </ul>
                </section>

                <hr className="border-gray-200" />

                <section>
                    <h2 className="text-lg font-bold text-[#0f0f0e] mb-4">3. Disclaimer pentru Platformă de Vânzare de Companii</h2>
                    
                    <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">1. Rolul platformei</h3>
                    <p>Eumarco este o platformă de conectare între vânzători și investitori. Nu acționăm ca:</p>
                    <ul className="list-disc pl-5 mt-2 space-y-1">
                        <li>broker financiar</li>
                        <li>consultant juridic</li>
                        <li>consultant fiscal</li>
                        <li>intermediar autorizat de investiții</li>
                    </ul>

                    <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">2. Verificarea informațiilor</h3>
                    <p>Informațiile despre companii sunt furnizate de utilizatori. Eumarco nu garantează:</p>
                    <ul className="list-disc pl-5 mt-2 space-y-1">
                        <li>exactitatea datelor</li>
                        <li>situația financiară a companiilor</li>
                        <li>valoarea estimată a acestora</li>
                    </ul>
                    <p className="mt-2">Investitorii sunt responsabili pentru efectuarea propriului due diligence.</p>

                    <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">3. Decizii de investiții</h3>
                    <p>Toate deciziile de investiții sunt luate exclusiv pe responsabilitatea utilizatorilor.</p>

                    <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">4. Tranzacții între utilizatori</h3>
                    <p>Eumarco nu este parte în contractele de vânzare-cumpărare încheiate între utilizatori.</p>

                    <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">5. Limitarea răspunderii</h3>
                    <p>Eumarco nu este responsabil pentru:</p>
                    <ul className="list-disc pl-5 mt-2 space-y-1">
                        <li>pierderi financiare</li>
                        <li>decizii de investiții</li>
                        <li>informații incorecte publicate de utilizatori</li>
                    </ul>
                </section>

                <hr className="border-gray-200" />

                <section>
                    <h2 className="text-lg font-bold text-[#0f0f0e] mb-4">Politica Anti-Spălare a Banilor (AML Policy)</h2>
                    
                    <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">1. Scopul politicii</h3>
                    <p>EUMARCO SRL se angajează să prevină utilizarea platformei www.eumarco.com pentru activități ilegale, inclusiv spălarea banilor, finanțarea terorismului sau alte activități frauduloase. Această politică stabilește principiile și măsurile aplicate pentru identificarea și prevenirea acestor riscuri.</p>

                    <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">2. Domeniul de aplicare</h3>
                    <p>Această politică se aplică tuturor utilizatorilor platformei, inclusiv:</p>
                    <ul className="list-disc pl-5 mt-2 space-y-1">
                        <li>vânzători de companii</li>
                        <li>investitori</li>
                        <li>consultanți și parteneri</li>
                        <li>alte persoane care utilizează serviciile Eumarco</li>
                    </ul>

                    <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">3. Verificarea utilizatorilor (KYC)</h3>
                    <p>Eumarco își rezervă dreptul de a solicita informații suplimentare pentru verificarea identității utilizatorilor, inclusiv:</p>
                    <ul className="list-disc pl-5 mt-2 space-y-1">
                        <li>documente de identitate</li>
                        <li>informații despre companie</li>
                        <li>dovezi privind sursa fondurilor</li>
                    </ul>
                    <p className="mt-2">Aceste verificări pot fi efectuate înainte sau în timpul utilizării platformei.</p>

                    <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">4. Activități suspecte</h3>
                    <p>Eumarco poate monitoriza activitățile desfășurate pe platformă pentru a identifica comportamente suspecte. Exemple de activități suspecte includ:</p>
                    <ul className="list-disc pl-5 mt-2 space-y-1">
                        <li>informații false despre companie</li>
                        <li>încercări de ascundere a identității</li>
                        <li>tranzacții neobișnuite sau inexplicabile</li>
                        <li>solicitări de plată neobișnuite</li>
                    </ul>

                    <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">5. Măsuri aplicate</h3>
                    <p>În cazul identificării unor activități suspecte, Eumarco poate:</p>
                    <ul className="list-disc pl-5 mt-2 space-y-1">
                        <li>suspenda temporar contul utilizatorului</li>
                        <li>solicita informații suplimentare</li>
                        <li>restricționa accesul la platformă</li>
                        <li>raporta situația autorităților competente, dacă este necesar</li>
                    </ul>
                </section>

                <hr className="border-gray-200" />

                <section>
                    <h2 className="text-lg font-bold text-[#0f0f0e] mb-4">Declarație de Confidențialitate pentru Investitori și Vânzători (NDA Notice)</h2>
                    
                    <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">1. Confidențialitatea informațiilor</h3>
                    <p>Utilizatorii platformei pot avea acces la informații sensibile privind companii listate pentru vânzare sau investiții. Aceste informații pot include:</p>
                    <ul className="list-disc pl-5 mt-2 space-y-1">
                        <li>date financiare</li>
                        <li>structura companiei</li>
                        <li>informații comerciale</li>
                        <li>strategii de afaceri</li>
                    </ul>

                    <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">2. Obligația de confidențialitate</h3>
                    <p>Prin utilizarea platformei, utilizatorii se obligă să trateze toate informațiile obținute ca strict confidențiale. Informațiile nu pot fi:</p>
                    <ul className="list-disc pl-5 mt-2 space-y-1">
                        <li>distribuite către terți</li>
                        <li>utilizate în scopuri concurențiale</li>
                        <li>publicate fără acordul proprietarului companiei</li>
                    </ul>

                    <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">3. Utilizarea informațiilor</h3>
                    <p>Informațiile pot fi utilizate exclusiv pentru evaluarea unei potențiale investiții sau achiziții.</p>
                </section>

                <hr className="border-gray-200" />

                <section>
                    <h2 className="text-lg font-bold text-[#0f0f0e] mb-4">Disclaimer pentru Investitori</h2>
                    
                    <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">1. Informații generale</h3>
                    <p>Platforma Eumarco oferă acces la oportunități de investiții și vânzări de companii. Aceste informații sunt furnizate de utilizatori și nu sunt verificate în mod independent de către Eumarco.</p>

                    <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">2. Lipsa recomandărilor de investiții</h3>
                    <p>Informațiile disponibile pe platformă nu reprezintă:</p>
                    <ul className="list-disc pl-5 mt-2 space-y-1">
                        <li>recomandări financiare</li>
                        <li>consultanță de investiții</li>
                        <li>sfaturi juridice sau fiscale</li>
                    </ul>

                    <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">3. Evaluarea riscurilor</h3>
                    <p>Investițiile în companii implică riscuri semnificative. Investitorii trebuie să efectueze propriul proces de due diligence înainte de a lua orice decizie de investiție.</p>
                </section>

                <hr className="border-gray-200" />

                <section>
                    <h2 className="text-lg font-bold text-[#0f0f0e] mb-4">Ghid pentru Vânzători (Seller Guidelines)</h2>
                    <p>Pentru a menține calitatea platformei, vânzătorii trebuie să respecte următoarele reguli:</p>
                    
                    <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">1. Informații corecte</h3>
                    <p>Toate informațiile publicate trebuie să fie:</p>
                    <ul className="list-disc pl-5 mt-2 space-y-1">
                        <li>corecte</li>
                        <li>actualizate</li>
                        <li>verificabile</li>
                    </ul>

                    <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">2. Transparență</h3>
                    <p>Vânzătorii trebuie să furnizeze informații relevante privind:</p>
                    <ul className="list-disc pl-5 mt-2 space-y-1">
                        <li>cifra de afaceri</li>
                        <li>profitul operațional</li>
                        <li>structura companiei</li>
                        <li>motivele vânzării</li>
                    </ul>

                    <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">3. Respectarea legislației</h3>
                    <p>Companiile listate trebuie să respecte legislația aplicabilă în jurisdicția lor.</p>
                </section>

                <hr className="border-gray-200" />

                <section>
                    <h2 className="text-lg font-bold text-[#0f0f0e] mb-4">Due Diligence Disclaimer</h2>
                    
                    <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">1. Rolul Eumarco</h3>
                    <p>Eumarco oferă o platformă digitală pentru facilitarea contactului între vânzători și investitori. Platforma nu efectuează verificări complete ale companiilor listate.</p>

                    <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">2. Responsabilitatea investitorilor</h3>
                    <p>Investitorii sunt responsabili pentru:</p>
                    <ul className="list-disc pl-5 mt-2 space-y-1">
                        <li>verificarea informațiilor furnizate</li>
                        <li>analiza financiară</li>
                        <li>evaluarea riscurilor</li>
                    </ul>
                    <p className="mt-2">Acest proces este cunoscut sub numele de due diligence.</p>

                    <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">3. Lipsa garanțiilor</h3>
                    <p>Eumarco nu oferă garanții privind:</p>
                    <ul className="list-disc pl-5 mt-2 space-y-1">
                        <li>performanța financiară a companiilor</li>
                        <li>valoarea estimată</li>
                        <li>legalitatea tranzacțiilor</li>
                    </ul>
                </section>
            </div>
        )
    }

    // Default to EN for all other languages
    return (
        <div className="space-y-8 text-sm text-[#4a4a48] leading-relaxed">
            <section>
                <h2 className="text-xl font-bold text-[#0f0f0e] mb-4">1. Privacy Policy (GDPR)</h2>
                
                <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">1. General Information</h3>
                <p>The protection of your personal data is important to us. This privacy policy explains how EUMARCO SRL collects, uses, and protects the personal data of users of the www.eumarco.com platform.</p>
                <div className="mt-2 text-sm bg-gray-50 p-4 rounded-lg">
                    <strong>Data Controller:</strong><br/>
                    EUMARCO SRL<br/>
                    Str. Pavel Roșca nr. 4, ap. 28<br/>
                    400118 Cluj-Napoca<br/>
                    Romania<br/>
                    Representative: Andrei Muntean<br/>
                    Email: contact@eumarco.com
                </div>

                <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">2. What data we collect</h3>
                <p>We may collect the following types of data:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>first and last name</li>
                    <li>email address</li>
                    <li>phone number</li>
                    <li>company information</li>
                    <li>financial information regarding the listed company</li>
                    <li>IP address</li>
                    <li>platform usage data</li>
                </ul>

                <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">3. Purpose of data processing</h3>
                <p>Data is collected for:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>creating and managing user accounts</li>
                    <li>publishing company sale listings</li>
                    <li>connecting sellers with investors</li>
                    <li>communicating with users</li>
                    <li>improving platform services</li>
                    <li>fraud prevention</li>
                </ul>

                <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">4. Legal basis</h3>
                <p>Data processing is based on:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>user consent</li>
                    <li>execution of a contract</li>
                    <li>legal obligations</li>
                    <li>the legitimate interest of the operator</li>
                </ul>

                <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">5. Data sharing</h3>
                <p>Data may be shared with:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>interested investors or buyers</li>
                    <li>consultants or platform partners</li>
                    <li>IT service providers</li>
                    <li>public authorities if legally required</li>
                </ul>
                <p className="mt-2 font-medium">EUMARCO does not sell personal data to third parties.</p>

                <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">6. Storage period</h3>
                <p>Data is kept:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>for the duration of platform usage</li>
                    <li>as long as necessary for the described purposes</li>
                    <li>according to legal obligations</li>
                </ul>

                <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">7. User rights</h3>
                <p>Under GDPR you have the right to:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>access to data</li>
                    <li>rectification</li>
                    <li>deletion</li>
                    <li>restriction of processing</li>
                    <li>data portability</li>
                    <li>objection</li>
                </ul>
                <p className="mt-2">To exercise these rights, you can contact us at: <a href="mailto:contact@eumarco.com" className="text-blue-600 hover:underline">contact@eumarco.com</a></p>

                <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">8. Data security</h3>
                <p>We take technical and organizational measures to protect data against unauthorized access.</p>

                <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">9. Modifications</h3>
                <p>We reserve the right to modify this privacy policy.</p>
            </section>

            <hr className="border-gray-200" />

            <section>
                <h2 className="text-xl font-bold text-[#0f0f0e] mb-4">2. Terms and Conditions of Use</h2>
                
                <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">1. Platform Description</h3>
                <p>Eumarco is an online platform that facilitates the connection between:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>company owners looking to sell</li>
                    <li>investors</li>
                    <li>consultants and professionals in M&A</li>
                </ul>
                <p className="mt-2">The platform operates exclusively as a digital intermediary.</p>

                <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">2. Account Creation</h3>
                <p>Users must:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>provide accurate information</li>
                    <li>maintain confidentiality of access data</li>
                    <li>use the platform in accordance with the law</li>
                </ul>

                <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">3. Publishing Listings</h3>
                <p>Users can publish listings regarding:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>the sale of a company</li>
                    <li>search for investments</li>
                    <li>partnership opportunities</li>
                </ul>
                <p className="mt-2">The user is responsible for the accuracy of the provided information.</p>

                <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">4. Packages and Services</h3>
                <p>Eumarco may offer paid services, including:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>premium publication of listings</li>
                    <li>promotion of listings</li>
                    <li>consulting services</li>
                </ul>
                <p className="mt-2">Prices and conditions are published on the platform.</p>

                <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">5. Communication between users</h3>
                <p>Eumarco facilitates contact between users but is not a direct party in the transactions concluded between them.</p>

                <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">6. Account Suspension</h3>
                <p>Eumarco reserves the right to suspend accounts that:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>provide false information</li>
                    <li>violate legislation</li>
                    <li>use the platform abusively</li>
                </ul>

                <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">7. Limitation of Liability</h3>
                <p>Eumarco does not guarantee:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>the completion of transactions</li>
                    <li>the accuracy of information published by users</li>
                    <li>the success of investments</li>
                </ul>
            </section>

            <hr className="border-gray-200" />

            <section>
                <h2 className="text-lg font-bold text-[#0f0f0e] mb-4">3. Company Sale Platform Disclaimer</h2>
                
                <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">1. Role of the platform</h3>
                <p>Eumarco is a connection platform between sellers and investors. We do not act as:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>financial broker</li>
                    <li>legal consultant</li>
                    <li>tax consultant</li>
                    <li>authorized investment intermediary</li>
                </ul>

                <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">2. Verification of information</h3>
                <p>Information about companies is provided by users. Eumarco does not guarantee:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>data accuracy</li>
                    <li>the financial situation of the companies</li>
                    <li>their estimated value</li>
                </ul>
                <p className="mt-2">Investors are responsible for conducting their own due diligence.</p>

                <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">3. Investment decisions</h3>
                <p>All investment decisions are made solely at the users' responsibility.</p>

                <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">4. Transactions between users</h3>
                <p>Eumarco is not a party to the sale-purchase contracts concluded between users.</p>

                <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">5. Limitation of liability</h3>
                <p>Eumarco is not responsible for:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>financial losses</li>
                    <li>investment decisions</li>
                    <li>incorrect information published by users</li>
                </ul>
            </section>

            <hr className="border-gray-200" />

            <section>
                <h2 className="text-lg font-bold text-[#0f0f0e] mb-4">Anti-Money Laundering (AML) Policy</h2>
                
                <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">1. Policy Purpose</h3>
                <p>EUMARCO SRL is committed to preventing the use of the www.eumarco.com platform for illegal activities, including money laundering, terrorist financing, or other fraudulent activities. This policy establishes the principles and measures applied to identify and prevent these risks.</p>

                <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">2. Scope</h3>
                <p>This policy applies to all platform users, including:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>company sellers</li>
                    <li>investors</li>
                    <li>consultants and partners</li>
                    <li>other persons using Eumarco services</li>
                </ul>

                <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">3. User Verification (KYC)</h3>
                <p>Eumarco reserves the right to request additional information to verify the identity of users, including:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>identity documents</li>
                    <li>company information</li>
                    <li>evidence regarding the source of funds</li>
                </ul>
                <p className="mt-2">These checks may be conducted before or during the use of the platform.</p>

                <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">4. Suspicious activities</h3>
                <p>Eumarco may monitor activities carried out on the platform to identify suspicious behaviors. Examples of suspicious activities include:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>false information about the company</li>
                    <li>attempts to hide identity</li>
                    <li>unusual or inexplicable transactions</li>
                    <li>unusual payment requests</li>
                </ul>

                <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">5. Applied measures</h3>
                <p>In case of identifying suspicious activities, Eumarco may:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>temporarily suspend the user's account</li>
                    <li>request additional information</li>
                    <li>restrict access to the platform</li>
                    <li>report the situation to competent authorities, if necessary</li>
                </ul>
            </section>

            <hr className="border-gray-200" />

            <section>
                <h2 className="text-lg font-bold text-[#0f0f0e] mb-4">Non-Disclosure Agreement (NDA Notice) for Investors and Sellers</h2>
                
                <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">1. Confidentiality of information</h3>
                <p>Platform users may have access to sensitive information regarding companies listed for sale or investments. This information may include:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>financial data</li>
                    <li>company structure</li>
                    <li>commercial information</li>
                    <li>business strategies</li>
                </ul>

                <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">2. Confidentiality obligation</h3>
                <p>By using the platform, users undertake to treat all obtained information as strictly confidential. Information cannot be:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>distributed to third parties</li>
                    <li>used for competitive purposes</li>
                    <li>published without the consent of the company owner</li>
                </ul>

                <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">3. Information Usage</h3>
                <p>Information can be used exclusively for evaluating a potential investment or acquisition.</p>
            </section>

            <hr className="border-gray-200" />

            <section>
                <h2 className="text-lg font-bold text-[#0f0f0e] mb-4">Disclaimer for Investors</h2>
                
                <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">1. General Information</h3>
                <p>The Eumarco platform provides access to investment opportunities and company sales. This information is provided by users and is not independently verified by Eumarco.</p>

                <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">2. Lack of investment recommendations</h3>
                <p>Information available on the platform does not represent:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>financial recommendations</li>
                    <li>investment consulting</li>
                    <li>legal or tax advice</li>
                </ul>

                <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">3. Risk assessment</h3>
                <p>Investments in companies involve significant risks. Investors must conduct their own due diligence process before making any investment decision.</p>
            </section>

            <hr className="border-gray-200" />

            <section>
                <h2 className="text-lg font-bold text-[#0f0f0e] mb-4">Seller Guidelines</h2>
                <p>To maintain platform quality, sellers must follow these rules:</p>
                
                <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">1. Accurate Information</h3>
                <p>All published information must be:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>correct</li>
                    <li>updated</li>
                    <li>verifiable</li>
                </ul>

                <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">2. Transparency</h3>
                <p>Sellers must provide relevant information regarding:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>turnover</li>
                    <li>operational profit</li>
                    <li>company structure</li>
                    <li>reasons for selling</li>
                </ul>

                <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">3. Compliance with legislation</h3>
                <p>Listed companies must comply with applicable legislation in their jurisdiction.</p>
            </section>

            <hr className="border-gray-200" />

            <section>
                <h2 className="text-lg font-bold text-[#0f0f0e] mb-4">Due Diligence Disclaimer</h2>
                
                <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">1. Role of Eumarco</h3>
                <p>Eumarco provides a digital platform to facilitate contact between sellers and investors. The platform does not conduct complete verifications of the listed companies.</p>

                <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">2. Investor Responsibility</h3>
                <p>Investors are responsible for:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>verifying the provided information</li>
                    <li>financial analysis</li>
                    <li>risk assessment</li>
                </ul>
                <p className="mt-2 text-sm bg-gray-50 p-4 rounded-lg">This process is known as due diligence.</p>

                <h3 className="text-base font-semibold text-[#0f0f0e] mt-4 mb-2">3. No warranties</h3>
                <p>Eumarco does not provide warranties regarding:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>the financial performance of the companies</li>
                    <li>estimated value</li>
                    <li>the legality of transactions</li>
                </ul>
            </section>
        </div>
    )
}
