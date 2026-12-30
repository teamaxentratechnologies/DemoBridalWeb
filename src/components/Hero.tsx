import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { STUDIO_IMAGES } from '../data/studioData';
import { MagneticButton } from './MagneticButton';
import { EDITORIAL_EASE, SplitHeadline } from './Reveal';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  ready: boolean;
}

export function Hero({ ready }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current || !bgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgRef.current,
        { scale: 1.07 },
        { scale: 1, duration: 1.8, ease: 'power3.out' }
      );
      gsap.to(bgRef.current, {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-[#231712] text-[#FBF7F0] lg:items-center"
    >
      {/* Full-Screen Royal Indian Bridal Hero Photograph */}
      <div
        ref={bgRef}
        className="absolute inset-0 h-[112%] w-full will-change-transform"
        style={{ top: '-4%' }}
      >
        <img
          src={STUDIO_IMAGES.heroIndian}
          alt="Regal Indian bride wearing royal maroon velvet lehenga with antique gold zardozi, Polki choker, and delicate pearl nath"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-[72%_20%]"
        />
      </div>

      {/* Measured Deep Espresso-Maroon Scrim for rich AA+ legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#21090E]/92 via-[#231712]/62 to-[#231712]/12 lg:via-[#21090E]/48 lg:to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#21090E]/88 via-transparent to-[#21090E]/40 lg:from-[#21090E]/55"
      />

      {/* Subtle gold architectural arch hairline */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={ready ? { opacity: 0.24, scale: 1 } : {}}
        transition={{ duration: 1.4, ease: EDITORIAL_EASE }}
        className="pointer-events-none absolute -right-32 top-1/2 hidden h-[580px] w-[580px] -translate-y-1/2 rounded-full border border-[#E0C38A]/45 lg:block"
      />

      {/* Content */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 mx-auto w-full max-w-[1380px] px-5 pb-20 pt-36 sm:px-8 lg:px-12 lg:py-32"
      >
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={ready ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: EDITORIAL_EASE }}
            className="mb-7 flex items-center gap-4"
          >
            <span className="h-px w-10 bg-[#E0C38A]" aria-hidden="true" />
            <p className="text-xs font-medium tracking-[0.22em] text-[#E0C38A]">
              Ananya Deshmukh · Luxury Indian Bridal Artistry
            </p>
          </motion.div>

          <SplitHeadline
            as="h1"
            animateImmediately={ready}
            delay={0.18}
            lines={['Timeless Grace for', 'Every Indian Bride.']}
            className="font-serif text-[clamp(3rem,6.8vw,6rem)] font-normal leading-[0.98] tracking-[-0.02em] text-[#FBF7F0]"
          />

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.85, delay: 0.42, ease: EDITORIAL_EASE }}
            className="mt-7 max-w-lg text-[15px] leading-[1.78] text-[#FBF7F0]/84 sm:text-[17px]"
          >
            Celebrating India&apos;s sacred wedding traditions with luminous skin,
            authentic regional draping, and calm bridal mornings — from Maharashtrian
            Paithani rituals to royal palace pheras.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.85, delay: 0.56, ease: EDITORIAL_EASE }}
            className="mt-10 flex flex-wrap items-center gap-4 sm:gap-5"
          >
            <MagneticButton strength={0.16}>
              <a
                href="#traditions"
                className="group inline-flex h-12 whitespace-nowrap items-center gap-2.5 bg-[#E0C38A] px-7 text-xs font-medium tracking-[0.14em] text-[#231712] transition-colors duration-300 hover:bg-[#FBF7F0]"
              >
                Explore Bridal Looks
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </MagneticButton>

            <MagneticButton strength={0.16}>
              <a
                href="#booking"
                className="inline-flex h-12 whitespace-nowrap items-center border border-[#FBF7F0]/45 bg-transparent px-7 text-xs font-medium tracking-[0.14em] text-[#FBF7F0] transition-colors duration-300 hover:border-[#E0C38A] hover:text-[#E0C38A]"
              >
                Book Your Muhurat Date
              </a>
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.78 }}
            className="mt-14 hidden flex-wrap items-center gap-x-4 gap-y-2 text-xs tracking-[0.09em] text-[#FBF7F0]/70 sm:flex"
          >
            <span>Maharashtrian</span>
            <span aria-hidden="true">·</span>
            <span>North Indian</span>
            <span aria-hidden="true">·</span>
            <span>South Indian</span>
            <span aria-hidden="true">·</span>
            <span>Gujarati</span>
            <span aria-hidden="true">·</span>
            <span>Punjabi</span>
            <span aria-hidden="true">·</span>
            <span>Bengali</span>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About the Artist"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 1.0, duration: 0.7 }}
        className="absolute bottom-7 right-6 z-10 hidden flex-col items-center gap-2.5 text-[#E0C38A]/80 transition-colors hover:text-[#FBF7F0] sm:flex lg:right-12"
      >
        <span className="text-[11px] tracking-[0.22em]">Scroll</span>
        <span className="relative h-12 w-px overflow-hidden bg-[#FBF7F0]/25">
          <motion.span
            className="absolute inset-x-0 top-0 h-5 bg-[#E0C38A]"
            animate={{ y: ['-100%', '260%'] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
      </motion.a>
    </section>
  );
}
