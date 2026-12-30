import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { STUDIO_CONTACT } from '../data/studioData';
import { MagneticButton } from './MagneticButton';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Traditions', href: '#traditions' },
  { label: 'Functions', href: '#functions' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Packages', href: '#packages' },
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
        return { href: link.href, top: Math.abs(el.getBoundingClientRect().top - 130) };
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
            ? 'border-b border-[#231712]/10 bg-[#FBF7F0]/94 py-3.5 text-[#231712] backdrop-blur-md'
            : 'border-b border-transparent bg-transparent py-5 text-[#FBF7F0]'
        }`}
      >
        <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#home"
            onClick={() => handleLinkClick('#home')}
            className="whitespace-nowrap shrink-0 font-serif text-2xl font-medium tracking-[0.06em] transition-opacity hover:opacity-85 sm:text-[1.65rem]"
          >
            {STUDIO_CONTACT.shortBrand}
          </a>

          {/* Zone 2: Clean single-line links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-5 lg:flex xl:gap-7"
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
                        ? 'text-[#4A141E] font-medium'
                        : 'text-[#5C483E] hover:text-[#231712]'
                      : isActive
                        ? 'text-[#FBF7F0]'
                        : 'text-[#FBF7F0]/80 hover:text-[#FBF7F0]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 h-px transition-all duration-300 ${
                      scrolled ? 'bg-[#8C682F]' : 'bg-[#E0C38A]'
                    } ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary CTA & Mobile Trigger */}
          <div className="flex shrink-0 items-center gap-3">
            <div className="hidden lg:block">
              <MagneticButton strength={0.16}>
                <a
                  href="#booking"
                  className={`inline-flex whitespace-nowrap shrink-0 items-center px-5 py-2.5 text-xs font-medium tracking-[0.12em] transition-all duration-300 ${
                    scrolled
                      ? 'bg-[#4A141E] text-[#FBF7F0] hover:bg-[#330D14]'
                      : 'border border-[#E0C38A]/55 bg-[#330D14]/35 text-[#FBF7F0] backdrop-blur-sm hover:border-[#E0C38A] hover:bg-[#E0C38A] hover:text-[#231712]'
                  }`}
                >
                  Book Your Date
                </a>
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className={`flex h-11 w-11 items-center justify-center transition-colors lg:hidden ${
                scrolled ? 'text-[#231712]' : 'text-[#FBF7F0]'
              }`}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen deep maroon drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#330D14] px-7 pb-10 pt-28 text-[#FBF7F0] lg:hidden editorial-grain"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleLinkClick(link.href)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.04 + idx * 0.045,
                    duration: 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="border-b border-[#FBF7F0]/12 py-3.5 font-serif text-3xl font-normal tracking-wide text-[#FBF7F0] transition-colors hover:text-[#E0C38A]"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.38, duration: 0.4 }}
              className="flex flex-col gap-4"
            >
              <a
                href="#booking"
                onClick={() => setMenuOpen(false)}
                className="flex h-12 w-full items-center justify-center bg-[#E0C38A] text-xs font-medium tracking-[0.14em] text-[#231712] transition-colors hover:bg-[#FBF7F0]"
              >
                Book Bridal Enquiry
              </a>
              <p className="text-center text-xs tracking-[0.12em] text-[#E0C38A]/75">
                Maharashtrian · North · South · Gujarati · Punjabi · Bengali
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
