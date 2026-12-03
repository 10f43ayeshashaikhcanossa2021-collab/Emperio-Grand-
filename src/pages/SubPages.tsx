import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import {
  ACCOMMODATION_SHOWCASE,
  DINING_VENUES,
  HOTEL_CONTACT,
  HOTEL_IMAGES,
  HOSPITALITY_PILLARS,
  type EnquiryCategory,
} from '../data/hotelData';
import { EditorialImage } from '../components/EditorialImage';
import { RoomsSection } from '../components/RoomsSection';
import { WeddingsSection } from '../components/WeddingsSection';
import { DiningSection } from '../components/DiningSection';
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
                alt="Hotel Emperio Grand Lucknow real exterior facade illuminated at dusk"
                className="w-full h-full"
                fallbackTitle="Hotel Emperio Grand"
              />
            </div>
            <p className="mt-3 text-xs font-serif italic text-[#786B5D]">
              Hotel Emperio Grand &amp; Banquet Hall — Real Exterior Facade on Kanpur Road, Lucknow
            </p>
          </div>

          <div className="lg:col-span-5 space-y-6 text-[15px] leading-[1.8] text-[#171714]/85">
            <p>
              Located at Plot No. 16, Sector B, Bargawan, LDA Colony along Kanpur Road in Alambagh,{' '}
              <strong className="font-medium text-[#171714]">
                Hotel Emperio Grand &amp; Banquet Hall
              </strong>{' '}
              was conceived as a welcoming address in Lucknow where boutique stays, milestone
              celebrations, and late-evening rooftop dining coexist under one roof.
            </p>
            <p>
              With 18 guest rooms and suites, a versatile indoor air-conditioned banquet hall
              accommodating up to 500 guests, and Café Humming Hour high above the city street, the
              property serves both local Lucknow families hosting landmark occasions and travellers
              seeking reliable comfort near Krishna Nagar Metro Station.
            </p>

            <div className="pt-6 border-t border-[#171714]/15 space-y-3 text-sm">
              <p className="text-xs uppercase tracking-[0.16em] text-[#786B5D]">
                Nearby Connectivity
              </p>
              <ul className="space-y-1.5">
                {HOTEL_CONTACT.landmarks.map((landmark) => (
                  <li key={landmark} className="flex items-center gap-2 text-[#171714]">
                    <MapPin className="w-3.5 h-3.5 text-[#A58A61]" />
                    <span>{landmark}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4">
              <button
                type="button"
                onClick={() => onOpenBooking('Room & Suite Stay', 'Enquire With Us')}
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
            alt="Restful hotel stay sanctuary"
            className="w-full h-full"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#171714] via-[#171714]/70 to-[#171714]/85"
        />
        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <p className="text-xs uppercase tracking-[0.22em] text-[#A58A61] mb-4">
            Accommodation · 18 Rooms &amp; Suites
          </p>
          <h1 className="font-serif text-[clamp(2.5rem,4.5vw,4.2rem)] leading-[1.06] uppercase max-w-3xl">
            Composed Rooms &amp; Suites in Alambagh
          </h1>
          <p className="mt-5 text-[#E8E0D2]/85 max-w-2xl text-base leading-relaxed">
            Designed for quiet rest, productive business travel, and extended wedding family stays
            with 24-hour room service and round-the-clock front desk care.
          </p>
        </div>
      </section>

      <RoomsSection
        onEnquireStay={(roomTitle) =>
          onOpenBooking('Room & Suite Stay', roomTitle ? `Enquire — ${roomTitle}` : 'Book Stay')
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
              (Passport, Aadhaar, Driving License, or Voter ID) is required at check-in.
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#786B5D] mb-2">
              Property Notes
            </p>
            <p className="text-sm text-[#171714]/80 leading-relaxed">
              Airport &amp; railway station transfer assistance, elevator access, on-site parking,
              and 24/7 power backup are available for resident guests. Pets are not permitted.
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
            Experiences &amp; Facilities
          </p>
          <h1 className="font-serif text-[clamp(2.5rem,4.5vw,4.2rem)] leading-[1.06] uppercase max-w-3xl">
            Hospitality Crafted Around Ease
          </h1>
          <p className="mt-5 text-[#E8E0D2]/80 max-w-2xl text-base leading-relaxed">
            Whether arriving for an executive trip, a multi-generational celebration, or an evening
            at our rooftop lounge, every essential facility is thoughtfully coordinated on-site.
          </p>
          <div className="mt-8">
            <button
              type="button"
              onClick={() => onOpenBooking('General Enquiry', 'Concierge Enquiry')}
              className="inline-flex items-center gap-3 px-7 py-4 bg-[#A58A61] text-[#171714] text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#E8E0D2] transition-colors cursor-pointer"
            >
              <span>Speak With Concierge</span>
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
            src={DINING_VENUES[0].image}
            alt="Café Humming Hour rooftop evening dining"
            className="w-full h-full"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#171714] via-[#171714]/70 to-[#171714]/85"
        />
        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <p className="text-xs uppercase tracking-[0.22em] text-[#A58A61] mb-4">
            Culinary, Nightlife &amp; Unlimited Buffet
          </p>
          <h1 className="font-serif text-[clamp(2.5rem,4.5vw,4.2rem)] leading-[1.06] uppercase max-w-3xl">
            Humming Hour Rooftop &amp; The Garnet Buffet
          </h1>
          <p className="mt-5 text-[#E8E0D2]/85 max-w-2xl text-base leading-relaxed">
            Late-night handcrafted cocktails, rooftop cabanas, and DJ music vibes at Humming Hour,
            paired with 40+ unlimited vegetarian and non-vegetarian dishes at The Garnet Buffet.
          </p>
        </div>
      </section>

      <DiningSection
        onReserveTable={(venueName) =>
          onOpenBooking(
            venueName === 'The Garnet Buffet' ? 'The Garnet Buffet' : 'Dining & Rooftop Lounge',
            venueName || 'Humming Hour & Garnet Buffet',
          )
        }
      />
      <EnquirySection defaultEnquiryType="Dining & Rooftop Lounge" />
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
