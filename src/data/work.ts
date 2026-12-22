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

/**
 * Visibility switch for /work links, sitemap entry, and the Homepage Selected Work band.
 * Flip this single boolean to `false` (or publish at least one `status: 'live'` entry below)
 * to restore Work across navigation, footer, sitemap.xml, search indexing, and Homepage.
 */
export const HIDE_WORK_UNTIL_FIRST_PROJECT = false;

/**
 * Optional toggle to feature a factual self-build entry for junxion.dev on /work.
 * Kept `false` by default until explicitly enabled by the studio owner.
 */
export const SHOW_OWN_SITE_STUDIO_PROJECT = false;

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

/** Controls whether Work appears in navigation, footer, sitemap.xml, and Homepage Selected Work. */
export const isWorkVisible: boolean = !HIDE_WORK_UNTIL_FIRST_PROJECT || publishedCount > 0;

/** Returns up to `limit` live published projects only (never coming-soon fillers). */
export function getLiveProjects(limit = 3): Project[] {
  return WORK_PROJECTS.filter((p) => p.status === 'live').slice(0, limit);
}

/**
 * Returns live projects first, then coming-soon slots up to minSlots.
 * Real live projects automatically replace coming-soon fillers first.
 */
export function getSlots(minSlots = 2): Project[] {
  const live = WORK_PROJECTS.filter((p) => p.status === 'live');
  const comingSoon = WORK_PROJECTS.filter((p) => p.status === 'coming-soon');

  if (live.length >= minSlots) {
    return live;
  }

  const filled = [...live];
  for (let i = filled.length; i < minSlots; i += 1) {
    const candidate = comingSoon[i - live.length];
    if (candidate) {
      filled.push(candidate);
    } else {
      const num = String(i + 1).padStart(2, '0');
      const fallback = DEFAULT_PLACEHOLDERS[i % DEFAULT_PLACEHOLDERS.length];
      filled.push({
        ...fallback,
        slug: `case-study-${num}`,
        title: `Case study ${num}`,
      });
    }
  }

  return filled;
}
