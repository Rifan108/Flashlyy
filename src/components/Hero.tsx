import { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';
import couplePortraitImg from '../assets/images/couple-portrait-bw.webp';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { WHATSAPP_MESSAGES } from '../utils/whatsapp';
import { WhatsAppButton } from './WhatsAppButton';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  revealStarted: boolean;
  onExploreClick: () => void;
}

export function Hero({ revealStarted, onExploreClick }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaWrapRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const copyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLButtonElement>(null);

  const prefersReducedMotion = useReducedMotion();

  // Prepare hidden start positions cleanly behind the intro veil so there is zero flash when it lifts
  useLayoutEffect(() => {
    if (prefersReducedMotion || revealStarted) return;

    const ctx = gsap.context(() => {
      gsap.set(mediaWrapRef.current, { scale: 1.07, opacity: 0.75 });
      gsap.set([labelRef.current, copyRef.current, ctaRef.current, scrollIndicatorRef.current], {
        opacity: 0,
        y: 18,
      });
      gsap.set([line1Ref.current, line2Ref.current], { yPercent: 105, opacity: 0 });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion, revealStarted]);

  useEffect(() => {
    if (!revealStarted || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.18, defaults: { ease: 'power3.out' } });

      tl.to(
        mediaWrapRef.current,
        { scale: 1, opacity: 1, duration: 1.45, ease: 'power2.out' },
        0
      )
        .to(labelRef.current, { y: 0, opacity: 1, duration: 0.85 }, 0.08)
        .to(
          [line1Ref.current, line2Ref.current],
          { yPercent: 0, opacity: 1, duration: 1.0, stagger: 0.14 },
          0.16
        )
        .to(copyRef.current, { y: 0, opacity: 1, duration: 0.9 }, 0.42)
        .to(ctaRef.current, { y: 0, opacity: 1, duration: 0.85 }, 0.56)
        .to(scrollIndicatorRef.current, { opacity: 1, y: 0, duration: 0.8 }, 0.72);

      // Subtle cinematic scroll parallax
      gsap.to(mediaWrapRef.current, {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(contentRef.current, {
        y: -32,
        opacity: 0.35,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [revealStarted, prefersReducedMotion]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full items-end lg:items-center overflow-hidden bg-[#111111] text-[#F5F3EF]"
    >
      {/* Subtle full-bleed ambient atmosphere behind the focal composition */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={couplePortraitImg}
          alt=""
          className="h-full w-full scale-110 object-cover object-[50%_20%] opacity-15 blur-2xl"
        />
        <div className="absolute inset-0 bg-[#111111]/65" />
      </div>

      {/* Primary Hero Photograph — sharp native framing on desktop, full-bleed on mobile */}
      <div
        ref={mediaWrapRef}
        className="pointer-events-none absolute inset-0 lg:left-auto lg:right-0 lg:w-[58%] xl:w-[54%] will-change-transform"
      >
        <img
          src={couplePortraitImg}
          alt="Wedding couple portrait captured in dramatic black and white surrounded by glowing lights"
          fetchPriority="high"
          className="h-full w-full object-cover object-[50%_18%]"
        />
        {/* Seamless dark feathering so photograph melts into the obsidian stage without hard borders */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/45 to-[#111111]/35 lg:hidden" />
        <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#111111] via-[#111111]/30 to-[#111111]/40" />
        <div className="hidden lg:block absolute inset-0 bg-gradient-to-t from-[#111111]/90 via-transparent to-[#111111]/55" />
      </div>

      {/* Editorial Typography & Primary CTAs */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-20 pt-28 sm:px-8 sm:pb-24 lg:px-12 lg:py-24"
      >
        <div className="max-w-xl xl:max-w-2xl">
          <p
            ref={labelRef}
            className="mb-5 flex items-center gap-3 text-[10px] sm:text-xs font-medium uppercase tracking-[0.28em] text-[#B99A6B]"
          >
            <span className="inline-block h-px w-7 bg-[#B99A6B]/80" aria-hidden="true" />
            <span>FLASHLYY — PHOTOGRAPHY &amp; VIDEOGRAPHY</span>
          </p>

          <h1 className="font-serif text-[2.85rem] sm:text-6xl md:text-7xl xl:text-[5.25rem] font-normal leading-[1.03] tracking-[-0.025em] text-[#F5F3EF]">
            <span className="block overflow-hidden">
              <span ref={line1Ref} className="block will-change-transform">
                Every Frame.
              </span>
            </span>
            <span className="block overflow-hidden">
              <span
                ref={line2Ref}
                className="block italic font-light text-[#EAE5DD] will-change-transform"
              >
                A Forever Story.
              </span>
            </span>
          </h1>

          <p
            ref={copyRef}
            className="mt-6 max-w-md text-sm sm:text-base font-light leading-relaxed text-[#EAE5DD]/85"
          >
            We capture the emotions, traditions and beautiful moments that make your story
            uniquely yours.
          </p>

          <div ref={ctaRef} className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4">
            <button
              type="button"
              onClick={onExploreClick}
              className="inline-flex items-center justify-center border border-[#F5F3EF] bg-[#F5F3EF] px-7 py-3.5 text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em] text-[#191919] transition-all duration-400 hover:bg-[#EAE5DD] hover:border-[#EAE5DD]"
            >
              Explore Our Work
            </button>

            <WhatsAppButton
              label="Book Your Date"
              message={WHATSAPP_MESSAGES.general}
              variant="outline-light"
            />
          </div>
        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <button
        ref={scrollIndicatorRef}
        type="button"
        onClick={onExploreClick}
        aria-label="Scroll down to discover Flashlyy"
        className="group absolute bottom-5 left-1/2 z-10 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-[#EAE5DD]/70 transition-colors hover:text-[#B99A6B]"
      >
        <span>Scroll</span>
        <ArrowDown
          className={`h-3.5 w-3.5 text-[#B99A6B] ${
            prefersReducedMotion ? '' : 'animate-bounce'
          }`}
          style={prefersReducedMotion ? undefined : { animationDuration: '2.4s' }}
        />
      </button>
    </section>
  );
}
