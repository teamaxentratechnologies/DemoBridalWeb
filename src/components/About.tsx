import { STUDIO_CONTACT, STUDIO_IMAGES, STUDIO_STATS } from '../data/studioData';
import { AnimatedCounter, ClipReveal, ParallaxFrame, Reveal, SplitHeadline } from './Reveal';

export function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#FAF7F2] py-24 text-[#1A1816] sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-stretch gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Large Editorial Portrait */}
          <div className="lg:col-span-5">
            <ClipReveal className="h-full">
              <div className="relative h-full min-h-[460px] sm:min-h-[560px]">
                <ParallaxFrame
                  src={STUDIO_IMAGES.artistPortrait}
                  alt="Ananya Deshmukh holding artisan makeup brushes inside Aurelia Atelier"
                  offset={28}
                  className="aspect-[3/4] h-full w-full lg:aspect-auto"
                  imgClassName="object-top"
                />
                <div className="mt-4 flex items-center justify-between text-xs tracking-[0.08em] text-[#5C544B]">
                  <span>{STUDIO_CONTACT.artistName}</span>
                  <span>Pali Hill Atelier, Mumbai</span>
                </div>
              </div>
            </ClipReveal>
          </div>

          {/* Right: Story & Philosophy */}
          <div className="flex flex-col justify-between lg:col-span-7 lg:py-4">
            <div>
              <Reveal>
                <div className="mb-6 flex items-center gap-4">
                  <span className="h-px w-8 bg-[#B08D57]" aria-hidden="true" />
                  <p className="text-xs font-medium tracking-[0.2em] text-[#8A6A3B]">
                    About the Artist
                  </p>
                </div>
              </Reveal>

              <SplitHeadline
                lines={['Quiet Craft.', 'Unmistakable Presence.']}
                className="font-serif text-[clamp(2.4rem,4.6vw,4.1rem)] font-normal leading-[1.06] tracking-[-0.015em] text-[#1A1816]"
              />

              <Reveal delay={0.18}>
                <p className="mt-8 max-w-2xl text-[15px] leading-[1.82] text-[#4C453D] sm:text-base">
                  Trained in classical skin aesthetics between Mumbai and Paris,{' '}
                  <strong className="font-medium text-[#1A1816]">Ananya Deshmukh</strong>{' '}
                  founded Aurelia Atelier on a singular conviction: luxury bridal makeup
                  should never disguise the woman wearing it. It should reveal her calmest,
                  most luminous self — in quiet morning daylight, beneath golden chandeliers,
                  and in photographs revisited decades later.
                </p>
                <p className="mt-5 max-w-2xl text-[15px] leading-[1.82] text-[#4C453D] sm:text-base">
                  Every bridal morning begins with unhurried skin-barrier preparation using
                  clinical botanicals and micro-layering techniques. Rather than heavy masks,
                  we sculpt light, harmonize undertone with heirloom textiles, and balance
                  hair architecture with jewelry proportions.
                </p>
              </Reveal>

              {/* Signature Philosophy Statement */}
              <Reveal delay={0.28}>
                <blockquote className="mt-10 border-y border-[#1A1816]/12 py-8">
                  <p className="font-serif text-2xl italic leading-[1.42] text-[#1A1816] sm:text-[1.85rem]">
                    “True elegance is rarely loud. It lives in skin that still looks like
                    skin, eyes with quiet depth, and the confidence of feeling wholly
                    yourself.”
                  </p>
                  <footer className="mt-4 text-xs tracking-[0.14em] text-[#8A6A3B]">
                    {STUDIO_CONTACT.artistName} — {STUDIO_CONTACT.title}
                  </footer>
                </blockquote>
              </Reveal>
            </div>

            {/* Subtle Press / Training Credentials */}
            <Reveal delay={0.34}>
              <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs tracking-[0.08em] text-[#5C544B]">
                <span>Paris Beauty Conservatory</span>
                <span aria-hidden="true">·</span>
                <span>Featured in Vogue Bridal</span>
                <span aria-hidden="true">·</span>
                <span>Harper&apos;s Bazaar Beauty</span>
                <span aria-hidden="true">·</span>
                <span>Brides Today</span>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Full-Width Animated Statistics Strip */}
        <div className="mt-20 grid grid-cols-2 border-t border-[#1A1816]/12 pt-12 lg:mt-24 lg:grid-cols-4 lg:gap-10">
          {STUDIO_STATS.map((stat, idx) => (
            <Reveal
              key={stat.label}
              delay={idx * 0.08}
              className="py-5 pr-6 lg:py-0 lg:pr-0"
            >
              <p className="font-serif text-[clamp(2.6rem,4vw,3.75rem)] font-normal leading-none text-[#1A1816]">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-3 text-sm font-medium tracking-[0.02em] text-[#1A1816]">
                {stat.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#5C544B]">{stat.detail}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
