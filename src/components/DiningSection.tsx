import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { GARNET_BUFFET_CONFIG } from '../data/hotelData';
import { EditorialImage } from './EditorialImage';
import { TiltCard3D } from './TiltCard3D';

interface DiningSectionProps {
  onReserveTable: (venueName?: string) => void;
}

export function DiningSection({ onReserveTable }: DiningSectionProps) {
  const [garnetSetting, setGarnetSetting] = useState<'indoor' | 'outdoor'>('indoor');
  const [selectedCourseId, setSelectedCourseId] = useState(
    GARNET_BUFFET_CONFIG.courseCategories[0].id,
  );

  const activeCourse =
    GARNET_BUFFET_CONFIG.courseCategories.find((c) => c.id === selectedCourseId) ||
    GARNET_BUFFET_CONFIG.courseCategories[0];

  return (
    <section
      id="dining-experiences"
      className="bg-[#E8E0D2] text-[#171714] py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 lg:mb-16 pb-10 border-b border-[#171714]/15">
          <div className="lg:col-span-8">
            <p className="text-xs uppercase tracking-[0.22em] text-[#786B5D] mb-3">
              04 · Dining &amp; Buffet
            </p>
            <h2 className="font-serif text-[clamp(2.1rem,3.8vw,3.45rem)] leading-[1.08] text-[#171714] uppercase">
              {GARNET_BUFFET_CONFIG.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#171714]/80 max-w-2xl">
              {GARNET_BUFFET_CONFIG.tagline}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-4">
            <button
              type="button"
              onClick={() => onReserveTable('The Garnet Buffet')}
              className="inline-flex items-center gap-3 px-7 py-4 bg-[#171714] text-[#E8E0D2] text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#A58A61] hover:text-[#171714] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Dining Enquiry</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Indoor AC & Open-Air Courtyard Dual Photography */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="flex items-center justify-between gap-3 mb-3">
              <span className="text-xs uppercase tracking-[0.16em] text-[#786B5D]">
                Dining Environments
              </span>
              <div className="inline-flex border border-[#171714]/20">
                <button
                  type="button"
                  onClick={() => setGarnetSetting('indoor')}
                  className={`px-3.5 py-1.5 text-[11px] uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                    garnetSetting === 'indoor'
                      ? 'bg-[#171714] text-[#E8E0D2]'
                      : 'text-[#786B5D] hover:text-[#171714]'
                  }`}
                >
                  Indoor AC Hall
                </button>
                <button
                  type="button"
                  onClick={() => setGarnetSetting('outdoor')}
                  className={`px-3.5 py-1.5 text-[11px] uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                    garnetSetting === 'outdoor'
                      ? 'bg-[#171714] text-[#E8E0D2]'
                      : 'text-[#786B5D] hover:text-[#171714]'
                  }`}
                >
                  Open-Air Courtyard
                </button>
              </div>
            </div>

            <TiltCard3D intensity={4.5}>
              <div className="aspect-[16/11] w-full overflow-hidden shadow-2xl border border-[#171714]/10 bg-[#171714]">
                <EditorialImage
                  src={
                    garnetSetting === 'indoor'
                      ? GARNET_BUFFET_CONFIG.indoorImage
                      : GARNET_BUFFET_CONFIG.outdoorImage
                  }
                  alt={
                    garnetSetting === 'indoor'
                      ? 'Guests dining inside The Garnet Buffet air-conditioned hall at Hotel Emperio Grand'
                      : 'The Garnet Buffet open-air courtyard seating and buffet station'
                  }
                  className="w-full h-full"
                  fallbackTitle="The Garnet Buffet"
                />
              </div>
            </TiltCard3D>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#786B5D]">
              <span className="font-serif italic">
                The Garnet Buffet —{' '}
                {garnetSetting === 'indoor' ? 'Indoor Air-Conditioned Dining Room' : 'Open-Air Courtyard'}
              </span>
              <span className="uppercase tracking-[0.12em] text-[#A58A61]">
                Veg &amp; Non-Veg Kitchens
              </span>
            </div>

            {/* Secondary Thumbnail Strip */}
            <div className="mt-6 grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setGarnetSetting('indoor')}
                className={`text-left border p-2 transition-colors cursor-pointer ${
                  garnetSetting === 'indoor'
                    ? 'border-[#171714] bg-[#F5F1EA]'
                    : 'border-[#171714]/15 opacity-75 hover:opacity-100'
                }`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden mb-2">
                  <EditorialImage
                    src={GARNET_BUFFET_CONFIG.indoorImage}
                    alt="The Garnet Buffet indoor dining seating"
                    className="w-full h-full"
                  />
                </div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#171714]">
                  Indoor Dining Hall
                </p>
              </button>

              <button
                type="button"
                onClick={() => setGarnetSetting('outdoor')}
                className={`text-left border p-2 transition-colors cursor-pointer ${
                  garnetSetting === 'outdoor'
                    ? 'border-[#171714] bg-[#F5F1EA]'
                    : 'border-[#171714]/15 opacity-75 hover:opacity-100'
                }`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden mb-2">
                  <EditorialImage
                    src={GARNET_BUFFET_CONFIG.outdoorImage}
                    alt="The Garnet Buffet outdoor courtyard seating"
                    className="w-full h-full"
                  />
                </div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#171714]">
                  Outdoor Courtyard
                </p>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Buffet Narrative, Pricing Confirmation Note & Course Tabs */}
          <div className="lg:col-span-6 space-y-7">
            <p className="text-[15px] leading-[1.8] text-[#171714]/85">
              {GARNET_BUFFET_CONFIG.description}
            </p>

            {/* Transparent Management Confirmation Box for Pricing & Timings */}
            <div className="border-l-2 border-[#A58A61] bg-[#F5F1EA] p-5 space-y-1.5 text-xs">
              <p className="uppercase tracking-[0.16em] text-[#786B5D] font-medium">
                {GARNET_BUFFET_CONFIG.isPriceVerifiedActive
                  ? `Active Tariff: ${GARNET_BUFFET_CONFIG.publishedReferencePrice}`
                  : 'Tariff & Timings Note (Subject to Management Confirmation)'}
              </p>
              <p className="text-[#171714]/85 leading-relaxed">
                {GARNET_BUFFET_CONFIG.isPriceVerifiedActive
                  ? `${GARNET_BUFFET_CONFIG.publishedReferencePrice} · ${GARNET_BUFFET_CONFIG.publishedDishSummary}`
                  : GARNET_BUFFET_CONFIG.activePriceDisclaimer}
              </p>
              <p className="text-[#786B5D]">{GARNET_BUFFET_CONFIG.timingsNote}</p>
            </div>

            {/* Interactive 6-Category Buffet Course Structure */}
            <div className="border-t border-[#171714]/15 pt-6">
              <p className="text-xs uppercase tracking-[0.18em] text-[#786B5D] mb-4">
                Buffet Spread Structure · Veg &amp; Non-Veg Options
              </p>

              <div
                role="tablist"
                aria-label="Garnet Buffet Menu Categories"
                className="flex flex-wrap gap-2 mb-6"
              >
                {GARNET_BUFFET_CONFIG.courseCategories.map((course) => {
                  const isActive = course.id === selectedCourseId;
                  return (
                    <button
                      key={course.id}
                      role="tab"
                      aria-selected={isActive}
                      type="button"
                      onClick={() => setSelectedCourseId(course.id)}
                      className={`px-3.5 py-2 text-xs uppercase tracking-[0.1em] transition-colors cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-[#171714] text-[#E8E0D2] font-semibold'
                          : 'bg-[#F5F1EA] border border-[#171714]/15 text-[#171714]/80 hover:border-[#A58A61]'
                      }`}
                    >
                      {course.title}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCourse.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="bg-[#F5F1EA] border border-[#171714]/12 p-6"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                    <h3 className="font-serif text-2xl text-[#171714]">{activeCourse.title}</h3>
                    <span className="text-[11px] uppercase tracking-[0.14em] text-[#A58A61]">
                      {activeCourse.dietaryTag}
                    </span>
                  </div>
                  <p className="text-sm text-[#171714]/75 mb-4">{activeCourse.description}</p>
                  <ul className="space-y-2 border-t border-[#171714]/10 pt-3 text-sm text-[#171714]/90">
                    {activeCourse.items.map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <span className="w-3 h-[1px] bg-[#A58A61] shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onReserveTable('The Garnet Buffet')}
                className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#171714] text-[#E8E0D2] text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#A58A61] hover:text-[#171714] transition-colors cursor-pointer"
              >
                <span>Enquire About Buffet &amp; Dining</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <Link
                to="/dining"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-medium text-[#171714] hover:text-[#A58A61] transition-colors"
              >
                <span>Full Dining Guide</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
