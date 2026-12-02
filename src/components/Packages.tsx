import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';
import { PACKAGES } from '../data/packages';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { WhatsAppButton } from './WhatsAppButton';

gsap.registerPlugin(ScrollTrigger);

export function Packages() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = gridRef.current?.querySelectorAll('[data-package-card]');
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.14,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="packages"
      ref={sectionRef}
      className="relative bg-[#EAE5DD] py-24 sm:py-28 lg:py-36 text-[#191919]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Editorial Section Header */}
        <div className="mb-14 flex flex-col gap-6 lg:mb-20 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-4 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.26em] text-[#B99A6B]">
              <span className="inline-block h-px w-6 bg-[#B99A6B]" aria-hidden="true" />
              <span>Photography &amp; Videography Packages</span>
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl xl:text-[3.5rem] font-normal leading-[1.08] text-[#191919]">
              Three Ways to Tell
              <span className="block italic font-light text-[#77736D]">Your Celebration Story.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm font-light leading-relaxed text-[#77736D]">
            Every celebration is bespoke. Explore our three core service categories and enquire
            directly on WhatsApp for tailored coverage details.
          </p>
        </div>

        {/* Packages Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-3 lg:gap-7"
        >
          {PACKAGES.map((pkg) => {
            const featured = Boolean(pkg.isFeatured);

            return (
              <motion.article
                key={pkg.id}
                data-package-card
                whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative flex flex-col overflow-hidden transition-shadow duration-500 ${
                  featured
                    ? 'bg-[#111111] text-[#F5F3EF] border border-[#B99A6B]/55 shadow-[0_28px_70px_-24px_rgba(17,17,17,0.55)] lg:-my-3'
                    : 'bg-[#F5F3EF] text-[#191919] border border-[#191919]/12 hover:border-[#B99A6B]/60'
                }`}
              >
                {/* Package Editorial Photo Header */}
                <div className="relative h-60 sm:h-64 overflow-hidden bg-[#191919]">
                  <img
                    src={pkg.image}
                    alt={pkg.imageAlt}
                    loading="lazy"
                    style={{ objectPosition: pkg.imagePosition }}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    className={`absolute inset-0 ${
                      featured
                        ? 'bg-gradient-to-t from-[#111111] via-[#111111]/35 to-[#111111]/20'
                        : 'bg-gradient-to-t from-[#111111]/70 via-[#111111]/20 to-transparent'
                    }`}
                  />

                  <div className="absolute inset-x-6 bottom-5 flex items-end justify-between gap-3">
                    <span className="font-serif text-3xl italic font-light text-[#F5F3EF]/90">
                      {pkg.number}
                    </span>

                    {featured && pkg.featuredLabel ? (
                      <span className="border border-[#B99A6B]/70 bg-[#111111]/85 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#B99A6B]">
                        {pkg.featuredLabel}
                      </span>
                    ) : (
                      <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#EAE5DD]/90">
                        {pkg.subtitle}
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-7 sm:p-8">
                  <div className="mb-5">
                    <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.22em] text-[#B99A6B]">
                      Package {pkg.number}
                    </p>
                    <h3
                      className={`font-serif text-2xl sm:text-[1.7rem] font-normal uppercase leading-snug tracking-[0.02em] ${
                        featured ? 'text-[#F5F3EF]' : 'text-[#191919]'
                      }`}
                    >
                      {pkg.title}
                    </h3>
                  </div>

                  <p
                    className={`mb-7 text-sm font-light leading-relaxed ${
                      featured ? 'text-[#EAE5DD]/80' : 'text-[#77736D]'
                    }`}
                  >
                    {pkg.description}
                  </p>

                  {/* Divider */}
                  <div
                    className={`mb-6 h-px w-full ${
                      featured ? 'bg-[#F5F3EF]/12' : 'bg-[#191919]/10'
                    }`}
                  />

                  {/* Features List */}
                  <ul className="mb-9 flex-1 space-y-3">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#B99A6B]"
                          strokeWidth={1.75}
                        />
                        <span
                          className={
                            featured ? 'font-light text-[#F5F3EF]/90' : 'font-light text-[#191919]/85'
                          }
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Direct WhatsApp CTA */}
                  <div className="pt-2">
                    <WhatsAppButton
                      label="Enquire on WhatsApp"
                      message={pkg.whatsappMessage}
                      variant={featured ? 'gold' : 'dark'}
                      showWhatsAppIcon
                      fullWidth
                    />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
