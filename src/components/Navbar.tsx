import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { MagneticButton } from './MagneticButton';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Bridal Looks', href: '#bridal-looks' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);

      const offsets = NAV_LINKS.map((link) => {
        const el = document.querySelector(link.href);
        if (!el) return { href: link.href, top: Infinity };
        return { href: link.href, top: Math.abs(el.getBoundingClientRect().top - 120) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0]) setActiveSection(offsets[0].href);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLinkClick = (href: string) => {
    setMenuOpen(false);
    setActiveSection(href);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-[#1A1816]/10 bg-[#FAF7F2]/92 py-3.5 text-[#1A1816] backdrop-blur-md'
            : 'border-b border-transparent bg-transparent py-5 text-[#FAF7F2]'
        }`}
      >
        <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#home"
            onClick={() => handleLinkClick('#home')}
            className="whitespace-nowrap shrink-0 font-serif text-2xl font-medium tracking-[0.06em] transition-opacity hover:opacity-80 sm:text-[1.65rem]"
          >
            Aurelia Atelier
          </a>

          {/* Zone 2: Clean single-line editorial navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-5 xl:gap-7 lg:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleLinkClick(link.href)}
                  className={`group relative whitespace-nowrap shrink-0 py-1 text-[13px] tracking-[0.04em] transition-colors duration-200 ${
                    scrolled
                      ? isActive
                        ? 'text-[#1A1816]'
                        : 'text-[#5C544B] hover:text-[#1A1816]'
                      : isActive
                        ? 'text-[#FAF7F2]'
                        : 'text-[#FAF7F2]/80 hover:text-[#FAF7F2]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 h-px bg-[#B08D57] transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary CTA + Mobile Toggle */}
          <div className="flex shrink-0 items-center gap-3">
            <div className="hidden lg:block">
              <MagneticButton strength={0.18}>
                <a
                  href="#booking"
                  className={`inline-flex whitespace-nowrap shrink-0 items-center px-5 py-2.5 text-xs font-medium tracking-[0.12em] transition-all duration-300 ${
                    scrolled
                      ? 'bg-[#1A1816] text-[#FAF7F2] hover:bg-[#8A6A3B]'
                      : 'border border-[#FAF7F2]/45 bg-[#1A1816]/30 text-[#FAF7F2] backdrop-blur-sm hover:border-[#D4B483] hover:bg-[#FAF7F2] hover:text-[#1A1816]'
                  }`}
                >
                  Book Appointment
                </a>
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className={`flex h-11 w-11 items-center justify-center transition-colors lg:hidden ${
                scrolled ? 'text-[#1A1816]' : 'text-[#FAF7F2]'
              }`}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen luxury menu drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#1A1816] px-7 pb-10 pt-28 text-[#FAF7F2] lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleLinkClick(link.href)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + idx * 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="border-b border-[#FAF7F2]/10 py-3.5 font-serif text-3xl font-normal tracking-wide text-[#FAF7F2] transition-colors hover:text-[#D4B483]"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.45 }}
              className="flex flex-col gap-4"
            >
              <a
                href="#booking"
                onClick={() => setMenuOpen(false)}
                className="flex h-12 w-full items-center justify-center bg-[#D4B483] text-xs font-medium tracking-[0.14em] text-[#1A1816] transition-colors hover:bg-[#FAF7F2]"
              >
                Book Your Appointment
              </a>
              <p className="text-center text-xs tracking-[0.14em] text-[#FAF7F2]/60">
                Mumbai · Dubai · Destination Weddings
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
