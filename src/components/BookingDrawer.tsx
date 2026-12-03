import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, Phone } from 'lucide-react';
import { HOTEL_CONTACT, type EnquiryCategory } from '../data/hotelData';
import { EnquiryForm } from './EnquirySection';

interface BookingDrawerProps {
  open: boolean;
  onClose: () => void;
  initialType: EnquiryCategory;
  contextHeading?: string;
}

export function BookingDrawer({
  open,
  onClose,
  initialType,
  contextHeading,
}: BookingDrawerProps) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEsc);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Reservation and Event Enquiry">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#171714]/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-xl bg-[#F5F1EA] text-[#171714] h-full overflow-y-auto p-6 sm:p-10 flex flex-col justify-between shadow-2xl"
          >
            <div>
              <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#171714]/15">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#A58A61] mb-1">
                    {HOTEL_CONTACT.fullName}
                  </p>
                  <h2 className="font-serif text-3xl text-[#171714]">
                    {contextHeading || 'Reservations & Enquiries'}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close booking drawer"
                  className="w-11 h-11 flex items-center justify-center border border-[#171714]/15 text-[#171714] hover:border-[#171714] transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="py-8">
                <EnquiryForm
                  defaultEnquiryType={initialType}
                  contextHeading={contextHeading}
                  compact
                />
              </div>
            </div>

            <div className="pt-6 border-t border-[#171714]/15 flex flex-wrap items-center justify-between gap-4 text-xs text-[#786B5D]">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#A58A61]" />
                  <a href={HOTEL_CONTACT.phoneHref} className="text-[#171714] font-medium tabular-nums">
                    {HOTEL_CONTACT.phoneDisplay}
                  </a>
                </span>
                <span aria-hidden="true">&middot;</span>
                <a
                  href={HOTEL_CONTACT.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#171714] underline decoration-[#A58A61] underline-offset-4 hover:text-[#A58A61]"
                >
                  WhatsApp Desk
                </a>
              </div>
              <span className="tabular-nums">
                In {HOTEL_CONTACT.checkIn} · Out {HOTEL_CONTACT.checkOut}
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
