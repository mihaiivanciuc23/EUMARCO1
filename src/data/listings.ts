export interface Listing {
    id: string;
    title: {
        en: string;
        de: string;
        it: string;
        ro: string;
        es: string;
        pt: string;
        fr: string;
    };
    description: {
        en: string;
        de: string;
        it: string;
        ro: string;
        es: string;
        pt: string;
        fr: string;
    };
    location: string;
    industry: string;
    price: string;
}

export const listings: Listing[] = [
    {
        id: '1',
        title: {
            en: 'Medical Technology Service Provider',
            de: 'Medizintechnik-Dienstleister',
            it: 'Fornitore di servizi di tecnologia medica',
            ro: 'Furnizor de servicii de tehnologie medicală',
            es: 'Proveedor de servicios de tecnología médica',
            pt: 'Provedor de serviços de tecnologia médica',
            fr: 'Fournisseur de services de technologie médicale'
        },
        description: {
            en: 'Specialized medical technology service provider with stable service revenues and long-term customer contracts in the healthcare sector.',
            de: 'Spezialisierter Medizintechnik-Dienstleister mit stabilen Serviceumsätzen und langfristigen Kundenverträgen im Gesundheitswesen.',
            it: 'Fornitore di servizi di tecnologia medica specializzato con ricavi da servizi stabili e contratti con i clienti a lungo termine nel settore sanitario.',
            ro: 'Furnizor specializat de servicii de tehnologie medicală cu venituri stabile din servicii și contracte pe termen lung cu clienții din sectorul sănătății.',
            es: 'Proveedor de servicios de tecnología médica especializado con ingresos por servicios estables y contratos a largo plazo con clientes en el sector sanitario.',
            pt: 'Provedor de serviços de tecnologia médica especializado com receitas de serviços estáveis e contratos de longo prazo com clientes no setor de saúde.',
            fr: 'Fournisseur de services de technologie médicale spécialisé avec des revenus de services stables et des contrats clients à long terme dans le secteur de la santé.'
        },
        location: 'DACH',
        industry: 'Healthcare',
        price: 'On Request'
    },
    {
        id: '2',
        title: {
            en: 'Solar Technology Company',
            de: 'Solartechnik-Unternehmen',
            it: 'Azienda di tecnologia solare',
            ro: 'Companie de tehnologie solară',
            es: 'Empresa de tecnología solar',
            pt: 'Empresa de tecnologia solar',
            fr: 'Entreprise de technologie solaire'
        },
        description: {
            en: 'Established solar technology company with a strong B2B project pipeline and attractive growth prospects.',
            de: 'Etabliertes Solartechnik-Unternehmen mit starker B2B-Projektpipeline und attraktiven Wachstumsaussichten.',
            it: 'Azienda affermata di tecnologia solare con una forte pipeline di progetti B2B e prospettive di crescita interessanti.',
            ro: 'Companie de tehnologie solară stabilită, cu un pipeline puternic de proiecte B2B și perspective atractive de creștere.',
            es: 'Empresa de tecnología solar establecida con una sólida cartera de proyectos B2B y atractivas perspectivas de crecimiento.',
            pt: 'Empresa de tecnologia solar estabelecida com um forte pipeline de projetos B2B e perspectivas de crescimento atraentes.',
            fr: 'Entreprise de technologie solaire établie avec un solide pipeline de projets B2B et des perspectives de croissance attrayantes.'
        },
        location: 'Germany',
        industry: 'Energy',
        price: 'On Request'
    },
    {
        id: '3',
        title: {
            en: 'Industrial Maintenance Company',
            de: 'Industrielles Instandhaltungsunternehmen',
            it: 'Azienda di manutenzione industriale',
            ro: 'Companie de întreținere industrială',
            es: 'Empresa de mantenimiento industrial',
            pt: 'Empresa de manutenção industrial',
            fr: 'Entreprise de maintenance industrielle'
        },
        description: {
            en: 'Profitable industrial service company with high capacity utilization, recurring revenues and long-term customer contracts.',
            de: 'Profitables Industrie-Dienstleistungsunternehmen mit hoher Auslastung, wiederkehrenden Umsätzen und langfristigen Kundenverträgen.',
            it: 'Azienda di servizi industriali redditizia con elevato utilizzo della capacità, ricavi ricorrenti e contratti con i clienti a lungo termine.',
            ro: 'Companie profitabilă de servicii industriale cu utilizare ridicată a capacității, venituri recurente și contracte pe termen lung cu clienții.',
            es: 'Empresa de servicios industriales rentable con alta utilización de capacidad, ingresos recurrentes y contratos a largo plazo con clientes.',
            pt: 'Empresa de serviços industriais rentável com alta utilização da capacidade, receitas recorrentes e contratos de longo prazo com clientes.',
            fr: 'Entreprise de services industriels rentable avec une utilisation élevée des capacités, des revenus récurrents et des contrats clients à long terme.'
        },
        location: 'Germany',
        industry: 'Industrial Services',
        price: 'On Request'
    },
    {
        id: '4',
        title: {
            en: 'B2B Software Company (Logistics)',
            de: 'B2B Softwareunternehmen (Logistik)',
            it: 'Azienda software B2B (Logistica)',
            ro: 'Companie software B2B (Logistică)',
            es: 'Empresa de software B2B (Logística)',
            pt: 'Empresa de software B2B (Logística)',
            fr: 'Entreprise de logiciels B2B (Logistique)'
        },
        description: {
            en: 'Profitable B2B SaaS company with its own logistics software, recurring revenues and a stable customer base.',
            de: 'Profitables B2B-SaaS-Unternehmen mit eigener Logistiksoftware, wiederkehrenden Umsätzen und stabilem Kundenstamm.',
            it: 'Azienda SaaS B2B redditizia con proprio software logistico, ricavi ricorrenti e una base clienti stabile.',
            ro: 'Companie SaaS B2B profitabilă cu propriul software logistic, venituri recurente și o bază stabilă de clienți.',
            es: 'Empresa SaaS B2B rentable con su propio software de logística, ingresos recurrentes y una base de clientes estable.',
            pt: 'Empresa SaaS B2B rentável com seu próprio software de logística, receitas recorrentes e uma base de clientes estável.',
            fr: 'Entreprise SaaS B2B rentable avec son propre logiciel logistique, des revenus récurrents et une base de clients stable.'
        },
        location: 'Europe',
        industry: 'Technology',
        price: 'On Request'
    },
    {
        id: '5',
        title: {
            en: 'Installation Technology Company',
            de: 'Installationsunternehmen',
            it: 'Azienda di tecnologia di installazione',
            ro: 'Companie de tehnologie de instalare',
            es: 'Empresa de tecnología de instalación',
            pt: 'Empresa de tecnologia de instalação',
            fr: 'Entreprise de technologie d\'installation'
        },
        description: {
            en: 'Established installation technology company with recurring B2B orders, comprehensive service contracts and an experienced team.',
            de: 'Etabliertes Installationsunternehmen mit wiederkehrenden B2B-Aufträgen, umfassenden Serviceverträgen und erfahrenem Team.',
            it: 'Azienda affermata di tecnologia di installazione con ordini B2B ricorrenti, contratti di servizio completi e un team esperto.',
            ro: 'Companie stabilită de tehnologie de instalare cu comenzi B2B recurente, contracte de servicii complete și o echipă experimentată.',
            es: 'Empresa de tecnología de instalación establecida con pedidos B2B recurrentes, contratos de servicio integrales y un equipo experimentado.',
            pt: 'Empresa de tecnologia de instalação estabelecida com pedidos B2B recorrentes, contratos de serviço abrangentes e uma equipe experiente.',
            fr: 'Entreprise de tecnología d\'installation établie avec des commandes B2B récurrentes, des contrats de service complets et une équipe expérimentée.'
        },
        location: 'Netherlands',
        industry: 'Construction',
        price: 'On Request'
    },
    {
        id: '6',
        title: {
            en: 'Technical Trading Company',
            de: 'Technisches Handelsunternehmen',
            it: 'Azienda commerciale tecnica',
            ro: 'Companie comercială tehnică',
            es: 'Empresa comercial técnica',
            pt: 'Empresa comercial técnica',
            fr: 'Entreprise commerciale technique'
        },
        description: {
            en: 'Technical trading company with B2B customers, stable client base, own logistics and quick delivery.',
            de: 'Technisches Handelsunternehmen mit B2B-Kunden, stabilem Kundenstamm, eigener Logistik und schneller Lieferung.',
            it: 'Azienda commerciale tecnica con clienti B2B, base clienti stabile, logistica propria e consegna rapida.',
            ro: 'Companie comercială tehnică cu clienți B2B, bază stabilă de clienți, logistică proprie și livrare rapidă.',
            es: 'Empresa comercial técnica con clientes B2B, base de clientes estable, logística propia y entrega rápida.',
            pt: 'Empresa comercial técnica com clientes B2B, base de clientes estável, logística própria e entrega rápida.',
            fr: 'Entreprise commerciale technique avec clients B2B, base de clients stable, logistique propre et livraison rapide.'
        },
        location: 'Netherlands',
        industry: 'Trading',
        price: 'On Request'
    },
    {
        id: '7',
        title: {
            en: 'Metal Construction Company',
            de: 'Metallbauunternehmen',
            it: 'Azienda di costruzioni metalliche',
            ro: 'Companie de construcții metalice',
            es: 'Empresa de construcción metálica',
            pt: 'Empresa de construção metálica',
            fr: 'Entreprise de construction métallique'
        },
        description: {
            en: 'Established metal construction company with its own production facilities, a stable order book and an experienced workforce.',
            de: 'Etabliertes Metallbauunternehmen mit eigener Fertigung, stabilem Auftragsbuch und erfahrener Belegschaft.',
            it: 'Azienda affermata di costruzioni metalliche con propri impianti di produzione, un portafoglio ordini stabile e una forza lavoro esperta.',
            ro: 'Companie stabilită de construcții metalice cu facilități proprii de producție, un portofoliu stabil de comenzi și o forță de muncă experimentată.',
            es: 'Empresa de construcción metálica establecida con sus propias instalaciones de producción, una cartera de pedidos estable y una fuerza laboral experimentada.',
            pt: 'Empresa de construção metálica estabelecida com suas próprias instalações de produção, uma carteira de pedidos estável e uma força de trabalho experiente.',
            fr: 'Entreprise de construction métallique établie avec ses propres installations de production, un carnet de commandes stable et une main-d\'œuvre expérimentée.'
        },
        location: 'Germany',
        industry: 'Manufacturing',
        price: 'On Request'
    },
    {
        id: '8',
        title: {
            en: 'Custom Furniture Producer',
            de: 'Hersteller von Maßmöbeln',
            it: 'Produttore di mobili su misura',
            ro: 'Producător de mobilă la comandă',
            es: 'Productor de muebles a medida',
            pt: 'Produtor de móveis sob medida',
            fr: 'Producteur de meubles sur mesure'
        },
        description: {
            en: 'Furniture producer with own production facility, stable client portfolio and growth potential.',
            de: 'Möbelhersteller mit eigener Produktionsstätte, stabilem Kundenportfolio und Wachstumspotenzial.',
            it: 'Produttore di mobili con proprio stabilimento produttivo, portafoglio clienti stabile e potenziale di crescita.',
            ro: 'Producător de mobilă cu unitate proprie de producție, portofoliu stabil de clienți și potențial de creștere.',
            es: 'Productor de muebles con propia instalación de producción, cartera de clientes estable y potencial de crecimiento.',
            pt: 'Produtor de móveis com própria instalação de produção, portfólio de clientes estável e potencial de crescimento.',
            fr: 'Producteur de meubles avec propre installation de production, portefeuille de clients stable et potentiel de croissance.'
        },
        location: 'Romania',
        industry: 'Manufacturing',
        price: 'On Request'
    },
    {
        id: '9',
        title: {
            en: 'Plastics Processing Company',
            de: 'Kunststoffverarbeitungsunternehmen',
            it: 'Azienda di lavorazione materie plastiche',
            ro: 'Companie de prelucrare a maselor plastice',
            es: 'Empresa de procesamiento de plásticos',
            pt: 'Empresa de processamento de plásticos',
            fr: 'Entreprise de transformation des plastiques'
        },
        description: {
            en: 'Established injection molding company with its own production, stable customer base and predictable order situation.',
            de: 'Etabliertes Spritzgussunternehmen mit eigener Produktion, stabilem Kundenstamm und planbarer Auftragslage.',
            it: 'Azienda affermata di stampaggio a iniezione con propria produzione, base clienti stabile e situazione ordini prevedibile.',
            ro: 'Companie stabilită de turnare prin injecție cu producție proprie, bază stabilă de clienți și situație previzibilă a comenzilor.',
            es: 'Empresa de moldeo por inyección establecida con propia producción, base de clientes estable y situación de pedidos predecible.',
            pt: 'Empresa de moldagem por injeção estabelecida com própria produção, base de clientes estável e situação de pedidos previsível.',
            fr: 'Entreprise de moulage par injection établie avec propre production, base de clients stable et situation de commandes prévisible.'
        },
        location: 'Germany',
        industry: 'Manufacturing',
        price: 'On Request'
    },
    {
        id: '10',
        title: {
            en: 'Building Cleaning Company',
            de: 'Gebäudereinigungsunternehmen',
            it: 'Impresa di pulizia edifici',
            ro: 'Companie de curățenie clădiri',
            es: 'Empresa de limpieza de edificios',
            pt: 'Empresa de limpeza de edifícios',
            fr: 'Entreprise de nettoyage de bâtiments'
        },
        description: {
            en: 'Established building cleaning company with long-term customer contracts, stable sales and a well-established management structure.',
            de: 'Etabliertes Gebäudereinigungsunternehmen mit langfristigen Kundenverträgen, stabilen Umsätzen und gefestigter Führungsstruktur.',
            it: 'Impresa di pulizia edifici affermata con contratti clienti a lungo termine, vendite stabili e una struttura gestionale consolidata.',
            ro: 'Companie stabilită de curățenie a clădirilor cu contracte pe termen lung cu clienții, vânzări stabile și o structură de management bine stabilită.',
            es: 'Empresa de limpieza de edificios establecida con contratos de clientes a largo plazo, ventas estables y una estructura de gestión bien establecida.',
            pt: 'Empresa de limpeza de edifícios estabelecida com contratos de clientes de longo prazo, vendas estáveis e uma estrutura de gestão bem estabelecida.',
            fr: 'Entreprise de nettoyage de bâtiments établie avec des contrats clients à long terme, des ventes stables et une structure de gestion bien établie.'
        },
        location: 'Germany',
        industry: 'Services',
        price: 'On Request'
    },
    {
        id: '11',
        title: {
            en: 'Furniture Manufacturer (B2B)',
            de: 'Möbelhersteller (B2B)',
            it: 'Produttore di mobili (B2B)',
            ro: 'Producător de mobilă (B2B)',
            es: 'Fabricante de muebles (B2B)',
            pt: 'Fabricante de móveis (B2B)',
            fr: 'Fabricant de meubles (B2B)'
        },
        description: {
            en: 'Established furniture manufacturer with its own production facilities, long-standing B2B customers and a stable order book.',
            de: 'Etablierter Möbelhersteller mit eigener Fertigung, langjährigen B2B-Kunden und stabilem Auftragsbuch.',
            it: 'Produttore di mobili affermato con propri impianti di produzione, clienti B2B di lunga data e un portafoglio ordini stabile.',
            ro: 'Producător stabilit de mobilă cu facilități proprii de producție, clienți B2B de lungă durată și un portofoliu stabil de comenzi.',
            es: 'Fabricante de muebles establecido con sus propias instalaciones de producción, clientes B2B de larga data y una cartera de pedidos estable.',
            pt: 'Fabricante de móveis estabelecido com suas próprias instalações de produção, clientes B2B de longa data e uma carteira de pedidos estável.',
            fr: 'Fabricant de meubles établi avec ses propres installations de production, clients B2B de longue date et un carnet de commandes stable.'
        },
        location: 'Germany',
        industry: 'Manufacturing',
        price: 'On Request'
    },
    {
        id: '12',
        title: {
            en: 'IT Service Provider',
            de: 'IT-Dienstleister',
            it: 'Fornitore di servizi IT',
            ro: 'Furnizor de servicii IT',
            es: 'Proveedor de servicios de TI',
            pt: 'Provedor de serviços de TI',
            fr: 'Fournisseur de services informatiques'
        },
        description: {
            en: 'Established IT service provider seeking a strategic buyer or investor to further scale a high-margin managed service business.',
            de: 'Etablierter IT-Dienstleister sucht strategischen Käufer oder Investor zur weiteren Skalierung eines margenstarken Managed-Service-Geschäfts.',
            it: 'Fornitore di servizi IT affermato cerca acquirente strategico o investitore per scalare ulteriormente un business di servizi gestiti ad alto margine.',
            ro: 'Furnizor stabilit de servicii IT caută cumpărător strategic sau investitor pentru a scala o afacere de servicii gestionate cu marjă mare.',
            es: 'Proveedor de servicios de TI establecido busca comprador estratégico o inversor para escalar aún más un negocio de servicios gestionados de alto margen.',
            pt: 'Provedor de serviços de TI estabelecido busca comprador estratégico ou investidor para escalar ainda mais um negócio de serviços gerenciados de alta margem.',
            fr: 'Fournisseur de services informatiques établi cherche acheteur stratégique ou investisseur pour faire évoluer davantage une entreprise de services gérés à forte marge.'
        },
        location: 'DACH',
        industry: 'Technology',
        price: 'On Request'
    },
    {
        id: '13',
        title: {
            en: 'Commercial Office Building',
            de: 'Gewerbliches Bürogebäude',
            it: 'Edificio per uffici commerciali',
            ro: 'Clădire de birouri comercială',
            es: 'Edificio de oficinas comerciales',
            pt: 'Edifício de escritórios comerciais',
            fr: 'Immeuble de bureaux commerciaux'
        },
        description: {
            en: 'Modern office complex in a prime location with high occupancy rate and long-term tenants.',
            de: 'Moderner Bürokomplex in bester Lage mit hoher Auslastung und langfristigen Mietern.',
            it: 'Moderno complesso uffici in posizione privilegiata con alto tasso di occupazione e inquilini a lungo termine.',
            ro: 'Complex modern de birouri într-o locație excelentă, cu rată mare de ocupare și chiriași pe termen lung.',
            es: 'Moderno complejo de oficinas en una ubicación privilegiada con alta tasa de ocupación e inquilinos a largo plazo.',
            pt: 'Complexo de escritórios moderno em localização privilegiada com alta taxa de ocupação e inquilinos de longo prazo.',
            fr: 'Complexe de bureaux moderne dans un emplacement privilégié avec un taux d\'occupation élevé et des locataires à long terme.'
        },
        location: 'Berlin, Germany',
        industry: 'Real Estate',
        price: '€12,500,000'
    },
    {
        id: '14',
        title: {
            en: 'Logistics Center Expansion',
            de: 'Erweiterung Logistikzentrum',
            it: 'Espansione centro logistico',
            ro: 'Extindere centru logistic',
            es: 'Expansión del centro logístico',
            pt: 'Expansão do centro logístico',
            fr: 'Extension du centre logistique'
        },
        description: {
            en: 'Strategic partnership opportunity for the expansion of a major logistics hub in Eastern Europe.',
            de: 'Strategische Partnerschaftsmöglichkeit für den Ausbau eines großen Logistikzentrums in Osteuropa.',
            it: 'Opportunità di partnership strategica per l\'espansione di un importante hub logistico nell\'Europa dell\'Est.',
            ro: 'Oportunitate de parteneriat strategic pentru extinderea unui hub logistic major în Europa de Est.',
            es: 'Oportunidad de asociación estratégica para la expansión de un importante centro logístico en Europa del Este.',
            pt: 'Oportunidade de parceria estratégica para a expansão de um grande hub logístico na Europa Oriental.',
            fr: 'Opportunité de partenariat stratégique pour l\'agrandissement d\'un hub logistique majeur en Europe de l\'Est.'
        },
        location: 'Bucharest, Romania',
        industry: 'Partnership',
        price: 'Investment required: €2M'
    },
    {
        id: '15',
        title: {
            en: 'Luxury Hotel Development',
            de: 'Luxushotel-Entwicklung',
            it: 'Sviluppo hotel di lusso',
            ro: 'Dezvoltare hotel de lux',
            es: 'Desarrollo de hotel de lujo',
            pt: 'Desenvolvimento de hotel de luxo',
            fr: 'Développement d\'hôtel de luxe'
        },
        description: {
            en: 'Investment opportunity in a 5-star resort project on the Mediterranean coast.',
            de: 'Investitionsmöglichkeit in ein 5-Sterne-Resort-Projekt an der Mittelmeerküste.',
            it: 'Opportunità di investimento in un progetto di resort a 5 stelle sulla costa mediterranea.',
            ro: 'Oportunitate de investiție într-un proiect de stațiune de 5 stele pe coasta mediteraneană.',
            es: 'Oportunidad de inversión en un proyecto de resort de 5 estrellas en la costa mediterránea.',
            pt: 'Oportunidade de investimento em um projeto de resort 5 estrelas na costa do Mediterrâneo.',
            fr: 'Opportunité d\'investissement dans un projet de complexe 5 étoiles sur la côte méditerranéenne.'
        },
        location: 'Spain',
        industry: 'Real Estate',
        price: 'Inquire for details'
    },
    {
        id: '16',
        title: {
            en: 'Tech Startup Seed Round',
            de: 'Tech-Startup Seed-Runde',
            it: 'Seed Round Startup Tecnologica',
            ro: 'Rundă Seed Startup Tehnologic',
            es: 'Ronda semilla de startup tecnológica',
            pt: 'Rodada semente de startup tecnológica',
            fr: 'Tour de table d\'amorçage de startup technologique'
        },
        description: {
            en: 'Early-stage investment opportunity in a promising AI-driven healthcare platform.',
            de: 'Frühphasen-Investitionsmöglichkeit in eine vielversprechende KI-gesteuerte Gesundheitsplattform.',
            it: 'Opportunità di investimento iniziale in una promettente piattaforma sanitaria guidata dall\'IA.',
            ro: 'Oportunitate de investiție în stadiu incipient într-o platformă promițătoare de sănătate bazată pe IA.',
            es: 'Oportunidad de inversión en etapa temprana en una prometedora plataforma de atención médica impulsada por IA.',
            pt: 'Oportunidade de investimento em estágio inicial em uma promissora plataforma de saúde impulsionada por IA.',
            fr: 'Opportunité d\'investissement précoce dans une plateforme de santé prometteuse axée sur l\'IA.'
        },
        location: 'London, UK',
        industry: 'Partnership',
        price: 'Min. Ticket €50k'
    }
]
