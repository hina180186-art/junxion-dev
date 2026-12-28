import { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Heart, MessageCircle, Repeat, Share2, Users, Volume2, VolumeX } from 'lucide-react';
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

// Lightweight royalty-free Mixkit 360p MP4 (0.68 MB, HTTP 200 verified)
const DEMO_VIDEO_URL = 'https://assets.mixkit.co/videos/23327/23327-360.mp4';

function VideoAdsHeroVisual() {
  const [muted, setMuted] = useState(true);

  return (
    <div className="relative mx-auto flex max-w-[420px] items-center justify-center py-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[340px] w-[340px] rounded-full bg-electricLime/20 blur-[105px]"
      />

      {/* Floating Tall 3D Titanium Phone with real fast muted looping video */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transform: 'perspective(1200px) rotateY(-8deg) rotate(2deg)' }}
        className="relative h-[512px] w-[250px] rounded-[44px] bg-gradient-to-b from-zinc-400 via-zinc-700 to-zinc-600 p-[2px] shadow-[20px_36px_76px_rgba(0,0,0,0.88),inset_0_1px_1px_rgba(255,255,255,0.35)]"
      >
        {/* Physical side buttons */}
        <span aria-hidden="true" className="absolute -left-[3px] top-[96px] h-6 w-[3px] rounded-l bg-zinc-500" />
        <span aria-hidden="true" className="absolute -left-[3px] top-[138px] h-11 w-[3px] rounded-l bg-zinc-500" />
        <span aria-hidden="true" className="absolute -left-[3px] top-[194px] h-11 w-[3px] rounded-l bg-zinc-500" />
        <span aria-hidden="true" className="absolute -right-[3px] top-[156px] h-16 w-[3px] rounded-r bg-zinc-500" />

        <div className="relative h-full w-full overflow-hidden rounded-[42px] border-[4px] border-black bg-[#0D0F0B]">
          {/* Fast Muted Autoplaying Sample Video */}
          <video
            src={DEMO_VIDEO_URL}
            autoPlay
            muted={muted}
            loop
            playsInline
            preload="metadata"
            aria-label="Sample muted vertical product video ad preview"
            className="h-full w-full object-cover"
          />

          {/* Subtle gradient scrims for crisp readable HUD */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/82"
          />

          {/* Top Dynamic Island + Sound toggle */}
          <div className="absolute inset-x-0 top-3 flex items-center justify-between px-4">
            <span className="rounded-full bg-black/55 px-2 py-0.5 font-mono text-[8.5px] font-bold uppercase tracking-wider text-electricLime backdrop-blur-md">
              Sample Ad
            </span>
            <span className="h-4 w-14 rounded-full bg-black" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? 'Unmute video preview' : 'Mute video preview'}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-pureWhite backdrop-blur-md transition-colors hover:bg-electricLime hover:text-ink"
            >
              {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
            </button>
          </div>

          {/* Right-side native Reels/TikTok engagement HUD */}
          <div className="absolute bottom-24 right-3 flex flex-col items-center gap-3 text-pureWhite/90" aria-hidden="true">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black/45 backdrop-blur-md">
              <Heart className="h-4 w-4 text-electricLime" />
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black/45 backdrop-blur-md">
              <MessageCircle className="h-4 w-4" />
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black/45 backdrop-blur-md">
              <Share2 className="h-4 w-4" />
            </span>
          </div>

          {/* Bottom waveform + caption + WhatsApp CTA */}
          <div className="absolute inset-x-3 bottom-3 space-y-2">
            <div className="flex h-4 items-end gap-0.5" aria-hidden="true">
              {[35, 70, 48, 90, 52, 84, 42, 76, 56, 88].map((h, i) => (
                <motion.span
                  key={i}
                  animate={{ height: [`${h * 0.45}%`, `${h}%`, `${h * 0.45}%`] }}
                  transition={{ duration: 0.9 + (i % 3) * 0.25, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-1 rounded-full bg-electricLime"
                />
              ))}
            </div>
            <p className="text-[11px] font-bold leading-snug text-pureWhite drop-shadow">
              Scroll-stopping 9:16 video ad
            </p>
            <div className="rounded-full bg-electricLime py-2 text-center text-[11px] font-extrabold text-ink shadow-[0_8px_20px_rgba(215,243,106,0.35)]">
              Order on WhatsApp →
            </div>
            <div className="mx-auto h-1 w-20 rounded-full bg-white/40" aria-hidden="true" />
          </div>
        </div>
      </motion.div>

      {/* Floating Hook Badge positioned cleanly outside phone bezel */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="absolute -left-6 top-20 hidden rounded-2xl border border-electricLime/50 bg-[#151812]/92 px-3.5 py-2 text-[10px] font-semibold backdrop-blur-xl shadow-2xl sm:block"
      >
        <span className="font-mono text-electricLime">3-SEC HOOK</span>
        <p className="mt-0.5 text-pureWhite/80">Scroll-stop format</p>
      </motion.div>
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
