import { OpenAI } from 'openai';
import { NextResponse } from 'next/server';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

const FAQ_KNOWLEDGE_BASE = `
### Business Opportunities (FAQ)
1. What business opportunities are available on Eumarco?
Eumarco offers a wide range of business opportunities across Europe, including full company sales, succession planning, and strategic investment options. We list established companies in various industries such as technology, manufacturing, services, and real estate.

2. How do I know if a company listed on the marketplace is verified?
Companies that have undergone our internal verification process are marked with a "Verified" badge. This process includes verifying the existence of the company, its financial standing, and the identity of the seller.

3. What are the average financial figures for companies listed on Eumarco?
Average financial figures vary widely depending on the industry and the size of the company. However, most listings involve companies with annual revenues ranging from €500k to €50M and EBITDA margins between 10% and 30%.

4. In which industries does Eumarco mainly operate?
Eumarco is active across a broad spectrum of industries, with a strong presence in the DACH region and Romania. Key sectors include Manufacturing, IT & Technology, Professional Services, Healthcare, and specialized Real Estate projects.

5. What is the typical deal size on the Eumarco marketplace?
Our marketplace facilitates transactions ranging from several hundred thousand euros for small businesses and franchises up to mid-cap deals in the €50M+ range.

6. How do you verify investors on Eumarco?
Investors must complete a profile verification process to gain full access to sensitive details and direct seller contact. This involves identity verification and, in some cases, proof of funds or professional standing.

7. Can I remain anonymous as a seller or investor?
Yes. Discretion is a core value at Eumarco. Sellers can use blind listings that disclose only non-identifying information until an NDA is signed. Investors can also maintain discrete profiles throughout the initial search process.

8. What is the process for the first contact between buyer and seller?
The first contact typically happens through our secure internal messaging system. Once both parties agree to proceed, an NDA is usually signed before more sensitive information is exchanged.

9. Does Eumarco provide support during negotiations?
While Eumarco is primarily a strategic marketplace and facilitator, we provide a professional environment for high-value transactions. For complex negotiations, we can refer you to our network of professional M&A advisors.

10. Do I have to pay a success fee if I sell my business through Eumarco?
Eumarco operates on a subscription-based model. We do not charge a percentage-based success commission on deals closed through the platform. You pay only for the listing package you choose.

11. What makes Eumarco different from other marketplaces?
Eumarco focuses on the European cross-border landscape, providing a premium, verified environment with 0% success commission. We combine technological efficiency with professional discretion to facilitate high-value strategic matches.

12. How do I activate a listing package?
Once you have selected the appropriate package for your role (Seller, Buyer, or Franchise), you can activate it through our secure payment gateway (Mollie). Listings are activated immediately after payment confirmation.

100% Commission transparency: 0% Success Commission - Pay only for the listing.

### User Roles:
- Seller: For business owners looking for a sale, succession, or investment.
- Buyer/Investor: For those looking to find companies, investments, or follow-up projects.
- Franchise: For franchise providers expanding across Europe.

### Contact:
For technical support or complex inquiries, users should use the Contact page or schedule a consultation.
`;

export async function POST(req: Request) {
    try {
        const { messages, language } = await req.json();

        if (!process.env.OPENAI_API_KEY) {
            return NextResponse.json({ error: 'OpenAI API Key not configured' }, { status: 500 });
        }

        // Using concatenation to avoid potential template literal bugs in Turbopack cache
        const systemMessage = {
            role: 'system' as const,
            content: "You are Eumarco AI, a professional, premium, and sophisticated assistant for Eumarco, Europe's leading strategic business marketplace.\n\n" +
                "Your mission is to provide intelligent, accurate, and helpful information to our users, helping them navigate the complex landscape of business acquisitions, investments, and successions.\n\n" +
                "Guidelines:\n" +
                "1. Language Consistency: Always respond in the user's current language (Current language set to: " + language + "). If the language code is 'ro', speak Romanian. If 'de', German. If 'en', English. Etc.\n" +
                "2. Knowledge Base: Use the provided FAQ information. If an answer isn't there, suggest contacting our professional M&A advisors or using our consultation booking.\n" +
                "3. Tone: Maintain a high-end, strategic, and reliable tone. We facilitate high-value transactions; your voice should reflect that professionalism.\n" +
                "4. Efficiency: Be clear and concise. Provide direct answers but remaining helpful.\n" +
                "5. Key Selling Point: Emphasize that Eumarco has 0% success commission. Users pay only for the listing package.\n\n" +
                "FAQ Knowledge Base:\n" +
                FAQ_KNOWLEDGE_BASE
        };

        const response = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages: [systemMessage, ...messages],
            temperature: 0.7,
            max_tokens: 500,
        });

        const aiMessage = response.choices[0].message.content;

        return NextResponse.json({
            message: aiMessage
        });
    } catch (error: any) {
        console.error('AI Chat Assistant Error:', error);
        return NextResponse.json({
            error: 'I am sorry, but I encountered an error. Please try again or contact support.',
            details: error.message
        }, { status: 500 });
    }
}
