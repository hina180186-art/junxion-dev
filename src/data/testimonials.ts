export interface TestimonialEntry {
  quote: string;
  name: string;
  role: string;
  business: string;
}

/**
 * Add verified client testimonials here when ready (up to 3 render nicely).
 * While empty, TestimonialsSection renders nothing.
 */
export const TESTIMONIALS: TestimonialEntry[] = [];
