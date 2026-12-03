import { lazy, Suspense, useState } from 'react';
import { motion } from 'motion/react';
import { HeroSection } from '../components/HeroSection';
import { TheatricalPillars3D } from '../components/TheatricalPillars3D';
import { IntroductionSection } from '../components/IntroductionSection';
import type { EnquiryCategory } from '../data/hotelData';

const SpatialPavilion3D = lazy(() =>
  import('../components/SpatialPavilion3D').then((m) => ({ default: m.SpatialPavilion3D })),
);
const RoomsSection = lazy(() =>
  import('../components/RoomsSection').then((m) => ({ default: m.RoomsSection })),
);
const WeddingsSection = lazy(() =>
  import('../components/WeddingsSection').then((m) => ({ default: m.WeddingsSection })),
);
const DiningSection = lazy(() =>
  import('../components/DiningSection').then((m) => ({ default: m.DiningSection })),
);
const GallerySection = lazy(() =>
  import('../components/GallerySection').then((m) => ({ default: m.GallerySection })),
);
const EmperioDayTimeline3D = lazy(() =>
  import('../components/EmperioDayTimeline3D').then((m) => ({ default: m.EmperioDayTimeline3D })),
);
const LuxuryAmbienceSection = lazy(() =>
  import('../components/LuxuryAmbienceSection').then((m) => ({ default: m.LuxuryAmbienceSection })),
);
const HospitalitySection = lazy(() =>
  import('../components/HospitalitySection').then((m) => ({ default: m.HospitalitySection })),
);
const EmperioAtelierSection = lazy(() =>
  import('../components/EmperioAtelierSection').then((m) => ({ default: m.EmperioAtelierSection })),
);
const SocialMediaUpdatesSection = lazy(() =>
  import('../components/SocialMediaUpdatesSection').then((m) => ({
    default: m.SocialMediaUpdatesSection,
  })),
);
const EnquirySection = lazy(() =>
  import('../components/EnquirySection').then((m) => ({ default: m.EnquirySection })),
);

function SectionFallback({ tone = 'dark' }: { tone?: 'dark' | 'ivory' | 'cream' }) {
  const bg =
    tone === 'ivory' ? 'bg-[#E8E0D2]' : tone === 'cream' ? 'bg-[#F5F1EA]' : 'bg-[#171714]';
  return <div aria-hidden="true" className={`${bg} min-h-[420px] w-full`} />;
}

interface HomePageProps {
  onOpenBooking: (category: EnquiryCategory, heading?: string) => void;
}

export function HomePage({ onOpenBooking }: HomePageProps) {
  const [sectionEnquiryType, setSectionEnquiryType] =
    useState<EnquiryCategory>('Room & Suite Stay');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <motion.main
      id="main-content"
      tabIndex={-1}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="focus:outline-none"
    >
      <HeroSection
        onExplore={() => scrollToSection('introduction')}
        onBookStay={() => onOpenBooking('Room & Suite Stay', 'Reserve Your Stay')}
      />

      <TheatricalPillars3D
        onSelectAction={(category, title) => {
          setSectionEnquiryType(category);
          onOpenBooking(category, `Enquire — ${title}`);
        }}
      />

      <IntroductionSection />

      <Suspense fallback={<SectionFallback tone="dark" />}>
        <SpatialPavilion3D
          onEnquireSpace={(category, title) => {
            setSectionEnquiryType(category);
            onOpenBooking(category, `Enquire — ${title}`);
          }}
        />
      </Suspense>

      <Suspense fallback={<SectionFallback tone="cream" />}>
        <RoomsSection
          onEnquireStay={(roomTitle) => {
            setSectionEnquiryType('Room & Suite Stay');
            onOpenBooking(
              'Room & Suite Stay',
              roomTitle ? `Enquire — ${roomTitle}` : 'Reserve Your Stay',
            );
          }}
        />
      </Suspense>

      <Suspense fallback={<SectionFallback tone="dark" />}>
        <WeddingsSection
          onPlanEvent={(eventTitle) => {
            const category: EnquiryCategory =
              eventTitle === 'Corporate Events'
                ? 'Corporate Events'
                : eventTitle === 'Engagement Ceremonies' || eventTitle === 'Parties & Milestones'
                  ? 'Engagement & Social Parties'
                  : 'Weddings & Banquet Hall';
            setSectionEnquiryType(category);
            onOpenBooking(category, eventTitle ? `Plan — ${eventTitle}` : 'Plan Your Event');
          }}
        />
      </Suspense>

      <Suspense fallback={<SectionFallback tone="ivory" />}>
        <DiningSection
          onReserveTable={(venueName) => {
            const category: EnquiryCategory =
              venueName === 'The Garnet Buffet' ? 'The Garnet Buffet' : 'Dining & Rooftop Lounge';
            setSectionEnquiryType(category);
            onOpenBooking(category, venueName || 'Humming Hour & Garnet Buffet');
          }}
        />
      </Suspense>

      <Suspense fallback={<SectionFallback tone="dark" />}>
        <GallerySection />
      </Suspense>

      <Suspense fallback={<SectionFallback tone="dark" />}>
        <EmperioDayTimeline3D
          onEnquireChapter={(category, heading) => {
            setSectionEnquiryType(category);
            onOpenBooking(category, `Enquire — ${heading}`);
          }}
        />
      </Suspense>

      <Suspense fallback={<SectionFallback tone="dark" />}>
        <LuxuryAmbienceSection />
      </Suspense>

      <Suspense fallback={<SectionFallback tone="ivory" />}>
        <HospitalitySection />
      </Suspense>

      <Suspense fallback={<SectionFallback tone="dark" />}>
        <EmperioAtelierSection
          onBookStudio={(lookTitle) => {
            setSectionEnquiryType('Emperio Makeup Studio');
            onOpenBooking('Emperio Makeup Studio', `Makeup Studio — ${lookTitle}`);
          }}
        />
      </Suspense>

      <Suspense fallback={<SectionFallback tone="ivory" />}>
        <SocialMediaUpdatesSection
          onEnquireFromPost={(category, heading) => {
            setSectionEnquiryType(category);
            onOpenBooking(category, heading);
          }}
        />
      </Suspense>

      <Suspense fallback={<SectionFallback tone="cream" />}>
        <EnquirySection defaultEnquiryType={sectionEnquiryType} />
      </Suspense>
    </motion.main>
  );
}
