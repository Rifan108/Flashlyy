export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'packages-offered',
    question: 'What photography and videography packages do you offer?',
    answer:
      'Flashlyy offers three distinct service categories tailored to different celebration styles: iPhone Photography & Videography for natural, social-ready storytelling; Camera Photography + iPhone Videography for a creative dual perspective; and full Camera Photography & Videography for complete cinematic wedding films and editorial coverage.',
  },
  {
    id: 'custom-combinations',
    question: 'Can we choose different photography combinations?',
    answer:
      'Yes. Every celebration has its own rhythm and scale. You can start with any of our three core service categories and discuss specific event combinations or multi-day coverage requirements directly with our team on WhatsApp.',
  },
  {
    id: 'enquire-booking',
    question: 'How can we enquire about a wedding booking?',
    answer:
      'Enquiring is effortless and direct—there is no lengthy registration or checkout process. Simply tap any WhatsApp enquiry button across the site or submit the quick event details form to start a direct conversation with Flashlyy on WhatsApp at +91 7975394745.',
  },
  {
    id: 'both-photo-video',
    question: 'Do you provide both photography and videography?',
    answer:
      'Yes. All three Flashlyy service packages include both photography and videography coverage—whether through creative iPhone production, a hybrid camera-and-iPhone workflow, or full professional camera photography and cinematography.',
  },
  {
    id: 'discuss-details',
    question: 'How can we discuss package details?',
    answer:
      'Tap "Enquire on WhatsApp" under any package card or use our direct enquiry form to share your event date, location, and preferences. We respond personally to walk you through coverage options and craft a plan aligned with your celebration.',
  },
  {
    id: 'check-availability',
    question: 'How do we check availability for our event date?',
    answer:
      'Because we take on celebrations thoughtfully to give each story personal care, availability is confirmed directly with our studio. Send us your celebration dates and venue location on WhatsApp (+91 7975394745) and we will confirm our schedule promptly.',
  },
];
