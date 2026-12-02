import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
  type PortfolioItem,
} from '../data/portfolio';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { WHATSAPP_MESSAGES } from '../utils/whatsapp';
import { WhatsAppButton } from './WhatsAppButton';

gsap.registerPlugin(ScrollTrigger);

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('ALL');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredItems = useMemo(() => {
    if (activeCategory === 'ALL') return PORTFOLIO_ITEMS;
    return PORTFOLIO_ITEMS.filter((item) => item.categories.includes(activeCategory));
  }, [activeCategory]);

  const activeLightboxItem: PortfolioItem | null =
    lightboxIndex !== null && filteredItems[lightboxIndex] ? filteredItems[lightboxIndex] : null;

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handleCategoryChange = (category: PortfolioCategory) => {
    setLightboxIndex(null);
    setActiveCategory(category);
  };

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="bg-[#F5F3EF] py-24 sm:py-28 lg:py-36 text-[#191919]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Portfolio Header */}
        <div
          ref={headerRef}
          className="mb-12 flex flex-col gap-6 lg:mb-16 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <p className="mb-4 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.26em] text-[#B99A6B]">
              <span className="inline-block h-px w-6 bg-[#B99A6B]" aria-hidden="true" />
              <span>Cinematic Portfolio</span>
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl xl:text-[3.5rem] font-normal leading-[1.08] text-[#191919]">
              Stories We&apos;ve
              <span className="block italic font-light text-[#77736D]">Captured.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base font-light leading-relaxed text-[#77736D]">
            Every celebration is different. Every frame tells a story.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Portfolio categories"
          className="mb-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-b border-[#191919]/12 pb-4"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(category)}
                className={`relative pb-2 text-[11px] font-medium uppercase tracking-[0.22em] transition-colors duration-300 ${
                  isActive ? 'text-[#191919]' : 'text-[#77736D] hover:text-[#191919]'
                }`}
              >
                <span>{category}</span>
                {isActive && (
                  <motion.span
                    layoutId="portfolio-filter-indicator"
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-x-0 -bottom-[17px] h-[2px] bg-[#B99A6B]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Portfolio Grid / Empty-State Architecture */}
        <AnimatePresence mode="wait">
          {filteredItems.length === 0 ? (
            <motion.div
              key={`empty-${activeCategory}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="border border-[#191919]/12 bg-[#EAE5DD]/65 px-6 py-16 text-center sm:px-12 sm:py-24"
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#B99A6B]">
                Collection Archive
              </p>
              <h3 className="mt-4 font-serif text-3xl sm:text-4xl font-normal text-[#191919]">
                Curating {activeCategory.toLowerCase()} frames.
              </h3>
              <p className="mx-auto mt-4 max-w-lg text-sm font-light leading-relaxed text-[#77736D]">
                New photographs from upcoming wedding celebrations are currently being curated for
                this collection. Reach out on WhatsApp to request private gallery previews.
              </p>
              <div className="mt-8 flex justify-center">
                <WhatsAppButton
                  label="Request Private Previews"
                  message={WHATSAPP_MESSAGES.portfolioPrivateGallery}
                  variant="dark"
                />
              </div>
            </motion.div>
          ) : filteredItems.length === 1 ? (
            /* Single-Item Editorial Spotlight */
            <motion.div
              key={`single-${activeCategory}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 items-center gap-10 border border-[#191919]/10 bg-[#EAE5DD]/45 p-6 sm:p-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-7">
                <PortfolioCard
                  item={filteredItems[0]}
                  aspectClass={
                    filteredItems[0].aspectRatio === 'landscape' ? 'aspect-[3/2]' : 'aspect-[4/5]'
                  }
                  onOpen={() => setLightboxIndex(0)}
                />
              </div>
              <div className="lg:col-span-5 lg:pl-4">
                <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#B99A6B]">
                  {filteredItems[0].collectionTag}
                </p>
                <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-normal text-[#191919]">
                  {filteredItems[0].title}
                </h3>
                <p className="mt-4 text-sm font-light leading-relaxed text-[#77736D]">
                  {filteredItems[0].description}
                </p>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(0)}
                  className="mt-7 inline-flex items-center gap-2 border border-[#191919]/25 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#191919] transition-colors hover:border-[#191919] hover:bg-[#191919] hover:text-[#F5F3EF]"
                >
                  <Expand className="h-3.5 w-3.5" />
                  <span>View Fullscreen</span>
                </button>
              </div>
            </motion.div>
          ) : (
            /* Asymmetric Editorial Masonry Gallery */
            <motion.div
              key={`grid-${activeCategory}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-8"
            >
              {/* Featured Lead Portrait */}
              <div className="lg:col-span-7">
                <PortfolioCard
                  item={filteredItems[0]}
                  aspectClass="aspect-[2/3] lg:aspect-[5/6]"
                  onOpen={() => setLightboxIndex(0)}
                  featured
                />
              </div>

              {/* Asymmetric Right Column Stack */}
              <div className="flex flex-col gap-7 lg:col-span-5 lg:gap-8">
                {filteredItems.slice(1).map((item, idx) => (
                  <PortfolioCard
                    key={item.id}
                    item={item}
                    aspectClass={
                      item.aspectRatio === 'landscape' ? 'aspect-[3/2]' : 'aspect-[4/5]'
                    }
                    onOpen={() => setLightboxIndex(idx + 1)}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Fullscreen Lightbox Viewer */}
      <AnimatePresence>
        {activeLightboxItem && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#111111]/96 px-4 py-5 text-[#F5F3EF] backdrop-blur-md sm:px-8 sm:py-7"
          >
            {/* Top Bar */}
            <div className="mx-auto flex w-full max-w-6xl items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="font-serif text-lg italic text-[#B99A6B]">
                  0{lightboxIndex + 1} / 0{filteredItems.length}
                </span>
                <span className="hidden sm:inline-block text-[11px] uppercase tracking-[0.22em] text-[#EAE5DD]/75">
                  {activeLightboxItem.subtitle}
                </span>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close fullscreen gallery"
                className="inline-flex items-center gap-2 border border-[#F5F3EF]/25 px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-[#F5F3EF] transition-colors hover:border-[#B99A6B] hover:text-[#B99A6B]"
              >
                <span>Close</span>
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Lightbox Stage */}
            <div className="relative mx-auto flex w-full max-w-6xl flex-1 items-center justify-center py-4">
              {filteredItems.length > 1 && (
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photograph"
                  className="absolute left-0 sm:left-2 z-10 inline-flex h-11 w-11 items-center justify-center border border-[#F5F3EF]/20 bg-[#111111]/75 text-[#F5F3EF] transition-colors hover:border-[#B99A6B] hover:text-[#B99A6B]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              )}

              <motion.img
                key={activeLightboxItem.id}
                src={activeLightboxItem.image}
                alt={activeLightboxItem.alt}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="max-h-[68vh] sm:max-h-[74vh] w-auto max-w-full object-contain shadow-2xl"
              />

              {filteredItems.length > 1 && (
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photograph"
                  className="absolute right-0 sm:right-2 z-10 inline-flex h-11 w-11 items-center justify-center border border-[#F5F3EF]/20 bg-[#111111]/75 text-[#F5F3EF] transition-colors hover:border-[#B99A6B] hover:text-[#B99A6B]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              )}
            </div>

            {/* Bottom Caption */}
            <div className="mx-auto w-full max-w-2xl text-center">
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#F5F3EF]">
                {activeLightboxItem.title}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm font-light text-[#EAE5DD]/75">
                {activeLightboxItem.description}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

interface PortfolioCardProps {
  item: PortfolioItem;
  aspectClass: string;
  onOpen: () => void;
  featured?: boolean;
}

function PortfolioCard({ item, aspectClass, onOpen, featured = false }: PortfolioCardProps) {
  return (
    <article className="group flex flex-col">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open ${item.title} in fullscreen preview`}
        className={`relative w-full overflow-hidden bg-[#EAE5DD] text-left focus-visible:outline-[#B99A6B] ${aspectClass}`}
      >
        <img
          src={item.image}
          alt={item.alt}
          loading="lazy"
          style={{ objectPosition: item.objectPosition }}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
        />

        {/* Subtle editorial hover veil — clean unobstructed photo on mobile, refined hint on desktop */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111]/65 via-[#111111]/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <div className="pointer-events-none absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center border border-[#F5F3EF]/35 bg-[#111111]/55 text-[#F5F3EF] transition-transform duration-300 group-hover:scale-105 sm:hidden">
          <Expand className="h-4 w-4" />
        </div>

        <div className="pointer-events-none absolute inset-x-5 bottom-5 hidden sm:flex items-end justify-between gap-4 translate-y-2 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#B99A6B]">
              {item.subtitle}
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#F5F3EF]/90">
              View Fullscreen
            </p>
          </div>
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#F5F3EF]/35 bg-[#111111]/60 text-[#F5F3EF]">
            <Expand className="h-4 w-4" />
          </span>
        </div>
      </button>

      <div className="mt-4 flex items-baseline justify-between gap-4">
        <div>
          <h3 className={`font-serif ${featured ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'} text-[#191919]`}>
            {item.title}
          </h3>
          <p className="mt-1 text-xs font-light text-[#77736D]">{item.description}</p>
        </div>
        <span className="shrink-0 text-[10px] font-medium uppercase tracking-[0.22em] text-[#B99A6B]">
          {item.collectionTag}
        </span>
      </div>
    </article>
  );
}
