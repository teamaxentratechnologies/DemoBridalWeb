import { STUDIO_CONTACT, STUDIO_IMAGES, STUDIO_STATS } from '../data/studioData';
import {
  AnimatedCounter,
  ClipReveal,
  ParallaxFrame,
  Reveal,
  SplitHeadline,
} from './Reveal';

export function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#FBF7F0] py-24 text-[#231712] sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-stretch gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Artist Portrait */}
          <div className="lg:col-span-5">
            <ClipReveal className="h-full">
              <div className="relative h-full min-h-[460px] sm:min-h-[560px]">
                <ParallaxFrame
                  src={STUDIO_IMAGES.artistPortrait}
                  alt="Ananya Deshmukh holding fine makeup brushes in Aurelia Bridal Atelier"
                  offset={26}
                  className="aspect-[3/4] h-full w-full bg-[#EDE2D2] lg:aspect-auto"
                  imgClassName="object-top"
                />
                <div className="mt-4 flex items-center justify-between text-xs tracking-[0.08em] text-[#5C483E]">
                  <span>{STUDIO_CONTACT.artistName}</span>
                  <span>Mumbai &amp; Pune Flagship Studios</span>
                </div>
              </div>
            </ClipReveal>
          </div>

          {/* Right: Indian Bridal Artistry Story */}
          <div className="flex flex-col justify-between lg:col-span-7 lg:py-4">
            <div>
              <Reveal>
                <div className="mb-6 flex items-center gap-4">
                  <span className="h-px w-8 bg-[#8C682F]" aria-hidden="true" />
                  <p className="text-xs font-medium tracking-[0.2em] text-[#8C682F]">
                    About the Artist
                  </p>
                </div>
              </Reveal>

              <SplitHeadline
                lines={['Rooted in Heritage.', 'Refined for Today.']}
                className="font-serif text-[clamp(2.4rem,4.6vw,4.1rem)] font-normal leading-[1.06] tracking-[-0.015em] text-[#231712]"
              />

              <Reveal delay={0.18}>
                <p className="mt-8 max-w-2xl text-[15px] leading-[1.82] text-[#4A3830] sm:text-base">
                  Over twelve years of specializing in Indian bridal couture,{' '}
                  <strong className="font-medium text-[#231712]">
                    {STUDIO_CONTACT.artistName}
                  </strong>{' '}
                  has built Aurelia Bridal Atelier around deep respect for cultural nuance
                  and real Indian skin tones. From understanding the exact drape of a
                  nine-yard Nauvari or handloom Kanjeevaram to balancing heirloom Kundan,
                  Mundavalya, and Shola Mukut ornaments, every detail is handled with calm
                  mastery.
                </p>
                <p className="mt-5 max-w-2xl text-[15px] leading-[1.82] text-[#4A3830] sm:text-base">
                  We never mask golden, wheatish, olive, or dusky skin beneath heavy
                  layers. Instead, we spend forty unhurried minutes preparing the skin
                  barrier so your complexion breathes through morning muhurats, warm havan
                  flames, emotional vidai tears, and grand evening receptions.
                </p>
              </Reveal>

              <Reveal delay={0.28}>
                <blockquote className="mt-10 border-y border-[#4A141E]/18 py-8">
                  <p className="font-serif text-2xl italic leading-[1.42] text-[#4A141E] sm:text-[1.85rem]">
                    “Every Indian bride carries generations of beauty in her weave, her
                    jewellery, and her warmth. Our role is simply to frame that grace with
                    luminous skin and timeless calm.”
                  </p>
                  <footer className="mt-4 text-xs tracking-[0.14em] text-[#8C682F]">
                    {STUDIO_CONTACT.artistName} — {STUDIO_CONTACT.title}
                  </footer>
                </blockquote>
              </Reveal>
            </div>

            <Reveal delay={0.34}>
              <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs tracking-[0.08em] text-[#5C483E]">
                <span>Vogue India Bridal</span>
                <span aria-hidden="true">·</span>
                <span>Brides Today</span>
                <span aria-hidden="true">·</span>
                <span>Harper&apos;s Bazaar India</span>
                <span aria-hidden="true">·</span>
                <span>WedMeGood Platinum</span>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Full-Width Animated Heritage Metrics Strip */}
        <div className="mt-20 grid grid-cols-2 border-t border-[#231712]/12 pt-12 lg:mt-24 lg:grid-cols-4 lg:gap-10">
          {STUDIO_STATS.map((stat, idx) => (
            <Reveal
              key={stat.label}
              delay={idx * 0.08}
              className="py-5 pr-6 lg:py-0 lg:pr-0"
            >
              <p className="font-serif text-[clamp(2.6rem,4vw,3.75rem)] font-normal leading-none text-[#4A141E]">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-3 text-sm font-medium text-[#231712]">{stat.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#5C483E]">{stat.detail}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
