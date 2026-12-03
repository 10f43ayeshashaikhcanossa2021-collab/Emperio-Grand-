import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import {
  ACCOMMODATION_SHOWCASE,
  HOTEL_CONTACT,
  HOTEL_IMAGES,
  HOSPITALITY_PILLARS,
  HUMMING_HOUR_DETAILS,
  type EnquiryCategory,
} from '../data/hotelData';
import { EditorialImage } from '../components/EditorialImage';
import { RoomsSection } from '../components/RoomsSection';
import { WeddingsSection } from '../components/WeddingsSection';
import { DiningSection } from '../components/DiningSection';
import { HummingHourSection } from '../components/HummingHourSection';
import { GallerySection } from '../components/GallerySection';
import { HospitalitySection } from '../components/HospitalitySection';
import { EmperioAtelierSection } from '../components/EmperioAtelierSection';
import { EnquirySection } from '../components/EnquirySection';
import { SpatialPavilion3D } from '../components/SpatialPavilion3D';

interface PageProps {
  onOpenBooking: (category: EnquiryCategory, heading?: string) => void;
}

export function StoryPage({ onOpenBooking }: PageProps) {
  return (
    <motion.main
      id="main-content"
      tabIndex={-1}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="pt-20 bg-[#E8E0D2] text-[#171714]"
    >
      <section className="py-16 sm:py-24 lg:py-28 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <p className="text-xs uppercase tracking-[0.22em] text-[#786B5D] mb-4">
          Our Story · Lucknow
        </p>
        <h1 className="font-serif text-[clamp(2.5rem,4.6vw,4.25rem)] leading-[1.06] text-[#171714] uppercase max-w-4xl">
          Hospitality Rooted in Warmth &amp; Architectural Calm
        </h1>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <div className="aspect-[16/10] w-full overflow-hidden">
              <EditorialImage
                src={HOTEL_IMAGES.exteriorFacade}
                alt="Hotel Emperio Grand & Banquet Hall illuminated exterior facade on Kanpur Road, Lucknow"
                className="w-full h-full"
                fallbackTitle="Hotel Emperio Grand"
              />
            </div>
            <p className="mt-3 text-xs font-serif italic text-[#786B5D]">
              Hotel Emperio Grand &amp; Banquet Hall — Kanpur Road, Sector B, Bargawan, LDA Colony, Lucknow
            </p>
          </div>

          <div className="lg:col-span-5 space-y-6 text-[15px] leading-[1.8] text-[#171714]/85">
            <p>
              Located at {HOTEL_CONTACT.addressLine1}, {HOTEL_CONTACT.addressLine2},{' '}
              <strong className="font-medium text-[#171714]">
                {HOTEL_CONTACT.fullName}
              </strong>{' '}
              brings together Business Class Rooms and Suites, an air-conditioned indoor banquet
              hall, and dedicated dining spaces under one address in Lucknow.
            </p>
            <p>
              From hosting wedding ceremonies, engagements, birthdays, and corporate conferences
              inside the banquet hall to serving indoor courtyard meals at The Garnet Buffet and
              open-air terrace evenings at Humming Hour Rooftop Café, our team focuses on
              dependable, transparent hospitality.
            </p>

            <div className="pt-6 border-t border-[#171714]/15 space-y-3 text-sm">
              <p className="text-xs uppercase tracking-[0.16em] text-[#786B5D]">
                Address &amp; Location Notes
              </p>
              <ul className="space-y-1.5">
                {HOTEL_CONTACT.landmarks.map((landmark) => (
                  <li key={landmark} className="flex items-center gap-2 text-[#171714]">
                    <MapPin className="w-3.5 h-3.5 text-[#A58A61] shrink-0" />
                    <span>{landmark}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4">
              <button
                type="button"
                onClick={() => onOpenBooking('Room & Suite Stay', 'Plan Your Visit')}
                className="inline-flex items-center gap-3 px-7 py-4 bg-[#171714] text-[#E8E0D2] text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#A58A61] hover:text-[#171714] transition-colors cursor-pointer"
              >
                <span>Plan Your Visit</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <HospitalitySection />
    </motion.main>
  );
}

export function StayPage({ onOpenBooking }: PageProps) {
  return (
    <motion.main
      id="main-content"
      tabIndex={-1}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <section className="relative pt-36 pb-20 sm:pt-44 sm:pb-24 bg-[#171714] text-[#FFFFFF] overflow-hidden">
        <div className="absolute inset-0 opacity-35">
          <EditorialImage
            src={ACCOMMODATION_SHOWCASE[0].image}
            alt="Business Class Room interior at Hotel Emperio Grand Lucknow"
            className="w-full h-full"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#171714] via-[#171714]/70 to-[#171714]/85"
        />
        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <p className="text-xs uppercase tracking-[0.22em] text-[#A58A61] mb-4">
            Accommodation · Business Class Rooms &amp; Suites
          </p>
          <h1 className="font-serif text-[clamp(2.5rem,4.5vw,4.2rem)] leading-[1.06] uppercase max-w-3xl">
            Business Class Rooms &amp; Suites in Alambagh
          </h1>
          <p className="mt-5 text-[#E8E0D2]/85 max-w-2xl text-base leading-relaxed">
            Designed for quiet rest, business travel, and wedding family stays on Kanpur Road with
            12:00 PM check-in, 11:00 AM check-out, Wi-Fi connectivity, and 24-hour room service.
          </p>
        </div>
      </section>

      <RoomsSection
        onEnquireStay={(roomTitle) =>
          onOpenBooking('Room & Suite Stay', roomTitle ? `Enquire — ${roomTitle}` : 'Room Stay Enquiry')
        }
      />

      <section className="bg-[#E8E0D2] text-[#171714] py-16 sm:py-20 border-t border-[#171714]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#786B5D] mb-2">
              Check-In &amp; Check-Out
            </p>
            <p className="font-serif text-2xl text-[#171714] tabular-nums">
              In: {HOTEL_CONTACT.checkIn}
            </p>
            <p className="font-serif text-2xl text-[#171714] tabular-nums">
              Out: {HOTEL_CONTACT.checkOut}
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#786B5D] mb-2">
              Guest Arrival Policy
            </p>
            <p className="text-sm text-[#171714]/80 leading-relaxed">
              Primary guest must be at least 18 years of age. Valid government-issued photo ID
              (Passport, Aadhaar, Driving License, or Voter ID) is required upon check-in.
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#786B5D] mb-2">
              Reservations Desk
            </p>
            <p className="text-sm text-[#171714]/80 leading-relaxed">
              Room sizes, bed configuration preferences, maximum occupancy, and daily tariffs are
              confirmed directly by our front desk via enquiry or {HOTEL_CONTACT.phoneDisplay}.
            </p>
          </div>
        </div>
      </section>

      <EnquirySection defaultEnquiryType="Room & Suite Stay" />
    </motion.main>
  );
}

export function ExperiencesPage({ onOpenBooking }: PageProps) {
  return (
    <motion.main
      id="main-content"
      tabIndex={-1}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <section className="pt-36 pb-20 sm:pt-44 sm:pb-24 bg-[#171714] text-[#FFFFFF]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <p className="text-xs uppercase tracking-[0.22em] text-[#A58A61] mb-4">
            Experiences &amp; Spaces
          </p>
          <h1 className="font-serif text-[clamp(2.5rem,4.5vw,4.2rem)] leading-[1.06] uppercase max-w-3xl">
            Hospitality Crafted Around Ease
          </h1>
          <p className="mt-5 text-[#E8E0D2]/80 max-w-2xl text-base leading-relaxed">
            Explore our reception atrium, guest rooms, indoor banquet hall, dining venues, and
            on-site Emperio Makeup Studio located along Kanpur Road in Lucknow.
          </p>
          <div className="mt-8">
            <button
              type="button"
              onClick={() => onOpenBooking('General Enquiry', 'Concierge Enquiry')}
              className="inline-flex items-center gap-3 px-7 py-4 bg-[#A58A61] text-[#171714] text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#E8E0D2] transition-colors cursor-pointer"
            >
              <span>Speak With Desk</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <SpatialPavilion3D
        onEnquireSpace={(category, title) => onOpenBooking(category, `Enquire — ${title}`)}
      />
      <EmperioAtelierSection
        onBookStudio={(lookTitle) =>
          onOpenBooking('Emperio Makeup Studio', `Makeup Studio — ${lookTitle}`)
        }
      />
      <HospitalitySection />
      <GallerySection />

      <section className="bg-[#F5F1EA] text-[#171714] py-16 border-t border-[#171714]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {HOSPITALITY_PILLARS.map((item) => (
            <div key={item.index} className="border-t border-[#171714]/15 pt-5">
              <span className="text-xs text-[#A58A61] tabular-nums">{item.index}</span>
              <h2 className="font-serif text-2xl mt-2 mb-2">{item.title}</h2>
              <p className="text-xs text-[#786B5D]">{item.note}</p>
            </div>
          ))}
        </div>
      </section>
    </motion.main>
  );
}

export function WeddingsPage({ onOpenBooking }: PageProps) {
  return (
    <motion.main
      id="main-content"
      tabIndex={-1}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="pt-16"
    >
      <WeddingsSection
        onPlanEvent={(title) =>
          onOpenBooking('Weddings & Banquet Hall', title ? `Plan — ${title}` : 'Plan Your Event')
        }
      />
      <EnquirySection defaultEnquiryType="Weddings & Banquet Hall" />
    </motion.main>
  );
}

export function DiningPage({ onOpenBooking }: PageProps) {
  return (
    <motion.main
      id="main-content"
      tabIndex={-1}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <section className="relative pt-36 pb-20 sm:pt-44 sm:pb-24 bg-[#171714] text-[#FFFFFF] overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <EditorialImage
            src={HUMMING_HOUR_DETAILS.images.eveningTerrace}
            alt={HUMMING_HOUR_DETAILS.imageAlts.eveningTerrace}
            className="w-full h-full"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#171714] via-[#171714]/70 to-[#171714]/85"
        />
        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <p className="text-xs uppercase tracking-[0.22em] text-[#A58A61] mb-4">
            Culinary &amp; Open-Air Seating
          </p>
          <h1 className="font-serif text-[clamp(2.5rem,4.5vw,4.2rem)] leading-[1.06] uppercase max-w-3xl">
            The Garnet Buffet &amp; Humming Hour Rooftop Café
          </h1>
          <p className="mt-5 text-[#E8E0D2]/85 max-w-2xl text-base leading-relaxed">
            Dine indoors or in the open-air courtyard at The Garnet Buffet with vegetarian and
            non-vegetarian spreads, or spend unhurried hours upstairs at Humming Hour Rooftop Café.
          </p>
        </div>
      </section>

      <DiningSection
        onReserveTable={(venueName) =>
          onOpenBooking('The Garnet Buffet', venueName || 'The Garnet Buffet & Restaurant')
        }
      />
      <HummingHourSection
        onEnquireRooftop={() =>
          onOpenBooking('Humming Hour Rooftop Café', 'Humming Hour Rooftop Café')
        }
      />
      <EnquirySection defaultEnquiryType="Dining & Rooftop Lounge" />
    </motion.main>
  );
}

export function GalleryPage({ onOpenBooking }: PageProps) {
  return (
    <motion.main
      id="main-content"
      tabIndex={-1}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="pt-20 bg-[#141310] text-[#E8E0D2]"
    >
      <section className="py-12 sm:py-16 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 border-b border-white/10">
        <p className="text-xs uppercase tracking-[0.22em] text-[#A58A61] mb-3">
          Property Photography · Hotel Emperio Grand
        </p>
        <h1 className="font-serif text-[clamp(2.4rem,4.4vw,4rem)] leading-[1.06] uppercase text-[#FFFFFF]">
          Inside Emperio Grand Gallery
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#E8E0D2]/80 max-w-2xl leading-relaxed">
          Browse real photographs across our hotel interiors, reception atrium, Business Class Rooms
          and Suites, indoor banquet hall, wedding stage decorations, The Garnet Buffet restaurant,
          and Humming Hour Rooftop Café.
        </p>
      </section>

      <GallerySection />
      <EnquirySection defaultEnquiryType="General Enquiry" />
      <div className="sr-only">
        <button type="button" onClick={() => onOpenBooking('General Enquiry', 'Book / Enquire')}>
          Enquire
        </button>
      </div>
    </motion.main>
  );
}

export function ContactPage() {
  return (
    <motion.main
      id="main-content"
      tabIndex={-1}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="pt-20 bg-[#F5F1EA] text-[#171714]"
    >
      <EnquirySection defaultEnquiryType="General Enquiry" />
    </motion.main>
  );
}

export function PrivacyPolicyPage() {
  return (
    <motion.main
      id="main-content"
      tabIndex={-1}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="pt-32 pb-24 bg-[#E8E0D2] text-[#171714]"
    >
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <p className="text-xs uppercase tracking-[0.2em] text-[#786B5D] mb-4">Legal Notice</p>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#171714] mb-8">Privacy Policy</h1>
        <div className="space-y-6 text-[15px] leading-[1.8] text-[#171714]/85">
          <p>
            {HOTEL_CONTACT.fullName} respects the privacy of guests, event hosts, and visitors
            browsing our digital services. Any contact details shared through enquiry forms,
            telephone calls, or email correspondence are used solely to respond to accommodation,
            dining, or banquet enquiries.
          </p>
          <p>
            Mandatory government-issued identification collected upon physical check-in is handled
            strictly in compliance with applicable Indian hospitality and local regulatory
            requirements.
          </p>
          <p>
            For questions regarding your reservation records or personal information, contact our
            front desk at{' '}
            <a href={HOTEL_CONTACT.emailHref} className="underline decoration-[#A58A61]">
              {HOTEL_CONTACT.email}
            </a>{' '}
            or call{' '}
            <a href={HOTEL_CONTACT.phoneHref} className="underline decoration-[#A58A61] tabular-nums">
              {HOTEL_CONTACT.phoneDisplay}
            </a>
            .
          </p>
          <div className="pt-6 border-t border-[#171714]/15">
            <Link
              to="/"
              className="text-xs uppercase tracking-[0.14em] font-semibold text-[#171714] hover:text-[#A58A61] transition-colors"
            >
              Return to Home
            </Link>
          </div>
        </div>
      </div>
    </motion.main>
  );
}
