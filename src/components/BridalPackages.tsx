import { ArrowUpRight, Check } from 'lucide-react';
import {
  BRIDAL_PACKAGES,
  LUXURY_BRAND_HOUSES,
  PROFESSIONAL_TECHNIQUES,
} from '../data/studioData';
import { Reveal, SplitHeadline } from './Reveal';

interface BridalPackagesProps {
  onSelectPackage: (packageName: string) => void;
}

export function BridalPackages({ onSelectPackage }: BridalPackagesProps) {
  return (
    <section
      id="packages"
      className="relative bg-[#FBF7F0] py-24 text-[#231712] sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Bridal Packages Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#231712]/12 pb-12 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <div className="mb-5 flex items-center gap-4">
                <span className="h-px w-8 bg-[#8C682F]" aria-hidden="true" />
                <p className="text-xs font-medium tracking-[0.2em] text-[#8C682F]">
                  Bridal Collections
                </p>
              </div>
            </Reveal>
            <SplitHeadline
              lines={['Thoughtfully Curated', 'Bridal Packages.']}
              className="font-serif text-[clamp(2.35rem,4.5vw,3.9rem)] font-normal leading-[1.06] text-[#231712]"
            />
          </div>

          <Reveal delay={0.14} className="max-w-sm">
            <p className="text-sm leading-[1.78] text-[#5C483E]">
              Every package is tailored around your wedding schedule, family styling
              needs, and regional draping requirements.
            </p>
          </Reveal>
        </div>

        {/* 3-Column Editorial Package Grid */}
        <div className="mt-14 grid gap-7 lg:grid-cols-3">
          {BRIDAL_PACKAGES.map((pkg, idx) => (
            <Reveal key={pkg.id} delay={idx * 0.08} className="h-full">
              <div
                className={`flex h-full flex-col justify-between p-8 transition-colors duration-300 sm:p-10 ${
                  pkg.featured
                    ? 'bg-[#330D14] text-[#FBF7F0] editorial-grain'
                    : 'border border-[#231712]/12 bg-[#F5EFE4]/75 text-[#231712]'
                }`}
              >
                <div>
                  <p
                    className={`text-xs tracking-[0.16em] ${
                      pkg.featured ? 'text-[#E0C38A]' : 'text-[#8C682F]'
                    }`}
                  >
                    {pkg.tier}
                  </p>
                  <h3 className="mt-4 font-serif text-3xl font-normal leading-tight">
                    {pkg.name}
                  </h3>
                  <p
                    className={`mt-2 text-xs leading-relaxed ${
                      pkg.featured ? 'text-[#FBF7F0]/72' : 'text-[#5C483E]'
                    }`}
                  >
                    {pkg.idealFor}
                  </p>

                  <div
                    className={`my-7 flex items-baseline justify-between border-y py-4 text-xs ${
                      pkg.featured
                        ? 'border-[#E0C38A]/22 text-[#E0C38A]'
                        : 'border-[#231712]/12 text-[#8C682F]'
                    }`}
                  >
                    <span>{pkg.duration}</span>
                    <span className="font-medium">{pkg.pricingNote}</span>
                  </div>

                  <ul className="space-y-3.5 text-sm leading-relaxed">
                    {pkg.includes.map((line) => (
                      <li key={line} className="flex items-start gap-3">
                        <Check
                          className={`mt-1 h-3.5 w-3.5 shrink-0 ${
                            pkg.featured ? 'text-[#E0C38A]' : 'text-[#4A141E]'
                          }`}
                        />
                        <span
                          className={
                            pkg.featured ? 'text-[#FBF7F0]/86' : 'text-[#4A3830]'
                          }
                        >
                          {line}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-10 pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectPackage(pkg.name)}
                    className={`group flex h-12 w-full items-center justify-center gap-2 text-xs font-medium tracking-[0.14em] transition-colors duration-300 ${
                      pkg.featured
                        ? 'bg-[#E0C38A] text-[#231712] hover:bg-[#FBF7F0]'
                        : 'border border-[#231712]/28 text-[#231712] hover:border-[#4A141E] hover:bg-[#4A141E] hover:text-[#FBF7F0]'
                    }`}
                  >
                    Request {pkg.name}
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Makeup Products & Professional Techniques */}
        <div className="mt-24 border-t border-[#231712]/12 pt-20">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <div className="mb-5 flex items-center gap-4">
                  <span className="h-px w-8 bg-[#8C682F]" aria-hidden="true" />
                  <p className="text-xs font-medium tracking-[0.2em] text-[#8C682F]">
                    Artistry &amp; Kit Standards
                  </p>
                </div>
              </Reveal>
              <SplitHeadline
                lines={['Luxury Products &', 'Proven Techniques.']}
                className="font-serif text-[clamp(2.2rem,3.9vw,3.3rem)] font-normal leading-[1.08] text-[#231712]"
              />
              <Reveal delay={0.14}>
                <p className="mt-5 max-w-md text-sm leading-[1.82] text-[#4A3830]">
                  Our hygiene-certified bridal kit pairs globally acclaimed prestige
                  formulas with techniques developed exclusively for Indian weather,
                  sacred firelight, and rich melanin undertones.
                </p>

                <div className="mt-8 border-t border-[#231712]/12 pt-6">
                  <p className="mb-4 text-[11px] font-medium tracking-[0.16em] text-[#8C682F]">
                    Prestige Houses in Our Kit
                  </p>
                  <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs tracking-[0.04em] text-[#5C483E]">
                    {LUXURY_BRAND_HOUSES.map((brand, i) => (
                      <span key={brand}>
                        {i > 0 && <span className="mr-4 text-[#C8A464]">·</span>}
                        {brand}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
              {PROFESSIONAL_TECHNIQUES.map((tech, idx) => (
                <Reveal
                  key={tech.number}
                  delay={idx * 0.08}
                  className="border-t border-[#4A141E]/20 pt-5"
                >
                  <p className="font-serif text-xl tabular-nums text-[#8C682F]">
                    {tech.number}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-normal text-[#231712]">
                    {tech.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.72] text-[#5C483E]">
                    {tech.description}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
