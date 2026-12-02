import { useState, type FormEvent } from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { PACKAGES } from '../data/packages';
import {
  buildEnquiryWhatsAppUrl,
  WHATSAPP_DISPLAY,
  WHATSAPP_MESSAGES,
} from '../utils/whatsapp';
import { WhatsAppButton } from './WhatsAppButton';

interface FormState {
  name: string;
  eventType: string;
  eventDate: string;
  location: string;
  packageName: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const EVENT_TYPES = [
  'Wedding Celebration',
  'Engagement / Pre-Wedding',
  'Traditional Ceremony',
  'Reception',
  'Intimate Celebration',
  'Other Celebration',
];

const PACKAGE_OPTIONS = [
  ...PACKAGES.map((pkg) => pkg.title),
  'Unsure — Looking for Guidance',
];

export function Contact() {
  const [form, setForm] = useState<FormState>({
    name: '',
    eventType: '',
    eventDate: '',
    location: '',
    packageName: PACKAGES[1].title,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.eventType.trim()) next.eventType = 'Please select your event type.';
    if (!form.eventDate.trim()) next.eventDate = 'Please select your event date.';
    if (!form.location.trim()) next.location = 'Please enter your celebration location.';
    if (!form.packageName.trim()) next.packageName = 'Please select a package option.';
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const whatsappUrl = buildEnquiryWhatsAppUrl(form);
    setPreparedWhatsAppUrl(whatsappUrl);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const updateField = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <>
      {/* Final Call To Action */}
      <section className="bg-[#111111] py-24 sm:py-28 lg:py-36 text-[#F5F3EF]">
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
          <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.28em] text-[#B99A6B]">
            Begin Your Story
          </p>
          <h2 className="font-serif text-4xl sm:text-6xl xl:text-[4.25rem] font-normal leading-[1.08] text-[#F5F3EF]">
            Your Story Deserves
            <span className="block italic font-light text-[#EAE5DD]">to Be Remembered.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-sm sm:text-base font-light leading-relaxed text-[#EAE5DD]/80">
            Let&apos;s capture the moments you&apos;ll cherish for a lifetime.
          </p>
          <div className="mt-10 flex justify-center">
            <WhatsAppButton
              label="Talk to Flashlyy"
              message={WHATSAPP_MESSAGES.finalCta}
              variant="gold"
              showWhatsAppIcon
            />
          </div>
        </div>
      </section>

      {/* Direct WhatsApp & Optional Structured Enquiry Form */}
      <section id="contact" className="bg-[#EAE5DD] py-24 sm:py-28 lg:py-32 text-[#191919]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
          {/* Direct Concierge Column */}
          <div className="lg:col-span-5">
            <p className="mb-4 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.26em] text-[#B99A6B]">
              <span className="inline-block h-px w-6 bg-[#B99A6B]" aria-hidden="true" />
              <span>Book Your Date</span>
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-normal leading-[1.08] text-[#191919]">
              Simple, Direct
              <span className="block italic font-light text-[#77736D]">WhatsApp Enquiries.</span>
            </h2>

            <p className="mt-6 text-sm sm:text-base font-light leading-relaxed text-[#77736D]">
              We believe booking your wedding storytellers should feel personal and effortless. No
              complex portals—connect directly with Flashlyy on WhatsApp or share your event details
              beside this.
            </p>

            <div className="mt-10 border-t border-[#191919]/15 pt-8">
              <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#77736D]">
                WhatsApp Studio Line
              </p>
              <a
                href={`https://wa.me/917975394745?text=${encodeURIComponent(WHATSAPP_MESSAGES.general)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-3 font-serif text-3xl text-[#191919] transition-colors hover:text-[#B99A6B]"
              >
                <span>{WHATSAPP_DISPLAY}</span>
                <ArrowUpRight className="h-5 w-5 text-[#B99A6B]" />
              </a>

              <div className="mt-7">
                <WhatsAppButton
                  label="Enquire Now on WhatsApp"
                  message={WHATSAPP_MESSAGES.general}
                  variant="dark"
                  showWhatsAppIcon
                />
              </div>
            </div>
          </div>

          {/* Optional Event Enquiry Form -> Redirects directly to WhatsApp */}
          <div className="lg:col-span-7">
            <form
              noValidate
              onSubmit={handleSubmit}
              className="border border-[#191919]/12 bg-[#F5F3EF] p-7 sm:p-10"
            >
              <div className="mb-8 border-b border-[#191919]/10 pb-5">
                <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#B99A6B]">
                  Event Enquiry Form
                </p>
                <p className="mt-2 text-sm font-light text-[#77736D]">
                  Share your celebration details below and continue straight into WhatsApp with your
                  message prefilled.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Name */}
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="mb-2 block text-[11px] font-medium uppercase tracking-[0.2em] text-[#191919]"
                  >
                    Name *
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="Your full name"
                    className="min-h-[44px] w-full border-b border-[#191919]/25 bg-transparent py-2.5 text-sm text-[#191919] placeholder:text-[#77736D]/60 focus:border-[#B99A6B] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-[#9b3b3b]" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Event Type */}
                <div>
                  <label
                    htmlFor="enquiry-event-type"
                    className="mb-2 block text-[11px] font-medium uppercase tracking-[0.2em] text-[#191919]"
                  >
                    Event Type *
                  </label>
                  <select
                    id="enquiry-event-type"
                    required
                    value={form.eventType}
                    onChange={(e) => updateField('eventType', e.target.value)}
                    className="min-h-[44px] w-full border-b border-[#191919]/25 bg-transparent py-2.5 text-sm text-[#191919] focus:border-[#B99A6B] focus:outline-none"
                  >
                    <option value="" className="bg-[#F5F3EF] text-[#191919]">
                      Select celebration type
                    </option>
                    {EVENT_TYPES.map((type) => (
                      <option key={type} value={type} className="bg-[#F5F3EF] text-[#191919]">
                        {type}
                      </option>
                    ))}
                  </select>
                  {errors.eventType && (
                    <p className="mt-1.5 text-xs text-[#9b3b3b]" role="alert">
                      {errors.eventType}
                    </p>
                  )}
                </div>

                {/* Event Date */}
                <div>
                  <label
                    htmlFor="enquiry-date"
                    className="mb-2 block text-[11px] font-medium uppercase tracking-[0.2em] text-[#191919]"
                  >
                    Event Date *
                  </label>
                  <input
                    id="enquiry-date"
                    type="date"
                    required
                    value={form.eventDate}
                    onChange={(e) => updateField('eventDate', e.target.value)}
                    className="min-h-[44px] w-full border-b border-[#191919]/25 bg-transparent py-2.5 text-sm text-[#191919] focus:border-[#B99A6B] focus:outline-none"
                  />
                  {errors.eventDate && (
                    <p className="mt-1.5 text-xs text-[#9b3b3b]" role="alert">
                      {errors.eventDate}
                    </p>
                  )}
                </div>

                {/* Location */}
                <div>
                  <label
                    htmlFor="enquiry-location"
                    className="mb-2 block text-[11px] font-medium uppercase tracking-[0.2em] text-[#191919]"
                  >
                    Location *
                  </label>
                  <input
                    id="enquiry-location"
                    type="text"
                    required
                    value={form.location}
                    onChange={(e) => updateField('location', e.target.value)}
                    placeholder="City or venue"
                    className="min-h-[44px] w-full border-b border-[#191919]/25 bg-transparent py-2.5 text-sm text-[#191919] placeholder:text-[#77736D]/60 focus:border-[#B99A6B] focus:outline-none"
                  />
                  {errors.location && (
                    <p className="mt-1.5 text-xs text-[#9b3b3b]" role="alert">
                      {errors.location}
                    </p>
                  )}
                </div>

                {/* Interested Package */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="enquiry-package"
                    className="mb-2 block text-[11px] font-medium uppercase tracking-[0.2em] text-[#191919]"
                  >
                    Interested Package *
                  </label>
                  <select
                    id="enquiry-package"
                    required
                    value={form.packageName}
                    onChange={(e) => updateField('packageName', e.target.value)}
                    className="min-h-[44px] w-full border-b border-[#191919]/25 bg-transparent py-2.5 text-sm text-[#191919] focus:border-[#B99A6B] focus:outline-none"
                  >
                    {PACKAGE_OPTIONS.map((pkg) => (
                      <option key={pkg} value={pkg} className="bg-[#F5F3EF] text-[#191919]">
                        {pkg}
                      </option>
                    ))}
                  </select>
                  {errors.packageName && (
                    <p className="mt-1.5 text-xs text-[#9b3b3b]" role="alert">
                      {errors.packageName}
                    </p>
                  )}
                </div>

                {/* Additional Message */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="enquiry-message"
                    className="mb-2 block text-[11px] font-medium uppercase tracking-[0.2em] text-[#191919]"
                  >
                    Additional Message
                  </label>
                  <textarea
                    id="enquiry-message"
                    rows={3}
                    value={form.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    placeholder="Share ceremony schedule, multi-day details, or any questions..."
                    className="w-full resize-none border-b border-[#191919]/25 bg-transparent py-2.5 text-sm text-[#191919] placeholder:text-[#77736D]/60 focus:border-[#B99A6B] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-3 border border-[#191919] bg-[#191919] px-7 py-4 text-[11px] font-medium uppercase tracking-[0.22em] text-[#F5F3EF] transition-colors duration-300 hover:border-[#B99A6B] hover:bg-[#111111]"
                >
                  <MessageCircle className="h-4 w-4 text-[#B99A6B]" />
                  <span>Continue to WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>

                <span className="text-xs font-light text-[#77736D]">
                  Opens WhatsApp directly with your details.
                </span>
              </div>

              {preparedWhatsAppUrl && (
                <div className="mt-5 border border-[#B99A6B]/45 bg-[#EAE5DD]/55 p-4 text-xs text-[#191919]">
                  If WhatsApp did not open automatically in a new tab,{' '}
                  <a
                    href={preparedWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium underline decoration-[#B99A6B] underline-offset-4 hover:text-[#B99A6B]"
                  >
                    tap here to open your prefilled WhatsApp enquiry
                  </a>
                  .
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
