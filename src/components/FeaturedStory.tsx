import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import weddingCeremonyImg from '../assets/images/wedding-ceremony.webp';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { WHATSAPP_MESSAGES } from '../utils/whatsapp';
import { WhatsAppButton } from './WhatsAppButton';

gsap.registerPlugin(ScrollTrigger);

export function FeaturedStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgImgRef = useRef<HTMLImageElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgImgRef.current,
        { yPercent: -8, scale: 1.08 },
        {
          yPercent: 8,
          scale: 1.02,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        textRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.0,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 72%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      aria-label="Featured wedding story"
      ref={sectionRef}
      className="relative flex min-h-[72vh] w-full items-center justify-center overflow-hidden bg-[#111111] py-28 sm:py-36 text-[#F5F3EF]"
    >
      {/* Immersive Background Photograph */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          ref={bgImgRef}
          src={weddingCeremonyImg}
          alt=""
          loading="lazy"
          className="h-[116%] w-full object-cover object-center opacity-50 will-change-transform"
        />
        <div className="absolute inset-0 bg-[#111111]/65" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#111111]/70 via-transparent to-[#111111]/85" />
      </div>

      {/* Centered Editorial Statement */}
      <div
        ref={textRef}
        className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8"
      >
        <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.28em] text-[#B99A6B]">
          Timeless Storytelling
        </p>

        <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl xl:text-[4.25rem] font-normal leading-[1.08] text-[#F5F3EF]">
          Some Moments Are Too Beautiful
          <span className="block italic font-light text-[#EAE5DD]">to Forget.</span>
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-sm sm:text-base font-light leading-relaxed text-[#EAE5DD]/85">
          Let us turn your special moments into memories that last forever.
        </p>

        <div className="mt-10 flex justify-center">
          <WhatsAppButton
            label="Let's Create Your Story"
            message={WHATSAPP_MESSAGES.featuredStory}
            variant="gold"
          />
        </div>
      </div>
    </section>
  );
}
