import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { STUDIO_CONTACT } from '../data/studioData';

export function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const quickHref = `https://wa.me/${STUDIO_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${STUDIO_CONTACT.brandName}, I would love to enquire about bridal makeup availability.`
  )}`;

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={quickHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Enquire on WhatsApp"
          initial={{ opacity: 0, y: 20, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.92 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="group fixed bottom-5 right-5 z-40 flex h-12 items-center gap-2.5 rounded-full border border-[#D4B483]/60 bg-[#1A1816] px-4 text-[#FAF7F2] shadow-[0_12px_32px_rgba(26,24,22,0.28)] transition-all duration-300 hover:bg-[#8A6A3B] sm:bottom-7 sm:right-7 sm:h-13 sm:px-5"
        >
          <MessageCircle className="h-4 w-4 text-[#D4B483] transition-colors group-hover:text-[#FAF7F2]" />
          <span className="hidden text-xs font-medium tracking-[0.12em] sm:inline">
            WhatsApp Enquiry
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
