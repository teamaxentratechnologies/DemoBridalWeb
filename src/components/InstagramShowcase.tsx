import { motion } from 'framer-motion';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { INSTAGRAM_POSTS, STUDIO_CONTACT } from '../data/studioData';
import { EDITORIAL_EASE, Reveal, SplitHeadline } from './Reveal';

export function InstagramShowcase() {
  return (
    <section
      aria-label="Instagram showcase"
      className="relative bg-[#F3EDE3] py-20 text-[#1A1816] sm:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 pb-10 sm:flex-row sm:items-end">
          <div>
            <Reveal>
              <div className="mb-4 flex items-center gap-4">
                <span className="h-px w-8 bg-[#B08D57]" aria-hidden="true" />
                <p className="text-xs font-medium tracking-[0.2em] text-[#8A6A3B]">
                  The Atelier Journal
                </p>
              </div>
            </Reveal>
            <SplitHeadline
              lines={['Follow Our Daily Craft']}
              className="font-serif text-[clamp(2.1rem,3.8vw,3.25rem)] font-normal leading-[1.08] text-[#1A1816]"
            />
          </div>

          <Reveal delay={0.1}>
            <a
              href={STUDIO_CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex whitespace-nowrap items-center gap-2.5 border border-[#1A1816]/25 px-6 py-3 text-xs font-medium tracking-[0.12em] text-[#1A1816] transition-all duration-300 hover:border-[#1A1816] hover:bg-[#1A1816] hover:text-[#FAF7F2]"
            >
              <Instagram className="h-4 w-4" />
              Follow {STUDIO_CONTACT.instagramHandle}
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
          {INSTAGRAM_POSTS.map((post, idx) => (
            <motion.a
              key={post.id}
              href={STUDIO_CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.06, ease: EDITORIAL_EASE }}
              className="group relative aspect-square overflow-hidden bg-[#E8DECE]"
              data-cursor="Open"
            >
              <img
                src={post.image}
                alt={post.caption}
                referrerPolicy="no-referrer"
                loading="lazy"
                className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108 ${
                  post.imageClass || 'object-top'
                }`}
              />
              <div className="absolute inset-0 flex flex-col justify-between bg-[#1A1816]/72 p-4 text-[#FAF7F2] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="text-[10px] tracking-[0.16em] text-[#D4B483]">
                  {post.tag}
                </span>
                <p className="text-xs leading-relaxed text-[#FAF7F2]/90">
                  {post.caption}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
