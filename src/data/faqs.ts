export interface HomepageFaqItem {
  num: string;
  question: string;
  answer: string;
}

export const HOMEPAGE_FAQS: HomepageFaqItem[] = [
  {
    num: '01',
    question: 'How are projects scoped and priced?',
    answer:
      'Every project is custom-quoted after an initial conversation. Scope and complexity determine the proposal—not a generic rate card.',
  },
  {
    num: '02',
    question: 'How are delivery timelines planned?',
    answer:
      'Timelines depend on complexity and scope. Once we review your brief together, you receive an agreed milestone schedule before work starts.',
  },
  {
    num: '03',
    question: 'Who will I work with?',
    answer:
      'Every project is led by a senior creative and technical director from the first call to launch. You always know who is responsible, and you can reach us directly on WhatsApp, phone or email.',
  },
  {
    num: '04',
    question: 'What does handover include?',
    answer:
      'Clean production code, agreed project files, and onboarding notes as defined in your project scope.',
  },
  {
    num: '05',
    question: 'Do you work with international clients?',
    answer:
      'Yes. We collaborate remotely across time zones with clear updates over WhatsApp, phone, or email.',
  },
  {
    num: '06',
    question: 'What do I need to get started?',
    answer:
      'Just a short brief: what your business does, what you want the website to achieve, and a few sites you like. Send it on WhatsApp or through the form above and you will get a reply within 24 hours.',
  },
  {
    num: '07',
    question: 'Will my website work on mobile and show up on Google?',
    answer:
      'Every site is built mobile-first with a clean structure, fast loading and SEO foundations, so it works well on phones and is ready for Google to understand.',
  },
];

export function buildFaqPageSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOMEPAGE_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}
