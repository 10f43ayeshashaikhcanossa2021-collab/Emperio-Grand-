import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { HOTEL_CONTACT, HOTEL_IMAGES } from '../data/hotelData';

interface NavbarProps {
  onOpenBooking: () => void;
}

const NAV_LINKS = [
  { label: 'Home', to: '/', preview: HOTEL_IMAGES.exteriorFacade, note: 'Kanpur Road Facade' },
  { label: 'Our Story', to: '/our-story', preview: HOTEL_IMAGES.grandLobby, note: 'Sculpted Reception Atrium' },
  { label: 'Stay', to: '/stay', preview: HOTEL_IMAGES.roomExecutive, note: 'Business Class & Suites' },
  { label: 'Weddings & Events', to: '/weddings-events', preview: HOTEL_IMAGES.banquetCelebration, note: 'Indoor AC Banquet Hall' },
  { label: 'Dining', to: '/dining', preview: HOTEL_IMAGES.garnetBuffetIndoor, note: 'The Garnet Buffet & Humming Hour' },
  { label: 'Experiences', to: '/experiences', preview: HOTEL_IMAGES.lobbyPortrait, note: 'Alambagh Hospitality' },
  { label: 'Gallery', to: '/gallery', preview: HOTEL_IMAGES.rooftopHummingHour, note: 'Property Photography' },
  { label: 'Contact', to: '/contact', preview: HOTEL_IMAGES.loungeBar, note: 'LDA Colony, Lucknow' },
];

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [hoveredLinkIndex, setHoveredLinkIndex] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    if (drawerOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const isLightPageTop =
    !scrolled &&
    (location.pathname === '/privacy-policy' ||
      location.pathname === '/contact' ||
      location.pathname === '/our-story');

  const headerSurface = scrolled
    ? 'bg-[#171714]/96 border-b border-white/10 text-[#E8E0D2]'
    : isLightPageTop
      ? 'bg-[#E8E0D2]/95 border-b border-[#171714]/10 text-[#171714]'
      : 'bg-gradient-to-b from-[#171714]/88 via-[#171714]/45 to-transparent text-[#FFFFFF]';

  const activeDrawerItem = NAV_LINKS[hoveredLinkIndex] ?? NAV_LINKS[0];

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${headerSurface}`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 h-16 lg:h-20 flex items-center justify-between gap-4 xl:gap-8">
          {/* Zone 1: Single-line Brand Wordmark with authentic crest */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-serif text-lg sm:text-xl xl:text-2xl tracking-[0.05em] font-medium whitespace-nowrap shrink-0 transition-opacity hover:opacity-85"
          >
            <img
              src={HOTEL_IMAGES.logo}
              alt=""
              aria-hidden="true"
              className="w-6 h-6 sm:w-7 sm:h-7 object-contain shrink-0"
            />
            <span>{HOTEL_CONTACT.brandName}</span>
          </Link>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-3.5 xl:gap-6 text-[11px] xl:text-[13px] tracking-[0.04em] font-medium"
          >
            {NAV_LINKS.map((item) => {
              const isActive = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive
                      ? isLightPageTop
                        ? 'text-[#171714]'
                        : 'text-[#FFFFFF]'
                      : isLightPageTop
                        ? 'text-[#786B5D] hover:text-[#171714]'
                        : 'text-[#E8E0D2]/85 hover:text-[#FFFFFF]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-[1px] bg-[#A58A61]"
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Persistent Top-Right Primary Action + Drawer Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenBooking}
              className={`hidden sm:inline-flex items-center gap-2 px-4 xl:px-5 py-2 xl:py-2.5 text-[11px] xl:text-xs tracking-[0.12em] uppercase font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                isLightPageTop
                  ? 'bg-[#171714] text-[#E8E0D2] hover:bg-[#A58A61] hover:text-[#171714]'
                  : 'border border-[#A58A61]/75 bg-[#171714]/50 text-[#FFFFFF] hover:bg-[#A58A61] hover:text-[#171714] hover:border-[#A58A61]'
              }`}
            >
              <span>Book / Enquire</span>
            </button>

            <button
              type="button"
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-current hover:text-[#A58A61] transition-colors cursor-pointer"
            >
              {drawerOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Barton G-Inspired Full-Screen Dark Editorial Navigation Drawer with Live Preview */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-[#141310] text-[#E8E0D2] flex flex-col justify-between px-6 sm:px-10 py-6 overflow-y-auto"
          >
            <div className="flex items-center justify-between h-12 border-b border-white/10 pb-4">
              <Link
                to="/"
                onClick={() => setDrawerOpen(false)}
                className="inline-flex items-center gap-2.5 font-serif text-2xl tracking-[0.06em] text-[#FFFFFF]"
              >
                <img
                  src={HOTEL_IMAGES.logo}
                  alt=""
                  aria-hidden="true"
                  className="w-6 h-6 object-contain"
                />
                <span>{HOTEL_CONTACT.brandName}</span>
              </Link>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setDrawerOpen(false)}
                className="w-11 h-11 flex items-center justify-center text-[#E8E0D2] hover:text-[#A58A61] cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="py-6 grid grid-cols-1 md:grid-cols-12 gap-10 items-center flex-1">
              <nav aria-label="Full Screen Navigation" className="md:col-span-7 flex flex-col gap-1.5">
                {NAV_LINKS.map((item, idx) => {
                  const isActive = location.pathname === item.to;
                  return (
                    <motion.div
                      key={item.to}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.03 * idx, duration: 0.3 }}
                      onMouseEnter={() => setHoveredLinkIndex(idx)}
                      onFocus={() => setHoveredLinkIndex(idx)}
                    >
                      <Link
                        to={item.to}
                        onClick={() => setDrawerOpen(false)}
                        className={`flex items-baseline justify-between py-2.5 border-b border-white/10 font-serif text-2xl sm:text-3xl tracking-wide transition-colors ${
                          isActive ? 'text-[#A58A61]' : 'text-[#E8E0D2] hover:text-[#FFFFFF]'
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="text-xs font-sans tracking-widest text-[#786B5D] tabular-nums">
                          0{idx + 1}
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              {/* Dynamic Preview Image Window */}
              <div className="hidden md:block md:col-span-5">
                <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#A58A61]/30">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeDrawerItem.to}
                      src={activeDrawerItem.preview}
                      alt={activeDrawerItem.label}
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="w-full h-full object-cover"
                    />
                  </AnimatePresence>
                  <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#141310] to-transparent">
                    <p className="text-xs uppercase tracking-[0.18em] text-[#A58A61]">
                      {activeDrawerItem.note}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-white/10">
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-3.5 px-6 bg-[#A58A61] text-[#171714] text-xs uppercase tracking-[0.14em] font-semibold flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Book / Enquire</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <div className="text-xs text-[#786B5D] flex flex-wrap items-center justify-between gap-2">
                <p>{HOTEL_CONTACT.addressLine2}</p>
                <a href={HOTEL_CONTACT.phoneHref} className="text-[#E8E0D2] tabular-nums">
                  {HOTEL_CONTACT.phoneDisplay}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
