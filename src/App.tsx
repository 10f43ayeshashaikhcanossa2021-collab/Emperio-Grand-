import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion, useScroll } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BookingDrawer } from './components/BookingDrawer';
import { HomePage } from './pages/HomePage';
import type { EnquiryCategory } from './data/hotelData';

const StoryPage = lazy(() =>
  import('./pages/SubPages').then((m) => ({ default: m.StoryPage })),
);
const StayPage = lazy(() =>
  import('./pages/SubPages').then((m) => ({ default: m.StayPage })),
);
const ExperiencesPage = lazy(() =>
  import('./pages/SubPages').then((m) => ({ default: m.ExperiencesPage })),
);
const WeddingsPage = lazy(() =>
  import('./pages/SubPages').then((m) => ({ default: m.WeddingsPage })),
);
const DiningPage = lazy(() =>
  import('./pages/SubPages').then((m) => ({ default: m.DiningPage })),
);
const GalleryPage = lazy(() =>
  import('./pages/SubPages').then((m) => ({ default: m.GalleryPage })),
);
const ContactPage = lazy(() =>
  import('./pages/SubPages').then((m) => ({ default: m.ContactPage })),
);
const PrivacyPolicyPage = lazy(() =>
  import('./pages/SubPages').then((m) => ({ default: m.PrivacyPolicyPage })),
);

const SITE_ORIGIN = 'https://emperiogrand.com';

interface RouteMeta {
  title: string;
  description: string;
}

const ROUTE_META: Record<string, RouteMeta> = {
  '/': {
    title: 'Hotel Emperio Grand & Banquet Hall | Lucknow Hospitality',
    description:
      'Hotel Emperio Grand & Banquet Hall on Kanpur Road, LDA Colony, Lucknow. Business Class Rooms & Suites, indoor banquet hall, The Garnet Buffet, and Humming Hour Rooftop Café.',
  },
  '/our-story': {
    title: 'Our Story | Hotel Emperio Grand & Banquet Hall, Lucknow',
    description:
      'Learn about Hotel Emperio Grand & Banquet Hall at Plot No. 16, Kanpur Road, Sector B, Bargawan, LDA Colony, Lucknow—combining stays, banquet celebrations, and dining.',
  },
  '/stay': {
    title: 'Business Class Rooms & Suites | Hotel Emperio Grand, Lucknow',
    description:
      'Explore Business Class Rooms and Suites at Hotel Emperio Grand, Lucknow with 12:00 PM check-in, 11:00 AM check-out, Wi-Fi, air conditioning, and room service.',
  },
  '/experiences': {
    title: 'Experiences & Spaces | Hotel Emperio Grand, Lucknow',
    description:
      'Discover our reception atrium, guest accommodation, banquet hall, Humming Hour Rooftop Café, and on-site Emperio Makeup Studio on Kanpur Road, Lucknow.',
  },
  '/weddings-events': {
    title: 'Weddings & Banquet Hall | Hotel Emperio Grand, Lucknow',
    description:
      'Plan weddings, engagements, receptions, birthday parties, anniversaries, and corporate conferences at Hotel Emperio Grand & Banquet Hall in Alambagh, Lucknow.',
  },
  '/dining': {
    title: 'The Garnet Buffet & Humming Hour Rooftop Café | Hotel Emperio Grand',
    description:
      'Explore indoor and courtyard dining at The Garnet Buffet and open-air terrace seating at Humming Hour Rooftop Café inside Hotel Emperio Grand, Lucknow.',
  },
  '/gallery': {
    title: 'Photo Gallery | Hotel Emperio Grand & Banquet Hall, Lucknow',
    description:
      'Browse authentic property photographs of Hotel Emperio Grand interiors, reception, rooms, banquet hall, wedding decorations, restaurant, and rooftop café.',
  },
  '/contact': {
    title: 'Contact & Enquiries | Hotel Emperio Grand & Banquet Hall, Lucknow',
    description:
      'Enquire directly with Hotel Emperio Grand & Banquet Hall at Plot No. 16, Kanpur Road, Lucknow for room bookings, wedding events, and dining reservations.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Hotel Emperio Grand & Banquet Hall, Lucknow',
    description:
      'Read how Hotel Emperio Grand & Banquet Hall handles guest enquiry records and personal contact details.',
  },
};

function updateMetaTag(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function ScrollAndMetaManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const meta = ROUTE_META[pathname] || ROUTE_META['/'];
    const canonicalUrl = `${SITE_ORIGIN}${pathname === '/' ? '/' : pathname}`;

    document.title = meta.title;
    updateMetaTag('meta[name="description"]', 'name', 'description', meta.description);
    updateMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.title);
    updateMetaTag('meta[property="og:description"]', 'property', 'og:description', meta.description);
    updateMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    updateMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
    updateMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);

    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);
  }, [pathname]);

  return null;
}

function RouteFallback() {
  return <div aria-hidden="true" className="min-h-screen bg-[#171714]" />;
}

function AppShell() {
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerType, setDrawerType] = useState<EnquiryCategory>('Room & Suite Stay');
  const [drawerHeading, setDrawerHeading] = useState<string | undefined>(undefined);
  const { scrollYProgress } = useScroll();

  const openBookingDrawer = (category: EnquiryCategory, heading?: string) => {
    setDrawerType(category);
    setDrawerHeading(heading);
    setDrawerOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#171714] text-[#E8E0D2] overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-5 focus:py-3 focus:bg-[#A58A61] focus:text-[#171714] focus:text-xs focus:uppercase focus:tracking-[0.14em] focus:font-semibold"
      >
        Skip to main content
      </a>

      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
        className="fixed top-0 inset-x-0 h-[2px] bg-[#A58A61] origin-left z-50 pointer-events-none"
      />
      <ScrollAndMetaManager />

      <Navbar
        onOpenBooking={() => openBookingDrawer('Room & Suite Stay', 'Reservations & Enquiries')}
      />

      <div className="flex-1">
        <Suspense fallback={<RouteFallback />}>
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<HomePage onOpenBooking={openBookingDrawer} />} />
              <Route path="/our-story" element={<StoryPage onOpenBooking={openBookingDrawer} />} />
              <Route path="/stay" element={<StayPage onOpenBooking={openBookingDrawer} />} />
              <Route
                path="/experiences"
                element={<ExperiencesPage onOpenBooking={openBookingDrawer} />}
              />
              <Route
                path="/weddings-events"
                element={<WeddingsPage onOpenBooking={openBookingDrawer} />}
              />
              <Route path="/dining" element={<DiningPage onOpenBooking={openBookingDrawer} />} />
              <Route path="/gallery" element={<GalleryPage onOpenBooking={openBookingDrawer} />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="*" element={<HomePage onOpenBooking={openBookingDrawer} />} />
            </Routes>
          </AnimatePresence>
        </Suspense>
      </div>

      <Footer />

      <BookingDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        initialType={drawerType}
        contextHeading={drawerHeading}
      />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </MotionConfig>
  );
}
