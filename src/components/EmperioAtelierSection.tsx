import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronDown, Phone } from 'lucide-react';
import {
  HOTEL_CONTACT,
  HOTEL_IMAGES,
  MAKEUP_STUDIO_LOOKS,
  VENUE_FAQS,
} from '../data/hotelData';
import { TiltCard3D } from './TiltCard3D';

interface EmperioAtelierSectionProps {
  onBookStudio: (lookTitle: string) => void;
}

export function EmperioAtelierSection({ onBookStudio }: EmperioAtelierSectionProps) {
  const [selectedLookId, setSelectedLookId] = useState(MAKEUP_STUDIO_LOOKS[0].id);
  const [openFaqId, setOpenFaqId] = useState<string>(VENUE_FAQS[0].id);

  const activeLook =
    MAKEUP_STUDIO_LOOKS.find((l) => l.id === selectedLookId) ?? MAKEUP_STUDIO_LOOKS[0];

  return (
    <section
      id="makeup-studio-faq"
      aria-label="Emperio Makeup Studio and Venue Guide"
      className="bg-[#171714] text-[#FFFFFF] py-20 sm:py-28 lg:py-36 border-t border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left Column: Emperio Makeup Studio Showcase */}
          <div className="lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.22em] text-[#A58A61] mb-3">
              On-Site Atelier · Plot No. 16/01 Inside Hotel Emperio Grand
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,3.6vw,3.3rem)] leading-[1.06] uppercase mb-5">
              Emperio Makeup Studio
            </h2>
            <p className="text-sm sm:text-base text-[#E8E0D2]/80 leading-relaxed max-w-xl mb-8">
              Where beauty meets luxury steps from the banquet hall. Whether preparing for a bridal
              ceremony, reception, or red-carpet evening, our resident artists curate camera-ready,
              long-lasting artistry tailored to your style.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 items-start">
              {/* 3D Editorial Studio Portrait */}
              <div className="sm:col-span-5">
                <TiltCard3D intensity={6} className="w-full">
                  <div className="aspect-[4/5] w-full overflow-hidden border border-[#A58A61]/35 bg-[#12110F] shadow-2xl">
                    <img
                      src={HOTEL_IMAGES.makeupBridal}
                      alt="Curated cosmetics flatlay featuring brushes, eyeshadow palettes, foundations, and lipsticks at Emperio Makeup Studio"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </TiltCard3D>
              </div>

              {/* Look Selector & Active Details */}
              <div className="sm:col-span-7 flex flex-col justify-between">
                <div className="grid grid-cols-2 gap-1.5 mb-6">
                  {MAKEUP_STUDIO_LOOKS.map((look) => {
                    const isSelected = look.id === selectedLookId;
                    return (
                      <button
                        key={look.id}
                        type="button"
                        onClick={() => setSelectedLookId(look.id)}
                        className={`px-3 py-2.5 text-left text-xs uppercase tracking-[0.1em] transition-colors cursor-pointer whitespace-nowrap truncate ${
                          isSelected
                            ? 'bg-[#A58A61] text-[#171714] font-semibold'
                            : 'border border-white/15 text-[#E8E0D2]/75 hover:border-[#A58A61]/50 hover:text-[#FFFFFF]'
                        }`}
                      >
                        <span className="tabular-nums opacity-70 mr-1.5">{look.index}</span>
                        {look.title}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeLook.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="border-t border-white/15 pt-5"
                  >
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#A58A61] mb-1.5">
                      {activeLook.occasion}
                    </p>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#FFFFFF] mb-3">
                      {activeLook.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#E8E0D2]/80 mb-6">
                      {activeLook.description}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => onBookStudio(activeLook.title)}
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#A58A61] text-[#171714] text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#E8E0D2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Book {activeLook.title}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  <a
                    href={HOTEL_CONTACT.studioPhoneHref}
                    className="inline-flex items-center gap-2 text-xs text-[#E8E0D2]/85 hover:text-[#A58A61] transition-colors tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#A58A61]" />
                    <span>{HOTEL_CONTACT.studioPhoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Official Property & Celebration FAQs */}
          <div className="lg:col-span-6 lg:pl-6">
            <p className="text-xs uppercase tracking-[0.22em] text-[#A58A61] mb-3">
              Guest &amp; Event Handbook
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.2vw,3rem)] leading-[1.08] uppercase mb-8">
              Frequently Asked Questions
            </h2>

            <div className="border-t border-white/15">
              {VENUE_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="border-b border-white/15">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      className="w-full py-5 text-left flex items-center justify-between gap-6 group cursor-pointer"
                    >
                      <span
                        className={`font-serif text-xl sm:text-2xl transition-colors ${
                          isOpen ? 'text-[#A58A61]' : 'text-[#FFFFFF] group-hover:text-[#E8E0D2]'
                        }`}
                      >
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 text-[#A58A61] transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 text-sm sm:text-[15px] leading-[1.75] text-[#E8E0D2]/80 max-w-2xl">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
