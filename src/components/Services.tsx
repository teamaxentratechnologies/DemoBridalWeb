import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { SERVICES, type ServiceItem } from '../data/studioData';
import { EDITORIAL_EASE, Reveal, SplitHeadline } from './Reveal';

interface ServicesProps {
  onSelectService: (serviceName: string) => void;
}

export function Services({ onSelectService }: ServicesProps) {
  const [activeService, setActiveService] = useState<ServiceItem>(SERVICES[0]);

  return (
    <section
      id="services"
      className="relative bg-[#F5EFE4] py-24 text-[#231712] sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-[#231712]/12 pb-12 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <div className="mb-5 flex items-center gap-4">
                <span className="h-px w-8 bg-[#8C682F]" aria-hidden="true" />
                <p className="text-xs font-medium tracking-[0.2em] text-[#8C682F]">
                  Bridal Makeup Services
                </p>
              </div>
            </Reveal>
            <SplitHeadline
              lines={['Crafted Services for', 'Every Ritual.']}
              className="font-serif text-[clamp(2.35rem,4.5vw,3.9rem)] font-normal leading-[1.06] text-[#231712]"
            />
          </div>

          <Reveal delay={0.14} className="max-w-sm">
            <p className="text-sm leading-[1.78] text-[#5C483E]">
              From authentic regional muhurat styling to humidity-proof airbrush and
              family group bookings, every appointment is calm and unhurried.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sticky Editorial Showcase Card */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[3/4] overflow-hidden bg-[#EDE2D2]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeService.id}
                    src={activeService.image}
                    alt={activeService.name}
                    referrerPolicy="no-referrer"
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
                    className={`h-full w-full object-cover ${activeService.imageClass || 'object-top'}`}
                  />
                </AnimatePresence>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#21090E]/88 via-[#21090E]/18 to-transparent"
                />
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`meta-${activeService.id}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                    className="absolute inset-x-0 bottom-0 p-7 text-[#FBF7F0]"
                  >
                    <p className="text-xs tracking-[0.14em] text-[#E0C38A]">
                      {activeService.index} · {activeService.category}
                    </p>
                    <h3 className="mt-2 font-serif text-3xl font-normal">
                      {activeService.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#FBF7F0]/84">
                      {activeService.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Interactive Service Rows */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#231712]/12 border-b border-[#231712]/12">
              {SERVICES.map((service) => {
                const isActive = activeService.id === service.id;
                return (
                  <div
                    key={service.id}
                    onMouseEnter={() => setActiveService(service)}
                    onClick={() => setActiveService(service)}
                    className="group cursor-pointer py-6 transition-colors duration-300"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveService(service);
                      }
                    }}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-baseline gap-5">
                        <span
                          className={`font-serif text-lg tabular-nums transition-colors ${
                            isActive ? 'text-[#8C682F]' : 'text-[#5C483E]/60'
                          }`}
                        >
                          {service.index}
                        </span>
                        <div>
                          <h3
                            className={`font-serif text-2xl font-normal transition-colors sm:text-[1.85rem] ${
                              isActive
                                ? 'text-[#4A141E]'
                                : 'text-[#231712]/85 group-hover:text-[#4A141E]'
                            }`}
                          >
                            {service.name}
                          </h3>
                          <p className="mt-1 text-xs tracking-[0.06em] text-[#5C483E]">
                            {service.category}
                            <span className="mx-2" aria-hidden="true">
                              ·
                            </span>
                            {service.duration}
                            <span className="mx-2" aria-hidden="true">
                              ·
                            </span>
                            {service.investment}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectService(service.name);
                        }}
                        className="inline-flex shrink-0 items-center gap-1.5 border border-[#4A141E]/28 px-3.5 py-2 text-xs font-medium tracking-[0.08em] text-[#4A141E] transition-all duration-200 hover:border-[#4A141E] hover:bg-[#4A141E] hover:text-[#FBF7F0]"
                        aria-label={`Enquire about ${service.name}`}
                      >
                        <span className="hidden sm:inline">Enquire</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div
                      className={`grid overflow-hidden transition-all duration-300 ease-out ${
                        isActive
                          ? 'mt-4 grid-rows-[1fr] opacity-100'
                          : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden pl-9 sm:pl-11">
                        <div className="mb-4 aspect-[4/3] overflow-hidden bg-[#EDE2D2] lg:hidden">
                          <img
                            src={service.image}
                            alt={service.name}
                            referrerPolicy="no-referrer"
                            loading="lazy"
                            className={`h-full w-full object-cover ${service.imageClass || 'object-top'}`}
                          />
                        </div>
                        <p className="max-w-xl text-sm leading-[1.7] text-[#4A3830]">
                          {service.description}
                        </p>
                        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#8C682F]">
                          {service.highlights.map((h) => (
                            <span key={h}>· {h}</span>
                          ))}
                        </div>
                      </div>
                    </div>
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
