import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import {
  ACCOMMODATION_SHOWCASE,
  HOTEL_CONTACT,
  ROOM_COMPARISON_SPEC,
} from '../data/hotelData';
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
              02 · Accommodation
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] text-[#171714]">
              Business Class Rooms &amp; Suites
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-6 text-xs text-[#786B5D] tabular-nums">
            <span>Check-In {HOTEL_CONTACT.checkIn}</span>
            <span aria-hidden="true">&middot;</span>
            <span>Check-Out {HOTEL_CONTACT.checkOut}</span>
            <span aria-hidden="true">&middot;</span>
            <span>Kanpur Road, LDA Colony</span>
          </div>
        </div>

        {/* Interactive Split Showcase */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          {/* Left: Selector + Editorial Details */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div
                role="tablist"
                aria-label="Accommodation Category Selection"
                className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[#171714]/15 mb-8"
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
                  <h3 className="font-serif text-3xl sm:text-4xl text-[#171714] mb-4">
                    {currentRoom.title}
                  </h3>
                  <p className="text-[15px] leading-[1.75] text-[#171714]/80 mb-6 max-w-prose">
                    {currentRoom.description}
                  </p>

                  {/* Factual Specification Summary */}
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-[#E8E0D2]/60 border border-[#171714]/12 mb-6 text-xs">
                    <div>
                      <dt className="uppercase tracking-[0.14em] text-[#786B5D] mb-1">Room Size</dt>
                      <dd className="text-[#171714] font-medium">{currentRoom.roomSize}</dd>
                    </div>
                    <div>
                      <dt className="uppercase tracking-[0.14em] text-[#786B5D] mb-1">
                        Bed Configuration
                      </dt>
                      <dd className="text-[#171714] font-medium">{currentRoom.bedConfiguration}</dd>
                    </div>
                    <div>
                      <dt className="uppercase tracking-[0.14em] text-[#786B5D] mb-1">
                        Maximum Occupancy
                      </dt>
                      <dd className="text-[#171714] font-medium">{currentRoom.maxOccupancy}</dd>
                    </div>
                    <div>
                      <dt className="uppercase tracking-[0.14em] text-[#786B5D] mb-1">
                        Room Tariff
                      </dt>
                      <dd className="text-[#171714] font-medium">{currentRoom.pricingNote}</dd>
                    </div>
                  </dl>

                  <div className="border-t border-[#171714]/15 pt-5">
                    <p className="text-xs uppercase tracking-[0.16em] text-[#786B5D] mb-3.5">
                      Confirmed Room Comforts
                    </p>
                    <ul className="space-y-2.5 text-sm text-[#171714]/90">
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

            <div className="mt-9 flex flex-wrap items-center gap-5">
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
                <span>Full Stay Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right: Real Room Photograph with 3D Tilt */}
          <div className="lg:col-span-7 flex flex-col">
            <TiltCard3D intensity={5} className="w-full h-[320px] sm:h-[450px] lg:h-full min-h-[320px] sm:min-h-[420px]">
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

        {/* Side-by-Side Comparison Matrix: Business Class Room vs Suites */}
        <div className="mt-16 pt-12 border-t border-[#171714]/15">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#A58A61] mb-2">
                Side-by-Side Comparison
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#171714]">
                Compare Business Class Room &amp; Suites
              </h3>
            </div>
            <p className="text-xs text-[#786B5D] max-w-sm">
              Exact sizes, bed layouts, and daily tariffs are confirmed directly by our reservations desk on enquiry.
            </p>
          </div>

          <div className="border border-[#171714]/15 bg-[#FFFFFF]/70 overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[540px]">
              <thead>
                <tr className="border-b border-[#171714]/15 bg-[#E8E0D2]/70">
                  <th scope="col" className="py-4 px-5 text-xs uppercase tracking-[0.16em] text-[#786B5D] font-medium w-[28%]">
                    Specification
                  </th>
                  <th scope="col" className="py-4 px-5 font-serif text-xl text-[#171714] font-medium w-[36%]">
                    Business Class Room
                  </th>
                  <th scope="col" className="py-4 px-5 font-serif text-xl text-[#171714] font-medium w-[36%]">
                    Suites
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#171714]/10 text-sm">
                {ROOM_COMPARISON_SPEC.map((row) => (
                  <tr key={row.attribute} className="hover:bg-[#E8E0D2]/30 transition-colors">
                    <th scope="row" className="py-3.5 px-5 text-xs uppercase tracking-[0.12em] text-[#786B5D] font-medium">
                      {row.attribute}
                    </th>
                    <td className="py-3.5 px-5 text-[#171714]/85">{row.businessClass}</td>
                    <td className="py-3.5 px-5 text-[#171714]/85">{row.suites}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
