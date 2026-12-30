import { MoveHorizontal } from 'lucide-react';
import { useCallback, useRef, useState } from 'react';
import { LIGHTING_MODES, STUDIO_IMAGES } from '../data/studioData';
import { Reveal, SplitHeadline } from './Reveal';

const TRANSFORMATION_STAGES = [
  {
    step: '01',
    title: 'Skin Prep & Redness Calm',
    detail:
      'Cooling botanical hydration gently evens Indian skin texture and redness so the base sits like silk from early morning muhurat onwards.',
  },
  {
    step: '02',
    title: 'Undertone-True Layering',
    detail:
      'Zero greyness or flashback — golden, olive, and wheatish undertones are color-balanced in gossamer micro-layers.',
  },
  {
    step: '03',
    title: 'Heirloom-Ready Finishing Veil',
    detail:
      'Champagne-bronze eye depth, natural wispy lashes, rosy-nude satin lips, and waves locked through havan warmth and reception flash.',
  },
];

export function BeforeAfter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [lightingId, setLightingId] =
    useState<(typeof LIGHTING_MODES)[number]['id']>('muhurat');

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
      className="relative bg-[#F5EFE4] py-24 text-[#231712] sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Draggable Comparison Slider */}
          <div className="lg:col-span-6">
            <Reveal>
              <div
                ref={containerRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                data-cursor="Drag"
                className="relative aspect-[3/4] w-full cursor-ew-resize select-none overflow-hidden bg-[#EDE2D2] touch-none"
                role="slider"
                aria-label="Before and after Indian bridal makeup comparison slider"
                aria-valuemin={4}
                aria-valuemax={96}
                aria-valuenow={Math.round(sliderPos)}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowLeft') setSliderPos((p) => Math.max(4, p - 4));
                  if (e.key === 'ArrowRight') setSliderPos((p) => Math.min(96, p + 4));
                }}
              >
                <img
                  src={STUDIO_IMAGES.afterGlam}
                  alt="After luxury HD Indian bridal makeup transformation"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  style={{ filter: activeLighting.filter }}
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top transition-[filter] duration-500"
                />
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 transition-colors duration-500 ${activeLighting.tint}`}
                />

                <div
                  className="pointer-events-none absolute inset-0 overflow-hidden will-change-[clip-path]"
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                >
                  <img
                    src={STUDIO_IMAGES.beforeNatural}
                    alt="Before makeup natural bare Indian skin portrait"
                    referrerPolicy="no-referrer"
                    draggable={false}
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 w-px bg-[#FBF7F0]/90 shadow-[0_0_12px_rgba(0,0,0,0.28)]"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E0C38A] bg-[#330D14]/90 text-[#FBF7F0] backdrop-blur-sm">
                    <MoveHorizontal className="h-4 w-4" />
                  </div>
                </div>

                <span className="pointer-events-none absolute bottom-4 left-4 bg-[#231712]/72 px-3 py-1 text-[11px] tracking-[0.14em] text-[#FBF7F0] backdrop-blur-sm">
                  Before
                </span>
                <span className="pointer-events-none absolute bottom-4 right-4 bg-[#330D14]/82 px-3 py-1 text-[11px] tracking-[0.14em] text-[#E0C38A] backdrop-blur-sm">
                  After
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C483E]">
                <span>Drag handle or use arrow keys</span>
                <span>Authentic Indian HD Transformation</span>
              </div>
            </Reveal>
          </div>

          {/* Right Narrative + Lighting Preview */}
          <div className="lg:col-span-6">
            <Reveal>
              <div className="mb-5 flex items-center gap-4">
                <span className="h-px w-8 bg-[#8C682F]" aria-hidden="true" />
                <p className="text-xs font-medium tracking-[0.2em] text-[#8C682F]">
                  Before &amp; After
                </p>
              </div>
            </Reveal>

            <SplitHeadline
              lines={['Real Indian Skin.', 'Luminous Transformation.']}
              className="font-serif text-[clamp(2.3rem,4.3vw,3.75rem)] font-normal leading-[1.06] text-[#231712]"
            />

            <Reveal delay={0.14}>
              <p className="mt-6 max-w-xl text-[15px] leading-[1.82] text-[#4A3830]">
                Every transformation honors your natural face structure and warmth —
                softening redness and uneven tone while keeping expressive real skin
                luminosity intact.
              </p>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="mt-8 border-y border-[#231712]/12 py-6">
                <p className="mb-3 text-xs font-medium tracking-[0.14em] text-[#8C682F]">
                  Test Finish Under Ceremony Lighting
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
                          if (sliderPos > 65) setSliderPos(32);
                        }}
                        className={`px-3.5 py-2 text-xs font-medium tracking-[0.04em] transition-colors ${
                          active
                            ? 'bg-[#4A141E] text-[#FBF7F0]'
                            : 'border border-[#231712]/18 text-[#5C483E] hover:border-[#4A141E] hover:text-[#231712]'
                        }`}
                      >
                        {mode.label}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#5C483E]">
                  {activeLighting.note}
                </p>
              </div>
            </Reveal>

            <div className="mt-8 space-y-6">
              {TRANSFORMATION_STAGES.map((stage, idx) => (
                <Reveal key={stage.step} delay={0.1 + idx * 0.08}>
                  <div className="flex gap-5">
                    <span className="font-serif text-xl tabular-nums text-[#8C682F]">
                      {stage.step}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-normal text-[#231712]">
                        {stage.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-[1.7] text-[#5C483E]">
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
