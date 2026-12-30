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
  onBookLook: (categoryHint: string, lookLabel: string) => void;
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
      className="relative bg-[#FBF7F0] py-24 text-[#231712] sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <div className="mb-5 flex items-center gap-4">
                <span className="h-px w-8 bg-[#8C682F]" aria-hidden="true" />
                <p className="text-xs font-medium tracking-[0.2em] text-[#8C682F]">
                  Bridal Portfolio
                </p>
              </div>
            </Reveal>
            <SplitHeadline
              lines={['Real Indian Brides,', 'Authentic Traditions.']}
              className="font-serif text-[clamp(2.35rem,4.5vw,3.9rem)] font-normal leading-[1.06] text-[#231712]"
            />
          </div>

          <Reveal delay={0.12}>
            <div
              role="tablist"
              aria-label="Filter bridal portfolio by community"
              className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-[#231712]/12 pb-2"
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
                    className={`relative whitespace-nowrap pb-2 text-xs font-medium tracking-[0.09em] transition-colors ${
                      isActive ? 'text-[#4A141E]' : 'text-[#5C483E] hover:text-[#231712]'
                    }`}
                  >
                    {category}
                    {isActive && (
                      <motion.span
                        layoutId="portfolio-tab-underline"
                        transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                        className="absolute inset-x-0 -bottom-[9px] h-[1.5px] bg-[#4A141E]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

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
                  transition={{ duration: 0.5, delay: idx * 0.04, ease: EDITORIAL_EASE }}
                  className={`group relative cursor-pointer overflow-hidden bg-[#EDE2D2] ${aspectClass}`}
                  onClick={() => setLightboxIndex(idx)}
                  data-cursor="View"
                >
                  <img
                    src={item.image}
                    alt={`${item.title} — ${item.category} bride ${item.client}`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
                      item.imageClass || 'object-top'
                    }`}
                  />

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#21090E]/86 via-[#21090E]/16 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95"
                  />

                  <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end p-6 text-[#FBF7F0]">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <p className="text-[11px] tracking-[0.12em] text-[#E0C38A]">
                          {item.category} · {item.year}
                        </p>
                        <h3 className="mt-1.5 font-serif text-2xl font-normal sm:text-[1.7rem]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs text-[#FBF7F0]/78">
                          {item.client} · {item.location}
                        </p>
                      </div>

                      <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#FBF7F0]/35 text-[#FBF7F0] transition-all duration-300 group-hover:border-[#E0C38A] group-hover:bg-[#E0C38A] group-hover:text-[#231712]">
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

      {/* Lightbox */}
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
            className="fixed inset-0 z-[95] flex items-center justify-center bg-[#21090E]/96 p-4 backdrop-blur-sm sm:p-8"
            onClick={() => setLightboxIndex(null)}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center border border-[#FBF7F0]/25 text-[#FBF7F0] transition-colors hover:border-[#E0C38A] hover:text-[#E0C38A] sm:right-8 sm:top-8"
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
              className="grid max-h-[90vh] w-full max-w-5xl overflow-y-auto bg-[#330D14] text-[#FBF7F0] lg:grid-cols-12 lg:overflow-hidden"
            >
              <div className="relative aspect-[4/5] max-h-[60vh] bg-[#24090E] lg:col-span-7 lg:aspect-auto lg:max-h-[82vh]">
                <img
                  src={activeItem.image}
                  alt={activeItem.title}
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover ${activeItem.imageClass || 'object-top'}`}
                />
              </div>

              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
                <div>
                  <p className="text-xs tracking-[0.18em] text-[#E0C38A]">
                    {activeItem.category} · {activeItem.year}
                  </p>
                  <h3 className="mt-3 font-serif text-3xl font-normal sm:text-4xl">
                    {activeItem.title}
                  </h3>
                  <p className="mt-2 text-xs tracking-[0.06em] text-[#FBF7F0]/68">
                    {activeItem.client} · {activeItem.location}
                  </p>

                  <div className="my-7 h-px w-full bg-[#FBF7F0]/14" />

                  <p className="text-sm leading-[1.82] text-[#FBF7F0]/84">
                    {activeItem.description}
                  </p>

                  <div className="mt-6 space-y-2 text-xs">
                    <p className="text-[#FBF7F0]/60">
                      Finish: <span className="text-[#FBF7F0]">{activeItem.finish}</span>
                    </p>
                    <p className="text-[#FBF7F0]/60">
                      Palette:{' '}
                      <span className="text-[#FBF7F0]">
                        {activeItem.palette.join(' · ')}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="mt-8 space-y-5">
                  <button
                    type="button"
                    onClick={() => {
                      const categoryHint =
                        activeItem.category === 'Reception'
                          ? 'North Indian Bridal Makeup'
                          : `${activeItem.category} Bridal Makeup`;
                      const lookLabel = `${activeItem.title} (${activeItem.category})`;
                      setLightboxIndex(null);
                      onBookLook(categoryHint, lookLabel);
                    }}
                    className="flex h-12 w-full items-center justify-center gap-2 bg-[#E0C38A] text-xs font-medium tracking-[0.14em] text-[#231712] transition-colors hover:bg-[#FBF7F0]"
                  >
                    Enquire About This Look
                    <ArrowUpRight className="h-4 w-4" />
                  </button>

                  {filteredItems.length > 1 && (
                    <div className="flex items-center justify-between border-t border-[#FBF7F0]/14 pt-5">
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxIndex(
                            (lightboxIndex - 1 + filteredItems.length) %
                              filteredItems.length
                          )
                        }
                        className="inline-flex items-center gap-2 text-xs tracking-[0.1em] text-[#FBF7F0]/78 transition-colors hover:text-[#E0C38A]"
                      >
                        <ChevronLeft className="h-4 w-4" />
                        Previous
                      </button>
                      <span className="text-xs tabular-nums text-[#FBF7F0]/55">
                        {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                        {String(filteredItems.length).padStart(2, '0')}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                        }
                        className="inline-flex items-center gap-2 text-xs tracking-[0.1em] text-[#FBF7F0]/78 transition-colors hover:text-[#E0C38A]"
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
