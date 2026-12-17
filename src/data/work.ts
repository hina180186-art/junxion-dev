export type ProjectLabel = 'BUILD' | 'BRAND' | 'GROW';

export type ProjectStatus = 'coming-soon' | 'live';

export interface Project {
  slug?: string;
  title: string;
  label: ProjectLabel;
  summary?: string;
  industry?: string;
  year?: string;
  image?: string;
  imageAvifSrcSet?: string;
  imageWebpSrcSet?: string;
  imageAlt?: string;
  href?: string;
  status: ProjectStatus;
}

const DEFAULT_PLACEHOLDERS: Project[] = [
  {
    slug: 'case-study-01',
    title: 'Case study 01',
    label: 'BUILD',
    summary: 'Case study coming soon.',
    status: 'coming-soon',
  },
  {
    slug: 'case-study-02',
    title: 'Case study 02',
    label: 'BRAND',
    summary: 'Case study coming soon.',
    status: 'coming-soon',
  },
  {
    slug: 'case-study-03',
    title: 'Case study 03',
    label: 'GROW',
    summary: 'Case study coming soon.',
    status: 'coming-soon',
  },
];

/**
 * Single source of truth for case studies on Homepage ("Selected work") and /work.
 *
 * To publish a real project:
 * 1. Save a 1600x1000 px WebP cover image (16:10 aspect ratio) under public/images/work/.
 * 2. Replace one of the coming-soon slots below (or prepend a new entry) with status: 'live':
 * {
 *   slug: 'client-project',
 *   title: 'Client Project Name',
 *   label: 'BUILD', // 'BUILD' | 'BRAND' | 'GROW'
 *   summary: 'Concise one-line description of what shipped.',
 *   industry: 'Industry',
 *   year: '2026',
 *   image: '/images/work/client-cover.webp',
 *   imageAlt: 'Client Project Name desktop interface preview',
 *   href: '/work',
 *   status: 'live',
 * }
 */
export const WORK_PROJECTS: Project[] = [...DEFAULT_PLACEHOLDERS];

/** Count of live published projects (0 until real client projects are marked status: 'live'). */
export const publishedCount: number = WORK_PROJECTS.filter((p) => p.status === 'live').length;

/**
 * Returns live projects first, then coming-soon slots up to minSlots (default 3).
 * Used by both Homepage ("Selected work") and /work (Index + Grid views).
 */
export function getSlots(minSlots = 3): Project[] {
  const live = WORK_PROJECTS.filter((p) => p.status === 'live');
  const comingSoon = WORK_PROJECTS.filter((p) => p.status === 'coming-soon');
  const ordered = [...live, ...comingSoon];

  if (ordered.length >= minSlots) {
    return ordered;
  }

  const filled = [...ordered];
  for (let i = filled.length; i < minSlots; i += 1) {
    const num = String(i + 1).padStart(2, '0');
    const fallback = DEFAULT_PLACEHOLDERS[i % DEFAULT_PLACEHOLDERS.length];
    filled.push({
      ...fallback,
      slug: `case-study-${num}`,
      title: `Case study ${num}`,
    });
  }

  return filled;
}
