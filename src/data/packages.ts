import bridalDetailsImg from '../assets/images/bridal-details.webp';
import couplePortraitImg from '../assets/images/couple-portrait-bw.webp';
import weddingCeremonyImg from '../assets/images/wedding-ceremony.webp';

export interface PackageItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  image: string;
  imageAlt: string;
  imagePosition: string;
  isFeatured?: boolean;
  featuredLabel?: string;
  whatsappMessage: string;
}

export const PACKAGES: PackageItem[] = [
  {
    id: 'iphone-photography-videography',
    number: '01',
    title: 'iPhone Photography & Videography',
    subtitle: 'Natural & Social-First Coverage',
    description:
      'Beautifully captured moments using iPhone photography and videography, delivering a modern, natural and creative perspective of your celebration.',
    features: [
      'iPhone Photography',
      'iPhone Videography',
      'Candid Moments',
      'Creative Wedding Coverage',
      'Social Media Ready Content',
    ],
    image: bridalDetailsImg,
    imageAlt:
      'Close-up bridal portrait highlighting gold heritage jewellery, pink silk saree and mehendi-adorned hands',
    imagePosition: '50% 42%',
    whatsappMessage:
      "Hello Flashlyy! I'm interested in your iPhone Photography & Videography package. I would like to know more about the services and availability.",
  },
  {
    id: 'camera-photography-iphone-videography',
    number: '02',
    title: 'Camera Photography + iPhone Videography',
    subtitle: 'Featured Dual-Perspective Pairing',
    description:
      'The perfect combination of professional camera photography and creative iPhone videography, capturing your celebration from different perspectives.',
    features: [
      'Professional Camera Photography',
      'iPhone Videography',
      'Wedding Highlights',
      'Candid Moments',
      'Creative Content Coverage',
    ],
    image: couplePortraitImg,
    imageAlt:
      'Black-and-white editorial portrait of a wedding couple framed by glowing floating lights',
    imagePosition: '50% 18%',
    isFeatured: true,
    featuredLabel: 'Featured Combination',
    whatsappMessage:
      "Hello Flashlyy! I'm interested in your Camera Photography + iPhone Videography package. Please share the details.",
  },
  {
    id: 'camera-photography-videography',
    number: '03',
    title: 'Camera Photography & Videography',
    subtitle: 'Full Cinema & Editorial Suite',
    description:
      'A professional photography and cinematography experience designed to preserve your wedding celebrations with beautiful visuals and cinematic storytelling.',
    features: [
      'Professional Camera Photography',
      'Professional Camera Videography',
      'Candid Photography',
      'Cinematic Wedding Films',
      'Wedding Highlights',
      'Special Moments Coverage',
    ],
    image: weddingCeremonyImg,
    imageAlt:
      'Traditional wedding ceremony showing the priest, sacred floral altar, glowing lamp and groom in silk attire',
    imagePosition: '50% 35%',
    whatsappMessage:
      "Hello Flashlyy! I'm interested in your Camera Photography & Videography package. I would like to discuss my event.",
  },
];
