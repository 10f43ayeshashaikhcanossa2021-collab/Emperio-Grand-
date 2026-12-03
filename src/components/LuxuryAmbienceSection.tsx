import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { HOTEL_VIDEOS } from '../data/hotelData';
import { CinematicVideo } from './CinematicVideo';

export function LuxuryAmbienceSection() {
  return (
    <section
      id="hotel-ambience"
      aria-label="Luxury Experience and Hotel Ambience"
      className="relative w-full min-h-[70vh] sm:min-h-[78vh] lg:min-h-[82vh] flex items-center justify-center bg-[#171714] text-[#FFFFFF] overflow-hidden"
    >
      {/* Full-Width Atmospheric Video Backdrop */}
      <div className="absolute inset-0">
        <CinematicVideo
          src={HOTEL_VIDEOS.luxuryLounge.src}
          mobileSrc={HOTEL_VIDEOS.luxuryLounge.mobileSrc}
          fallbackSrc={HOTEL_VIDEOS.luxuryLounge.fallbackSrc}
          poster={HOTEL_VIDEOS.luxuryLounge.poster}
          alt="Cinematic architectural interior of Hotel Emperio Grand luxury lounge and sculpted timber lobby"
          className="w-full h-full"
          objectFit="cover"
          lazy
          decorative
          fallbackTitle="Emperio Grand Ambience"
        />

        {/* Measured Layered Contrast Scrims (Guarantees >= 4.5:1 text legibility across all frames) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#171714]/80 via-[#171714]/55 to-[#171714]/85"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(23,23,20,0.45)_0%,rgba(23,23,20,0.75)_100%)]"
        />
      </div>

      {/* Centered Editorial Foreground Composition */}
      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 lg:px-12 py-24 sm:py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xs uppercase tracking-[0.26em] text-[#A58A61] mb-5">
            Hotel Ambience &amp; Craft
          </p>

          <h2 className="font-serif text-[clamp(2.35rem,4.8vw,4.35rem)] leading-[1.06] tracking-[0.02em] text-[#FFFFFF] uppercase text-balance">
            Where Comfort Meets Elegance
          </h2>

          <div className="w-16 h-[1px] bg-[#A58A61] mx-auto my-8" aria-hidden="true" />

          <p className="text-base sm:text-lg lg:text-xl leading-relaxed text-[#E8E0D2]/95 max-w-2xl mx-auto font-light">
            Experience thoughtfully designed spaces and memorable hospitality.
          </p>

          <div className="mt-10 flex justify-center">
            <Link
              to="/experiences"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#A58A61] text-[#171714] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#E8E0D2] transition-colors whitespace-nowrap shrink-0 group"
            >
              <span>Explore the Experience</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
