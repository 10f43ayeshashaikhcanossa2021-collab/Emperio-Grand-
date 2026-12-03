import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react';
import { HOTEL_CONTACT, type EnquiryCategory } from '../data/hotelData';
import { ReservationFloatingDecor } from './ReservationFloatingDecor';

interface EnquiryFormProps {
  defaultEnquiryType?: EnquiryCategory;
  compact?: boolean;
  onSuccess?: () => void;
}

const ENQUIRY_TYPES: EnquiryCategory[] = [
  'Room & Suite Stay',
  'Weddings & Banquet Hall',
  'Engagement & Social Parties',
  'Corporate Events',
  'Dining & Rooftop Lounge',
  'The Garnet Buffet',
  'Emperio Makeup Studio',
  'General Enquiry',
];

interface FormValues {
  name: string;
  email: string;
  phone: string;
  enquiryType: EnquiryCategory;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  enquiryType?: string;
  message?: string;
}

interface EnquiryApiResponse {
  ok?: boolean;
  error?: string;
  fieldErrors?: FormErrors;
  referenceCode?: string;
  storedInDatabase?: boolean;
  emailSent?: boolean;
  emailConfigured?: boolean;
  deliveryStatus?: 'sent' | 'failed' | 'unconfigured';
  hotelEmail?: string;
}

export function EnquiryForm({
  defaultEnquiryType = 'Room & Suite Stay',
  compact = false,
  onSuccess,
}: EnquiryFormProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    phone: '',
    enquiryType: defaultEnquiryType,
    message: '',
  });
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<'idle' | 'success' | 'error'>('idle');
  const [deliveryMeta, setDeliveryMeta] = useState<{
    referenceCode: string;
    emailSent: boolean;
    hotelEmail: string;
  }>({
    referenceCode: '',
    emailSent: false,
    hotelEmail: HOTEL_CONTACT.email,
  });

  const formRenderedAtRef = useRef<number>(Date.now());

  useEffect(() => {
    setValues((prev) => ({ ...prev, enquiryType: defaultEnquiryType }));
  }, [defaultEnquiryType]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digitsOnly = values.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.phone = 'Please enter a valid 10 to 15-digit phone number.';
    }
    if (values.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief note about your stay or event (min. 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitState('idle');
    setServerError('');

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          enquiryType: values.enquiryType,
          message: values.message.trim(),
          website: honeypot,
          formRenderedAt: formRenderedAtRef.current,
          sourcePage: typeof window !== 'undefined' ? window.location.pathname : '/',
        }),
      });

      const payload = (await response.json().catch(() => null)) as EnquiryApiResponse | null;

      if (!response.ok || !payload?.ok || payload.storedInDatabase !== true || !payload.referenceCode) {
        if (payload?.fieldErrors) {
          setErrors(payload.fieldErrors);
        }
        setServerError(
          payload?.error ||
            'Your enquiry could not be saved right now. Please try again or call our front desk directly.',
        );
        setSubmitState('error');
        return;
      }

      setDeliveryMeta({
        referenceCode: payload.referenceCode,
        emailSent: Boolean(payload.emailSent),
        hotelEmail: payload.hotelEmail || HOTEL_CONTACT.email,
      });
      setSubmitState('success');
      if (onSuccess) onSuccess();
    } catch {
      setServerError(
        `Network connection interrupted before reaching our desk. Please try again or call ${HOTEL_CONTACT.phoneDisplay}.`,
      );
      setSubmitState('error');
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setValues({
      name: '',
      email: '',
      phone: '',
      enquiryType: defaultEnquiryType,
      message: '',
    });
    setHoneypot('');
    setErrors({});
    setServerError('');
    setSubmitState('idle');
    setDeliveryMeta({
      referenceCode: '',
      emailSent: false,
      hotelEmail: HOTEL_CONTACT.email,
    });
    formRenderedAtRef.current = Date.now();
  };

  const mailtoDirect = `mailto:${HOTEL_CONTACT.email}?subject=${encodeURIComponent(
    `${values.enquiryType} Enquiry (${deliveryMeta.referenceCode}) — ${values.name || 'Guest'}`,
  )}&body=${encodeURIComponent(
    `Reference: ${deliveryMeta.referenceCode}\nName: ${values.name}\nPhone: ${values.phone}\nEmail: ${values.email}\nEnquiry Type: ${values.enquiryType}\n\n${values.message}`,
  )}`;

  if (submitState === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-[#A58A61]/50 bg-[#FFFFFF] p-7 sm:p-9 text-[#171714]"
      >
        <div className="flex items-start gap-4">
          <CheckCircle2 className="w-6 h-6 text-[#14532D] shrink-0 mt-0.5" />
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#786B5D] mb-1 tabular-nums">
              Enquiry Recorded · Ref {deliveryMeta.referenceCode}
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#171714] mb-3">
              Thank You, {values.name}
            </h3>
            <p className="text-sm leading-relaxed text-[#171714]/80 mb-6">
              {deliveryMeta.emailSent ? (
                <>
                  Your {values.enquiryType.toLowerCase()} request has been saved in our reservation
                  system and emailed directly to our concierge desk at{' '}
                  <span className="font-medium text-[#171714]">{deliveryMeta.hotelEmail}</span>. Our
                  Alambagh team will reach out shortly, or you may call{' '}
                  <a
                    href={HOTEL_CONTACT.phoneHref}
                    className="underline decoration-[#A58A61] underline-offset-4 font-medium tabular-nums"
                  >
                    {HOTEL_CONTACT.phoneDisplay}
                  </a>
                  .
                </>
              ) : (
                <>
                  Your {values.enquiryType.toLowerCase()} request has been saved to our guest
                  enquiry database under reference{' '}
                  <span className="font-medium text-[#171714] tabular-nums">
                    {deliveryMeta.referenceCode}
                  </span>
                  . Automated email forwarding is not yet enabled on this server, so you can also
                  send a copy via your email app or call{' '}
                  <a
                    href={HOTEL_CONTACT.phoneHref}
                    className="underline decoration-[#A58A61] underline-offset-4 font-medium tabular-nums"
                  >
                    {HOTEL_CONTACT.phoneDisplay}
                  </a>{' '}
                  for priority response.
                </>
              )}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={mailtoDirect}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#171714] text-[#E8E0D2] text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#A58A61] hover:text-[#171714] transition-colors"
              >
                <span>Open in Email App</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={resetForm}
                className="px-5 py-3 border border-[#171714]/20 text-xs uppercase tracking-[0.14em] font-medium text-[#171714] hover:border-[#171714] transition-colors cursor-pointer"
              >
                New Enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* Anti-spam honeypot field — kept visually and keyboard hidden for legitimate guests */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={compact ? 'drawer-website' : 'enquiry-website'}>Website</label>
        <input
          id={compact ? 'drawer-website' : 'enquiry-website'}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {submitState === 'error' && (
        <div
          role="alert"
          className="flex items-start gap-3 p-4 border border-[#9A3412]/40 bg-[#9A3412]/10 text-[#9A3412] text-sm"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>
            {serverError ||
              `Unable to save your request right now. Please contact our desk directly at ${HOTEL_CONTACT.phoneDisplay}.`}
          </span>
        </div>
      )}

      <div className={`grid grid-cols-1 ${compact ? '' : 'sm:grid-cols-2'} gap-6`}>
        <div>
          <label
            htmlFor={compact ? 'drawer-name' : 'enquiry-name'}
            className="block text-xs uppercase tracking-[0.14em] text-[#786B5D] mb-2"
          >
            Full Name *
          </label>
          <input
            id={compact ? 'drawer-name' : 'enquiry-name'}
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={100}
            value={values.name}
            onChange={(e) => {
              setValues({ ...values, name: e.target.value });
              if (errors.name) setErrors({ ...errors, name: undefined });
            }}
            placeholder="Your full name"
            className="w-full bg-transparent border-b border-[#171714]/25 py-3 text-[15px] text-[#171714] placeholder:text-[#786B5D]/60 focus:border-[#171714] focus:outline-none transition-colors"
          />
          {errors.name && (
            <p className="mt-1.5 text-xs text-[#9A3412] flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={compact ? 'drawer-phone' : 'enquiry-phone'}
            className="block text-xs uppercase tracking-[0.14em] text-[#786B5D] mb-2"
          >
            Phone Number *
          </label>
          <input
            id={compact ? 'drawer-phone' : 'enquiry-phone'}
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            maxLength={24}
            value={values.phone}
            onChange={(e) => {
              setValues({ ...values, phone: e.target.value });
              if (errors.phone) setErrors({ ...errors, phone: undefined });
            }}
            placeholder="+91 98XXX XXXXX"
            className="w-full bg-transparent border-b border-[#171714]/25 py-3 text-[15px] text-[#171714] placeholder:text-[#786B5D]/60 focus:border-[#171714] focus:outline-none transition-colors tabular-nums"
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs text-[#9A3412] flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>
      </div>

      <div className={`grid grid-cols-1 ${compact ? '' : 'sm:grid-cols-2'} gap-6`}>
        <div>
          <label
            htmlFor={compact ? 'drawer-email' : 'enquiry-email'}
            className="block text-xs uppercase tracking-[0.14em] text-[#786B5D] mb-2"
          >
            Email Address *
          </label>
          <input
            id={compact ? 'drawer-email' : 'enquiry-email'}
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={160}
            value={values.email}
            onChange={(e) => {
              setValues({ ...values, email: e.target.value });
              if (errors.email) setErrors({ ...errors, email: undefined });
            }}
            placeholder="name@example.com"
            className="w-full bg-transparent border-b border-[#171714]/25 py-3 text-[15px] text-[#171714] placeholder:text-[#786B5D]/60 focus:border-[#171714] focus:outline-none transition-colors"
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-[#9A3412] flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={compact ? 'drawer-type' : 'enquiry-type'}
            className="block text-xs uppercase tracking-[0.14em] text-[#786B5D] mb-2"
          >
            Enquiry Type *
          </label>
          <select
            id={compact ? 'drawer-type' : 'enquiry-type'}
            name="enquiryType"
            value={values.enquiryType}
            onChange={(e) => {
              setValues({ ...values, enquiryType: e.target.value as EnquiryCategory });
              if (errors.enquiryType) setErrors({ ...errors, enquiryType: undefined });
            }}
            className="w-full bg-transparent border-b border-[#171714]/25 py-3 text-[15px] text-[#171714] focus:border-[#171714] focus:outline-none transition-colors cursor-pointer"
          >
            {ENQUIRY_TYPES.map((type) => (
              <option key={type} value={type} className="bg-[#F5F1EA] text-[#171714]">
                {type}
              </option>
            ))}
          </select>
          {errors.enquiryType && (
            <p className="mt-1.5 text-xs text-[#9A3412] flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.enquiryType}</span>
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor={compact ? 'drawer-message' : 'enquiry-message'}
          className="block text-xs uppercase tracking-[0.14em] text-[#786B5D] mb-2"
        >
          Message &amp; Preferred Dates *
        </label>
        <textarea
          id={compact ? 'drawer-message' : 'enquiry-message'}
          name="message"
          rows={compact ? 3 : 4}
          required
          maxLength={2000}
          value={values.message}
          onChange={(e) => {
            setValues({ ...values, message: e.target.value });
            if (errors.message) setErrors({ ...errors, message: undefined });
          }}
          placeholder="Share preferred dates, approximate guest count, or room requirements..."
          className="w-full bg-transparent border-b border-[#171714]/25 py-3 text-[15px] text-[#171714] placeholder:text-[#786B5D]/60 focus:border-[#171714] focus:outline-none transition-colors resize-y"
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-[#9A3412] flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#171714] text-[#E8E0D2] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#A58A61] hover:text-[#171714] transition-colors disabled:opacity-60 cursor-pointer"
        >
          <span>{submitting ? 'Sending Enquiry...' : 'Submit Enquiry'}</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
}

interface EnquirySectionProps {
  defaultEnquiryType?: EnquiryCategory;
}

export function EnquirySection({ defaultEnquiryType = 'Room & Suite Stay' }: EnquirySectionProps) {
  return (
    <section
      id="reservation-enquiry"
      className="relative bg-[#F5F1EA] text-[#171714] py-20 sm:py-28 lg:py-32 border-t border-[#171714]/10 overflow-hidden"
    >
      <ReservationFloatingDecor />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Concierge & Direct Contact */}
          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.22em] text-[#786B5D] mb-4">
              08 · Reservations &amp; Enquiries
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,3.6vw,3.3rem)] leading-[1.08] text-[#171714] uppercase">
              Begin Planning Your Visit
            </h2>
            <p className="mt-5 text-[15px] leading-[1.75] text-[#171714]/80 max-w-md">
              Whether reserving a serene guest room, organizing a multi-day wedding celebration, or
              booking an evening at Café Humming Hour, our team in Alambagh is ready to assist.
            </p>

            <div className="mt-10 space-y-6 border-t border-[#171714]/15 pt-8 text-sm">
              <div className="flex items-start gap-4">
                <MapPin className="w-4 h-4 text-[#A58A61] shrink-0 mt-1" />
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#786B5D] mb-1">
                    Address
                  </p>
                  <p className="text-[#171714] leading-relaxed">
                    {HOTEL_CONTACT.addressLine1}
                    <br />
                    {HOTEL_CONTACT.addressLine2}
                  </p>
                  <a
                    href={HOTEL_CONTACT.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-2 text-xs uppercase tracking-[0.12em] font-medium text-[#171714] underline decoration-[#A58A61] underline-offset-4 hover:text-[#A58A61] transition-colors"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="w-4 h-4 text-[#A58A61] shrink-0 mt-1" />
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#786B5D] mb-1">
                    Hotel, Banquet &amp; Makeup Studio
                  </p>
                  <div className="space-y-1">
                    <a
                      href={HOTEL_CONTACT.phoneHref}
                      className="block text-[#171714] hover:text-[#A58A61] transition-colors tabular-nums font-medium"
                    >
                      {HOTEL_CONTACT.phoneDisplay} (Hotel &amp; Banquet)
                    </a>
                    <a
                      href={HOTEL_CONTACT.studioPhoneHref}
                      className="block text-[#171714]/80 hover:text-[#A58A61] transition-colors tabular-nums text-xs"
                    >
                      {HOTEL_CONTACT.studioPhoneDisplay} (Emperio Makeup Studio)
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="w-4 h-4 text-[#A58A61] shrink-0 mt-1" />
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#786B5D] mb-1">
                    Concierge Email
                  </p>
                  <a
                    href={HOTEL_CONTACT.emailHref}
                    className="text-[#171714] hover:text-[#A58A61] transition-colors break-all"
                  >
                    {HOTEL_CONTACT.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Validated Enquiry Form */}
          <div className="lg:col-span-7 bg-[#E8E0D2]/55 border border-[#171714]/12 p-6 sm:p-10 lg:p-12">
            <EnquiryForm defaultEnquiryType={defaultEnquiryType} />
          </div>
        </div>
      </div>
    </section>
  );
}
