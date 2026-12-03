import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { HOSPITALITY_PILLARS, HOTEL_IMAGES } from '../data/hotelData';
import { TiltCard3D } from './TiltCard3D';

const PILLAR_PORTAL_IMAGES: Record<string, { src: string; alt: string; caption: string }> = {
  '01': {
    src: HOTEL_IMAGES.lobbyPortrait,
    alt: 'Hotel Emperio Grand 24-hour front desk and curved stone reception atrium',
    caption: '01 · 24-Hour Front Desk & Reception Atrium',
  },
  '02': {
    src: HOTEL_IMAGES.garnetBuffetIndoor,
    alt: 'Hotel Emperio Grand indoor buffet dining and hospitality service',
    caption: '02 · Banquet & Restaurant Catering',
  },
  '03': {
    src: HOTEL_IMAGES.exteriorFacade,
    alt: 'Hotel Emperio Grand illuminated Kanpur Road entrance in Bargawan, LDA Colony, Lucknow',
    caption: '03 · Plot No. 16, Kanpur Road Address',
  },
  '04': {
    src: HOTEL_IMAGES.banquetHall,
    alt: 'Hotel Emperio Grand indoor banquet hall and celebration spaces',
    caption: '04 · Banquets, Rooms & On-Site Studio',
  },
};

export function HospitalitySection() {
  const [activeIndex, setActiveIndex] = useState<string>('01');
  const activePortal = PILLAR_PORTAL_IMAGES[activeIndex] ?? PILLAR_PORTAL_IMAGES['01'];

  return (
    <section
      id="experience-hospitality"
      className="bg-[#E8E0D2] text-[#171714] py-20 sm:py-28 lg:py-32"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Storytelling Column + Non-Obstructive Docked Curtain-Wipe Stage */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="text-xs uppercase tracking-[0.22em] text-[#786B5D] mb-4">
              06 · Experience &amp; Hospitality
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,3.6vw,3.4rem)] leading-[1.08] text-[#171714] uppercase">
              Every Essential, Thoughtfully Arranged
            </h2>
            <p className="mt-6 text-[15px] leading-[1.75] text-[#171714]/80 max-w-md">
              From round-the-clock room service and clear check-in schedules to in-house banquet
              catering on Kanpur Road, Hotel Emperio Grand focuses on attentive, dependable guest
              hospitality.
            </p>

            <div className="mt-7 mb-9">
              <Link
                to="/experiences"
                className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.16em] font-semibold text-[#171714] hover:text-[#A58A61] transition-colors group"
              >
                <span>Explore Experiences &amp; Facilities</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Docked Curtain-Reveal 3D Stage (Zero Text Overlap) */}
            <TiltCard3D intensity={4.5} className="w-full max-w-md">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#171714] shadow-2xl border border-[#171714]/15">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIndex}
                    initial={{
                      opacity: 0.25,
                      clipPath: 'inset(100% 0% 0% 0%)',
                      scale: 1.08,
                      filter: 'grayscale(70%)',
                    }}
                    animate={{
                      opacity: 1,
                      clipPath: 'inset(0% 0% 0% 0%)',
                      scale: 1,
                      filter: 'grayscale(0%)',
                    }}
                    exit={{
                      opacity: 0.4,
                      clipPath: 'inset(0% 0% 100% 0%)',
                    }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full"
                  >
                    <img
                      src={activePortal.src}
                      alt={activePortal.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#171714]/90 to-transparent"
                />
                <p className="pointer-events-none absolute bottom-3 left-4 right-4 text-[11px] uppercase tracking-[0.16em] text-[#E8E0D2]">
                  {activePortal.caption}
                </p>
              </div>
            </TiltCard3D>
          </div>

          {/* Right Editorial Index List (Clean Unobstructed Typography + Sweeping Gold Line) */}
          <div className="lg:col-span-7 border-t border-[#171714]/15">
            {HOSPITALITY_PILLARS.map((pillar, idx) => {
              const isRowActive = activeIndex === pillar.index;
              return (
                <motion.div
                  key={pillar.index}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  onMouseEnter={() => setActiveIndex(pillar.index)}
                  onFocus={() => setActiveIndex(pillar.index)}
                  onClick={() => setActiveIndex(pillar.index)}
                  tabIndex={0}
                  className="relative py-8 sm:py-10 border-b border-[#171714]/15 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-8 cursor-pointer focus:outline-none"
                >
                  <div className="sm:col-span-2">
                    <span
                      className={`font-serif text-2xl tabular-nums transition-colors duration-300 ${
                        isRowActive ? 'text-[#171714]' : 'text-[#A58A61]'
                      }`}
                    >
                      {pillar.index}
                    </span>
                  </div>
                  <div
                    className="sm:col-span-10 transition-transform duration-300 ease-out"
                    style={{
                      transform: isRowActive ? 'translateX(8px)' : 'translateX(0px)',
                    }}
                  >
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#171714] mb-3">
                      {pillar.title}
                    </h3>
                    <p className="text-[15px] leading-[1.75] text-[#171714]/80 mb-3 max-w-xl">
                      {pillar.detail}
                    </p>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#786B5D]">
                      {pillar.note}
                    </p>
                  </div>

                  {/* Smooth Sweeping Antique-Gold Bottom Line */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-[1px] h-[2px] bg-[#A58A61] origin-left transition-transform duration-500 ease-out ${
                      isRowActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
