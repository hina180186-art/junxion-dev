export type WorkFilterCategory = 'All' | 'Websites' | 'E-Commerce' | 'Branding';

export interface WorkConcept {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  statusLabel: 'STUDIO CONCEPT';
  categories: Array<Exclude<WorkFilterCategory, 'All'>>;
  featured?: boolean;
  summary: string;
  overview: string;
  visualDirection: string;
  typographySystem: string;
  paletteSwatches: string[];
  objectives: string[];
  capabilities: string[];
}

export const WORK_FILTER_OPTIONS: WorkFilterCategory[] = [
  'All',
  'Websites',
  'E-Commerce',
  'Branding',
];

export const WORK_CONCEPTS: WorkConcept[] = [];
