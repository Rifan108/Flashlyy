import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import bridalDetailsImg from '../assets/images/bridal-details.webp';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const BRAND_VALUES = [
  { code: '01', label: 'Authentic Moments' },
  { code: '02', label: 'Timeless Storytelling' },
  { code: '03', label: 'Beautifully Captured' },
];

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageFrameRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const textColRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageFrameRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.05,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        imgRef.current,
        { scale: 1.08 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: imageFrameRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      const revealItems = textColRef.current?.querySelectorAll('[data-about-reveal]');
      if (revealItems && revealItems.length > 0) {
        gsap.fromTo(
          revealItems,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.11,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: textColRef.current,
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
      id="about"
      ref={sectionRef}
      className="relative bg-[#F5F3EF] py-24 sm:py-28 lg:py-36 text-[#191919]"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        {/* Asymmetric Photographic Composition */}
        <div className="lg:col-span-6">
          <div ref={imageFrameRef} className="relative mx-auto max-w-md lg:max-w-none lg:pr-8">
            {/* Subtle architectural backdrop offset */}
            <div
              aria-hidden="true"
              className="absolute -bottom-5 -right-2 sm:-bottom-7 sm:right-2 top-8 left-8 border border-[#B99A6B]/45 bg-[#EAE5DD]"
            />

            <figure className="relative overflow-hidden bg-[#EAE5DD] aspect-[2/3]">
              <img
                ref={imgRef}
                src={bridalDetailsImg}
                alt="Close-up wedding photograph showing the bride’s traditional gold jewellery, pink silk saree, and the couple’s hands"
                loading="lazy"
                className="h-full w-full object-cover object-center will-change-transform"
              />
            </figure>

            <p className="relative mt-4 flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-[#77736D]">
              <span>Editorial Frame 01</span>
              <span>Tradition &amp; Intimacy</span>
            </p>
          </div>
        </div>

        {/* Editorial Storytelling Copy */}
        <div ref={textColRef} className="lg:col-span-6 lg:pl-6">
          <p
            data-about-reveal
            className="mb-4 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.26em] text-[#B99A6B]"
          >
            <span className="inline-block h-px w-6 bg-[#B99A6B]" aria-hidden="true" />
            <span>About Flashlyy</span>
          </p>

          <h2
            data-about-reveal
            className="font-serif text-4xl sm:text-5xl xl:text-[3.5rem] font-normal leading-[1.08] text-[#191919]"
          >
            More Than Photographs.
            <span className="block italic font-light text-[#77736D]">Memories That Stay.</span>
          </h2>

          <div
            data-about-reveal
            className="mt-8 space-y-5 text-sm sm:text-base font-light leading-[1.8] text-[#77736D]"
          >
            <p>
              At Flashlyy, we believe every celebration has a story worth remembering. From the
              smallest emotional moments to the grandest wedding celebrations, we capture genuine
              emotions through photography and cinematography.
            </p>
            <p>
              Our approach combines creativity, attention to detail and storytelling to preserve
              your most meaningful memories.
            </p>
          </div>

          {/* Three Small Brand Values */}
          <div data-about-reveal className="mt-12 border-t border-[#191919]/12 pt-8">
            <ul className="space-y-4">
              {BRAND_VALUES.map((item) => (
                <li
                  key={item.code}
                  className="flex items-center gap-5 border-b border-[#191919]/10 pb-4 last:border-b-0 last:pb-0"
                >
                  <span className="font-serif text-lg italic text-[#B99A6B]">{item.code}</span>
                  <span className="h-px w-5 bg-[#191919]/25" aria-hidden="true" />
                  <span className="text-xs sm:text-sm font-medium uppercase tracking-[0.18em] text-[#191919]">
                    {item.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
