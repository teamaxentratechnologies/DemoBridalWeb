import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
  type PortfolioItem,
} from '../data/studioData';
import { EDITORIAL_EASE, Reveal, SplitHeadline } from './Reveal';

interface PortfolioProps {
  onBookLook: (lookNote: string) => void;
}

export function Portfolio({ onBookLook }: PortfolioProps) {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    selectedCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === selectedCategory);

  const activeItem: PortfolioItem | null =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, filteredItems.length]);

  const handleCategoryChange = (cat: PortfolioCategory) => {
    setSelectedCategory(cat);
    setLightboxIndex(null);
  };

  return (
    <section
      id="portfolio"
      className="relative bg-[#FAF7F2] py-24 text-[#1A1816] sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Header & Filter Bar */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <div className="mb-5 flex items-center gap-4">
                <span className="h-px w-8 bg-[#B08D57]" aria-hidden="true" />
                <p className="text-xs font-medium tracking-[0.2em] text-[#8A6A3B]">
                  Selected Portfolio
                </p>
              </div>
            </Reveal>
            <SplitHeadline
              lines={['Bridal Transformations', '& Editorial Studies.']}
              className="font-serif text-[clamp(2.35rem,4.5vw,3.9rem)] font-normal leading-[1.06] text-[#1A1816]"
            />
          </div>

          <Reveal delay={0.12}>
            <div
              role="tablist"
              aria-label="Filter portfolio by category"
              className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-[#1A1816]/12 pb-2"
            >
              {PORTFOLIO_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleCategoryChange(category)}
                    className={`relative whitespace-nowrap pb-2 text-xs font-medium tracking-[0.1em] transition-colors ${
                      isActive ? 'text-[#1A1816]' : 'text-[#5C544B] hover:text-[#1A1816]'
                    }`}
                  >
                    {category}
                    {isActive && (
                      <motion.span
                        layoutId="portfolio-tab-underline"
                        transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                        className="absolute inset-x-0 -bottom-[9px] h-[1.5px] bg-[#B08D57]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Responsive Masonry Gallery */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => {
              const aspectClass =
                item.aspect === 'tall'
                  ? 'aspect-[3/4]'
                  : item.aspect === 'wide'
                    ? 'aspect-[4/3] lg:col-span-2 lg:aspect-[16/10]'
                    : item.aspect === 'square'
                      ? 'aspect-square'
                      : 'aspect-[4/5]';

              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.55, delay: idx * 0.04, ease: EDITORIAL_EASE }}
                  className={`group relative cursor-pointer overflow-hidden bg-[#EAE0D0] ${aspectClass}`}
                  onClick={() => setLightboxIndex(idx)}
                  data-cursor="View"
                >
                  <img
                    src={item.image}
                    alt={`${item.title} — ${item.category} makeup for ${item.client}`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
                      item.imageClass || 'object-top'
                    }`}
                  />

                  {/* Subtle permanent bottom scrim + elevated hover overlay */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#141210]/82 via-[#141210]/15 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95"
                  />

                  <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end p-6 text-[#FAF7F2]">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <p className="text-[11px] tracking-[0.12em] text-[#D4B483]">
                          {item.category} · {item.year}
                        </p>
                        <h3 className="mt-1.5 font-serif text-2xl font-normal sm:text-[1.7rem]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs text-[#FAF7F2]/75">
                          {item.client} · {item.location}
                        </p>
                      </div>

                      <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#FAF7F2]/30 text-[#FAF7F2] transition-all duration-300 group-hover:border-[#D4B483] group-hover:bg-[#D4B483] group-hover:text-[#1A1816]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Full-Screen Lightbox */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            key="portfolio-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-[#141210]/96 p-4 backdrop-blur-sm sm:p-8"
            onClick={() => setLightboxIndex(null)}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center border border-[#FAF7F2]/25 text-[#FAF7F2] transition-colors hover:border-[#D4B483] hover:text-[#D4B483] sm:right-8 sm:top-8"
            >
              <X className="h-5 w-5" />
            </button>

            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="grid max-h-[90vh] w-full max-w-5xl overflow-y-auto bg-[#1A1816] text-[#FAF7F2] lg:grid-cols-12 lg:overflow-hidden"
            >
              <div className="relative aspect-[4/5] max-h-[60vh] bg-[#26221E] lg:col-span-7 lg:aspect-auto lg:max-h-[82vh]">
                <img
                  src={activeItem.image}
                  alt={activeItem.title}
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover ${activeItem.imageClass || 'object-top'}`}
                />
              </div>

              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
                <div>
                  <p className="text-xs tracking-[0.18em] text-[#D4B483]">
                    {activeItem.category} · {activeItem.year}
                  </p>
                  <h3 className="mt-3 font-serif text-3xl font-normal sm:text-4xl">
                    {activeItem.title}
                  </h3>
                  <p className="mt-2 text-xs tracking-[0.06em] text-[#FAF7F2]/65">
                    {activeItem.client} · {activeItem.location}
                  </p>

                  <div className="my-7 h-px w-full bg-[#FAF7F2]/12" />

                  <p className="text-sm leading-[1.8] text-[#FAF7F2]/82">
                    {activeItem.description}
                  </p>

                  <div className="mt-6 space-y-2 text-xs">
                    <p className="text-[#FAF7F2]/55">
                      Complexion Finish:{' '}
                      <span className="text-[#FAF7F2]">{activeItem.finish}</span>
                    </p>
                    <p className="text-[#FAF7F2]/55">
                      Tonal Harmony:{' '}
                      <span className="text-[#FAF7F2]">
                        {activeItem.palette.join(' · ')}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="mt-8 space-y-5">
                  <button
                    type="button"
                    onClick={() => {
                      const lookLabel = `${activeItem.title} (${activeItem.category})`;
                      setLightboxIndex(null);
                      onBookLook(lookLabel);
                    }}
                    className="flex h-12 w-full items-center justify-center gap-2 bg-[#D4B483] text-xs font-medium tracking-[0.14em] text-[#1A1816] transition-colors hover:bg-[#FAF7F2]"
                  >
                    Enquire About This Look
                    <ArrowUpRight className="h-4 w-4" />
                  </button>

                  {filteredItems.length > 1 && (
                    <div className="flex items-center justify-between border-t border-[#FAF7F2]/12 pt-5">
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxIndex(
                            (lightboxIndex - 1 + filteredItems.length) %
                              filteredItems.length
                          )
                        }
                        className="inline-flex items-center gap-2 text-xs tracking-[0.1em] text-[#FAF7F2]/75 transition-colors hover:text-[#D4B483]"
                      >
                        <ChevronLeft className="h-4 w-4" />
                        Previous
                      </button>
                      <span className="text-xs tabular-nums text-[#FAF7F2]/50">
                        {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                        {String(filteredItems.length).padStart(2, '0')}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                        }
                        className="inline-flex items-center gap-2 text-xs tracking-[0.1em] text-[#FAF7F2]/75 transition-colors hover:text-[#D4B483]"
                      >
                        Next
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
