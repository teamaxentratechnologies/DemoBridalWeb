import {
  ArrowUpRight,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { useState } from 'react';
import { STUDIO_CONTACT } from '../data/studioData';
import { Reveal, SplitHeadline } from './Reveal';

export function ContactSection() {
  const [selectedStudioId, setSelectedStudioId] = useState<string>(
    STUDIO_CONTACT.studios[0].id
  );
  const studio =
    STUDIO_CONTACT.studios.find((s) => s.id === selectedStudioId) ||
    STUDIO_CONTACT.studios[0];

  return (
    <section
      id="contact"
      className="relative bg-[#F3EDE3] py-24 text-[#1A1816] sm:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Direct Contact Directory */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="mb-5 flex items-center gap-4">
                <span className="h-px w-8 bg-[#B08D57]" aria-hidden="true" />
                <p className="text-xs font-medium tracking-[0.2em] text-[#8A6A3B]">
                  Contact &amp; Studios
                </p>
              </div>
            </Reveal>

            <SplitHeadline
              lines={['Visit the Atelier', 'or Reach Out.']}
              className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-normal leading-[1.06] text-[#1A1816]"
            />

            <Reveal delay={0.14}>
              <div className="mt-10 divide-y divide-[#1A1816]/12 border-y border-[#1A1816]/12">
                <a
                  href={`https://wa.me/${STUDIO_CONTACT.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-5 transition-colors hover:text-[#8A6A3B]"
                >
                  <div className="flex items-center gap-4">
                    <MessageCircle className="h-4 w-4 text-[#8A6A3B]" />
                    <div>
                      <p className="text-[11px] tracking-[0.14em] text-[#5C544B]">
                        WhatsApp
                      </p>
                      <p className="mt-0.5 text-sm font-medium">
                        {STUDIO_CONTACT.displayPhone}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </a>

                <a
                  href={`tel:${STUDIO_CONTACT.whatsappNumber}`}
                  className="group flex items-center justify-between py-5 transition-colors hover:text-[#8A6A3B]"
                >
                  <div className="flex items-center gap-4">
                    <Phone className="h-4 w-4 text-[#8A6A3B]" />
                    <div>
                      <p className="text-[11px] tracking-[0.14em] text-[#5C544B]">
                        Telephone
                      </p>
                      <p className="mt-0.5 text-sm font-medium">
                        {STUDIO_CONTACT.displayPhone}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </a>

                <a
                  href={`mailto:${STUDIO_CONTACT.email}`}
                  className="group flex items-center justify-between py-5 transition-colors hover:text-[#8A6A3B]"
                >
                  <div className="flex items-center gap-4">
                    <Mail className="h-4 w-4 text-[#8A6A3B]" />
                    <div>
                      <p className="text-[11px] tracking-[0.14em] text-[#5C544B]">
                        Concierge Email
                      </p>
                      <p className="mt-0.5 text-sm font-medium">{STUDIO_CONTACT.email}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </a>

                <a
                  href={STUDIO_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-5 transition-colors hover:text-[#8A6A3B]"
                >
                  <div className="flex items-center gap-4">
                    <Instagram className="h-4 w-4 text-[#8A6A3B]" />
                    <div>
                      <p className="text-[11px] tracking-[0.14em] text-[#5C544B]">
                        Instagram
                      </p>
                      <p className="mt-0.5 text-sm font-medium">
                        {STUDIO_CONTACT.instagramHandle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </a>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-6 text-xs tracking-[0.12em] text-[#5C544B]">
                <a
                  href={STUDIO_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#1A1816]"
                >
                  Instagram
                </a>
                <a
                  href={STUDIO_CONTACT.pinterestUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#1A1816]"
                >
                  Pinterest
                </a>
                <a
                  href={STUDIO_CONTACT.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#1A1816]"
                >
                  YouTube
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right: Stylized Interactive Studio Map Integration Placeholder */}
          <div className="lg:col-span-7">
            <Reveal delay={0.14}>
              <div className="mb-5 flex flex-wrap items-center gap-2">
                {STUDIO_CONTACT.studios.map((item) => {
                  const active = item.id === selectedStudioId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedStudioId(item.id)}
                      className={`px-4 py-2 text-xs font-medium tracking-[0.1em] transition-colors ${
                        active
                          ? 'bg-[#1A1816] text-[#FAF7F2]'
                          : 'border border-[#1A1816]/18 text-[#5C544B] hover:border-[#1A1816] hover:text-[#1A1816]'
                      }`}
                    >
                      {item.city}
                    </button>
                  );
                })}
              </div>

              {/* Architectural Editorial Map Canvas */}
              <div className="relative flex min-h-[380px] flex-col justify-between overflow-hidden border border-[#1A1816]/14 bg-[#EAE0D0] p-7 sm:p-9">
                {/* Subtle architectural street grid SVG */}
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
                  viewBox="0 0 800 500"
                  fill="none"
                  preserveAspectRatio="xMidYMid slice"
                >
                  <path
                    d="M0 120H800M0 240H800M0 360H800M140 0V500M320 0V500M520 0V500M680 0V500"
                    stroke="#8A6A3B"
                    strokeWidth="0.7"
                    strokeOpacity="0.45"
                  />
                  <path
                    d="M-40 420 Q 220 260, 440 240 T 860 90"
                    stroke="#1A1816"
                    strokeWidth="1.2"
                    strokeOpacity="0.28"
                  />
                  <path
                    d="M60 0 Q 260 180, 410 240 T 760 480"
                    stroke="#1A1816"
                    strokeWidth="0.9"
                    strokeOpacity="0.22"
                  />
                  <circle
                    cx="400"
                    cy="240"
                    r="64"
                    stroke="#B08D57"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                  <circle
                    cx="400"
                    cy="240"
                    r="116"
                    stroke="#B08D57"
                    strokeWidth="0.6"
                    strokeOpacity="0.5"
                  />
                </svg>

                {/* Top coordinates */}
                <div className="relative z-10 flex items-center justify-between text-[11px] tracking-[0.14em] text-[#5C544B]">
                  <span>Google Maps Location</span>
                  <span className="tabular-nums">{studio.coordinates}</span>
                </div>

                {/* Centered Studio Pin */}
                <div className="relative z-10 my-8 flex flex-col items-center justify-center text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#B08D57] bg-[#1A1816] text-[#D4B483] shadow-lg">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <p className="mt-3 font-serif text-xl text-[#1A1816]">
                    {STUDIO_CONTACT.brandName} — {studio.city}
                  </p>
                </div>

                {/* Bottom Studio Card */}
                <div className="relative z-10 flex flex-col justify-between gap-4 border border-[#1A1816]/12 bg-[#FAF7F2]/92 p-5 backdrop-blur-sm sm:flex-row sm:items-end">
                  <div>
                    <p className="text-sm font-medium text-[#1A1816]">{studio.address}</p>
                    <p className="mt-1 text-xs text-[#5C544B]">{studio.hours}</p>
                  </div>

                  <a
                    href={studio.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 whitespace-nowrap items-center gap-2 bg-[#1A1816] px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-[#FAF7F2] transition-colors hover:bg-[#8A6A3B]"
                  >
                    Open Directions
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
