import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { HOTEL_IMAGES, type EnquiryCategory } from '../data/hotelData';

interface TheatricalPillars3DProps {
  onSelectAction: (category: EnquiryCategory, title: string) => void;
}

interface PillarItem {
  id: string;
  index: string;
  kicker: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  ctaLabel: string;
  to: string;
  enquiryType: EnquiryCategory;
}

const PILLARS: PillarItem[] = [
  {
    id: 'pillar-stay',
    index: '01',
    kicker: 'Business Class & Suites',
    title: 'Stay & Suites',
    description:
      'Air-conditioned Business Class Rooms and Suites with Wi-Fi connectivity, Smart TV, seating areas, and 24-hour room service.',
    image: HOTEL_IMAGES.roomExecutive,
    alt: 'Hotel Emperio Grand Business Class Room interior with twin beds and recessed lighting',
    ctaLabel: 'Explore Stay',
    to: '/stay',
    enquiryType: 'Room & Suite Stay',
  },
  {
    id: 'pillar-weddings',
    index: '02',
    kicker: 'Indoor Air-Conditioned Venue',
    title: 'Banquet Hall',
    description:
      'Indoor AC hall for wedding celebrations, engagement ceremonies, receptions, milestone parties, and corporate conferences with catering and décor.',
    image: HOTEL_IMAGES.banquetCelebration,
    alt: 'Hotel Emperio Grand indoor banquet hall prepared for a wedding celebration',
    ctaLabel: 'Plan Event',
    to: '/weddings-events',
    enquiryType: 'Weddings & Banquet Hall',
  },
  {
    id: 'pillar-dining',
    index: '03',
    kicker: 'Indoor Courtyard & Rooftop',
    title: 'Garnet Buffet & Humming Hour',
    description:
      'Vegetarian and non-vegetarian buffet spreads indoors or in the open-air courtyard, plus rooftop pergola seating at Humming Hour Café.',
    image: HOTEL_IMAGES.garnetBuffetIndoor,
    alt: 'Guests dining inside The Garnet Buffet restaurant at Hotel Emperio Grand',
    ctaLabel: 'Explore Dining',
    to: '/dining',
    enquiryType: 'Dining & Rooftop Lounge',
  },
  {
    id: 'pillar-makeup',
    index: '04',
    kicker: 'Inside Hotel Emperio Grand',
    title: 'Makeup Studio',
    description:
      'Bridal, reception, engagement, and family event styling appointments coordinated steps away from guest rooms and the banquet hall.',
    image: HOTEL_IMAGES.makeupBridal,
    alt: 'Cosmetics flatlay featuring brushes, eyeshadow palettes, foundations, and lipsticks at Emperio Makeup Studio',
    ctaLabel: 'Discover Services',
    to: '/experiences',
    enquiryType: 'Emperio Makeup Studio',
  },
];

export function TheatricalPillars3D({ onSelectAction }: TheatricalPillars3DProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [spotPos, setSpotPos] = useState<{ x: number; y: number }>({ x: 50, y: 50 });

  return (
    <section
      aria-label="Signature Hotel Spaces"
      className="bg-[#171714] text-[#FFFFFF] border-t border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16 border-b border-white/10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-[#A58A61] mb-3">
            Hotel, Banquet &amp; Dining
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.08] uppercase">
            Explore Our Hotel Spaces
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-[#E8E0D2]/70 max-w-md">
          Hover or select any hospitality space to preview our rooms, indoor banquet hall, dining
          venues, and on-site studio.
        </p>
      </div>

      {/* Barton G-inspired Split-Screen Monochrome-to-Color 3D Spotlight Columns */}
      <div className="flex flex-col lg:flex-row w-full min-h-[540px] lg:h-[78vh] lg:max-h-[820px] overflow-hidden">
        {PILLARS.map((pillar) => {
          const isHovered = hoveredId === pillar.id;
          const someoneHovered = hoveredId !== null;

          return (
            <motion.article
              key={pillar.id}
              onMouseEnter={() => setHoveredId(pillar.id)}
              onMouseLeave={() => setHoveredId(null)}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                setSpotPos({
                  x: ((e.clientX - rect.left) / rect.width) * 100,
                  y: ((e.clientY - rect.top) / rect.height) * 100,
                });
              }}
              onFocus={() => setHoveredId(pillar.id)}
              animate={{
                flexGrow: isHovered ? 1.65 : someoneHovered ? 0.78 : 1,
              }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformPerspective: 1400 }}
              className="relative flex-1 min-h-[360px] lg:min-h-full overflow-hidden border-b lg:border-b-0 lg:border-r border-white/15 last:border-r-0 group cursor-pointer"
            >
              {/* Full-Color + 3D Z-Scale Curtain Raiser */}
              <img
                src={pillar.image}
                alt={pillar.alt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${
                  isHovered
                    ? 'brightness-100 scale-[1.07]'
                    : 'brightness-[0.84] scale-100 group-hover:brightness-100'
                }`}
              />

              {/* Spotlight Radial + Bottom Scrim */}
              <div
                aria-hidden="true"
                className={`absolute inset-0 transition-opacity duration-500 ${
                  isHovered ? 'opacity-82' : 'opacity-95'
                } bg-gradient-to-t from-[#171714] via-[#171714]/50 to-[#171714]/35`}
              />

              {/* Pointer-Following Theatrical Champagne Stage Spotlight */}
              {isHovered && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(circle 340px at ${spotPos.x}% ${spotPos.y}%, rgba(232,224,210,0.16), transparent 72%)`,
                  }}
                />
              )}

              {/* Gold Theatrical Top Border Reveal */}
              <div
                aria-hidden="true"
                className={`absolute top-0 inset-x-0 h-[2px] bg-[#A58A61] transition-transform duration-500 origin-left ${
                  isHovered ? 'scale-x-100' : 'scale-x-0'
                }`}
              />

              {/* Content Overlay */}
              <div className="relative z-10 h-full flex flex-col justify-between p-6 sm:p-8 xl:p-9">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-serif text-3xl text-[#A58A61] tabular-nums">
                    {pillar.index}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#E8E0D2]/85 text-right">
                    {pillar.kicker}
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-3xl xl:text-[2.35rem] leading-[1.08] text-[#FFFFFF] uppercase mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#E8E0D2]/85 leading-relaxed max-w-md mb-6">
                    {pillar.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      to={pillar.to}
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#A58A61] text-[#171714] text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#E8E0D2] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>{pillar.ctaLabel}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => onSelectAction(pillar.enquiryType, pillar.title)}
                      className="px-4 py-2.5 border border-white/30 text-[#FFFFFF] text-xs uppercase tracking-[0.14em] hover:border-[#A58A61] hover:text-[#A58A61] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
