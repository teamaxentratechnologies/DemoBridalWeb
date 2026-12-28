import { ArrowUp, Instagram, Mail, MessageCircle } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/studioData';
import { Reveal } from './Reveal';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Bridal Looks', href: '#bridal-looks' },
  { label: 'Before & After', href: '#transformations' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden bg-[#1A1816] pt-20 pb-10 text-[#FAF7F2] sm:pt-24">
      {/* Subtle animated ambient gradient aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-72 w-96 rounded-full bg-[#B08D57]/20 blur-[110px] animate-footer-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/5 h-64 w-80 rounded-full bg-[#D4B483]/12 blur-[100px] animate-footer-glow"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="grid gap-12 border-b border-[#FAF7F2]/12 pb-16 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="lg:col-span-5">
              <a
                href="#home"
                className="font-serif text-4xl font-normal tracking-[0.06em] text-[#FAF7F2] sm:text-5xl"
              >
                {STUDIO_CONTACT.brandName}
              </a>
              <p className="mt-5 max-w-sm text-sm leading-[1.8] text-[#FAF7F2]/68">
                International luxury bridal and editorial makeup artistry celebrating
                luminous skin, timeless elegance, and calm bridal mornings.
              </p>
              <div className="mt-7 flex items-center gap-4">
                <a
                  href={STUDIO_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center border border-[#FAF7F2]/18 text-[#FAF7F2]/80 transition-colors hover:border-[#D4B483] hover:text-[#D4B483]"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href={`https://wa.me/${STUDIO_CONTACT.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="flex h-10 w-10 items-center justify-center border border-[#FAF7F2]/18 text-[#FAF7F2]/80 transition-colors hover:border-[#D4B483] hover:text-[#D4B483]"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${STUDIO_CONTACT.email}`}
                  aria-label="Email"
                  className="flex h-10 w-10 items-center justify-center border border-[#FAF7F2]/18 text-[#FAF7F2]/80 transition-colors hover:border-[#D4B483] hover:text-[#D4B483]"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Navigation Column */}
            <div className="lg:col-span-4">
              <p className="text-xs font-medium tracking-[0.18em] text-[#D4B483]">
                Navigation
              </p>
              <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-[#FAF7F2]/75">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="transition-colors hover:text-[#FAF7F2]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Studio Column */}
            <div className="lg:col-span-3">
              <p className="text-xs font-medium tracking-[0.18em] text-[#D4B483]">
                Atelier Concierge
              </p>
              <div className="mt-5 space-y-3 text-sm text-[#FAF7F2]/75">
                <p>{STUDIO_CONTACT.displayPhone}</p>
                <p className="break-words">{STUDIO_CONTACT.email}</p>
                <p className="text-xs leading-relaxed text-[#FAF7F2]/55">
                  42 Pali Hill Promenade, Bandra West, Mumbai 400050
                </p>
                <a
                  href="#booking"
                  className="mt-4 inline-block border-b border-[#D4B483] pb-1 text-xs font-medium tracking-[0.14em] text-[#FAF7F2] transition-colors hover:text-[#D4B483]"
                >
                  Reserve Your Date
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Bottom Copyright Row */}
        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-xs text-[#FAF7F2]/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {STUDIO_CONTACT.brandName}. All rights reserved.
          </p>
          <p>Mumbai · Dubai · Destination Weddings Worldwide</p>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 text-xs tracking-[0.12em] text-[#FAF7F2]/70 transition-colors hover:text-[#D4B483]"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
