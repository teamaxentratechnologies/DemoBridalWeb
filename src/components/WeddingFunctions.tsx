import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { WEDDING_FUNCTIONS } from '../data/studioData';
import { EDITORIAL_EASE, Reveal, SplitHeadline } from './Reveal';

interface WeddingFunctionsProps {
  onEnquireFunction: (functionLabel: string) => void;
}

export function WeddingFunctions({ onEnquireFunction }: WeddingFunctionsProps) {
  const [activeId, setActiveId] = useState(WEDDING_FUNCTIONS[0].id);
  const current =
    WEDDING_FUNCTIONS.find((fn) => fn.id === activeId) || WEDDING_FUNCTIONS[0];

  return (
    <section
      id="functions"
      className="relative bg-[#F5EFE4] py-24 text-[#231712] sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-[#231712]/12 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <div className="mb-5 flex items-center gap-4">
                <span className="h-px w-8 bg-[#8C682F]" aria-hidden="true" />
                <p className="text-xs font-medium tracking-[0.2em] text-[#8C682F]">
                  Indian Wedding Functions
                </p>
              </div>
            </Reveal>
            <SplitHeadline
              lines={['Distinct Looks for', 'Every Ceremony.']}
              className="font-serif text-[clamp(2.35rem,4.5vw,3.9rem)] font-normal leading-[1.06] text-[#231712]"
            />
          </div>

          <Reveal delay={0.14} className="max-w-sm">
            <p className="text-sm leading-[1.78] text-[#5C483E]">
              Every celebration carries its own light, mood, and ensemble. Explore how
              each look evolves seamlessly across your wedding weekend.
            </p>
          </Reveal>
        </div>

        {/* Function Selector Tabs */}
        <div
          role="tablist"
          aria-label="Wedding functions"
          className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-b border-[#231712]/12 pb-3"
        >
          {WEDDING_FUNCTIONS.map((fn) => {
            const isActive = fn.id === activeId;
            return (
              <button
                key={fn.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(fn.id)}
                className={`relative whitespace-nowrap pb-3 text-xs font-medium tracking-[0.12em] transition-colors sm:text-[13px] ${
                  isActive ? 'text-[#4A141E]' : 'text-[#5C483E] hover:text-[#231712]'
                }`}
              >
                {fn.label}
                {isActive && (
                  <motion.span
                    layoutId="function-active-line"
                    transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                    className="absolute inset-x-0 -bottom-[13px] h-[2px] bg-[#4A141E]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Function Editorial Spread */}
        <div className="mt-12 grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/5] max-h-[640px] w-full overflow-hidden bg-[#EDE2D2]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.id}
                  src={current.image}
                  alt={`${current.label} bridal makeup look`}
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

          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={`detail-${current.id}`}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
              >
                <p className="text-xs tracking-[0.16em] text-[#8C682F]">
                  {current.label} · {current.timeOfDay} · {current.duration}
                </p>

                <h3 className="mt-4 font-serif text-[clamp(2rem,3.5vw,3.15rem)] font-normal leading-[1.1] text-[#231712]">
                  {current.headline}
                </h3>

                <p className="mt-6 max-w-xl text-[15px] leading-[1.82] text-[#4A3830]">
                  {current.description}
                </p>

                <div className="mt-9 divide-y divide-[#231712]/12 border-y border-[#231712]/12">
                  <div className="py-4">
                    <p className="text-[11px] tracking-[0.14em] text-[#8C682F]">
                      Outfit Pairing
                    </p>
                    <p className="mt-1 text-sm text-[#231712]">
                      {current.outfitDirection}
                    </p>
                  </div>
                  <div className="py-4">
                    <p className="text-[11px] tracking-[0.14em] text-[#8C682F]">
                      Jewellery &amp; Hair Styling
                    </p>
                    <p className="mt-1 text-sm text-[#231712]">
                      {current.jewelleryDirection}
                    </p>
                  </div>
                  <div className="py-4">
                    <p className="text-[11px] tracking-[0.14em] text-[#8C682F]">
                      Complexion &amp; Makeup Direction
                    </p>
                    <p className="mt-1 text-sm text-[#231712]">
                      {current.makeupDirection}
                    </p>
                  </div>
                </div>

                <div className="mt-9">
                  <button
                    type="button"
                    onClick={() => onEnquireFunction(current.label)}
                    className="group inline-flex h-12 items-center gap-2.5 bg-[#4A141E] px-7 text-xs font-medium tracking-[0.14em] text-[#FBF7F0] transition-colors duration-300 hover:bg-[#330D14]"
                  >
                    Enquire for {current.label} Makeup
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
