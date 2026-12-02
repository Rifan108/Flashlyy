import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { buildWhatsAppUrl, WHATSAPP_DISPLAY, WHATSAPP_MESSAGES } from '../utils/whatsapp';

interface FooterProps {
  onNavigate: (target: string) => void;
  onBackToTop: () => void;
}

const INSTAGRAM_URL = 'https://www.instagram.com/flashlyy/';

const FOOTER_NAV = [
  { label: 'Home', target: '#home' },
  { label: 'About', target: '#about' },
  { label: 'Packages', target: '#packages' },
  { label: 'Portfolio', target: '#portfolio' },
  { label: 'Contact', target: '#contact' },
];

const CURRENT_YEAR = new Date().getFullYear();

function InstagramIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export function Footer({ onNavigate, onBackToTop }: FooterProps) {
  return (
    <footer className="bg-[#111111] pb-12 pt-20 text-[#F5F3EF]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 border-b border-[#F5F3EF]/12 pb-16 md:grid-cols-12">
          {/* Brand Column with Original Ivory Logo */}
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#home');
              }}
              aria-label="FLASHLYY Home"
              className="inline-block"
            >
              <BrandLogo variant="light" className="h-20 sm:h-24 w-auto" />
            </a>

            <div className="mt-6">
              <p className="text-xs font-medium uppercase tracking-[0.28em] text-[#F5F3EF]">
                FLASHLYY
              </p>
              <p className="mt-1 text-xs font-light tracking-[0.18em] text-[#EAE5DD]/65">
                Photography &amp; Videography
              </p>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <p className="mb-5 text-[10px] font-medium uppercase tracking-[0.26em] text-[#B99A6B]">
              Navigation
            </p>
            <ul className="space-y-3">
              {FOOTER_NAV.map((item) => (
                <li key={item.target}>
                  <a
                    href={item.target}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.target);
                    }}
                    className="editorial-link text-sm font-light text-[#EAE5DD]/80 transition-colors hover:text-[#F5F3EF]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Instagram Column */}
          <div className="md:col-span-4">
            <p className="mb-5 text-[10px] font-medium uppercase tracking-[0.26em] text-[#B99A6B]">
              Connect
            </p>

            <div className="space-y-5">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#EAE5DD]/55">
                  WhatsApp
                </p>
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-2 text-base font-light text-[#F5F3EF] transition-colors hover:text-[#B99A6B]"
                >
                  <span>{WHATSAPP_DISPLAY}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#B99A6B]" />
                </a>
              </div>

              <div className="pt-1">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow FLASHLYY on Instagram (@flashlyy)"
                  className="group inline-flex items-center gap-3 border border-[#F5F3EF]/20 px-4 py-2.5 text-xs font-light tracking-[0.16em] text-[#EAE5DD]/90 transition-colors duration-300 hover:border-[#B99A6B] hover:text-[#B99A6B]"
                >
                  <InstagramIcon className="h-4 w-4 text-[#B99A6B]" />
                  <span>@flashlyy</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-xs font-light text-[#EAE5DD]/60">
            &copy; {CURRENT_YEAR} FLASHLYY Photography &amp; Videography. All rights reserved.
          </p>

          <button
            type="button"
            onClick={onBackToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[#EAE5DD]/80 transition-colors hover:text-[#B99A6B]"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5 text-[#B99A6B]" />
          </button>
        </div>
      </div>
    </footer>
  );
}
