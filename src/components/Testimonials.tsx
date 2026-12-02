import { TESTIMONIAL_SLOTS } from '../data/testimonials';
import { WHATSAPP_MESSAGES } from '../utils/whatsapp';
import { WhatsAppButton } from './WhatsAppButton';

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="bg-[#EAE5DD] py-24 sm:py-28 lg:py-32 text-[#191919]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col gap-6 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-4 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.26em] text-[#B99A6B]">
              <span className="inline-block h-px w-6 bg-[#B99A6B]" aria-hidden="true" />
              <span>Kind Words</span>
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-normal leading-[1.08] text-[#191919]">
              Couple Reflections
              <span className="block italic font-light text-[#77736D]">&amp; Shared Stories.</span>
            </h2>
          </div>

          <p className="max-w-md border border-[#191919]/15 bg-[#F5F3EF] px-4 py-2.5 text-[11px] uppercase tracking-[0.18em] text-[#77736D]">
            Sample Layout — Ready for Verified Couple Testimonials
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {TESTIMONIAL_SLOTS.map((slot) => (
            <blockquote
              key={slot.id}
              className="flex flex-col justify-between border border-[#191919]/12 bg-[#F5F3EF] p-8 sm:p-10"
            >
              <div>
                <div className="mb-6 flex items-center justify-between gap-4 border-b border-[#191919]/10 pb-4">
                  <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#B99A6B]">
                    {slot.label}
                  </span>
                  <span className="font-serif text-2xl italic text-[#B99A6B]/70" aria-hidden="true">
                    &ldquo;&rdquo;
                  </span>
                </div>

                <p className="font-serif text-2xl sm:text-[1.7rem] font-normal italic leading-relaxed text-[#191919]">
                  {slot.quote}
                </p>
              </div>

              <footer className="mt-8 border-t border-[#191919]/10 pt-5">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#191919]">
                  {slot.authorPlaceholder}
                </p>
                <p className="mt-1 text-xs font-light text-[#77736D]">
                  {slot.celebrationPlaceholder}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-5 border-t border-[#191919]/12 pt-8 sm:flex-row sm:items-center">
          <p className="text-sm font-light text-[#77736D]">
            Want to see recent wedding work or client references before booking? Ask our team
            directly.
          </p>
          <WhatsAppButton
            label="Ask on WhatsApp"
            message={WHATSAPP_MESSAGES.portfolioPrivateGallery}
            variant="outline-dark"
          />
        </div>
      </div>
    </section>
  );
}
