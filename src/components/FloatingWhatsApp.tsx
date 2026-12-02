import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from '../utils/whatsapp';

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.72);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with FLASHLYY on WhatsApp"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="group fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 border border-[#B99A6B]/65 bg-[#111111]/95 px-4 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F5F3EF] shadow-lg backdrop-blur-sm transition-colors duration-300 hover:bg-[#B99A6B] hover:text-[#111111] sm:bottom-7 sm:right-7"
        >
          <MessageCircle className="h-4 w-4 shrink-0 text-[#B99A6B] transition-colors group-hover:text-[#111111]" />
          <span className="hidden sm:inline">WhatsApp Enquiry</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
