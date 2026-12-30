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
      className="relative bg-[#FBF7F0] py-24 text-[#231712] sm:py-32 lg:py-36"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-[#231712]/12 pb-10 sm:flex-row sm:items-end">
          <div>
            <Reveal>
              <div className="mb-5 flex items-center gap-4">
                <span className="h-px w-8 bg-[#8C682F]" aria-hidden="true" />
                <p className="text-xs font-medium tracking-[0.2em] text-[#8C682F]">
                  Bride Stories
                </p>
              </div>
            </Reveal>
            <SplitHeadline
              lines={['Words from Brides', 'Across India.']}
              className="font-serif text-[clamp(2.35rem,4.4vw,3.8rem)] font-normal leading-[1.06] text-[#231712]"
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center border border-[#231712]/22 text-[#231712] transition-colors hover:border-[#4A141E] hover:bg-[#4A141E] hover:text-[#FBF7F0]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="min-w-[3.5rem] text-center text-xs tabular-nums text-[#5C483E]">
              {String(index + 1).padStart(2, '0')} /{' '}
              {String(TESTIMONIALS.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center border border-[#231712]/22 text-[#231712] transition-colors hover:border-[#4A141E] hover:bg-[#4A141E] hover:text-[#FBF7F0]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="relative aspect-[3/4] overflow-hidden bg-[#EDE2D2]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.id}
                  src={current.image}
                  alt={`${current.name}, ${current.tradition}`}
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
                <p className="text-xs tracking-[0.14em] text-[#8C682F]">
                  {current.tradition} · {current.date}
                </p>

                <blockquote className="mt-6 font-serif text-[clamp(1.6rem,2.9vw,2.5rem)] font-normal italic leading-[1.36] text-[#231712]">
                  “{current.quote}”
                </blockquote>

                <div className="mt-9 border-t border-[#231712]/12 pt-6">
                  <p className="font-serif text-2xl font-normal text-[#4A141E]">
                    {current.name}
                  </p>
                  <p className="mt-0.5 text-xs tracking-[0.08em] text-[#5C483E]">
                    {current.tradition} · {current.venue}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {TESTIMONIALS.map((item, idx) => {
                const active = idx === index;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setIndex(idx)}
                    className={`flex flex-col items-start border-t pt-3 text-left transition-colors ${
                      active
                        ? 'border-[#4A141E] text-[#4A141E]'
                        : 'border-[#231712]/15 text-[#5C483E] hover:border-[#231712]/50 hover:text-[#231712]'
                    }`}
                  >
                    <span className="font-serif text-base">{item.name.split(' ')[0]}</span>
                    <span className="mt-0.5 text-[11px] opacity-75">
                      {item.tradition.replace(' Bride', '')}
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
