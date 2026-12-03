import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { HOTEL_CONTACT } from '../data/hotelData';

const FOOTER_NAV = [
  { label: 'Home', to: '/' },
  { label: 'Our Story', to: '/our-story' },
  { label: 'Stay', to: '/stay' },
  { label: 'Weddings & Events', to: '/weddings-events' },
  { label: 'Dining', to: '/dining' },
  { label: 'Experiences', to: '/experiences' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#171714] text-[#E8E0D2] pt-20 pb-12 border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-5">
            <Link to="/" className="inline-block font-serif text-3xl tracking-[0.06em] text-[#FFFFFF]">
              {HOTEL_CONTACT.brandName}
            </Link>
            <p className="text-sm text-[#E8E0D2]/75 leading-relaxed max-w-sm">
              {HOTEL_CONTACT.fullName} — Business Class Rooms &amp; Suites, indoor banquet hall
              celebrations, The Garnet Buffet, and Humming Hour Rooftop Café on Kanpur Road, Lucknow.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-6 text-xs uppercase tracking-[0.14em]">
              {HOTEL_CONTACT.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#E8E0D2]/80 hover:text-[#A58A61] transition-colors"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <p className="text-xs uppercase tracking-[0.18em] text-[#A58A61] mb-5">Navigation</p>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_NAV.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[#E8E0D2]/80 hover:text-[#FFFFFF] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Location Column */}
          <div className="md:col-span-4 space-y-5 text-sm">
            <p className="text-xs uppercase tracking-[0.18em] text-[#A58A61]">Location &amp; Desk</p>
            <address className="not-italic text-[#E8E0D2]/80 leading-relaxed">
              {HOTEL_CONTACT.addressLine1}
              <br />
              {HOTEL_CONTACT.addressLine2}
              <br />
              <span className="text-xs text-[#786B5D]">{HOTEL_CONTACT.landmarkNote}</span>
            </address>

            <div className="space-y-2">
              <p>
                <a
                  href={HOTEL_CONTACT.phoneHref}
                  className="text-[#FFFFFF] hover:text-[#A58A61] transition-colors tabular-nums"
                >
                  {HOTEL_CONTACT.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={HOTEL_CONTACT.emailHref}
                  className="text-[#E8E0D2]/80 hover:text-[#FFFFFF] transition-colors break-all"
                >
                  {HOTEL_CONTACT.email}
                </a>
              </p>
              <p className="text-xs text-[#786B5D] pt-1">
                Check-In {HOTEL_CONTACT.checkIn} &middot; Check-Out {HOTEL_CONTACT.checkOut}
              </p>
              <p className="text-xs text-[#786B5D]">
                Makeup Studio:{' '}
                <a
                  href={HOTEL_CONTACT.studioPhoneHref}
                  className="text-[#E8E0D2]/80 hover:text-[#A58A61] transition-colors tabular-nums"
                >
                  {HOTEL_CONTACT.studioPhoneDisplay}
                </a>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <a
                href={HOTEL_CONTACT.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#A58A61] hover:text-[#FFFFFF] transition-colors"
              >
                <span>Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={HOTEL_CONTACT.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#E8E0D2]/85 hover:text-[#A58A61] transition-colors"
              >
                <span>WhatsApp Desk</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Quiet Copyright & Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#786B5D]">
          <p>
            &copy; {currentYear} {HOTEL_CONTACT.fullName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-[#E8E0D2] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/contact" className="hover:text-[#E8E0D2] transition-colors">
              Enquiries
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
