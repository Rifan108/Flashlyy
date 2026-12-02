import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WHY_FLASHLYY_ITEMS } from '../data/whyFlashlyy';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function WhyFlashlyy() {
  const sectionRef = useRef<HTMLElement>(null);
  const itemsRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = itemsRef.current?.querySelectorAll('[data-why-item]');
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: itemsRef.current,
              start: 'top 82%',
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
      id="why-flashlyy"
      ref={sectionRef}
      className="bg-[#F5F3EF] py-24 sm:py-28 lg:py-36 text-[#191919]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-14 max-w-2xl lg:mb-20">
          <p className="mb-4 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.26em] text-[#B99A6B]">
            <span className="inline-block h-px w-6 bg-[#B99A6B]" aria-hidden="true" />
            <span>Why Choose Flashlyy?</span>
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl xl:text-[3.5rem] font-normal leading-[1.08] text-[#191919]">
            Your Moments
            <span className="block italic font-light text-[#77736D]">Deserve More.</span>
          </h2>
        </div>

        <div
          ref={itemsRef}
          className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
        >
          {WHY_FLASHLYY_ITEMS.map((item) => (
            <div
              key={item.number}
              data-why-item
              className="group border-t border-[#191919]/15 pt-8 transition-colors duration-300 hover:border-[#B99A6B]"
            >
              <span className="block font-serif text-3xl italic font-light text-[#B99A6B]">
                {item.number}.
              </span>
              <h3 className="mt-5 font-serif text-2xl font-normal text-[#191919]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm font-light leading-relaxed text-[#77736D]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
