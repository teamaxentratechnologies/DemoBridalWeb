import { ArrowUpRight } from 'lucide-react';
import { SIGNATURE_LOOKS } from '../data/studioData';
import { ClipReveal, ParallaxFrame, Reveal, SplitHeadline } from './Reveal';

interface SignatureLooksProps {
  onBookLook: (lookTitle: string) => void;
}

export function SignatureLooks({ onBookLook }: SignatureLooksProps) {
  return (
    <section
      id="bridal-looks"
      className="relative bg-[#1A1816] py-24 text-[#FAF7F2] sm:py-32 lg:py-36 editorial-grain"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#FAF7F2]/14 pb-12 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <div className="mb-5 flex items-center gap-4">
                <span className="h-px w-8 bg-[#D4B483]" aria-hidden="true" />
                <p className="text-xs font-medium tracking-[0.2em] text-[#D4B483]">
                  Signature Bridal Looks
                </p>
              </div>
            </Reveal>
            <SplitHeadline
              lines={['Iconic Aesthetics,', 'Tailored to You.']}
              className="font-serif text-[clamp(2.35rem,4.5vw,3.9rem)] font-normal leading-[1.06] text-[#FAF7F2]"
            />
          </div>

          <Reveal delay={0.14} className="max-w-sm">
            <p className="text-sm leading-[1.75] text-[#FAF7F2]/72">
              Three timeless editorial directions refined across hundreds of weddings. Each
              palette is customized to your undertone, lighting, and couture textiles.
            </p>
          </Reveal>
        </div>

        {/* Asymmetric Editorial Spreads */}
        <div className="mt-16 space-y-24 lg:mt-20 lg:space-y-32">
          {SIGNATURE_LOOKS.map((look, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <div
                key={look.id}
                className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16"
              >
                <div
                  className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <ClipReveal>
                    <ParallaxFrame
                      src={look.image}
                      alt={look.title}
                      offset={26}
                      className="aspect-[3/4] w-full bg-[#26221E]"
                      imgClassName={look.imageClass || 'object-top'}
                    />
                  </ClipReveal>
                </div>

                <div
                  className={`flex flex-col justify-center lg:col-span-6 ${
                    isReversed ? 'lg:order-1 lg:pr-8' : 'lg:order-2 lg:pl-8'
                  }`}
                >
                  <Reveal>
                    <p className="text-xs tracking-[0.2em] text-[#D4B483]">
                      {look.number}
                    </p>
                    <h3 className="mt-4 font-serif text-[clamp(2.1rem,3.6vw,3.25rem)] font-normal leading-[1.08] text-[#FAF7F2]">
                      {look.title}
                    </h3>
                    <p className="mt-3 text-xs tracking-[0.08em] text-[#FAF7F2]/60">
                      {look.subtitle}
                    </p>

                    <div className="my-7 h-px w-16 bg-[#D4B483]/60" />

                    <p className="max-w-lg text-[15px] leading-[1.82] text-[#FAF7F2]/80">
                      {look.description}
                    </p>

                    <div className="mt-8 grid gap-5 border-t border-[#FAF7F2]/12 pt-6 sm:grid-cols-2">
                      <div>
                        <p className="text-[11px] tracking-[0.14em] text-[#D4B483]">
                          Complexion Finish
                        </p>
                        <p className="mt-1.5 text-sm text-[#FAF7F2]/85">{look.finish}</p>
                      </div>
                      <div>
                        <p className="text-[11px] tracking-[0.14em] text-[#D4B483]">
                          Ideal For
                        </p>
                        <p className="mt-1.5 text-sm text-[#FAF7F2]/85">
                          {look.idealFor}
                        </p>
                      </div>
                    </div>

                    {/* Minimalist Color Swatches */}
                    <div className="mt-8">
                      <p className="mb-3 text-[11px] tracking-[0.14em] text-[#FAF7F2]/55">
                        Key Palette Notes
                      </p>
                      <div className="flex flex-wrap gap-5">
                        {look.swatches.map((swatch) => (
                          <div key={swatch.name} className="flex items-center gap-2.5">
                            <span
                              className="h-4 w-4 rounded-full border border-[#FAF7F2]/25"
                              style={{ backgroundColor: swatch.hex }}
                              aria-hidden="true"
                            />
                            <span className="text-xs text-[#FAF7F2]/80">
                              {swatch.name}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-10">
                      <button
                        type="button"
                        onClick={() => onBookLook(look.title)}
                        className="group inline-flex items-center gap-2 border-b border-[#D4B483] pb-1.5 text-xs font-medium tracking-[0.14em] text-[#FAF7F2] transition-colors hover:text-[#D4B483]"
                      >
                        Reserve This Aesthetic
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </div>
                  </Reveal>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
