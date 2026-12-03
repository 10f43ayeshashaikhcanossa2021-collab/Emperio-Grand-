import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { HOTEL_IMAGES, HOTEL_VIDEOS } from '../data/hotelData';
import { CinematicVideo } from './CinematicVideo';
import { EditorialImage } from './EditorialImage';
import { TiltCard3D } from './TiltCard3D';

export function IntroductionSection() {
  return (
    <section
      id="introduction"
      className="bg-[#E8E0D2] text-[#171714] py-20 sm:py-28 lg:py-36 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Large-Format Reception Video Presentation — preserves 1344x768 architecture without distortion or cropping */}
          <div className="lg:col-span-7 flex flex-col">
            <TiltCard3D intensity={3.5} className="w-full">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full aspect-[1344/768] overflow-hidden shadow-2xl border border-[#171714]/10 bg-[#171714]"
              >
                <CinematicVideo
                  src={HOTEL_VIDEOS.hotelReception.src}
                  mobileSrc={HOTEL_VIDEOS.hotelReception.mobileSrc}
                  fallbackSrc={HOTEL_VIDEOS.hotelReception.fallbackSrc}
                  poster={HOTEL_VIDEOS.hotelReception.poster}
                  alt="Hotel Emperio Grand Lucknow reception hall featuring curved stone reception desk, sculpted timber ceiling canopy, and concentric chandeliers"
                  className="w-full h-full"
                  objectFit="cover"
                  trimEndSeconds={HOTEL_VIDEOS.hotelReception.trimEndSeconds}
                  fadeLoop
                  lazy
                  fallbackTitle="Emperio Grand Reception"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171714]/35 via-transparent to-transparent"
                />
              </motion.div>
            </TiltCard3D>

            {/* Caption Strip paired cleanly with architectural detail plate below frame (never obstructing architecture) */}
            <div className="mt-5 flex items-center justify-between gap-6 border-t border-[#171714]/15 pt-4">
              <p className="text-xs font-serif italic text-[#786B5D] leading-relaxed">
                Fig. 01 — Hotel Emperio Grand, Alambagh · Curved Stone Reception &amp; Sculpted
                Timber Canopy
              </p>
              <div className="hidden sm:flex items-center gap-3 shrink-0">
                <div className="w-12 h-14 overflow-hidden border border-[#171714]/15 shadow-sm">
                  <EditorialImage
                    src={HOTEL_IMAGES.lobbyPortrait}
                    alt="Sculptural timber ceiling and ring chandelier detail at Emperio Grand"
                    className="w-full h-full"
                    fallbackTitle="Emperio Atrium"
                  />
                </div>
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#786B5D] whitespace-nowrap">
                  24/7 Reception
                </span>
              </div>
            </div>
          </div>

          {/* Editorial Narrative */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-xs uppercase tracking-[0.2em] text-[#786B5D] mb-4">
                01 · Welcome to Emperio · Lucknow
              </p>

              <h2 className="font-serif text-[clamp(2.15rem,3.6vw,3.4rem)] leading-[1.08] tracking-[0.01em] text-[#171714] uppercase text-balance">
                An Experience That Welcomes You
              </h2>

              <p className="mt-5 font-serif italic text-lg sm:text-xl leading-relaxed text-[#171714]/90">
                Discover warm hospitality and an inviting atmosphere at Emperio Grand.
              </p>

              <div className="w-16 h-[1px] bg-[#A58A61] my-7" />

              <div className="space-y-4 text-[15px] sm:text-base leading-[1.75] text-[#171714]/85 max-w-prose">
                <p>
                  Located at Plot No. 16, Kanpur Road, Sector B, Bargawan, LDA Colony—adjacent to
                  Phoenix United Mall in Alambagh—{' '}
                  <strong className="font-medium text-[#171714]">
                    Hotel Emperio Grand &amp; Banquet Hall
                  </strong>{' '}
                  brings together guest accommodation, event celebrations, and dining under one
                  Lucknow address.
                </p>
                <p>
                  Offering Business Class Rooms and Suites, an air-conditioned indoor banquet hall
                  for weddings, engagements, and corporate gatherings, The Garnet Buffet restaurant,
                  and open-air seating at Humming Hour Rooftop Café, every guest and host is supported
                  by our front desk team.
                </p>
              </div>
            </motion.div>

            {/* Editorial Pull Quote & CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 pt-8 border-t border-[#171714]/15"
            >
              <blockquote className="font-serif italic text-lg sm:text-xl leading-snug text-[#171714]/85 mb-7">
                “True hospitality lives in the quiet certainty that every guest, family gathering,
                and evening celebration is cared for down to the finest detail.”
              </blockquote>

              <Link
                to="/our-story"
                className="inline-flex items-center gap-3 px-7 py-4 bg-[#171714] text-[#E8E0D2] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#A58A61] hover:text-[#171714] transition-colors whitespace-nowrap shrink-0 group"
              >
                <span>Discover Emperio</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
