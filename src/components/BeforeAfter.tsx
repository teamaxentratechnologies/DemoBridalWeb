import { MoveHorizontal } from 'lucide-react';
import { useCallback, useRef, useState } from 'react';
import { LIGHTING_MODES, STUDIO_IMAGES } from '../data/studioData';
import { Reveal, SplitHeadline } from './Reveal';

const TRANSFORMATION_STAGES = [
  {
    step: '01',
    title: 'Skin Prep & Barrier Calm',
    detail:
      'Cryo-cooling botanical prep softens redness, plumps dehydration lines, and creates a breathable canvas before a single drop of pigment touches skin.',
  },
  {
    step: '02',
    title: 'Micro-Layer Complexion Architecture',
    detail:
      'Targeted color correction evens tone while leaving natural skin grain untouched, paired with cream sculpting and feathered brow definition.',
  },
  {
    step: '03',
    title: 'Luminous Bridal Finishing Veil',
    detail:
      'Champagne-bronze eye dimension, individual wispy lashes, rosy-nude satin lips, and sculpted Hollywood waves locked for sixteen hours of wear.',
  },
];

export function BeforeAfter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [lightingId, setLightingId] =
    useState<(typeof LIGHTING_MODES)[number]['id']>('daylight');

  const activeLighting =
    LIGHTING_MODES.find((m) => m.id === lightingId) || LIGHTING_MODES[0];

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const percent = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(4, Math.min(96, percent)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <section
      id="transformations"
      className="relative bg-[#FAF7F2] py-24 text-[#1A1816] sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Interactive Before & After Slider */}
          <div className="lg:col-span-6">
            <Reveal>
              <div
                ref={containerRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                data-cursor="Drag"
                className="relative aspect-[3/4] w-full cursor-ew-resize select-none overflow-hidden bg-[#EAE0D0] touch-none"
                role="slider"
                aria-label="Before and after bridal makeup comparison slider"
                aria-valuemin={4}
                aria-valuemax={96}
                aria-valuenow={Math.round(sliderPos)}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowLeft') setSliderPos((p) => Math.max(4, p - 4));
                  if (e.key === 'ArrowRight') setSliderPos((p) => Math.min(96, p + 4));
                }}
              >
                {/* AFTER image (full base layer) */}
                <img
                  src={STUDIO_IMAGES.afterGlam}
                  alt="After luxury HD bridal makeup transformation"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  style={{ filter: activeLighting.filter }}
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top transition-[filter] duration-500"
                />
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 transition-colors duration-500 ${activeLighting.tint}`}
                />

                {/* BEFORE image (clipped overlay) */}
                <div
                  className="pointer-events-none absolute inset-0 overflow-hidden will-change-[clip-path]"
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                >
                  <img
                    src={STUDIO_IMAGES.beforeNatural}
                    alt="Before makeup natural bare-skin studio portrait"
                    referrerPolicy="no-referrer"
                    draggable={false}
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                {/* Divider Hairline & Handle */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 w-px bg-[#FAF7F2]/90 shadow-[0_0_12px_rgba(0,0,0,0.28)]"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#FAF7F2] bg-[#1A1816]/85 text-[#FAF7F2] backdrop-blur-sm transition-transform duration-150">
                    <MoveHorizontal className="h-4 w-4" />
                  </div>
                </div>

                {/* Clean subtle corner captions */}
                <span className="pointer-events-none absolute bottom-4 left-4 bg-[#1A1816]/65 px-3 py-1 text-[11px] tracking-[0.14em] text-[#FAF7F2] backdrop-blur-sm">
                  Before
                </span>
                <span className="pointer-events-none absolute bottom-4 right-4 bg-[#1A1816]/65 px-3 py-1 text-[11px] tracking-[0.14em] text-[#D4B483] backdrop-blur-sm">
                  After
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C544B]">
                <span>Drag slider or use arrow keys to compare</span>
                <span>HD Bridal Finish · No heavy retouching</span>
              </div>
            </Reveal>
          </div>

          {/* Right: Editorial Narrative + Lighting Simulator + Process */}
          <div className="lg:col-span-6">
            <Reveal>
              <div className="mb-5 flex items-center gap-4">
                <span className="h-px w-8 bg-[#B08D57]" aria-hidden="true" />
                <p className="text-xs font-medium tracking-[0.2em] text-[#8A6A3B]">
                  Before &amp; After Transformation
                </p>
              </div>
            </Reveal>

            <SplitHeadline
              lines={['Real Skin.', 'Effortless Transformation.']}
              className="font-serif text-[clamp(2.3rem,4.3vw,3.75rem)] font-normal leading-[1.06] text-[#1A1816]"
            />

            <Reveal delay={0.14}>
              <p className="mt-6 max-w-xl text-[15px] leading-[1.8] text-[#4C453D]">
                Our signature bridal technique balances redness and shadows with
                micro-thin precision so your natural warmth, freckles, and smile lines
                stay expressive — photographed against every ceremony lighting condition.
              </p>
            </Reveal>

            {/* Interactive Wedding Lighting Simulator */}
            <Reveal delay={0.22}>
              <div className="mt-8 border-y border-[#1A1816]/12 py-6">
                <p className="mb-3 text-xs font-medium tracking-[0.14em] text-[#8A6A3B]">
                  Preview Finish Under Wedding Lighting
                </p>
                <div className="flex flex-wrap gap-2">
                  {LIGHTING_MODES.map((mode) => {
                    const active = lightingId === mode.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => {
                          setLightingId(mode.id);
                          if (sliderPos > 65) setSliderPos(35);
                        }}
                        className={`px-3.5 py-2 text-xs font-medium tracking-[0.04em] transition-colors ${
                          active
                            ? 'bg-[#1A1816] text-[#FAF7F2]'
                            : 'border border-[#1A1816]/18 text-[#5C544B] hover:border-[#1A1816] hover:text-[#1A1816]'
                        }`}
                      >
                        {mode.label}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#5C544B]">
                  {activeLighting.note}
                </p>
              </div>
            </Reveal>

            {/* 3-Step Craft Breakdown */}
            <div className="mt-8 space-y-6">
              {TRANSFORMATION_STAGES.map((stage, idx) => (
                <Reveal key={stage.step} delay={0.1 + idx * 0.08}>
                  <div className="flex gap-5">
                    <span className="font-serif text-xl tabular-nums text-[#8A6A3B]">
                      {stage.step}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-normal text-[#1A1816]">
                        {stage.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-[1.7] text-[#5C544B]">
                        {stage.detail}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
