import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { DINING_VENUES, GARNET_BUFFET_DETAILS } from '../data/hotelData';
import { EditorialImage } from './EditorialImage';
import { TiltCard3D } from './TiltCard3D';

interface DiningSectionProps {
  onReserveTable: (venueName?: string) => void;
}

export function DiningSection({ onReserveTable }: DiningSectionProps) {
  const [hummingHour, garnetBuffet] = DINING_VENUES;
  const [garnetSetting, setGarnetSetting] = useState<'indoor' | 'outdoor'>('indoor');

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const loungeParallaxY = useTransform(scrollYProgress, [0, 1], ['36px', '-36px']);

  return (
    <section
      ref={sectionRef}
      id="dining-experiences"
      className="bg-[#E8E0D2] text-[#171714] py-20 sm:py-28 lg:py-36 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 lg:mb-20">
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.22em] text-[#786B5D] mb-4">
              04 · Dining, Nightlife &amp; Buffet
            </p>
            <h2 className="font-serif text-[clamp(2.25rem,4vw,3.75rem)] leading-[1.06] text-[#171714] uppercase">
              From Starlit Rooftop Vibes to 40+ Unlimited Delicacies
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-4">
            <Link
              to="/dining"
              className="inline-flex items-center gap-3 px-7 py-4 bg-[#171714] text-[#E8E0D2] text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#A58A61] hover:text-[#171714] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore Dining &amp; Menus</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Asymmetrical Editorial Dining Composition with Real Property Photos */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Primary Spotlight: Humming Hour — Rooftop Lounge & Cocktail Bar */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 group"
          >
            <div className="relative pb-6 sm:pb-10 sm:pr-10">
              <TiltCard3D intensity={5}>
                <div className="aspect-[4/3] w-full overflow-hidden shadow-2xl">
                  <EditorialImage
                    src={hummingHour.image}
                    alt={hummingHour.imageAlt}
                    className="w-full h-full"
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    fallbackTitle={hummingHour.name}
                  />
                </div>
              </TiltCard3D>

              {/* Overlapping Day/Twilight Pergola Secondary Inset */}
              <div className="hidden sm:block absolute bottom-0 right-0 w-44 md:w-52 aspect-[4/3] border-[5px] border-[#E8E0D2] shadow-2xl overflow-hidden z-10">
                <EditorialImage
                  src={hummingHour.secondaryImage}
                  alt="Café Humming Hour open-air glass canopies and velvet booth seating"
                  className="w-full h-full"
                  fallbackTitle="Rooftop Pergolas"
                />
              </div>
            </div>

            <p className="mt-3 text-xs font-serif italic text-[#786B5D]">
              Fig. 02 — Humming Hour Rooftop Lounge &amp; Best Bar in Alambagh, Lucknow
            </p>

            <div className="mt-6 pt-6 border-t border-[#171714]/15">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                <span className="text-xs uppercase tracking-[0.18em] text-[#A58A61]">
                  {hummingHour.index}
                </span>
                <span className="text-xs text-[#786B5D]">{hummingHour.hours}</span>
              </div>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#171714] mb-3">
                {hummingHour.name}
              </h3>
              <p className="text-[15px] leading-[1.75] text-[#171714]/80 max-w-2xl mb-5">
                {hummingHour.description}
              </p>
              <p className="text-xs tracking-wide text-[#786B5D] mb-6">{hummingHour.cuisines}</p>
              <button
                type="button"
                onClick={() => onReserveTable('Humming Hour Rooftop & Bar')}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-semibold text-[#171714] hover:text-[#A58A61] transition-colors cursor-pointer"
              >
                <span>Reserve Humming Hour Table</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.article>

          {/* Secondary Offset Feature: The Garnet Buffet (40+ Unlimited Dishes · ₹399 Per Person) */}
          <motion.article
            style={{ y: loungeParallaxY }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 lg:mt-10 group"
          >
            <div className="flex items-center justify-between gap-3 mb-3">
              <span className="text-xs uppercase tracking-[0.16em] text-[#786B5D]">
                Indoor AC &amp; Open-Air Seating
              </span>
              <div className="inline-flex border border-[#171714]/20">
                <button
                  type="button"
                  onClick={() => setGarnetSetting('indoor')}
                  className={`px-3 py-1 text-[11px] uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                    garnetSetting === 'indoor'
                      ? 'bg-[#171714] text-[#E8E0D2]'
                      : 'text-[#786B5D] hover:text-[#171714]'
                  }`}
                >
                  Indoor AC
                </button>
                <button
                  type="button"
                  onClick={() => setGarnetSetting('outdoor')}
                  className={`px-3 py-1 text-[11px] uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                    garnetSetting === 'outdoor'
                      ? 'bg-[#171714] text-[#E8E0D2]'
                      : 'text-[#786B5D] hover:text-[#171714]'
                  }`}
                >
                  Open-Air
                </button>
              </div>
            </div>

            <TiltCard3D intensity={5.5}>
              <div className="aspect-[4/3] w-full overflow-hidden shadow-2xl">
                <EditorialImage
                  src={
                    garnetSetting === 'indoor'
                      ? GARNET_BUFFET_DETAILS.indoorImage
                      : GARNET_BUFFET_DETAILS.outdoorImage
                  }
                  alt={garnetBuffet.imageAlt}
                  className="w-full h-full"
                  imgClassName="transition-all duration-700 ease-out group-hover:scale-[1.04]"
                  fallbackTitle={GARNET_BUFFET_DETAILS.title}
                />
              </div>
            </TiltCard3D>
            <p className="mt-3 text-xs font-serif italic text-[#786B5D]">
              Fig. 03 — {GARNET_BUFFET_DETAILS.title} ({garnetSetting === 'indoor' ? 'Indoor Dining Hall' : 'Open-Air Courtyard'})
            </p>

            <div className="mt-6 pt-6 border-t border-[#171714]/15">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                <span className="text-xs uppercase tracking-[0.18em] text-[#A58A61]">
                  {GARNET_BUFFET_DETAILS.subtitle}
                </span>
              </div>
              <h3 className="font-serif text-3xl text-[#171714] mb-3">
                {GARNET_BUFFET_DETAILS.title}
              </h3>
              <p className="text-[15px] leading-[1.75] text-[#171714]/80 mb-5">
                {GARNET_BUFFET_DETAILS.description}
              </p>

              <ul className="space-y-2 border-t border-[#171714]/10 pt-4 mb-6 text-xs text-[#171714]/85">
                {GARNET_BUFFET_DETAILS.highlights.map((item) => (
                  <li key={item} className="flex items-baseline gap-2.5">
                    <span className="w-2.5 h-[1px] bg-[#A58A61] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onReserveTable('The Garnet Buffet')}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-semibold text-[#171714] hover:text-[#A58A61] transition-colors cursor-pointer"
              >
                <span>Book Garnet Buffet Table</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
