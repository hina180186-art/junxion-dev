export interface GuideTable {
  headers: string[];
  rows: string[][];
}

export interface GuideSection {
  id: string;
  heading: string;
  directAnswer: string;
  bullets?: string[];
  ordered?: string[];
  table?: GuideTable;
}

export interface GuideFaq {
  q: string;
  a: string;
}

export interface GuideArticleData {
  slug: string;
  category: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  tldr: string;
  publishedDate: string;
  updatedDate: string;
  readTime: string;
  relatedService: {
    label: string;
    href: string;
  };
  sections: GuideSection[];
  faqs: GuideFaq[];
}

export const GUIDE_AUTHOR = {
  name: 'Muhammad Mohid',
  role: 'Founder & Creative Technical Director, JUNXION',
  url: 'https://junxion.dev/studio',
} as const;

export const GUIDES: GuideArticleData[] = [
  {
    slug: 'website-development-cost-pakistan',
    category: 'Pricing & Scope',
    title: 'How Much Does a Business Website Cost in Pakistan? (Honest Breakdown)',
    seoTitle: 'Website Development Cost in Pakistan (2026 Honest Guide) | JUNXION',
    seoDescription:
      'What actually drives website development cost in Pakistan across Custom Code, WordPress, and Shopify — pages, COD, WhatsApp flows, retainers, and ownership.',
    tldr:
      'Business website costs in Pakistan depend mainly on platform (WordPress, Shopify, or custom code), page count, checkout or booking workflows, and content readiness — not generic templates. Instead of chasing vague flat rates, ask for a written fixed quote that locks deliverables, timeline, and 100% ownership before paying a deposit.',
    publishedDate: '2026-12-30',
    updatedDate: '2026-12-30',
    readTime: '6 min read',
    relatedService: {
      label: 'Custom-Coded Websites',
      href: '/services/custom-websites',
    },
    sections: [
      {
        id: 'what-drives-cost',
        heading: 'What actually determines the price of a website in Pakistan?',
        directAnswer:
          'Website pricing depends on engineering complexity rather than just the number of pages. A clean 5-page service website built with custom blocks costs far less than a bilingual e-commerce store with Cash on Delivery rules, shipping integrations, and automated WhatsApp order alerts. Scope clarity upfront eliminates surprise invoices mid-project.',
        bullets: [
          'Page count and layout uniqueness: bespoke sections vs repeated templates.',
          'Platform choice: lightweight WordPress, Shopify storefront, or custom React/TypeScript build.',
          'Lead and checkout workflows: contact forms, appointment pickers, COD forms, or WhatsApp routing.',
          'Copywriting, product uploads, and image optimization for Pakistani 4G mobile speeds.',
          'Technical SEO setup: headings, canonical URLs, XML sitemaps, JSON-LD schema, and Google Maps links.',
        ],
      },
      {
        id: 'platform-comparison',
        heading: 'How do costs compare between WordPress, Shopify, and Custom Code?',
        directAnswer:
          'WordPress generally has the lowest ongoing software overhead when you need easy page editing. Shopify adds a monthly platform subscription in exchange for hosted checkout and product management. Custom-coded sites require more careful frontend engineering upfront, yet typically run with near-zero plugin maintenance and minimal monthly hosting fees.',
        table: {
          headers: ['Factor', 'WordPress', 'Shopify', 'Custom Code (React/TS)'],
          rows: [
            ['Upfront build effort', 'Moderate (clean block setup)', 'Moderate to High (catalog + COD)', 'Higher (bespoke UI & logic)'],
            ['Monthly platform fees', 'Hosting + domain only', 'Shopify subscription + domain', 'Low/free static hosting + domain'],
            ['Plugin maintenance', 'Routine updates required', 'Mostly handled by Shopify', 'Minimal (no plugin sprawl)'],
            ['4G mobile speed', 'Good when built cleanly', 'Fast hosted infrastructure', 'Fastest lean code bundles'],
            ['Best fit', 'Service businesses & blogs', 'Physical-product e-commerce', 'Flagship sites & custom flows'],
          ],
        },
      },
      {
        id: 'hidden-retainer-traps',
        heading: 'Which hidden retainer traps should business owners avoid?',
        directAnswer:
          'The biggest cost trap is not the initial invoice — it is ongoing lock-in fees for basic changes or agency-owned domains. Always verify that your domain, hosting, Shopify account, and source code are registered directly under your business email before final payment. Never pay monthly maintenance just to keep a static site online.',
        bullets: [
          'Agency-held domains: if the developer stops replying, you risk losing your web address.',
          'Bloated multi-purpose themes: cheap builds packed with 20+ plugins break after routine updates.',
          'Mandatory monthly retainers for simple text swaps on pages you should be able to edit.',
          'Unscoped "SEO included" claims that deliver zero metadata, sitemap, or Google Business Profile setup.',
        ],
      },
      {
        id: 'ownership-checklist',
        heading: 'What should be included in a written fixed quote before you start?',
        directAnswer:
          'A serious agency sends a written fixed scope before asking for payment. That document should specify every page, mobile QA expectations, typical delivery timeline, what happens to your domain and source code at launch, and the exact communication channel for feedback — so there are no surprise charges later.',
        ordered: [
          'Exact list of pages and core sections included in the build.',
          'Target platform and whether easy self-editing is included at handover.',
          'WhatsApp, phone, or quote-form integration details (including spam protection).',
          'Technical SEO baseline: unique titles, descriptions, sitemap, and mobile layout checks.',
          'Explicit clause confirming 100% client ownership of code, design assets, domain, and logins.',
          'Clear fixed price and milestone schedule — typically 5–7 days for simple builds or 1–3 weeks for full custom sites.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why do quotes for the same website vary wildly in Pakistan?',
        a: 'Some providers resell heavy templates with zero mobile speed work, while dedicated studios design responsive layouts from scratch, test across real mobile devices, wire SEO foundations, and transfer full ownership cleanly. Always compare deliverables, not just the bottom-line figure.',
      },
      {
        q: 'Does JUNXION publish flat package prices online?',
        a: 'No. Every business has different pages, content readiness, and goals. We provide a custom fixed written quote within 24 hours after reviewing your brief so you never overpay for features you do not need.',
      },
      {
        q: 'Are domain and hosting included in website development?',
        a: 'Usually domains and platform plans (like Shopify subscriptions) are purchased directly in your business name so you own them permanently. We guide setup and connect everything cleanly.',
      },
      {
        q: 'Can I start with a simple website and expand later?',
        a: 'Yes. Starting with a focused core site (services, clear proof, WhatsApp CTA, and local SEO structure) lets you launch quickly and add stores, booking systems, or new landing pages as inquiries grow.',
      },
      {
        q: 'How long does a business website typically take to launch?',
        a: 'Landing pages and smaller brand kits typically take 3–7 days. Full business websites and Shopify stores generally take 1–3 weeks depending on content readiness and review turnaround.',
      },
    ],
  },
  {
    slug: 'custom-code-vs-wordpress-vs-shopify',
    category: 'Platform Guide',
    title: 'Custom Code vs WordPress vs Shopify: Which Platform Should Your Business Choose?',
    seoTitle: 'Custom Code vs WordPress vs Shopify for Pakistani Businesses | JUNXION',
    seoDescription:
      'Compare Custom Code (React/TypeScript), WordPress, and Shopify side-by-side on 4G mobile speed, COD checkout, editability, upkeep, and ownership.',
    tldr:
      'Choose Shopify if you sell physical products online and need fast checkout and inventory management. Choose WordPress if your team wants to publish blogs and edit pages frequently without a developer. Choose Custom Code (React/TypeScript) when maximum speed, zero plugin bloat, bespoke design, and direct WhatsApp lead conversion matter most.',
    publishedDate: '2026-12-30',
    updatedDate: '2026-12-30',
    readTime: '6 min read',
    relatedService: {
      label: 'Compare All 6 Services',
      href: '/services',
    },
    sections: [
      {
        id: 'side-by-side',
        heading: 'How do Custom Code, WordPress, and Shopify compare side-by-side?',
        directAnswer:
          'Each platform wins at a different business job. Evaluating them on real operational factors — mobile load speed on Pakistani 4G, ease of daily editing, checkout handling, ongoing maintenance, and ownership — immediately clarifies the right fit without technical guesswork.',
        table: {
          headers: ['Decision Factor', 'Custom Code', 'WordPress', 'Shopify'],
          rows: [
            ['Speed on Pakistani 4G', 'Fastest (tiny static bundles)', 'Good with clean blocks', 'Very fast hosted CDN'],
            ['Daily content editing', 'Optional CMS / studio updates', 'Very easy built-in editor', 'Very easy product admin'],
            ['E-commerce & COD', 'Custom checkout / WhatsApp', 'WooCommerce plugin setup', 'Built for COD & cards'],
            ['Plugin/security upkeep', 'Near zero', 'Routine updates & backups', 'Managed by Shopify'],
            ['Design flexibility', 'Complete freedom', 'High with custom blocks', 'Structured around themes'],
            ['Ownership at handover', '100% source code & repo', '100% files & database', '100% store account'],
          ],
        },
      },
      {
        id: 'best-for-clinics-shops',
        heading: 'Which platform fits clinics, restaurants, shops, and B2B exporters?',
        directAnswer:
          'Service-based local businesses such as clinics, gyms, law firms, and agencies benefit most from Custom Code or clean WordPress sites focused on WhatsApp booking. Retail brands shipping parcels across Pakistan almost always run smoother on Shopify. B2B exporters presenting catalogs internationally often thrive on fast custom-coded sites paired with structured quote forms.',
        bullets: [
          'Clinics & dental practices: Custom Code or lean WordPress with 2-tap WhatsApp slot booking and Google Maps setup.',
          'Apparel, cosmetics & watch brands: Shopify with Cash on Delivery optimization and mobile product pages.',
          'Restaurants & cafés: Custom Code with fast mobile menu, pickup link, and Google Business Profile integration.',
          'Content-heavy publishers & agencies: WordPress with lightweight Gutenberg blocks (no slow page builders).',
          'B2B exporters (Sialkot, Gujranwala, Lahore): Custom-coded catalog sites engineered for international trust and fast loading.',
        ],
      },
      {
        id: 'common-mistakes',
        heading: 'What are the most common platform mistakes businesses make?',
        directAnswer:
          'The two costliest mistakes are putting a 200-product apparel store on a heavily modded WordPress site when Shopify saves dozens of hours, or paying monthly Shopify fees just to display five static service pages with no checkout. Pick the tool around how customers actually buy from you.',
        bullets: [
          'Installing bloated Elementor/theme bundles with 25+ plugins that stall mid-range Android phones.',
          'Ignoring Cash on Delivery verification workflows on Shopify stores in Pakistan.',
          'Over-engineering simple brochure sites into expensive custom web apps unnecessarily.',
          'Forgetting Google Search Console, sitemap, and mobile viewport testing regardless of platform.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I switch from WordPress to Custom Code or Shopify later?',
        a: 'Yes, though moving URLs carefully requires 301 redirects so you keep existing Google rankings and links intact. Picking the right foundation early saves migration effort later.',
      },
      {
        q: 'Is WordPress still safe for business websites in 2026?',
        a: 'Yes, when built cleanly with minimal reputable plugins, hardened admin logins, and scheduled automated backups. Security risks usually come from abandoned themes and pirated plugins.',
      },
      {
        q: 'Does Shopify work well with Cash on Delivery (COD) in Pakistan?',
        a: 'Yes. Shopify supports COD out of the box and pairs cleanly with streamlined checkout forms and WhatsApp order confirmations to lower fake or unconfirmed orders.',
      },
      {
        q: 'Why does custom code load faster on Pakistani mobile data?',
        a: 'Custom React/TypeScript sites only ship the code and compressed WebP images the page actually uses — avoiding heavy page-builder CSS, unused scripts, and slow database queries on every tap.',
      },
      {
        q: 'Will Google rank a Custom Code site as well as WordPress?',
        a: 'Google ranks fast, clear, well-structured HTML — regardless of platform. With static prerendering, semantic headings, JSON-LD schema, and clean URLs, custom-coded sites often outperform bloated WordPress themes on Core Web Vitals.',
      },
    ],
  },
  {
    slug: 'google-maps-local-seo-checklist-pakistan',
    category: 'Local SEO',
    title: 'How Local Businesses in Gujranwala & Punjab Rank on Google Maps (3-Pack Checklist)',
    seoTitle: 'Google Maps Local SEO Checklist for Gujranwala & Punjab | JUNXION',
    seoDescription:
      'Step-by-step Google Business Profile & Maps 3-Pack checklist for clinics, gyms, restaurants, and shops in Gujranwala, Lahore, Sialkot, Gujrat, and Sheikhupura.',
    tldr:
      'Ranking in the Google Maps 3-Pack across Gujranwala and Punjab requires three consistent signals: a fully completed Google Business Profile matching your exact business name and category, steady real customer reviews with photo activity, and a fast mobile website linked cleanly with matching address and LocalBusiness schema.',
    publishedDate: '2026-12-30',
    updatedDate: '2026-12-30',
    readTime: '7 min read',
    relatedService: {
      label: 'SEO & Google Growth',
      href: '/services/seo-google-growth',
    },
    sections: [
      {
        id: 'gbp-setup',
        heading: 'How do you optimize a Google Business Profile for maximum local calls?',
        directAnswer:
          'Google prioritizes profiles that are accurate, active, and unmistakably relevant to the searcher’s query. Choosing the single most accurate primary category (for example, "Dental Clinic" instead of generic "Health"), listing real operating hours, adding sharp storefront photos, and linking your WhatsApp-ready website directly increases both rankings and call volume.',
        ordered: [
          'Use your exact real-world business name — do not stuff extra city keywords into the title.',
          'Select the sharpest Primary Category first, then add 2–4 relevant Secondary Categories.',
          'Fill out every attribute, service list item, product highlight, and accurate opening hours.',
          'Upload real, well-lit exterior, interior, team, and work photos every month.',
          'Add your website URL and verified phone number matching your website header and footer.',
        ],
      },
      {
        id: 'nap-consistency',
        heading: 'Why does NAP consistency matter across Gujranwala, Lahore, Sialkot & Punjab?',
        directAnswer:
          'NAP stands for Name, Address, and Phone number. When Google sees the exact same business details on your Google Business Profile, website footer, Facebook/Instagram bios, and local directories, its confidence rises. Whether you serve Gujranwala locally or reach neighboring cities like Lahore, Sialkot, Gujrat, and Sheikhupura, clean signals prevent ranking splits.',
        bullets: [
          'Keep phone formatting identical (e.g., +92 302 5175801) on your website and GBP listing.',
          'Embed or link your official Google Business Profile map URL inside your website Contact page.',
          'Add LocalBusiness JSON-LD schema with exact city, region, coordinates, and hasMap URL.',
          'Avoid creating fake duplicate city pages — instead write genuinely useful service pages mentioning the areas you actually serve.',
        ],
      },
      {
        id: 'reviews-strategy',
        heading: 'How do local businesses earn steady, authentic Google reviews?',
        directAnswer:
          'The highest-converting review workflow happens right when a customer is happiest — immediately after a completed appointment, delivery, or project handover. Send a short polite WhatsApp message with your direct Google review link, and reply to every review naturally using plain language that reflects the service provided.',
        bullets: [
          'Never buy fake reviews or run incentivized review spam — Google suspends profiles aggressively.',
          'Share a direct 1-tap GBP review link via WhatsApp right after service completion.',
          'Encourage customers to mention what service they used and share an honest photo when relevant.',
          'Respond to positive and negative reviews calmly within 48 hours to demonstrate active care.',
        ],
      },
      {
        id: 'website-signals',
        heading: 'What must your website get right to support Google Maps rankings?',
        directAnswer:
          'Google Maps does not evaluate your listing in isolation — it reads the linked website too. A slow mobile page with vague headings weakens local visibility. Fast 4G load speed, clear service headings ("Dental Implants in Gujranwala"), clickable phone/WhatsApp links, and structured FAQ and LocalBusiness schema reinforce every local search.',
        table: {
          headers: ['Website Signal', 'Why Google Uses It', 'Common Local Issue'],
          rows: [
            ['Page Speed (Core Web Vitals)', 'Mobile searchers bounce on slow 4G pages', 'Uncompressed 2MB PNGs & bloated themes'],
            ['Clear H1 & Service Pages', 'Matches exact buyer queries to your site', 'Generic "Welcome to our website" headlines'],
            ['Structured Schema (JSON-LD)', 'Clarifies location, services & contact data', 'Missing LocalBusiness / geo / hasMap data'],
            ['Direct Contact Actions', 'Turns Maps clicks into calls/chats fast', 'Buried phone numbers or broken forms'],
          ],
        },
      },
    ],
    faqs: [
      {
        q: 'How long does it take to rank in the Google Maps 3-Pack?',
        a: 'Fixes like category accuracy, profile completion, and website speed can improve impressions within weeks, while moving into the top 3 for competitive terms typically compounds over 3–6 months of consistent reviews and local authority.',
      },
      {
        q: 'Should I put keywords like "Best Cheap SEO Gujranwala" in my GBP name?',
        a: 'No. Keyword-stuffing your Google Business Profile name violates Google guidelines and frequently triggers competitors to report your listing for suspension. Use your genuine brand name.',
      },
      {
        q: 'Do I need separate websites or doorway pages for Lahore, Sialkot, and Gujrat?',
        a: 'No. Thin copy-pasted city pages hurt quality and look spammy. Keep one authoritative website stating your home base honestly and listing the Punjab cities and international clients you serve naturally.',
      },
      {
        q: 'Does responding to Google reviews actually help rankings?',
        a: 'Yes, indirectly and directly: active responses signal a trustworthy, engaged business to both Google and prospective customers reading reviews before calling.',
      },
      {
        q: 'Can a business rank locally without a website?',
        a: 'Sometimes for low-competition searches, yes — but adding a fast, clearly structured website almost always unlocks stronger Maps visibility and converts researchers who check credentials before messaging.',
      },
    ],
  },
  {
    slug: 'shopify-cod-whatsapp-orders-pakistan',
    category: 'E-Commerce',
    title: 'How to Optimize a Shopify Store in Pakistan for COD & WhatsApp Order Confirmations',
    seoTitle: 'Shopify COD & WhatsApp Order Optimization in Pakistan | JUNXION',
    seoDescription:
      'Reduce fake COD returns and boost mobile conversion on Shopify in Pakistan with streamlined checkout, trust badges, fast 4G images, and WhatsApp order alerts.',
    tldr:
      'Profitable Shopify stores in Pakistan depend on reducing friction for genuine mobile buyers while filtering out fake Cash on Delivery (COD) orders before dispatch. Clear product-page trust signals, fast compressed WebP galleries, a single-screen mobile checkout flow, and immediate WhatsApp order confirmation cut return-to-origin (RTO) losses sharply.',
    publishedDate: '2026-12-30',
    updatedDate: '2026-12-30',
    readTime: '6 min read',
    relatedService: {
      label: 'Shopify Store Development',
      href: '/services/shopify-stores',
    },
    sections: [
      {
        id: 'product-page-trust',
        heading: 'What trust elements must appear above the fold on mobile product pages?',
        directAnswer:
          'Most Pakistani e-commerce traffic arrives from Instagram, TikTok, or Facebook on mid-range Android phones. Buyers decide within seconds whether your store is trustworthy. Showing crisp product photos, exact PKR pricing, size/variant buttons, clear delivery time (e.g., 2–4 working days), and a visible COD badge directly above the fold prevents instant drop-offs.',
        bullets: [
          'Sharp compressed WebP gallery with real-world photos rather than generic supplier renders.',
          'Tap-friendly variant selector (`S / M / L / XL` or color swatches) sized ≥44px for thumbs.',
          'Explicit delivery timeline, shipping fee (or free delivery threshold), and simple exchange policy.',
          'Visible "Cash on Delivery Available" badge right next to the primary Add to Cart button.',
          'Secondary "Questions? Chat on WhatsApp" button for sizing or shade help before ordering.',
        ],
      },
      {
        id: 'reduce-fake-cod',
        heading: 'How do you cut fake COD orders and RTO losses with WhatsApp confirmations?',
        directAnswer:
          'Return-to-origin (RTO) shipping charges silently eat margins on COD stores. Confirming every order via WhatsApp before booking the courier catches fake phone numbers, accidental duplicate taps, and hesitant buyers immediately — saving both outward and return courier fees.',
        ordered: [
          'Require a complete mobile number, city selector, and clear street landmark at checkout.',
          'Trigger an instant WhatsApp order confirmation displaying item summary, total PKR, and city.',
          'Ask buyers to tap/reply "Confirm" before handing high-value COD parcels to the courier.',
          'Flag suspicious repeat cancellations or incomplete addresses for a quick verification call.',
        ],
      },
      {
        id: 'speed-on-4g',
        heading: 'Why does image compression and theme discipline matter on Pakistani 4G?',
        directAnswer:
          'Social-ad visitors bounce fast when a Shopify store takes 6 seconds to open inside the Instagram in-app browser. Oversized product PNGs, auto-playing hero videos, and stacked popup apps crush conversion rates on mobile data. Lean WebP imagery and disciplined app usage keep load times snappy.',
        table: {
          headers: ['Store Bottleneck', 'Impact on Mobile Buyers', 'Practical Fix'],
          rows: [
            ['2MB+ Product PNGs', 'Slow gallery swipes inside IG browser', 'Resize & convert to ~40–80 KB WebP'],
            ['Stacked Popup Apps', 'Blocks Buy button on small screens', 'Remove overlapping wheel/countdown popups'],
            ['Long Account Walls', 'Causes drop-off before checkout', 'Allow fast guest / 1-screen COD checkout'],
            ['Missing Size Guide', 'Triggers returns & hesitant chats', 'Add compact inline size table below variants'],
          ],
        },
      },
    ],
    faqs: [
      {
        q: 'Should Pakistani Shopify stores still offer card/bank transfer alongside COD?',
        a: 'Yes. COD stays dominant for first-time buyers, while offering bank transfer or card payment reduces RTO risk and gives returning or overseas-gifting buyers an easy prepaid option.',
      },
      {
        q: 'Does adding a WhatsApp confirmation step reduce sales?',
        a: 'Slightly reduces raw unverified order volume — and increases actual delivered profit. Serious buyers appreciate quick confirmation, while prank and duplicate orders get filtered before courier dispatch.',
      },
      {
        q: 'Are third-party COD form apps better than Shopify’s native checkout?',
        a: 'It depends on your catalog. Single-product funnels sometimes convert smoothly with a clean 1-screen COD form; multi-item apparel stores often do best with Shopify’s native checkout configured cleanly for COD.',
      },
      {
        q: 'How many apps should a healthy Shopify store install?',
        a: 'Keep it lean — every extra script slows mobile rendering. Only install apps directly tied to revenue, fulfillment, or support (e.g., reviews, WhatsApp alerts, courier sync).',
      },
      {
        q: 'How long does it take to launch a conversion-ready Shopify store?',
        a: 'A focused storefront with core collections, mobile product pages, COD setup, and WhatsApp alerts typically takes 1–2 weeks depending on product count and photography readiness.',
      },
    ],
  },
  {
    slug: 'ai-ugc-video-ads-script-framework',
    category: 'Video Ads',
    title: 'How to Structure High-Converting Short-Form & AI UGC Video Ads (0–20s Blueprint)',
    seoTitle: 'AI UGC Video Ads Script Framework (0–20s Blueprint) | JUNXION',
    seoDescription:
      'Proven 0–20 second vertical ad script framework for TikTok, Instagram Reels, and Meta ads — 3-second hook, proof demo, WhatsApp CTA, and hook testing.',
    tldr:
      'Winning TikTok, Reels, and Meta ads rarely look like polished TV commercials — they act like native 15–20 second recommendations built around three beats: a pattern-breaking hook (0–3s), tangible product proof or transformation (3–12s), and one direct WhatsApp or store CTA (12–20s). Testing 3 different hooks on the same body video finds winners faster without blowing ad spend.',
    publishedDate: '2026-12-30',
    updatedDate: '2026-12-30',
    readTime: '5 min read',
    relatedService: {
      label: 'AI UGC Video Ads',
      href: '/services/ai-ugc-ads',
    },
    sections: [
      {
        id: 'three-beats',
        heading: 'What are the 3 exact beats of a high-retention 0–20s video ad?',
        directAnswer:
          'Every high-performing vertical ad respects how aggressively viewers swipe past ads. If you lose attention in the first two seconds, the rest of the edit never gets seen. Structure every creative cleanly into Hook, Proof, and Action so viewers understand the offer immediately even with sound muted.',
        table: {
          headers: ['Timestamp', 'Beat', 'Job in the Feed', 'Visual & Caption Focus'],
          rows: [
            ['0–3s', 'Pattern-Break Hook', 'Stop the thumb scroll immediately', 'Bold problem headline + motion/close-up'],
            ['3–12s', 'Proof & Demo', 'Earn belief fast without fluff', 'Product in real use, benefit callouts, FAQ answer'],
            ['12–20s', 'Direct CTA', 'Convert interest into chat/order', 'Offer summary + "Order on WhatsApp / Shop Now"'],
          ],
        },
      },
      {
        id: 'hook-testing',
        heading: 'How do you test multiple hooks without shooting 10 separate ads?',
        directAnswer:
          'Never rebuild the entire video when testing messaging. Keep your strongest 3–20 second demo and CTA body locked, and record or generate 3 to 5 distinct 3-second opening hooks testing different angles — problem callout, myth-buster, price/value shock, or curiosity question. Swap only the opener to find winning creatives efficiently.',
        bullets: [
          'Angle 1 — Problem callout: name the exact frustration in plain everyday language.',
          'Angle 2 — Visual proof first: show the finished result or crisp texture in frame 1.',
          'Angle 3 — Objection killer: directly answer the #1 buyer hesitation ("Does it work on...?").',
          'Angle 4 — Local context: reference real local buyer habits (COD, fast delivery, clinic wait times).',
        ],
      },
      {
        id: 'urdu-vs-english',
        heading: 'When should Pakistani brands use Urdu/Roman Urdu vs English captions?',
        directAnswer:
          'Match the language your actual buyers speak in WhatsApp DMs. Mass-market e-commerce, local clinics, and regional restaurants usually convert stronger with natural Urdu/Roman Urdu voiceovers or bilingual captions. Premium B2B services, SaaS, and export-focused brands often build sharper authority with clean, simple English.',
        bullets: [
          'Always burn crisp high-contrast captions onto the video — many feed viewers watch muted.',
          'Keep subtitles out of TikTok/Reels bottom UI safe zones so buttons never cover your CTA.',
          'Use natural conversational phrasing over stiff translated textbook sentences.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is the difference between traditional UGC and AI UGC video ads?',
        a: 'Traditional UGC relies on filming human creators on phones. AI UGC uses AI-assisted voiceovers, presenter assets, product visualization, and rapid editing to test hooks and ad angles faster without studio shoot delays.',
      },
      {
        q: 'What aspect ratio should Meta, Instagram Reels, and TikTok ads use?',
        a: 'Always start with vertical 9:16 (1080×1920) designed around feed safe zones. Square (1:1) or portrait (4:5) exports can be adapted easily when running Facebook/Instagram feed placements.',
      },
      {
        q: 'Does JUNXION manage Meta/TikTok ad accounts too?',
        a: 'No — we focus strictly on creative production (scripts, hooks, AI UGC editing, and multi-hook exports). You keep full control of your own ad account and budget.',
      },
      {
        q: 'How many variations should a small business launch with?',
        a: 'Starting with 1 core video concept exported with 3 distinct opening hooks gives you clean data on which message stops scrolling without fragmenting a starter ad budget.',
      },
      {
        q: 'How fast are ad creative packages delivered?',
        a: 'Typical turnaround is 3–5 days from brief approval, including scripts, captions, hook cuts, and ready-to-upload 9:16 exports.',
      },
    ],
  },
];

export function getGuideBySlug(slug: string): GuideArticleData | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
