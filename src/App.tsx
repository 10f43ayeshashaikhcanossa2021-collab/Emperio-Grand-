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
    title: 'Hotel Emperio Grand & Banquet Hall | Lucknow Luxury Hospitality',
    description:
      'Discover Hotel Emperio Grand & Banquet Hall on Kanpur Road, Lucknow. Refined stays, grand weddings and events, and rooftop dining at Café Humming Hour.',
  },
  '/our-story': {
    title: 'Our Story | Hotel Emperio Grand, Lucknow',
    description:
      'Explore the hospitality heritage of Hotel Emperio Grand & Banquet Hall in Alambagh, Kanpur Road, Lucknow — 18 rooms, indoor banquet hall, and rooftop dining.',
  },
  '/stay': {
    title: 'Rooms & Suites | Hotel Emperio Grand, Lucknow',
    description:
      'Composed guest rooms and suites in Alambagh, Lucknow featuring 24-hour room service, high-speed Wi-Fi, and restful interior calm.',
  },
  '/experiences': {
    title: 'Experiences & Facilities | Hotel Emperio Grand, Lucknow',
    description:
      'Explore architectural spaces, 24-hour concierge hospitality, valet arrival, and Emperio Makeup Studio inside Hotel Emperio Grand, Lucknow.',
  },
  '/weddings-events': {
    title: 'Weddings & Banquet Hall | Hotel Emperio Grand, Lucknow',
    description:
      'Host unforgettable Lucknow weddings, engagements, receptions, and corporate events for 50 to 500 guests inside our air-conditioned banquet hall.',
  },
  '/dining': {
    title: 'Dining & Café Humming Hour | Hotel Emperio Grand, Lucknow',
    description:
      'Dine under the stars at Café Humming Hour rooftop lounge or enjoy 40+ unlimited dishes at The Garnet Buffet in Hotel Emperio Grand, Lucknow.',
  },
  '/contact': {
    title: 'Reservations & Contact | Hotel Emperio Grand, Lucknow',
    description:
      'Reach Hotel Emperio Grand & Banquet Hall in Alambagh, Kanpur Road, Lucknow for room bookings, banquet enquiries, and table reservations.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Hotel Emperio Grand, Lucknow',
    description:
      'Read how Hotel Emperio Grand & Banquet Hall protects guest reservation records and personal contact details.',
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
