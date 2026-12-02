import { ArrowUpRight, MessageCircle } from 'lucide-react';
import type { ReactNode } from 'react';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../utils/whatsapp';

type ButtonVariant = 'dark' | 'light' | 'gold' | 'outline-dark' | 'outline-light';

interface WhatsAppButtonProps {
  label: string;
  message?: string;
  variant?: ButtonVariant;
  className?: string;
  showWhatsAppIcon?: boolean;
  trailingIcon?: ReactNode;
  fullWidth?: boolean;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  dark: 'bg-[#191919] text-[#F5F3EF] border border-[#191919] hover:bg-[#111111] hover:border-[#B99A6B]',
  light: 'bg-[#F5F3EF] text-[#191919] border border-[#F5F3EF] hover:bg-[#EAE5DD]',
  gold: 'bg-[#B99A6B] text-[#111111] border border-[#B99A6B] hover:bg-[#c8aa7b]',
  'outline-dark':
    'bg-transparent text-[#191919] border border-[#191919]/30 hover:border-[#191919] hover:bg-[#191919] hover:text-[#F5F3EF]',
  'outline-light':
    'bg-transparent text-[#F5F3EF] border border-[#F5F3EF]/35 hover:border-[#B99A6B] hover:bg-[#B99A6B] hover:text-[#111111]',
};

export function WhatsAppButton({
  label,
  message = WHATSAPP_MESSAGES.general,
  variant = 'dark',
  className = '',
  showWhatsAppIcon = false,
  trailingIcon,
  fullWidth = false,
}: WhatsAppButtonProps) {
  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center justify-center gap-3 px-7 py-3.5 text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em] transition-all duration-400 ease-out ${
        VARIANT_CLASSES[variant]
      } ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      {showWhatsAppIcon && (
        <MessageCircle className="h-3.5 w-3.5 shrink-0 opacity-85 transition-transform duration-300 group-hover:scale-110" />
      )}
      <span>{label}</span>
      {trailingIcon ?? (
        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </a>
  );
}
