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
      className="relative bg-[#FBF7F0] py-24 text-[#231712] sm:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="mb-5 flex items-center gap-4">
                <span className="h-px w-8 bg-[#8C682F]" aria-hidden="true" />
                <p className="text-xs font-medium tracking-[0.2em] text-[#8C682F]">
                  Contact &amp; Studios
                </p>
              </div>
            </Reveal>

            <SplitHeadline
              lines={['Visit Our Studios', 'or Connect Directly.']}
              className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-normal leading-[1.06] text-[#231712]"
            />

            <Reveal delay={0.14}>
              <div className="mt-10 divide-y divide-[#231712]/12 border-y border-[#231712]/12">
                <a
                  href={`https://wa.me/${STUDIO_CONTACT.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-5 transition-colors hover:text-[#4A141E]"
                >
                  <div className="flex items-center gap-4">
                    <MessageCircle className="h-4 w-4 text-[#8C682F]" />
                    <div>
                      <p className="text-[11px] tracking-[0.14em] text-[#5C483E]">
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
                  className="group flex items-center justify-between py-5 transition-colors hover:text-[#4A141E]"
                >
                  <div className="flex items-center gap-4">
                    <Phone className="h-4 w-4 text-[#8C682F]" />
                    <div>
                      <p className="text-[11px] tracking-[0.14em] text-[#5C483E]">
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
                  className="group flex items-center justify-between py-5 transition-colors hover:text-[#4A141E]"
                >
                  <div className="flex items-center gap-4">
                    <Mail className="h-4 w-4 text-[#8C682F]" />
                    <div>
                      <p className="text-[11px] tracking-[0.14em] text-[#5C483E]">
                        Email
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
                  className="group flex items-center justify-between py-5 transition-colors hover:text-[#4A141E]"
                >
                  <div className="flex items-center gap-4">
                    <Instagram className="h-4 w-4 text-[#8C682F]" />
                    <div>
                      <p className="text-[11px] tracking-[0.14em] text-[#5C483E]">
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
            </Reveal>
          </div>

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
                          ? 'bg-[#4A141E] text-[#FBF7F0]'
                          : 'border border-[#231712]/18 text-[#5C483E] hover:border-[#4A141E] hover:text-[#231712]'
                      }`}
                    >
                      {item.city}
                    </button>
                  );
                })}
              </div>

              <div className="relative flex min-h-[380px] flex-col justify-between overflow-hidden border border-[#231712]/14 bg-[#EDE2D2] p-7 sm:p-9">
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
                  viewBox="0 0 800 500"
                  fill="none"
                  preserveAspectRatio="xMidYMid slice"
                >
                  <path
                    d="M0 120H800M0 240H800M0 360H800M140 0V500M320 0V500M520 0V500M680 0V500"
                    stroke="#8C682F"
                    strokeWidth="0.7"
                    strokeOpacity="0.45"
                  />
                  <path
                    d="M-40 420 Q 220 260, 440 240 T 860 90"
                    stroke="#4A141E"
                    strokeWidth="1.2"
                    strokeOpacity="0.28"
                  />
                  <circle
                    cx="400"
                    cy="240"
                    r="64"
                    stroke="#8C682F"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                </svg>

                <div className="relative z-10 flex items-center justify-between text-[11px] tracking-[0.14em] text-[#5C483E]">
                  <span>Studio Location</span>
                  <span className="tabular-nums">{studio.coordinates}</span>
                </div>

                <div className="relative z-10 my-8 flex flex-col items-center justify-center text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E0C38A] bg-[#4A141E] text-[#E0C38A] shadow-lg">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <p className="mt-3 font-serif text-xl text-[#231712]">
                    {STUDIO_CONTACT.brandName} — {studio.city}
                  </p>
                </div>

                <div className="relative z-10 flex flex-col justify-between gap-4 border border-[#231712]/12 bg-[#FBF7F0]/94 p-5 backdrop-blur-sm sm:flex-row sm:items-end">
                  <div>
                    <p className="text-sm font-medium text-[#231712]">{studio.address}</p>
                    <p className="mt-1 text-xs text-[#5C483E]">{studio.hours}</p>
                  </div>

                  <a
                    href={studio.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 whitespace-nowrap items-center gap-2 bg-[#4A141E] px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-[#FBF7F0] transition-colors hover:bg-[#330D14]"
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
