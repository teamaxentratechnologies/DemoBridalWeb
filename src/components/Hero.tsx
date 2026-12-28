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
        {
          scale: 1.0,
          duration: 1.8,
          ease: 'power3.out',
        }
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
      className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-[#1A1816] text-[#FAF7F2] lg:items-center"
    >
      {/* Parallax Editorial Photograph */}
      <div
        ref={bgRef}
        className="absolute inset-0 h-[112%] w-full will-change-transform"
        style={{ top: '-4%' }}
      >
        <img
          src={STUDIO_IMAGES.heroBridal}
          alt="Radiant modern bride in ivory silk gown wearing luxury champagne bridal makeup"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-[74%_22%] sm:object-[72%_20%]"
        />
      </div>

      {/* Measured Scrim for guaranteed AA+ text legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#141210]/92 via-[#141210]/62 to-[#141210]/15 lg:via-[#141210]/50 lg:to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#141210]/88 via-transparent to-[#141210]/40 lg:from-[#141210]/55"
      />

      {/* Subtle decorative gold geometric arc */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={ready ? { opacity: 0.25, scale: 1 } : {}}
        transition={{ duration: 1.4, ease: EDITORIAL_EASE }}
        className="pointer-events-none absolute -right-28 top-1/2 hidden h-[540px] w-[540px] -translate-y-1/2 rounded-full border border-[#D4B483]/45 lg:block animate-ambient-float"
      />

      {/* Main Content */}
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
            <span className="h-px w-10 bg-[#D4B483]" aria-hidden="true" />
            <p className="text-xs font-medium tracking-[0.22em] text-[#D4B483]">
              Ananya Deshmukh · Luxury Bridal Studio
            </p>
          </motion.div>

          <SplitHeadline
            as="h1"
            animateImmediately={ready}
            delay={0.18}
            lines={['Where Beauty', 'Becomes Art.']}
            className="font-serif text-[clamp(3.1rem,7.2vw,6.25rem)] font-normal leading-[0.98] tracking-[-0.02em] text-[#FAF7F2]"
          />

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.85, delay: 0.42, ease: EDITORIAL_EASE }}
            className="mt-7 max-w-lg text-[15px] leading-[1.75] tracking-[0.01em] text-[#FAF7F2]/82 sm:text-[17px]"
          >
            Enhancing Your Natural Beauty, Creating Timeless Elegance. Bespoke bridal
            and editorial artistry crafted for celebrations in Mumbai, Dubai, and across
            the globe.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.85, delay: 0.56, ease: EDITORIAL_EASE }}
            className="mt-10 flex flex-wrap items-center gap-4 sm:gap-5"
          >
            <MagneticButton strength={0.16}>
              <a
                href="#portfolio"
                className="group inline-flex h-12 whitespace-nowrap items-center gap-2.5 bg-[#FAF7F2] px-7 text-xs font-medium tracking-[0.14em] text-[#1A1816] transition-colors duration-300 hover:bg-[#D4B483]"
              >
                Explore My Work
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </MagneticButton>

            <MagneticButton strength={0.16}>
              <a
                href="#booking"
                className="inline-flex h-12 whitespace-nowrap items-center border border-[#FAF7F2]/40 bg-transparent px-7 text-xs font-medium tracking-[0.14em] text-[#FAF7F2] transition-colors duration-300 hover:border-[#D4B483] hover:text-[#D4B483]"
              >
                Book Your Appointment
              </a>
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.78 }}
            className="mt-14 hidden items-center gap-4 text-xs tracking-[0.1em] text-[#FAF7F2]/65 sm:flex"
          >
            <span>Bridal &amp; HD Artistry</span>
            <span aria-hidden="true">·</span>
            <span>Airbrush Couture</span>
            <span aria-hidden="true">·</span>
            <span>Destination Weddings</span>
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
        className="absolute bottom-7 right-6 z-10 hidden flex-col items-center gap-2.5 text-[#FAF7F2]/70 transition-colors hover:text-[#D4B483] sm:flex lg:right-12"
      >
        <span className="text-[11px] tracking-[0.22em]">Scroll</span>
        <span className="relative h-12 w-px overflow-hidden bg-[#FAF7F2]/25">
          <motion.span
            className="absolute inset-x-0 top-0 h-5 bg-[#D4B483]"
            animate={{ y: ['-100%', '260%'] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
      </motion.a>
    </section>
  );
}
