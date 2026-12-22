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
      'Every project is custom-quoted after a short discovery conversation. Scope, integrations, and timeline determine the written fixed quote — not a generic rate card.',
  },
  {
    num: '02',
    question: 'How are delivery timelines planned?',
    answer:
      'Timelines depend on complexity and scope. Once we review your brief together, you receive an agreed milestone schedule before work starts.',
  },
  {
    num: '03',
    question: 'Who leads the project?',
    answer:
      'Every project is led by a creative and technical director from the first call to launch. You always know who is responsible, and you can reach us directly on WhatsApp, phone, or email.',
  },
  {
    num: '04',
    question: 'What does handover include?',
    answer:
      'Clean production code, agreed project files, domain and hosting accounts registered in your name, and onboarding notes as defined in your project scope.',
  },
  {
    num: '05',
    question: 'Do you work with international clients?',
    answer:
      'Yes. We collaborate remotely across time zones with clear updates over WhatsApp, phone, or email.',
  },
  {
    num: '06',
    question: 'What is needed to get started?',
    answer:
      'Just a short brief: what your business does, what the website or system should achieve, and any references you like. Send it on WhatsApp or through the brief form and expect a reply within 24 hours.',
  },
  {
    num: '07',
    question: 'Will the site work on mobile and support Google SEO?',
    answer:
      'Every site is built mobile-first with clean semantic HTML, metadata, structured data, sitemap setup, and fast loading so it works cleanly on phones and is ready for search engines to index.',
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
