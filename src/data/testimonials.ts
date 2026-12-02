export interface TestimonialSlot {
  id: string;
  isPlaceholder: true;
  label: string;
  quote: string;
  authorPlaceholder: string;
  celebrationPlaceholder: string;
}

/**
 * Editorial placeholder structure ready to be replaced with verified client feedback.
 * Per studio policy, no fabricated customer names, reviews, or portraits are displayed as genuine.
 */
export const TESTIMONIAL_SLOTS: TestimonialSlot[] = [
  {
    id: 'slot-01',
    isPlaceholder: true,
    label: 'Sample Editorial Layout',
    quote:
      '“Reserved for verified couple reflections — capturing how the quiet tears, family rituals, and celebration films felt when relived months later.”',
    authorPlaceholder: 'Couple Names — To Be Added',
    celebrationPlaceholder: 'Wedding Celebration & Ceremony',
  },
  {
    id: 'slot-02',
    isPlaceholder: true,
    label: 'Sample Editorial Layout',
    quote:
      '“Reserved for verified client note — highlighting our calm presence on the wedding day and thoughtful storytelling from intimate moments to grand celebrations.”',
    authorPlaceholder: 'Couple Names — To Be Added',
    celebrationPlaceholder: 'Photography & Cinematography',
  },
];
