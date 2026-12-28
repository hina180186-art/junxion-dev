import { Clock, MessageCircle, Play, Repeat, Users } from 'lucide-react';
import { SeoHead } from '../../components/SeoHead';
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
  return (
    <div className="relative mx-auto flex max-w-[400px] items-center justify-center py-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[320px] w-[320px] rounded-full bg-electricLime/18 blur-[100px]"
      />

      {/* Tall 3D Reels/TikTok Phone Preview */}
      <div className="relative w-[240px] rounded-[40px] bg-gradient-to-b from-zinc-400 via-zinc-700 to-zinc-600 p-[2px] shadow-[0_32px_72px_rgba(0,0,0,0.85)]">
        <div className="relative flex h-[470px] flex-col justify-between overflow-hidden rounded-[38px] border-[4px] border-black bg-gradient-to-b from-[#23271E] via-[#141612] to-[#0A0B08] p-4 text-pureWhite">
          <div className="mx-auto h-3.5 w-14 rounded-full bg-black" />

          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-electricLime/50 bg-electricLime/20 text-electricLime shadow-[0_0_28px_rgba(215,243,106,0.35)]">
              <Play className="ml-0.5 h-6 w-6 fill-electricLime" aria-hidden="true" />
            </span>
            <p className="mt-4 font-display text-lg font-bold leading-tight">
              3-Second Hook
              <br />
              Vertical Ad Format
            </p>
            <p className="mt-1.5 text-[11px] text-pureWhite/65">9:16 · TikTok, Reels &amp; Meta</p>
          </div>

          <div className="space-y-2">
            {/* Simple audio waveform */}
            <div className="flex h-6 items-end justify-center gap-1" aria-hidden="true">
              {[30, 60, 45, 85, 55, 95, 40, 72, 50, 80, 35, 65].map((h, i) => (
                <span
                  key={i}
                  className="w-1 rounded-full bg-electricLime/80"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <div className="rounded-full bg-electricLime py-2 text-center text-[11px] font-extrabold text-ink">
              Order on WhatsApp →
            </div>
          </div>
        </div>
      </div>

      {/* Honest Example Floating Pill */}
      <div className="absolute -left-2 top-16 rounded-2xl border border-electricLime/45 bg-[#151812]/92 px-3 py-2 text-[10px] font-semibold backdrop-blur-xl shadow-xl">
        <span className="font-mono text-electricLime">EXAMPLE HOOK</span>
        <p className="mt-0.5 text-pureWhite/75">Built for scroll-stop</p>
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
    description: 'Sharp hooks, clean voiceovers, dynamic captions, and tight pacing engineered to hold attention.',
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
    description: 'Every edit opens fast with a visual and copy hook tailored to stop passive scrolling.',
  },
  {
    icon: Users,
    title: 'Natural UGC Feel',
    description: 'Authentic, native social pacing that blends smoothly into feeds instead of screaming ad.',
  },
  {
    icon: MessageCircle,
    title: 'Clear WhatsApp / Shop CTA',
    description: 'Direct end-frames telling viewers exactly how to message or order right away.',
  },
  {
    icon: Repeat,
    title: 'Rapid Testing Variations',
    description: 'Flexible hook swaps and aspect ratios delivered ready for Meta & TikTok testing.',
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
    a: 'All creatives are delivered in vertical 9:16 format ideal for TikTok, Instagram Reels, Facebook Reels, and YouTube Shorts (with square/4:5 exports available on request).',
  },
  {
    q: 'Do you provide the script and hooks?',
    a: 'Yes. We write the opening hooks, body script, and call to action so you do not have to guess what works on short-form video.',
  },
  {
    q: 'How many variations do I get?',
    a: 'Exact video and hook counts are clearly listed in your custom quote based on whether you need one product test or a multi-angle pack.',
  },
  {
    q: 'Can you handle local Urdu/English ads?',
    a: 'Yes — scripts and captions can be crafted in English, Roman Urdu, or clean bilingual mixes suited to Pakistani and international buyers.',
  },
];

export function AiUgcAds() {
  return (
    <>
      <SeoHead
        title="AI UGC Video Ads | JUNXION Digital Studio"
        description="Scroll-stopping vertical AI & UGC video ad creatives for TikTok, Instagram Reels, and Meta campaigns — scripted, edited, and ready to test."
        canonicalPath="/services/ai-ugc-ads"
        jsonLd={SCHEMA}
      />

      <main className="min-h-screen overflow-x-clip bg-ink text-pureWhite">
        <ServiceHeroShell
          eyebrow="05 · Services · AI UGC Video Ads"
          titleLine1="Scroll-stopping video ads"
          titleItalic="built to sell."
          description="Creative ad production for TikTok, Instagram Reels, and Meta campaigns — engineered to earn attention and drive WhatsApp or store orders."
          primaryCtaLabel="Get video ad package"
          whatsappMessage="Hi JUNXION, I'd like pricing for AI UGC video ads."
          rightVisual={<VideoAdsHeroVisual />}
        />

        <ServiceSubNichesSection
          eyebrow="Formats"
          heading="Sub-Niches & Ad Formats"
          items={FORMATS}
        />

        <ServiceFeaturesCreamSection
          eyebrow="Creative Edge"
          heading="Why Our Ads Work"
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
          subtext="Share your product link or offer — we'll reply within 24 hours with a custom creative package."
          whatsappMessage="Hi JUNXION, I need video ad creatives for my product or service."
        />
      </main>
    </>
  );
}
