import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { FAQS } from '../data/studioData';
import { EDITORIAL_EASE, Reveal, SplitHeadline } from './Reveal';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  return (
    <section
      id="faq"
      className="relative bg-[#FBF7F0] py-24 text-[#231712] sm:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <div className="mb-5 flex items-center gap-4">
                <span className="h-px w-8 bg-[#8C682F]" aria-hidden="true" />
                <p className="text-xs font-medium tracking-[0.2em] text-[#8C682F]">
                  Frequently Asked
                </p>
              </div>
            </Reveal>
            <SplitHeadline
              lines={['Questions &', 'Booking Policies.']}
              className="font-serif text-[clamp(2.25rem,4vw,3.4rem)] font-normal leading-[1.06] text-[#231712]"
            />
            <Reveal delay={0.14}>
              <p className="mt-5 max-w-xs text-sm leading-[1.78] text-[#5C483E]">
                Clarity on regional draping, advance muhurat bookings, bridal trials,
                destination travel, and family group styling.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[#231712]/12 border-y border-[#231712]/12">
              {FAQS.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id} className="py-6">
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-start justify-between gap-6 text-left"
                    >
                      <div>
                        <span className="block text-[11px] tracking-[0.14em] text-[#8C682F]">
                          {item.category}
                        </span>
                        <span className="mt-1.5 block font-serif text-xl font-normal text-[#231712] sm:text-2xl">
                          {item.question}
                        </span>
                      </div>
                      <span className="mt-2 flex h-9 w-9 shrink-0 items-center justify-center border border-[#231712]/18 text-[#231712] transition-colors hover:border-[#4A141E]">
                        {isOpen ? (
                          <Minus className="h-4 w-4 text-[#4A141E]" />
                        ) : (
                          <Plus className="h-4 w-4" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-2xl pt-4 text-sm leading-[1.82] text-[#4A3830]">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
