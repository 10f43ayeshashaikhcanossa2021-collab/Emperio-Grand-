import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { HOTEL_IMAGES, HOTEL_VIDEOS, WEDDING_EVENT_PILLARS } from '../data/hotelData';
import { CinematicVideo } from './CinematicVideo';
import { EditorialImage } from './EditorialImage';
import { TiltCard3D } from './TiltCard3D';

interface WeddingsSectionProps {
  onPlanEvent: (eventTitle?: string) => void;
}

const PILLAR_IMAGES: Record<string, { src: string; alt: string; caption: string }> = {
  weddings: {
    src: HOTEL_IMAGES.banquetCelebration,
    alt: 'Hotel Emperio Grand indoor banquet hall prepared with white and gold wedding seating and floral stage',
    caption: 'Hotel Emperio Grand Banquet Hall — Wedding & Reception Setup',
  },
  engagements: {
    src: HOTEL_IMAGES.engagementCeremony,
    alt: 'Traditional engagement ceremony hosted inside Hotel Emperio Grand Lucknow',
    caption: 'Hotel Emperio Grand — Engagement Ceremonies & Pre-Wedding Functions',
  },
  milestones: {
    src: HOTEL_IMAGES.banquetStage,
    alt: 'Decorated indoor banquet celebration stage inside Hotel Emperio Grand',
    caption: 'Hotel Emperio Grand — Birthday Parties & Anniversary Celebrations',
  },
  corporate: {
    src: HOTEL_IMAGES.banquetHall,
    alt: 'Hotel Emperio Grand indoor air-conditioned hall prepared for corporate conferences and seminars',
    caption: 'Hotel Emperio Grand — Corporate Events, Conferences & Seminars',
  },
  'catering-decor': {
    src: HOTEL_IMAGES.floralDetail,
    alt: 'Fresh rose floral centerpieces and event decor inside Hotel Emperio Grand',
    caption: 'Hotel Emperio Grand — In-House Catering & Decoration Arrangements',
  },
};

export function WeddingsSection({ onPlanEvent }: WeddingsSectionProps) {
  const [selectedId, setSelectedId] = useState(WEDDING_EVENT_PILLARS[0].id);
  const location = useLocation();

  const activePillar =
    WEDDING_EVENT_PILLARS.find((p) => p.id === selectedId) || WEDDING_EVENT_PILLARS[0];
  const activeMedia = PILLAR_IMAGES[activePillar.id] || PILLAR_IMAGES.weddings;

  const scrollToBanquetPillars = () => {
    const el = document.getElementById('banquet-pillars');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="weddings-celebrations"
      className="bg-[#171714] text-[#E8E0D2] py-20 sm:py-28 lg:py-36 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Cinematic Banquet Video Spotlight (Preserves native 638x480 4:3 framing cleanly) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center pb-16 lg:pb-24 border-b border-white/15">
          <div className="lg:col-span-7">
            <TiltCard3D intensity={3.5}>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full aspect-[638/480] overflow-hidden border border-[#A58A61]/25 bg-[#12110E] shadow-2xl"
              >
                <CinematicVideo
                  src={HOTEL_VIDEOS.grandBanquet.src}
                  mobileSrc={HOTEL_VIDEOS.grandBanquet.mobileSrc}
                  fallbackSrc={HOTEL_VIDEOS.grandBanquet.fallbackSrc}
                  poster={HOTEL_VIDEOS.grandBanquet.poster}
                  alt="Hotel Emperio Grand indoor banquet hall decorated with floral overhead canopies, upholstered seating, and warm celebration lighting"
                  className="w-full h-full"
                  objectFit="contain"
                  lazy
                  fallbackTitle="Grand Banquet Hall · Emperio Grand"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171714]/45 via-transparent to-transparent"
                />
              </motion.div>
            </TiltCard3D>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-xs text-[#E8E0D2]/70">
              <span className="font-serif italic">
                Fig. 03 — Indoor Air-Conditioned Banquet Hall · Kanpur Road, Lucknow
              </span>
              <span className="uppercase tracking-[0.16em] text-[#A58A61]">
                Seating Capacity Confirmed by Event Desk
              </span>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-center"
          >
            <p className="text-xs uppercase tracking-[0.22em] text-[#A58A61] mb-4">
              03 · Banquets, Weddings &amp; Events
            </p>
            <h2 className="font-serif text-[clamp(2.25rem,4vw,3.75rem)] leading-[1.06] text-[#FFFFFF] uppercase text-balance">
              Celebrations &amp; Gatherings Under One Roof
            </h2>
            <p className="mt-5 font-serif italic text-lg sm:text-xl leading-relaxed text-[#E8E0D2]/95">
              Weddings, engagements, milestone dinners, and corporate seminars in Alambagh.
            </p>

            <div className="w-16 h-[1px] bg-[#A58A61] my-7" />

            <p className="text-[15px] leading-[1.75] text-[#E8E0D2]/80 max-w-prose">
              Our indoor air-conditioned banquet hall along Kanpur Road accommodates wedding
              celebrations, engagement ceremonies, receptions, birthday parties, anniversaries, and
              corporate conferences—complete with coordinated catering, floral decoration
              arrangements, and adjacent rooms for travelling family guests.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onPlanEvent(activePillar.title)}
                className="inline-flex items-center gap-3 px-7 py-4 bg-[#A58A61] text-[#171714] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#E8E0D2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Plan Your Event</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              {location.pathname === '/weddings-events' ? (
                <button
                  type="button"
                  onClick={scrollToBanquetPillars}
                  className="inline-flex items-center gap-2 px-6 py-4 border border-white/25 text-[#E8E0D2] text-xs uppercase tracking-[0.14em] hover:border-[#A58A61] hover:text-[#A58A61] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Explore Formats</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <Link
                  to="/weddings-events"
                  className="inline-flex items-center gap-2 px-6 py-4 border border-white/25 text-[#E8E0D2] text-xs uppercase tracking-[0.14em] hover:border-[#A58A61] hover:text-[#A58A61] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Weddings &amp; Event Form</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
            </div>
          </motion.div>
        </div>

        {/* Interactive 5-Pillar Celebration Index + Real Photography Showcase */}
        <div id="banquet-pillars" className="pt-16 lg:pt-20 scroll-mt-24">
          <div className="mb-10">
            <p className="text-xs uppercase tracking-[0.2em] text-[#A58A61] mb-2">
              Banquet Services &amp; Event Formats
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#FFFFFF]">
              Hosted With Custom Catering &amp; Event Décor
            </h3>
          </div>

          <div className="mb-12 lg:mb-16">
            <div className="relative w-full aspect-[16/9] max-h-[580px] overflow-hidden group border border-white/10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMedia.src}
                  initial={{ opacity: 0.4, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full"
                >
                  <EditorialImage
                    src={activeMedia.src}
                    alt={activeMedia.alt}
                    className="w-full h-full"
                    imgClassName="transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                    fallbackTitle="The Banquet Hall · Emperio Grand"
                  />
                </motion.div>
              </AnimatePresence>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#171714] via-transparent to-transparent opacity-80"
              />
              <div className="absolute bottom-5 left-5 right-5 sm:bottom-8 sm:left-8 flex flex-wrap items-end justify-between gap-4">
                <p className="text-xs font-serif italic text-[#E8E0D2]/90">
                  {activeMedia.caption}
                </p>
                <span className="text-xs uppercase tracking-[0.18em] text-[#A58A61]">
                  Custom Seating Layouts · Confirmed On Enquiry
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-6 border-t border-white/15">
              {WEDDING_EVENT_PILLARS.map((pillar) => {
                const isSelected = pillar.id === selectedId;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setSelectedId(pillar.id)}
                    className={`w-full text-left py-5 border-b border-white/15 flex items-baseline justify-between gap-4 transition-colors cursor-pointer group ${
                      isSelected ? 'text-[#FFFFFF]' : 'text-[#E8E0D2]/55 hover:text-[#E8E0D2]'
                    }`}
                  >
                    <div className="flex items-baseline gap-5">
                      <span
                        className={`text-xs font-sans tracking-widest tabular-nums transition-colors ${
                          isSelected ? 'text-[#A58A61]' : 'text-[#786B5D]'
                        }`}
                      >
                        {pillar.index}
                      </span>
                      <span className="font-serif text-xl sm:text-2xl xl:text-[1.7rem] tracking-wide">
                        {pillar.title}
                      </span>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-all duration-200 ${
                        isSelected
                          ? 'text-[#A58A61] translate-x-0 opacity-100'
                          : 'opacity-0 -translate-x-2 group-hover:opacity-60 group-hover:translate-x-0'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-6 lg:pl-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePillar.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="border border-white/15 bg-[#21201C] p-7 sm:p-10"
                >
                  <p className="text-xs uppercase tracking-[0.18em] text-[#A58A61] mb-3">
                    {activePillar.capacityNote}
                  </p>
                  <h4 className="font-serif text-3xl sm:text-4xl text-[#FFFFFF] mb-5">
                    {activePillar.title}
                  </h4>
                  <p className="text-[15px] leading-[1.75] text-[#E8E0D2]/85 mb-8">
                    {activePillar.description}
                  </p>

                  <ul className="space-y-3 border-t border-white/10 pt-6 mb-9 text-sm text-[#E8E0D2]/90">
                    {activePillar.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-3">
                        <span className="w-4 h-[1px] bg-[#A58A61] shrink-0" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-5">
                    <button
                      type="button"
                      onClick={() => onPlanEvent(activePillar.title)}
                      className="inline-flex items-center gap-3 px-7 py-4 bg-[#A58A61] text-[#171714] text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#E8E0D2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Plan Your Event</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>

                    <Link
                      to="/weddings-events"
                      className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#E8E0D2] hover:text-[#A58A61] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Event Enquiry Form</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
