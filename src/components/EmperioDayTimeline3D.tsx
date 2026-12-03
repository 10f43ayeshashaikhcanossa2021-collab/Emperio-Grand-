import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Layers, Pause, Play } from 'lucide-react';
import { HOTEL_IMAGES, type EnquiryCategory } from '../data/hotelData';

interface EmperoDayTimelineProps {
  onEnquireChapter: (category: EnquiryCategory, heading: string) => void;
}

interface TimelineChapter {
  id: string;
  time: string;
  phase: 'day' | 'dusk' | 'midnight';
  dialAngle: number;
  eyebrow: string;
  title: string;
  description: string;
  detail: string;
  image: string;
  alt: string;
  enquiryType: EnquiryCategory;
  ctaLabel: string;
}

const CHAPTERS: TimelineChapter[] = [
  {
    id: 'noon-arrival',
    time: '12:00 PM',
    phase: 'day',
    dialAngle: 0,
    eyebrow: 'Check-In & Valet Welcome',
    title: 'Arrival Along Kanpur Road',
    description:
      'Step off Kanpur Road in Alambagh to a poised front desk reception, dedicated valet parking assistance, and luggage escort through our sculpted timber atrium.',
    detail: 'Check-In 12:00 PM – 2:00 PM · 24-Hour Front Desk',
    image: HOTEL_IMAGES.exteriorFacade,
    alt: 'Hotel Emperio Grand exterior facade on Kanpur Road, Alambagh, Lucknow',
    enquiryType: 'Room & Suite Stay',
    ctaLabel: 'Reserve Check-In',
  },
  {
    id: 'afternoon-suite',
    time: '03:00 PM',
    phase: 'day',
    dialAngle: 72,
    eyebrow: 'Restful Sanctuary',
    title: 'Suites & Unhurried Comfort',
    description:
      'Settle into one of 18 quiet guest rooms and suites featuring warm wood flooring, cove illumination, ergonomic work seating, and round-the-clock room service.',
    detail: '18 Guest Rooms & Suites · High-Speed Wi-Fi & Smart TV',
    image: HOTEL_IMAGES.roomAlternate,
    alt: 'Hotel Emperio Grand sunlit guest bedroom with warm bedding and wooden flooring',
    enquiryType: 'Room & Suite Stay',
    ctaLabel: 'Book Your Stay',
  },
  {
    id: 'evening-banquet',
    time: '07:30 PM',
    phase: 'dusk',
    dialAngle: 144,
    eyebrow: 'Grand Celebrations',
    title: 'The Banquet Hall Comes Alive',
    description:
      'Beneath illuminated ceiling coffers, our indoor air-conditioned banquet hall welcomes 200 to 500 guests for wedding receptions, sangeets, and milestone ceremonies.',
    detail: '200 – 500 Guests · Bespoke Multi-Cuisine Catering',
    image: HOTEL_IMAGES.banquetCelebration,
    alt: 'Hotel Emperio Grand indoor banquet hall prepared for a grand wedding celebration',
    enquiryType: 'Weddings & Banquet Hall',
    ctaLabel: 'Plan Banquet Event',
  },
  {
    id: 'rooftop-humming-hour',
    time: '09:30 PM',
    phase: 'midnight',
    dialAngle: 216,
    eyebrow: 'Signature Rooftop Terrace',
    title: 'Starlit Evenings at Café Humming Hour',
    description:
      'Ascend to the rooftop pergola canopy framed by greenery and velvet booth seating for North Indian, Mughlai, Chinese, and Continental dishes under the Lucknow night sky.',
    detail: 'Café Humming Hour · Open-Air Rooftop Lounge',
    image: HOTEL_IMAGES.rooftopHummingHour,
    alt: 'Café Humming Hour open-air rooftop restaurant atop Hotel Emperio Grand',
    enquiryType: 'Dining & Rooftop Lounge',
    ctaLabel: 'Reserve Rooftop Table',
  },
  {
    id: 'midnight-lounge',
    time: '11:30 PM',
    phase: 'midnight',
    dialAngle: 288,
    eyebrow: 'After-Hours Lounge & Stay',
    title: 'Last Pour & Late-Night Room Service',
    description:
      'Wind down at the illuminated stone bar counter or return upstairs with 24/7 power backup, monitored security, and 24-hour in-room dining at your fingertips.',
    detail: 'In-House Lounge · 24-Hour Room Service & Security',
    image: HOTEL_IMAGES.loungeBar,
    alt: 'Hotel Emperio Grand illuminated bar counter and warm timber lounge at night',
    enquiryType: 'Dining & Rooftop Lounge',
    ctaLabel: 'Enquire Evening Dining',
  },
];

export function EmperioDayTimeline3D({ onEnquireChapter }: EmperoDayTimelineProps) {
  const [activeIdx, setActiveIdx] = useState<number>(2);
  const [autoPlay, setAutoPlay] = useState<boolean>(false);
  const [deckTilt, setDeckTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });

  const total = CHAPTERS.length;
  const active = CHAPTERS[activeIdx];
  const isLightMode = active.phase === 'day';
  const isDuskMode = active.phase === 'dusk';

  useEffect(() => {
    if (!autoPlay) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % total);
    }, 4500);
    return () => window.clearInterval(id);
  }, [autoPlay, total]);

  const cycleNext = () => setActiveIdx((prev) => (prev + 1) % total);

  // Explicit light/dark/dusk surface pairings (WCAG AA compliant in every phase)
  const bgClass = isLightMode
    ? 'bg-[#F5F1EA] text-[#171714]'
    : isDuskMode
      ? 'bg-[#211C16] text-[#F5F1EA]'
      : 'bg-[#12110F] text-[#FFFFFF]';

  const mutedTextClass = isLightMode ? 'text-[#786B5D]' : 'text-[#E8E0D2]/70';
  const borderClass = isLightMode ? 'border-[#171714]/15' : 'border-white/15';
  const bodyTextClass = isLightMode ? 'text-[#171714]/80' : 'text-[#E8E0D2]/85';

  return (
    <section
      aria-label="24 Hours at Hotel Emperio Grand"
      className={`transition-colors duration-700 py-20 sm:py-28 lg:py-36 border-y ${borderClass} ${bgClass} overflow-hidden`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Editorial Row */}
        <div className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b ${borderClass}`}>
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#A58A61] mb-3">
              Curated Chronicle · Day to Starlit Midnight
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,3.8vw,3.4rem)] leading-[1.06] uppercase">
              24 Hours Inside Emperio Grand
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setAutoPlay((p) => !p)}
              className={`inline-flex items-center gap-2 px-4 py-2 border text-xs uppercase tracking-[0.14em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isLightMode
                  ? 'border-[#171714]/25 text-[#171714] hover:border-[#A58A61]'
                  : 'border-white/20 text-[#E8E0D2] hover:border-[#A58A61]'
              }`}
            >
              {autoPlay ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-[#A58A61]" />
                  <span>Pause Story</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-[#A58A61]" />
                  <span>Play 24-Hr Story</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Main Split: Left Kinetic Timepiece & Controls + Right 3D Interactive Stacked Folio Deck */}
        <div className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Kinetic Orbital Clock Dial & Chapter Narrative */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="flex items-center gap-6 mb-8">
              {/* Animated Architectural Brass Dial */}
              <div
                aria-hidden="true"
                className={`relative w-24 h-24 shrink-0 rounded-full border ${
                  isLightMode ? 'border-[#171714]/20 bg-[#E8E0D2]/60' : 'border-[#A58A61]/35 bg-white/[0.03]'
                } flex items-center justify-center`}
              >
                <div className="w-16 h-16 rounded-full border border-dashed border-[#A58A61]/45 flex items-center justify-center">
                  <span className="font-serif text-lg tabular-nums text-[#A58A61]">
                    0{activeIdx + 1}
                  </span>
                </div>
                <motion.div
                  animate={{ rotate: active.dialAngle }}
                  transition={{ type: 'spring', stiffness: 140, damping: 20 }}
                  className="absolute inset-0 flex justify-center"
                >
                  <span className="w-2 h-2 -mt-1 rounded-full bg-[#A58A61] shadow-[0_0_12px_rgba(165,138,97,0.8)]" />
                </motion.div>
              </div>

              <div>
                <span className="block font-serif text-3xl sm:text-4xl tabular-nums">
                  {active.time}
                </span>
                <span className={`text-xs uppercase tracking-[0.18em] ${mutedTextClass}`}>
                  {active.eyebrow}
                </span>
              </div>
            </div>

            {/* Interactive Hour Switcher List */}
            <div className={`grid grid-cols-5 gap-1.5 border-y py-3 mb-8 ${borderClass}`}>
              {CHAPTERS.map((chap, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={chap.id}
                    type="button"
                    onClick={() => {
                      setAutoPlay(false);
                      setActiveIdx(idx);
                    }}
                    className={`py-2 px-1 text-[11px] uppercase tracking-[0.08em] tabular-nums transition-colors text-center whitespace-nowrap cursor-pointer ${
                      isSelected
                        ? 'bg-[#A58A61] text-[#171714] font-semibold'
                        : isLightMode
                          ? 'text-[#786B5D] hover:text-[#171714]'
                          : 'text-[#E8E0D2]/65 hover:text-[#FFFFFF]'
                    }`}
                  >
                    {chap.time.replace(':00', '')}
                  </button>
                );
              })}
            </div>

            {/* Chapter Narrative */}
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <h3 className="font-serif text-3xl sm:text-4xl mb-4 leading-tight">
                  {active.title}
                </h3>
                <p className={`text-[15px] leading-[1.75] mb-5 ${bodyTextClass}`}>
                  {active.description}
                </p>
                <p className="text-xs uppercase tracking-[0.16em] text-[#A58A61] mb-8">
                  {active.detail}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onEnquireChapter(active.enquiryType, active.title)}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#A58A61] text-[#171714] text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#E8E0D2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{active.ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setAutoPlay(false);
                  cycleNext();
                }}
                className={`inline-flex items-center gap-2 px-5 py-3.5 border text-xs uppercase tracking-[0.14em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isLightMode
                    ? 'border-[#171714]/25 text-[#171714] hover:border-[#A58A61]'
                    : 'border-white/25 text-[#E8E0D2] hover:border-[#A58A61]'
                }`}
              >
                <span>Next Hour</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right: 3D Stacked Interactive Perspective Folio Deck */}
          <div className="lg:col-span-7">
            <div
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const nx = (e.clientX - rect.left) / rect.width - 0.5;
                const ny = (e.clientY - rect.top) / rect.height - 0.5;
                setDeckTilt({ rx: -ny * 8, ry: nx * 10 });
              }}
              onMouseLeave={() => setDeckTilt({ rx: 0, ry: 0 })}
              style={{ perspective: '1600px' }}
              className="relative h-[380px] sm:h-[480px] lg:h-[520px] w-full flex items-center justify-center"
            >
              {CHAPTERS.map((chap, idx) => {
                const stackPos = (idx - activeIdx + total) % total;
                const isFront = stackPos === 0;
                const offsetX = stackPos * 22;
                const offsetY = stackPos * -10;
                const offsetZ = stackPos * -70;
                const rotZ = stackPos === 0 ? 0 : stackPos % 2 === 1 ? 3.2 : -2.6;
                const opacity = Math.max(0.25, 1 - stackPos * 0.2);

                return (
                  <motion.div
                    key={chap.id}
                    onClick={() => {
                      setAutoPlay(false);
                      setActiveIdx(idx);
                    }}
                    animate={{
                      x: offsetX,
                      y: offsetY,
                      z: offsetZ,
                      rotateZ: rotZ,
                      rotateX: isFront ? deckTilt.rx : 0,
                      rotateY: isFront ? deckTilt.ry : stackPos * -2,
                      scale: 1 - stackPos * 0.045,
                      opacity,
                    }}
                    transition={{
                      type: 'spring',
                      stiffness: 185,
                      damping: 25,
                      mass: 0.9,
                    }}
                    style={{
                      zIndex: total - stackPos,
                      transformStyle: 'preserve-3d',
                    }}
                    className={`absolute w-[86%] sm:w-[82%] aspect-[16/10] overflow-hidden border shadow-[0_28px_60px_rgba(0,0,0,0.45)] cursor-pointer select-none ${
                      isFront ? 'border-[#A58A61]/75' : 'border-white/20'
                    }`}
                  >
                    <img
                      src={chap.image}
                      alt={chap.alt}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover transition-all duration-500 ${
                        isFront ? 'grayscale-0 brightness-100' : 'grayscale-[75%] brightness-60'
                      }`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#141310]/85 to-transparent"
                    />
                    <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-baseline justify-between gap-4 text-[#FFFFFF]">
                      <div>
                        <span className="block text-[11px] uppercase tracking-[0.18em] text-[#A58A61] tabular-nums">
                          {chap.time}
                        </span>
                        <span className="font-serif text-lg sm:text-xl">{chap.title}</span>
                      </div>
                      {isFront && (
                        <span className="hidden sm:inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-[#E8E0D2]/80">
                          <Layers className="w-3.5 h-3.5 text-[#A58A61]" />
                          Click folio to cycle
                        </span>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
