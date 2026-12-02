export const WHATSAPP_NUMBER = '917975394745';
export const WHATSAPP_DISPLAY = '+91 7975394745';
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export const WHATSAPP_MESSAGES = {
  general:
    "Hello Afreez! I would like to enquire about your photography and videography services. Please share the details.",
  featuredStory:
    "Hello Afreez! Let's create a timeless story for our upcoming celebration. Please share your photography and videography details.",
  portfolioPrivateGallery:
    "Hello Afreez! I would like to view more recent work and enquire about photography and videography for our celebration.",
  finalCta:
    "Hello Afreez! I would like to talk about capturing our upcoming wedding or celebration. Please share availability and package details.",
} as const;

export function buildWhatsAppUrl(message: string = WHATSAPP_MESSAGES.general): string {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export interface EnquiryFormPayload {
  name: string;
  eventType: string;
  eventDate: string;
  location: string;
  packageName: string;
  message?: string;
}

export function buildEnquiryWhatsAppUrl(payload: EnquiryFormPayload): string {
  const lines = [
    'Hello Afreez! I would like to enquire about booking your team.',
    '',
    `Name: ${payload.name.trim()}`,
    `Event Type: ${payload.eventType.trim()}`,
    `Event Date: ${payload.eventDate.trim()}`,
    `Location: ${payload.location.trim()}`,
    `Interested Package: ${payload.packageName.trim()}`,
  ];

  if (payload.message && payload.message.trim().length > 0) {
    lines.push(`Additional Details: ${payload.message.trim()}`);
  }

  lines.push('', 'Please let me know your availability and next steps.');
  return buildWhatsAppUrl(lines.join('\n'));
}
