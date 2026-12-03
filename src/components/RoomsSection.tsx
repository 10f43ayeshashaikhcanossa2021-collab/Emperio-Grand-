import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { ACCOMMODATION_SHOWCASE, HOTEL_CONTACT } from '../data/hotelData';
import { EditorialImage } from './EditorialImage';
import { TiltCard3D } from './TiltCard3D';

interface RoomsSectionProps {
  onEnquireStay: (title?: string) => void;
}

export function RoomsSection({ onEnquireStay }: RoomsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentRoom = ACCOMMODATION_SHOWCASE[activeIndex];

  return (
    <section
      id="rooms-suites"
      className="bg-[#F5F1EA] text-[#171714] py-20 sm:py-28 lg:py-32 border-t border-[#171714]/10 overflow-x-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#171714]/15">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#786B5D] mb-3">
              02 · Rooms &amp; Suites
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] text-[#171714]">
              Restful Sanctuaries in the Heart of Alambagh
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-6 text-xs text-[#786B5D] tabular-nums">
            <span>18 On-Site Rooms &amp; Suites</span>
            <span aria-hidden="true">·</span>
            <span>Check-In {HOTEL_CONTACT.checkIn}</span>
            <span aria-hidden="true">·</span>
            <span>Check-Out {HOTEL_CONTACT.checkOut}</span>
          </div>
        </div>

        {/* Interactive Split Showcase */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          {/* Left: Selector + Editorial Details */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div
                role="tablist"
                aria-label="Accommodation Selection"
                className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-[#171714]/15 mb-8"
              >
                {ACCOMMODATION_SHOWCASE.map((room, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={room.id}
                      role="tab"
                      aria-selected={isActive}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`pb-3.5 text-sm font-medium tracking-wide transition-colors relative whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive ? 'text-[#171714]' : 'text-[#786B5D] hover:text-[#171714]'
                      }`}
                    >
                      <span className="tabular-nums mr-2 text-xs text-[#A58A61]">
                        {room.index}.
                      </span>
                      {room.title}
                      {isActive && (
                        <motion.span
                          layoutId="room-tab-line"
                          className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-[#171714]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentRoom.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="text-xs uppercase tracking-[0.16em] text-[#A58A61] mb-2">
                    {currentRoom.subtitle}
                  </p>
                  <h3 className="font-serif text-3xl sm:text-4xl text-[#171714] mb-5">
                    {currentRoom.title}
                  </h3>
                  <p className="text-[15px] leading-[1.75] text-[#171714]/80 mb-8 max-w-prose">
                    {currentRoom.description}
                  </p>

                  <div className="border-t border-[#171714]/15 pt-6">
                    <p className="text-xs uppercase tracking-[0.16em] text-[#786B5D] mb-4">
                      Verified In-Room Comforts
                    </p>
                    <ul className="space-y-3 text-sm text-[#171714]/90">
                      {currentRoom.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-baseline justify-between py-1.5 border-b border-[#171714]/8"
                        >
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onEnquireStay(currentRoom.title)}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#171714] text-[#E8E0D2] text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#A58A61] hover:text-[#171714] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Enquire About {currentRoom.title}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <Link
                to="/stay"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-medium text-[#171714] hover:text-[#A58A61] transition-colors whitespace-nowrap shrink-0"
              >
                <span>View Stay Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right: Real Room Photograph with 3D Tilt */}
          <div className="lg:col-span-7 flex flex-col">
            <TiltCard3D intensity={5} className="w-full h-[340px] sm:h-[460px] lg:h-full min-h-[340px] sm:min-h-[420px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentRoom.id}
                  initial={{ opacity: 0.4, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full group overflow-hidden shadow-xl"
                >
                  <EditorialImage
                    src={currentRoom.image}
                    alt={currentRoom.imageAlt}
                    className="w-full h-full"
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    fallbackTitle={currentRoom.title}
                  />
                </motion.div>
              </AnimatePresence>
            </TiltCard3D>
            <p className="mt-3 text-xs font-serif italic text-[#786B5D]">
              {currentRoom.caption}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
