import bridalDetailsImg from '../assets/images/bridal-details.webp';
import couplePortraitImg from '../assets/images/couple-portrait-bw.webp';
import weddingCeremonyImg from '../assets/images/wedding-ceremony.webp';

export type PortfolioCategory =
  | 'ALL'
  | 'WEDDINGS'
  | 'CANDID MOMENTS'
  | 'CEREMONIES'
  | 'CINEMATIC STORIES';

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'ALL',
  'WEDDINGS',
  'CANDID MOMENTS',
  'CEREMONIES',
  'CINEMATIC STORIES',
];

export interface PortfolioItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
  aspectRatio: 'portrait' | 'landscape';
  objectPosition: string;
  categories: Exclude<PortfolioCategory, 'ALL'>[];
  featured?: boolean;
  collectionTag: string;
}

/**
 * Initial curated portfolio from authentic Flashlyy wedding photography.
 * New photography frames can be appended directly to this array and tagged
 * across any of the portfolio categories as future galleries are uploaded.
 */
export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'eternal-embrace-bw',
    title: 'An Eternal Embrace in Monochrome',
    subtitle: 'Cinematic Wedding Portrait',
    description:
      'Soft luminous spheres frame an intimate moment of devotion, rendered in timeless black-and-white contrast.',
    image: couplePortraitImg,
    alt: 'Black-and-white wedding couple portrait surrounded by glowing decorative spheres and draped lights',
    aspectRatio: 'portrait',
    objectPosition: '50% 18%',
    categories: ['WEDDINGS', 'CINEMATIC STORIES'],
    featured: true,
    collectionTag: 'Cinematic Stories',
  },
  {
    id: 'sacred-vows-ritual',
    title: 'Sacred Rituals & Morning Light',
    subtitle: 'Traditional Wedding Ceremony',
    description:
      'Quiet reverence before the floral altar, capturing heritage customs, brass lamps, and the serenity of wedding morning rituals.',
    image: weddingCeremonyImg,
    alt: 'Traditional wedding ceremony featuring the priest, banana leaf garland altar, brass lamp, and groom',
    aspectRatio: 'landscape',
    objectPosition: '50% 42%',
    categories: ['WEDDINGS', 'CEREMONIES'],
    collectionTag: 'Ceremonies',
  },
  {
    id: 'bridal-craft-heirlooms',
    title: 'Heirlooms, Silk & Mehendi',
    subtitle: 'Wedding Detail Photography',
    description:
      'Intricate temple gold jewellery, handwoven pink silk, and henna-painted hands woven together in an intimate close-up composition.',
    image: bridalDetailsImg,
    alt: 'Close-up of bride in traditional gold jewellery and pink silk saree holding the groom’s embellished sleeve',
    aspectRatio: 'portrait',
    objectPosition: '50% 45%',
    categories: ['WEDDINGS'],
    collectionTag: 'Weddings',
  },
];
