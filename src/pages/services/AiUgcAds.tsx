import { Clock, MessageCircle, Repeat, Users } from 'lucide-react';
import { buildServiceJsonLd, SeoHead } from '../../components/SeoHead';
import {
  ServiceFaqSection,
  ServiceFeaturesCreamSection,
  ServiceHeroShell,
  ServiceLimeCtaBand,
  ServiceSubNichesSection,
  ServiceTimelineSection,
} from '../../components/services/ServicePageParts';

const SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://junxion.dev/' },
    { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://junxion.dev/services' },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'AI UGC Video Ads',
      item: 'https://junxion.dev/services/ai-ugc-ads',
    },
  ],
};

function VideoAdsHeroVisual() {
  const scenes = [
    {
      time: '0–3s',
      label: 'Pattern-Break Hook',
      detail: 'Bold problem caption + fast visual motion that stops thumb scrolling.',
      accent: true,
    },
    {
      time: '3–12s',
      label: 'Proof & Demo',
      detail: 'Close-up product benefit, real use case, and trust badges synced to voiceover.',
      accent: false,
    },
    {
      time: '12–20s',
      label: 'Direct WhatsApp CTA',
      detail: 'Clear offer + one-tap prompt sending buyers directly to your chat or store.',
      accent: true,
    },
  ];

  return (
    <div className="relative mx-auto flex max-w-[440px] flex-col items-center gap-4 py-2 sm:flex-row sm:items-stretch">
      {/* Annotated 9:16 Storyboard Phone Frame */}
      <div className="flex w-[220px] shrink-0 flex-col justify-between overflow-hidden rounded-[36px] border-[3px] border-zinc-600/80 bg-gradient-to-b from-[#171B14] via-[#10120E] to-[#0B0C09] p-3.5 shadow-[0_28px_60px_rgba(0,0,0,0.85)]">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-electricLime px-2.5 py-0.5 font-mono text-[9px] font-bold text-ink">
            9:16 AD
          </span>
          <span className="font-mono text-[9px] text-pureWhite/55">Reels · TikTok</span>
        </div>

        <div className="my-4 space-y-2.5">
          {scenes.map((scene) => (
            <div
              key={scene.time}
              className={`rounded-2xl border p-2.5 ${
                scene.accent
                  ? 'border-electricLime/50 bg-electricLime/[0.12]'
                  : 'border-white/12 bg-white/[0.04]'
              }`}
            >
              <div className="flex items-center justify-between font-mono text-[9px]">
                <span className="font-bold text-electricLime">{scene.time}</span>
                <span className="text-pureWhite/70">{scene.label}</span>
              </div>
              <p className="mt-1 text-[10px] leading-snug text-pureWhite/75">{scene.detail}</p>
            </div>
          ))}
        </div>

        <div className="rounded-full bg-electricLime py-2 text-center text-[10px] font-extrabold text-ink">
          Order on WhatsApp →
        </div>
      </div>

      {/* Right Timeline Callout Column */}
      <div className="flex w-full flex-col justify-center space-y-3">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-electricLime">
          Ad Structure Blueprint
        </p>
        {scenes.map((scene, idx) => (
          <div
            key={scene.time}
            className="rounded-2xl border border-white/12 bg-white/[0.04] p-3.5"
          >
            <p className="font-mono text-[10px] text-electricLime">
              0{idx + 1} · {scene.time}
            </p>
            <p className="mt-0.5 font-display text-sm font-bold text-pureWhite">{scene.label}</p>
            <p className="mt-1 text-xs leading-snug text-pureWhite/65">{scene.detail}</p>
          </div>
        ))}
        <p className="font-mono text-[10px] text-pureWhite/45">
          Typical delivery: 3–5 days · Multiple hook cuts
        </p>
      </div>
    </div>
  );
}

const FORMATS = [
  {
    num: '01',
    badge: 'E-Commerce',
    title: 'TikTok & Reels Product Ads',
    description: 'Native unboxing, demo, and problem-solution vertical edits built for social feeds.',
  },
  {
    num: '02',
    badge: 'AI-Powered',
    title: 'AI Voiceover & Scripted Creatives',
    description: 'Sharp hooks, clean voiceovers, dynamic captions, and tight pacing that holds attention.',
  },
  {
    num: '03',
    badge: 'Local Biz',
    title: 'Local Service Promo Videos',
    description: 'Short promo edits for clinics, gyms, restaurants, and salons highlighting clear offers.',
  },
  {
    num: '04',
    badge: 'Campaigns',
    title: 'Meta Ad Variations & Testing',
    description: 'Multiple opening hooks exported cleanly so you can test which message converts best.',
  },
];

const FEATURES = [
  {
    icon: Clock,
    title: 'The 3-Second Hook Rule',
    description: 'Every edit opens fast with a visual and copy hook made to stop passive scrolling.',
  },
  {
    icon: Users,
    title: 'Natural UGC Feel',
    description: 'Authentic social pacing that feels native to feeds instead of a stiff studio ad.',
  },
  {
    icon: MessageCircle,
    title: 'Clear WhatsApp / Shop CTA',
    description: 'Direct end-frames telling viewers exactly how to message or place an order.',
  },
  {
    icon: Repeat,
    title: 'Testing Variations',
    description: 'Multiple hooks and ratios delivered ready for Meta & TikTok split testing.',
  },
];

const STEPS = [
  { num: '01', title: 'Concept & Script', description: 'Angles, hooks, and offer copy written clearly.' },
  { num: '02', title: 'AI & Asset Sourcing', description: 'Voiceover, product clips, and scene assembly.' },
  { num: '03', title: 'Fast-Paced Editing', description: 'Dynamic subtitles, cuts, and sound design.' },
  { num: '04', title: 'Multi-Hook Export', description: 'Variations formatted cleanly for 9:16 feeds.' },
  { num: '05', title: 'Campaign Delivery', description: 'Ready-to-upload files sent directly to you.' },
];

const FAQS = [
  {
    q: 'What platforms are these ads for?',
    a: 'All creatives are delivered in vertical 9:16 format for TikTok, Instagram Reels, Facebook Reels, and YouTube Shorts (with square/4:5 exports available).',
  },
  {
    q: 'Do you provide the script and hooks?',
    a: 'Yes. We write the opening hooks, body script, and call to action so you never have to guess what works on short-form video.',
  },
  {
    q: 'How many variations do I get?',
    a: 'Exact video and hook counts are listed clearly in your written quote based on whether you need one product test or a multi-angle pack.',
  },
  {
    q: 'Can you handle local Urdu/English ads?',
    a: 'Yes — scripts and captions can be written in English, Roman Urdu, or clean bilingual mixes suited to Pakistani and international audiences.',
  },
];

export function AiUgcAds() {
  return (
    <>
      <SeoHead
        title="AI UGC Video Ads for TikTok, Reels & Meta in Pakistan | JUNXION"
        description="Scroll-stopping vertical AI & UGC video ad creatives engineered for TikTok, Instagram Reels, and Meta ads in Pakistan — scripted, edited, and ready to convert."
        canonicalPath="/services/ai-ugc-ads"
        jsonLd={[SCHEMA, ...buildServiceJsonLd({
          name: 'AI UGC Video Ads',
          description: 'Scroll-stopping vertical AI and UGC video ad creatives for TikTok, Instagram Reels, and Meta campaigns.',
          path: '/services/ai-ugc-ads',
          faqs: FAQS,
        })]}
      />

      <main className="min-h-screen overflow-x-clip bg-ink text-pureWhite">
        <ServiceHeroShell
          eyebrow="05 · Services · AI UGC Video Ads"
          titleLine1="Scroll-stopping video ads"
          titleItalic="built to sell."
          description="Vertical ad creatives for TikTok, Instagram Reels, and Meta — scripted, edited, and designed to turn views into WhatsApp or store orders."
          primaryCtaLabel="Get video ad package"
          whatsappMessage="Hi JUNXION, I'd like pricing for AI UGC video ads."
          rightVisual={<VideoAdsHeroVisual />}
        />

        <ServiceSubNichesSection
          eyebrow="Formats"
          heading="Ad Formats We Produce"
          items={FORMATS}
        />

        <ServiceFeaturesCreamSection
          eyebrow="Creative Edge"
          heading="Why Our Ads Hold Attention"
          features={FEATURES}
          columns={4}
        />

        <ServiceTimelineSection
          eyebrow="Workflow"
          heading="Our Production Flow"
          steps={STEPS}
        />

        <ServiceFaqSection heading="Ad Creative FAQ" items={FAQS} />

        <ServiceLimeCtaBand
          heading="Need video ads that"
          italicWord="turn views into sales?"
          subtext="Share your product link or offer — get a clear custom package quote within 24 hours."
          whatsappMessage="Hi JUNXION, I need video ad creatives for my product or service."
        />
      </main>
    </>
  );
}
