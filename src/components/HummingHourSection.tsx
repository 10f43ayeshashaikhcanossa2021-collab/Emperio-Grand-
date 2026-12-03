import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { HUMMING_HOUR_DETAILS, buildWhatsAppEnquiryUrl } from '../data/hotelData';
import { EditorialImage } from './EditorialImage';
import { TiltCard3D } from './TiltCard3D';

interface HummingHourSectionProps {
  onEnquireRooftop: () => void;
}

export function HummingHourSection({ onEnquireRooftop }: HummingHourSectionProps) {
  return (
    <section
      id="humming-hour"
      aria-label="Humming Hour Rooftop Café"
      className="bg-[#F5F1EA] text-[#171714] py-20 sm:py-28 lg:py-32 border-t border-[#171714]/10 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Authentic Rooftop Editorial Composition */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="relative pb-6 sm:pb-10 sm:pr-10">
              <TiltCard3D intensity={4.5}>
                <div className="aspect-[16/11] w-full overflow-hidden shadow-2xl border border-[#171714]/10 bg-[#171714]">
                  <EditorialImage
                    src={HUMMING_HOUR_DETAILS.images.eveningTerrace}
                    alt={HUMMING_HOUR_DETAILS.imageAlts.eveningTerrace}
                    className="w-full h-full"
                    fallbackTitle={HUMMING_HOUR_DETAILS.title}
                  />
                </div>
              </TiltCard3D>

              {/* Overlapping Daylight Pergola Photo */}
              <div className="hidden sm:block absolute bottom-0 right-0 w-44 md:w-56 aspect-[4/3] border-[5px] border-[#F5F1EA] shadow-2xl overflow-hidden z-10">
                <EditorialImage
                  src={HUMMING_HOUR_DETAILS.images.daylightPergolas}
                  alt={HUMMING_HOUR_DETAILS.imageAlts.daylightPergolas}
                  className="w-full h-full"
                  fallbackTitle="Rooftop Pergolas"
                />
              </div>
            </div>

            <p className="mt-3 text-xs font-serif italic text-[#786B5D]">
              Humming Hour Rooftop Café — Open-Air Glass Pergola Deck &amp; Illuminated Terrace
            </p>
          </motion.div>

          {/* Right: Factual Rooftop Café Overview & Reservation Enquiry */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-[#A58A61]">
              {HUMMING_HOUR_DETAILS.eyebrow}
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] text-[#171714] uppercase">
              {HUMMING_HOUR_DETAILS.title}
            </h2>

            <div className="w-16 h-[1px] bg-[#A58A61]" />

            <p className="text-[15px] leading-[1.8] text-[#171714]/85">
              {HUMMING_HOUR_DETAILS.description}
            </p>

            <div className="space-y-3 border-y border-[#171714]/15 py-5 text-xs">
              <div>
                <p className="uppercase tracking-[0.14em] text-[#786B5D] mb-1">Seating Format</p>
                <p className="text-[#171714] font-medium">
                  {HUMMING_HOUR_DETAILS.seatingHighlight}
                </p>
              </div>
              <div>
                <p className="uppercase tracking-[0.14em] text-[#786B5D] mb-1">
                  Menu &amp; Operating Hours
                </p>
                <p className="text-[#171714]/80 leading-relaxed">
                  {HUMMING_HOUR_DETAILS.timingsStatusNote} {HUMMING_HOUR_DETAILS.menuStatusNote}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onEnquireRooftop}
                className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#171714] text-[#E8E0D2] text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#A58A61] hover:text-[#171714] transition-colors cursor-pointer"
              >
                <span>Enquire About Humming Hour</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <a
                href={buildWhatsAppEnquiryUrl('Humming Hour Rooftop Café table reservation & timings')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-4 border border-[#171714]/25 text-xs uppercase tracking-[0.14em] text-[#171714] hover:border-[#A58A61] hover:text-[#A58A61] transition-colors"
              >
                <span>WhatsApp Desk</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
