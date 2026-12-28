import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { TESTIMONIALS } from '../data/studioData';
import { EDITORIAL_EASE, Reveal, SplitHeadline } from './Reveal';

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const current = TESTIMONIALS[index];

  useEffect(() => {
    if (paused) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const prev = () =>
    setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <section
      id="testimonials"
      className="relative bg-[#F3EDE3] py-24 text-[#1A1816] sm:py-32 lg:py-36"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-[#1A1816]/12 pb-10 sm:flex-row sm:items-end">
          <div>
            <Reveal>
              <div className="mb-5 flex items-center gap-4">
                <span className="h-px w-8 bg-[#B08D57]" aria-hidden="true" />
                <p className="text-xs font-medium tracking-[0.2em] text-[#8A6A3B]">
                  Kind Words
                </p>
              </div>
            </Reveal>
            <SplitHeadline
              lines={['Love Notes from', 'Our Brides.']}
              className="font-serif text-[clamp(2.35rem,4.4vw,3.8rem)] font-normal leading-[1.06] text-[#1A1816]"
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center border border-[#1A1816]/20 text-[#1A1816] transition-colors hover:border-[#1A1816] hover:bg-[#1A1816] hover:text-[#FAF7F2]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="min-w-[3.5rem] text-center text-xs tabular-nums text-[#5C544B]">
              {String(index + 1).padStart(2, '0')} /{' '}
              {String(TESTIMONIALS.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center border border-[#1A1816]/20 text-[#1A1816] transition-colors hover:border-[#1A1816] hover:bg-[#1A1816] hover:text-[#FAF7F2]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Carousel Showcase */}
        <div className="mt-14 grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="relative aspect-[3/4] overflow-hidden bg-[#E8DECE]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.id}
                  src={current.image}
                  alt={`${current.name} bridal portrait`}
                  referrerPolicy="no-referrer"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
                  className={`h-full w-full object-cover ${current.imageClass || 'object-top'}`}
                />
              </AnimatePresence>
            </div>
          </div>

          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={`quote-${current.id}`}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              >
                <p className="text-xs tracking-[0.14em] text-[#8A6A3B]">
                  {current.service} · {current.date}
                </p>

                <blockquote className="mt-6 font-serif text-[clamp(1.65rem,3vw,2.6rem)] font-normal italic leading-[1.35] text-[#1A1816]">
                  “{current.quote}”
                </blockquote>

                <div className="mt-9 flex flex-wrap items-baseline justify-between gap-4 border-t border-[#1A1816]/12 pt-6">
                  <div>
                    <p className="font-serif text-2xl font-normal text-[#1A1816]">
                      {current.name}
                    </p>
                    <p className="mt-0.5 text-xs tracking-[0.08em] text-[#5C544B]">
                      {current.role} · {current.venue}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Bride Thumbnail Selector Strip */}
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {TESTIMONIALS.map((item, idx) => {
                const active = idx === index;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setIndex(idx)}
                    className={`group flex flex-col items-start border-t pt-3 text-left transition-colors ${
                      active
                        ? 'border-[#B08D57] text-[#1A1816]'
                        : 'border-[#1A1816]/15 text-[#5C544B] hover:border-[#1A1816]/50 hover:text-[#1A1816]'
                    }`}
                  >
                    <span className="font-serif text-base">{item.name}</span>
                    <span className="mt-0.5 text-[11px] opacity-75">
                      {item.venue.split(',')[1]?.trim() || item.venue}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
