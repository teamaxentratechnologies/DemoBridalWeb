import { ArrowUp, Instagram, Mail, MessageCircle } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/studioData';
import { Reveal } from './Reveal';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Bridal Traditions', href: '#traditions' },
  { label: 'Wedding Functions', href: '#functions' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Packages', href: '#packages' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden bg-[#231712] pt-20 pb-10 text-[#FBF7F0] sm:pt-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-72 w-96 rounded-full bg-[#4A141E]/55 blur-[110px] animate-footer-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/5 h-64 w-80 rounded-full bg-[#C8A464]/16 blur-[100px] animate-footer-glow"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="grid gap-12 border-b border-[#E0C38A]/18 pb-16 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <a
                href="#home"
                className="font-serif text-4xl font-normal tracking-[0.06em] text-[#FBF7F0] sm:text-[2.75rem]"
              >
                {STUDIO_CONTACT.brandName}
              </a>
              <p className="mt-5 max-w-sm text-sm leading-[1.82] text-[#FBF7F0]/70">
                Dedicated luxury Indian bridal makeup artistry honoring Maharashtrian,
                North Indian, South Indian, Gujarati, Punjabi, and Bengali wedding
                heritage.
              </p>
              <div className="mt-7 flex items-center gap-4">
                <a
                  href={STUDIO_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center border border-[#E0C38A]/25 text-[#FBF7F0]/80 transition-colors hover:border-[#E0C38A] hover:text-[#E0C38A]"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href={`https://wa.me/${STUDIO_CONTACT.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="flex h-10 w-10 items-center justify-center border border-[#E0C38A]/25 text-[#FBF7F0]/80 transition-colors hover:border-[#E0C38A] hover:text-[#E0C38A]"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${STUDIO_CONTACT.email}`}
                  aria-label="Email"
                  className="flex h-10 w-10 items-center justify-center border border-[#E0C38A]/25 text-[#FBF7F0]/80 transition-colors hover:border-[#E0C38A] hover:text-[#E0C38A]"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-4">
              <p className="text-xs font-medium tracking-[0.18em] text-[#E0C38A]">
                Navigation
              </p>
              <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-[#FBF7F0]/76">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="transition-colors hover:text-[#E0C38A]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <p className="text-xs font-medium tracking-[0.18em] text-[#E0C38A]">
                Bridal Concierge
              </p>
              <div className="mt-5 space-y-3 text-sm text-[#FBF7F0]/76">
                <p>{STUDIO_CONTACT.displayPhone}</p>
                <p className="break-words">{STUDIO_CONTACT.email}</p>
                <p className="text-xs leading-relaxed text-[#FBF7F0]/58">
                  42 Pali Hill Promenade, Bandra West, Mumbai 400050
                </p>
                <a
                  href="#booking"
                  className="mt-4 inline-block border-b border-[#E0C38A] pb-1 text-xs font-medium tracking-[0.14em] text-[#FBF7F0] transition-colors hover:text-[#E0C38A]"
                >
                  Reserve Your Muhurat Date
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-xs text-[#FBF7F0]/54 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {STUDIO_CONTACT.brandName}. All rights reserved.
          </p>
          <p>Mumbai · Pune · Udaipur · Jaipur · Delhi · Dubai</p>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 text-xs tracking-[0.12em] text-[#FBF7F0]/74 transition-colors hover:text-[#E0C38A]"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
