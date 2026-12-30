import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { REGIONAL_BRIDAL_CATEGORIES } from '../data/studioData';
import { ClipReveal, ParallaxFrame, Reveal, SplitHeadline } from './Reveal';

interface RegionalBridalLooksProps {
  onEnquireCategory: (categoryName: string, note: string) => void;
}

export function RegionalBridalLooks({ onEnquireCategory }: RegionalBridalLooksProps) {
  const [selectedJump, setSelectedJump] = useState<string>(
    REGIONAL_BRIDAL_CATEGORIES[0].id
  );

  const handleJump = (id: string) => {
    setSelectedJump(id);
    const el = document.getElementById(`region-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section
      id="traditions"
      className="relative bg-[#330D14] py-24 text-[#FBF7F0] sm:py-32 lg:py-36 editorial-grain"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#E0C38A]/20 pb-12 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <div className="mb-5 flex items-center gap-4">
                <span className="h-px w-8 bg-[#E0C38A]" aria-hidden="true" />
                <p className="text-xs font-medium tracking-[0.2em] text-[#E0C38A]">
                  Regional Indian Bridal Traditions
                </p>
              </div>
            </Reveal>
            <SplitHeadline
              lines={['Six Sacred Traditions.', 'One Timeless Standard.']}
              className="font-serif text-[clamp(2.35rem,4.5vw,3.9rem)] font-normal leading-[1.06] text-[#FBF7F0]"
            />
          </div>

          <Reveal delay={0.14} className="max-w-sm">
            <p className="text-sm leading-[1.78] text-[#FBF7F0]/78">
              Authentic regional draping, heirloom ornament placement, and undertone
              mastery honoring every Indian bridal community.
            </p>
          </Reveal>
        </div>

        {/* Interactive Quick-Jump Strip */}
        <Reveal delay={0.16}>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-[#FBF7F0]/12 pb-6">
            {REGIONAL_BRIDAL_CATEGORIES.map((cat) => {
              const active = selectedJump === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleJump(cat.id)}
                  className={`whitespace-nowrap pb-1 text-xs tracking-[0.12em] transition-colors ${
                    active
                      ? 'border-b border-[#E0C38A] text-[#E0C38A]'
                      : 'text-[#FBF7F0]/68 hover:text-[#FBF7F0]'
                  }`}
                >
                  {cat.index}. {cat.shortLabel}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* All 6 Dedicated Regional Bridal Editorial Spreads */}
        <div className="mt-16 space-y-24 lg:mt-20 lg:space-y-32">
          {REGIONAL_BRIDAL_CATEGORIES.map((category, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <article
                key={category.id}
                id={`region-${category.id}`}
                className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16"
              >
                <div
                  className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <ClipReveal>
                    <ParallaxFrame
                      src={category.image}
                      alt={`${category.name} — authentic ${category.region} bridal portrait`}
                      offset={24}
                      className="aspect-[3/4] w-full bg-[#24090E]"
                      imgClassName={category.imageClass || 'object-top'}
                    />
                  </ClipReveal>
                </div>

                <div
                  className={`flex flex-col justify-center lg:col-span-6 ${
                    isReversed ? 'lg:order-1 lg:pr-8' : 'lg:order-2 lg:pl-8'
                  }`}
                >
                  <Reveal>
                    <p className="text-xs tracking-[0.2em] text-[#E0C38A]">
                      {category.index} · {category.region}
                    </p>
                    <h3 className="mt-4 font-serif text-[clamp(2.15rem,3.6vw,3.3rem)] font-normal leading-[1.08] text-[#FBF7F0]">
                      {category.name}
                    </h3>
                    <p className="mt-3 text-xs tracking-[0.08em] text-[#FBF7F0]/65">
                      {category.tagline}
                    </p>

                    <div className="my-7 h-px w-16 bg-[#E0C38A]/60" />

                    <p className="max-w-lg text-[15px] leading-[1.82] text-[#FBF7F0]/84">
                      {category.description}
                    </p>

                    <div className="mt-7 grid gap-5 border-t border-[#FBF7F0]/14 pt-6 sm:grid-cols-2">
                      <div>
                        <p className="text-[11px] tracking-[0.14em] text-[#E0C38A]">
                          Attire &amp; Weaves
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#FBF7F0]/82">
                          {category.outfitNotes}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] tracking-[0.14em] text-[#E0C38A]">
                          Jewellery &amp; Ornaments
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#FBF7F0]/82">
                          {category.jewelleryNotes}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 space-y-1.5 text-xs text-[#FBF7F0]/75">
                      {category.highlights.map((item) => (
                        <p key={item}>· {item}</p>
                      ))}
                    </div>

                    {/* Regional Color Swatches */}
                    <div className="mt-7 flex flex-wrap gap-5">
                      {category.swatches.map((swatch) => (
                        <div key={swatch.name} className="flex items-center gap-2">
                          <span
                            className="h-3.5 w-3.5 rounded-full border border-[#FBF7F0]/30"
                            style={{ backgroundColor: swatch.hex }}
                            aria-hidden="true"
                          />
                          <span className="text-xs text-[#FBF7F0]/78">{swatch.name}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-10">
                      <button
                        type="button"
                        onClick={() =>
                          onEnquireCategory(category.name, `${category.region} Bridal Look`)
                        }
                        className="group inline-flex h-11 items-center gap-2.5 border border-[#E0C38A]/60 px-6 text-xs font-medium tracking-[0.12em] text-[#FBF7F0] transition-all duration-300 hover:bg-[#E0C38A] hover:text-[#231712]"
                      >
                        Enquire for {category.shortLabel} Look
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </div>
                  </Reveal>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
