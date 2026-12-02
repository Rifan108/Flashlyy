import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { buildWhatsAppUrl, WHATSAPP_DISPLAY, WHATSAPP_MESSAGES } from '../utils/whatsapp';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { label: 'HOME', target: '#home' },
  { label: 'ABOUT', target: '#about' },
  { label: 'PACKAGES', target: '#packages' },
  { label: 'PORTFOLIO', target: '#portfolio' },
  { label: 'CONTACT', target: '#contact' },
];

export function Navbar({ onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (target: string) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-out ${
          scrolled
            ? 'bg-[#F5F3EF]/94 text-[#191919] backdrop-blur-md border-b border-[#191919]/10 py-3'
            : 'bg-gradient-to-b from-[#111111]/70 to-transparent text-[#F5F3EF] py-5 md:py-6'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Original FLASHLYY Brand Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#home');
            }}
            aria-label="FLASHLYY Home"
            className="relative z-10 flex items-center focus-visible:outline-[#B99A6B]"
          >
            <BrandLogo
              variant={scrolled ? 'dark' : 'light'}
              className="h-11 sm:h-12 md:h-14 w-auto transition-opacity duration-300 hover:opacity-85"
            />
          </a>

          {/* Desktop Navigation Links */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.target}
                href={link.target}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.target);
                }}
                className="editorial-link text-[11px] font-medium tracking-[0.22em] transition-opacity duration-300 hover:opacity-75"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right CTA & Mobile Menu Trigger */}
          <div className="flex items-center gap-4">
            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden sm:inline-flex items-center gap-2 border px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.22em] transition-all duration-300 ${
                scrolled
                  ? 'border-[#191919]/30 text-[#191919] hover:border-[#191919] hover:bg-[#191919] hover:text-[#F5F3EF]'
                  : 'border-[#F5F3EF]/35 text-[#F5F3EF] hover:border-[#B99A6B] hover:bg-[#B99A6B] hover:text-[#111111]'
              }`}
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`inline-flex lg:hidden items-center justify-center p-2 transition-colors ${
                scrolled ? 'text-[#191919]' : 'text-[#F5F3EF]'
              }`}
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#111111] px-6 pb-10 pt-6 text-[#F5F3EF] lg:hidden"
          >
            <div className="flex items-center justify-between">
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('#home');
                }}
              >
                <BrandLogo variant="light" className="h-12 w-auto" />
              </a>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 text-[#F5F3EF] transition-opacity hover:opacity-75"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="my-auto flex flex-col gap-5 py-8">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.target}
                  href={link.target}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * idx + 0.08, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.target);
                  }}
                  className="group flex items-baseline gap-4 border-b border-[#F5F3EF]/10 pb-4"
                >
                  <span className="font-sans text-xs tracking-[0.2em] text-[#B99A6B]">
                    0{idx + 1}
                  </span>
                  <span className="font-serif text-3xl sm:text-4xl font-light tracking-wide text-[#F5F3EF] transition-colors group-hover:text-[#B99A6B]">
                    {link.label}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4 border-t border-[#F5F3EF]/12 pt-6">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#B99A6B]">
                Direct WhatsApp Studio
              </p>
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-between border border-[#B99A6B] bg-[#B99A6B] px-6 py-4 text-xs font-medium uppercase tracking-[0.22em] text-[#111111]"
              >
                <span>Let&apos;s Talk — {WHATSAPP_DISPLAY}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
