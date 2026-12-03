import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ArrowUpRight,
} from 'lucide-react';
import {
  HOTEL_CONTACT,
  buildWhatsAppEnquiryUrl,
  type EnquiryCategory,
} from '../data/hotelData';
import { ReservationFloatingDecor } from './ReservationFloatingDecor';

type FormMode = 'room' | 'banquet' | 'dining' | 'general';

interface EnquiryFormProps {
  defaultEnquiryType?: EnquiryCategory;
  contextHeading?: string;
  compact?: boolean;
  onSuccess?: () => void;
}

const GENERAL_ENQUIRY_TYPES: EnquiryCategory[] = [
  'General Enquiry',
  'Emperio Makeup Studio',
];

const BANQUET_SUB_TYPES: EnquiryCategory[] = [
  'Weddings & Banquet Hall',
  'Engagement & Social Parties',
  'Corporate Events',
];

const DINING_SUB_TYPES: EnquiryCategory[] = [
  'The Garnet Buffet',
  'Humming Hour Rooftop Café',
  'Dining & Rooftop Lounge',
];

const EVENT_TYPE_OPTIONS = [
  'Wedding Celebration',
  'Reception',
  'Engagement Ceremony',
  'Birthday Party',
  'Anniversary Celebration',
  'Corporate Event / Conference',
  'Private Celebration / Catering',
];

const FOOD_PREFERENCE_OPTIONS = [
  'Pure Vegetarian Menu',
  'Vegetarian & Non-Vegetarian Menu',
  'Live Counters + Buffet Catering',
  'Custom Menu (Discuss on Call)',
];

function inferModeFromCategory(category: EnquiryCategory): FormMode {
  if (category === 'Room & Suite Stay') return 'room';
  if (
    category === 'Weddings & Banquet Hall' ||
    category === 'Engagement & Social Parties' ||
    category === 'Corporate Events'
  ) {
    return 'banquet';
  }
  if (
    category === 'Dining & Rooftop Lounge' ||
    category === 'The Garnet Buffet' ||
    category === 'Humming Hour Rooftop Café'
  ) {
    return 'dining';
  }
  return 'general';
}

interface FormValues {
  name: string;
  email: string;
  phone: string;
  enquiryType: EnquiryCategory;
  message: string;
  // Room fields
  roomCategory: string;
  checkInDate: string;
  checkOutDate: string;
  adults: string;
  children: string;
  // Banquet / Event fields
  eventType: string;
  eventDate: string;
  guestCount: string;
  foodPreference: string;
  decorationRequirements: string;
  // Dining / Rooftop fields
  diningVenue: string;
  reservationDate: string;
  partySize: string;
  seatingPreference: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  enquiryType?: string;
  checkInDate?: string;
  checkOutDate?: string;
  eventType?: string;
  eventDate?: string;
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

function getTodayIso(): string {
  return new Date().toISOString().split('T')[0];
}

export function EnquiryForm({
  defaultEnquiryType = 'Room & Suite Stay',
  contextHeading,
  compact = false,
  onSuccess,
}: EnquiryFormProps) {
  const [mode, setMode] = useState<FormMode>(() => inferModeFromCategory(defaultEnquiryType));
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    phone: '',
    enquiryType: defaultEnquiryType,
    message: '',
    roomCategory: contextHeading?.includes('Suites') ? 'Suites' : 'Business Class Room',
    checkInDate: '',
    checkOutDate: '',
    adults: '2',
    children: '0',
    eventType:
      defaultEnquiryType === 'Corporate Events'
        ? 'Corporate Event / Conference'
        : defaultEnquiryType === 'Engagement & Social Parties'
          ? 'Engagement Ceremony'
          : 'Wedding Celebration',
    eventDate: '',
    guestCount: '',
    foodPreference: 'Vegetarian & Non-Vegetarian Menu',
    decorationRequirements: '',
    diningVenue:
      defaultEnquiryType === 'Humming Hour Rooftop Café'
        ? 'Humming Hour Rooftop Café'
        : 'The Garnet Buffet',
    reservationDate: '',
    partySize: '4',
    seatingPreference:
      defaultEnquiryType === 'Humming Hour Rooftop Café'
        ? 'Humming Hour Rooftop Terrace'
        : 'Indoor AC Dining Hall',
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
  const idPrefix = compact ? 'drawer' : 'enquiry';

  useEffect(() => {
    const nextMode = inferModeFromCategory(defaultEnquiryType);
    setMode(nextMode);
    setValues((prev) => ({
      ...prev,
      enquiryType: defaultEnquiryType,
      roomCategory:
        contextHeading && contextHeading.includes('Suites')
          ? 'Suites'
          : contextHeading && contextHeading.includes('Business Class')
            ? 'Business Class Room'
            : prev.roomCategory,
      diningVenue:
        defaultEnquiryType === 'Humming Hour Rooftop Café'
          ? 'Humming Hour Rooftop Café'
          : defaultEnquiryType === 'The Garnet Buffet'
            ? 'The Garnet Buffet'
            : prev.diningVenue,
      seatingPreference:
        defaultEnquiryType === 'Humming Hour Rooftop Café'
          ? 'Humming Hour Rooftop Terrace'
          : prev.seatingPreference,
    }));
  }, [defaultEnquiryType, contextHeading]);

  const switchMode = (nextMode: FormMode) => {
    setMode(nextMode);
    setErrors({});
    setServerError('');
    setValues((prev) => {
      let nextCategory: EnquiryCategory = prev.enquiryType;
      if (nextMode === 'room') nextCategory = 'Room & Suite Stay';
      else if (nextMode === 'banquet' && !BANQUET_SUB_TYPES.includes(prev.enquiryType)) {
        nextCategory = 'Weddings & Banquet Hall';
      } else if (nextMode === 'dining' && !DINING_SUB_TYPES.includes(prev.enquiryType)) {
        nextCategory = 'The Garnet Buffet';
      } else if (nextMode === 'general' && !GENERAL_ENQUIRY_TYPES.includes(prev.enquiryType)) {
        nextCategory = 'General Enquiry';
      }
      return { ...prev, enquiryType: nextCategory };
    });
  };

  const buildDetailsPayload = (): Record<string, string> => {
    if (mode === 'room') {
      return {
        roomCategory: values.roomCategory,
        checkInDate: values.checkInDate,
        checkOutDate: values.checkOutDate,
        adults: values.adults,
        children: values.children,
      };
    }
    if (mode === 'banquet') {
      return {
        eventType: values.eventType,
        eventDate: values.eventDate,
        guestCount: values.guestCount.trim(),
        foodPreference: values.foodPreference,
        decorationRequirements: values.decorationRequirements.trim(),
      };
    }
    if (mode === 'dining') {
      return {
        diningVenue: values.diningVenue,
        reservationDate: values.reservationDate,
        partySize: values.partySize.trim(),
        seatingPreference: values.seatingPreference,
      };
    }
    return {};
  };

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
    if (mode === 'room') {
      if (!values.checkInDate) {
        nextErrors.checkInDate = 'Select a preferred check-in date.';
      }
      if (!values.checkOutDate) {
        nextErrors.checkOutDate = 'Select a preferred check-out date.';
      } else if (
        values.checkInDate &&
        Date.parse(values.checkOutDate) <= Date.parse(values.checkInDate)
      ) {
        nextErrors.checkOutDate = 'Check-out date must be after the check-in date.';
      }
    }
    if (mode === 'banquet') {
      if (!values.eventDate) {
        nextErrors.eventDate = 'Please choose an event date.';
      }
    }
    if (mode === 'general' && values.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief note (minimum 10 characters).';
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

    const details = buildDetailsPayload();
    const effectiveEnquiryType: EnquiryCategory =
      mode === 'dining'
        ? values.diningVenue === 'Humming Hour Rooftop Café'
          ? 'Humming Hour Rooftop Café'
          : values.diningVenue === 'The Garnet Buffet'
            ? 'The Garnet Buffet'
            : 'Dining & Rooftop Lounge'
        : mode === 'banquet'
          ? values.eventType.includes('Corporate')
            ? 'Corporate Events'
            : values.eventType.includes('Engagement') || values.eventType.includes('Birthday') || values.eventType.includes('Anniversary')
              ? 'Engagement & Social Parties'
              : 'Weddings & Banquet Hall'
          : values.enquiryType;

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
          enquiryType: effectiveEnquiryType,
          message: values.message.trim(),
          details,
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
            'Your enquiry could not be saved right now. Please try again or contact our desk directly.',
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
    setValues((prev) => ({
      ...prev,
      name: '',
      email: '',
      phone: '',
      message: '',
      checkInDate: '',
      checkOutDate: '',
      eventDate: '',
      guestCount: '',
      decorationRequirements: '',
      reservationDate: '',
    }));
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

  const whatsappSummaryUrl = buildWhatsAppEnquiryUrl(
    `${values.enquiryType}${deliveryMeta.referenceCode ? ` (Ref ${deliveryMeta.referenceCode})` : ''}`,
  );

  const mailtoDirect = `mailto:${HOTEL_CONTACT.email}?subject=${encodeURIComponent(
    `${values.enquiryType} Enquiry (${deliveryMeta.referenceCode}) — ${values.name || 'Guest'}`,
  )}&body=${encodeURIComponent(
    `Reference: ${deliveryMeta.referenceCode}\nName: ${values.name}\nPhone: ${values.phone}\nEmail: ${values.email}\nEnquiry Type: ${values.enquiryType}\n\n${values.message || 'Please follow up regarding this enquiry.'}`,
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
                  Your {values.enquiryType.toLowerCase()} enquiry has been recorded in our database
                  and emailed to{' '}
                  <span className="font-medium text-[#171714]">{deliveryMeta.hotelEmail}</span>. Our
                  front desk will follow up shortly, or you may call{' '}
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
                  Your enquiry has been recorded in our guest database under reference{' '}
                  <span className="font-medium text-[#171714] tabular-nums">
                    {deliveryMeta.referenceCode}
                  </span>
                  . Email relay is currently unconfigured on this server environment, so you may
                  also forward your reference via WhatsApp, your email app, or{' '}
                  <a
                    href={HOTEL_CONTACT.phoneHref}
                    className="underline decoration-[#A58A61] underline-offset-4 font-medium tabular-nums"
                  >
                    {HOTEL_CONTACT.phoneDisplay}
                  </a>
                  .
                </>
              )}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={whatsappSummaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#171714] text-[#E8E0D2] text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#A58A61] hover:text-[#171714] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send on WhatsApp</span>
              </a>

              <a
                href={mailtoDirect}
                className="inline-flex items-center gap-2 px-5 py-3 border border-[#171714]/25 text-[#171714] text-xs uppercase tracking-[0.14em] font-medium hover:border-[#171714] transition-colors"
              >
                <span>Open Email App</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={resetForm}
                className="px-5 py-3 border border-[#171714]/20 text-xs uppercase tracking-[0.14em] font-medium text-[#786B5D] hover:text-[#171714] hover:border-[#171714] transition-colors cursor-pointer"
              >
                New Enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const minDate = getTodayIso();

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* Mode Switcher Tabs */}
      <div
        role="tablist"
        aria-label="Enquiry Category Selector"
        className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 border-b border-[#171714]/15 pb-4"
      >
        {(
          [
            { id: 'room', label: 'Room Stay' },
            { id: 'banquet', label: 'Banquet & Event' },
            { id: 'dining', label: 'Dining & Rooftop' },
            { id: 'general', label: 'General / Studio' },
          ] as Array<{ id: FormMode; label: string }>
        ).map((tab) => {
          const active = mode === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => switchMode(tab.id)}
              className={`px-3 py-2.5 text-[11px] uppercase tracking-[0.12em] transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-[#171714] text-[#E8E0D2] font-semibold'
                  : 'bg-[#FFFFFF]/70 border border-[#171714]/15 text-[#786B5D] hover:text-[#171714]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Anti-spam honeypot */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`${idPrefix}-website`}>Website</label>
        <input
          id={`${idPrefix}-website`}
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

      {/* Common Contact Fields: Full Name, Phone, Email */}
      <div className={`grid grid-cols-1 ${compact ? '' : 'sm:grid-cols-2'} gap-5`}>
        <div>
          <label
            htmlFor={`${idPrefix}-name`}
            className="block text-xs uppercase tracking-[0.14em] text-[#786B5D] mb-1.5"
          >
            Full Name *
          </label>
          <input
            id={`${idPrefix}-name`}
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
            className="w-full bg-transparent border-b border-[#171714]/25 py-2.5 text-[15px] text-[#171714] placeholder:text-[#786B5D]/60 focus:border-[#171714] focus:outline-none transition-colors"
          />
          {errors.name && (
            <p className="mt-1 text-xs text-[#9A3412] flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-phone`}
            className="block text-xs uppercase tracking-[0.14em] text-[#786B5D] mb-1.5"
          >
            Phone Number *
          </label>
          <input
            id={`${idPrefix}-phone`}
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
            className="w-full bg-transparent border-b border-[#171714]/25 py-2.5 text-[15px] text-[#171714] placeholder:text-[#786B5D]/60 focus:border-[#171714] focus:outline-none transition-colors tabular-nums"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-[#9A3412] flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-email`}
          className="block text-xs uppercase tracking-[0.14em] text-[#786B5D] mb-1.5"
        >
          Email Address *
        </label>
        <input
          id={`${idPrefix}-email`}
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
          className="w-full bg-transparent border-b border-[#171714]/25 py-2.5 text-[15px] text-[#171714] placeholder:text-[#786B5D]/60 focus:border-[#171714] focus:outline-none transition-colors"
        />
        {errors.email && (
          <p className="mt-1 text-xs text-[#9A3412] flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.email}</span>
          </p>
        )}
      </div>

      {/* MODE 1: ROOM ENQUIRY FIELDS */}
      {mode === 'room' && (
        <div className="space-y-5 pt-2 border-t border-[#171714]/10">
          <div className={`grid grid-cols-1 ${compact ? '' : 'sm:grid-cols-2'} gap-5`}>
            <div>
              <label
                htmlFor={`${idPrefix}-checkin`}
                className="block text-xs uppercase tracking-[0.14em] text-[#786B5D] mb-1.5"
              >
                Check-In Date * (Check-in {HOTEL_CONTACT.checkIn})
              </label>
              <input
                id={`${idPrefix}-checkin`}
                type="date"
                min={minDate}
                value={values.checkInDate}
                onChange={(e) => {
                  setValues({ ...values, checkInDate: e.target.value });
                  if (errors.checkInDate) setErrors({ ...errors, checkInDate: undefined });
                }}
                className="w-full bg-transparent border-b border-[#171714]/25 py-2.5 text-[15px] text-[#171714] focus:border-[#171714] focus:outline-none tabular-nums"
              />
              {errors.checkInDate && (
                <p className="mt-1 text-xs text-[#9A3412]">{errors.checkInDate}</p>
              )}
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-checkout`}
                className="block text-xs uppercase tracking-[0.14em] text-[#786B5D] mb-1.5"
              >
                Check-Out Date * (Check-out {HOTEL_CONTACT.checkOut})
              </label>
              <input
                id={`${idPrefix}-checkout`}
                type="date"
                min={values.checkInDate || minDate}
                value={values.checkOutDate}
                onChange={(e) => {
                  setValues({ ...values, checkOutDate: e.target.value });
                  if (errors.checkOutDate) setErrors({ ...errors, checkOutDate: undefined });
                }}
                className="w-full bg-transparent border-b border-[#171714]/25 py-2.5 text-[15px] text-[#171714] focus:border-[#171714] focus:outline-none tabular-nums"
              />
              {errors.checkOutDate && (
                <p className="mt-1 text-xs text-[#9A3412]">{errors.checkOutDate}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <label
                htmlFor={`${idPrefix}-room-cat`}
                className="block text-xs uppercase tracking-[0.14em] text-[#786B5D] mb-1.5"
              >
                Room Category
              </label>
              <select
                id={`${idPrefix}-room-cat`}
                value={values.roomCategory}
                onChange={(e) => setValues({ ...values, roomCategory: e.target.value })}
                className="w-full bg-transparent border-b border-[#171714]/25 py-2.5 text-[15px] text-[#171714] focus:border-[#171714] focus:outline-none cursor-pointer"
              >
                <option value="Business Class Room" className="bg-[#F5F1EA]">
                  Business Class Room
                </option>
                <option value="Suites" className="bg-[#F5F1EA]">
                  Suites
                </option>
                <option value="Flexible / Need Guidance" className="bg-[#F5F1EA]">
                  Flexible / Recommend
                </option>
              </select>
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-adults`}
                className="block text-xs uppercase tracking-[0.14em] text-[#786B5D] mb-1.5"
              >
                Adults
              </label>
              <select
                id={`${idPrefix}-adults`}
                value={values.adults}
                onChange={(e) => setValues({ ...values, adults: e.target.value })}
                className="w-full bg-transparent border-b border-[#171714]/25 py-2.5 text-[15px] text-[#171714] focus:border-[#171714] focus:outline-none cursor-pointer tabular-nums"
              >
                {['1', '2', '3', '4', '5+'].map((n) => (
                  <option key={n} value={n} className="bg-[#F5F1EA]">
                    {n}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-children`}
                className="block text-xs uppercase tracking-[0.14em] text-[#786B5D] mb-1.5"
              >
                Children
              </label>
              <select
                id={`${idPrefix}-children`}
                value={values.children}
                onChange={(e) => setValues({ ...values, children: e.target.value })}
                className="w-full bg-transparent border-b border-[#171714]/25 py-2.5 text-[15px] text-[#171714] focus:border-[#171714] focus:outline-none cursor-pointer tabular-nums"
              >
                {['0', '1', '2', '3+'].map((n) => (
                  <option key={n} value={n} className="bg-[#F5F1EA]">
                    {n}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}

      {/* MODE 2: BANQUET & EVENT ENQUIRY FORM (9 FIELDS) */}
      {mode === 'banquet' && (
        <div className="space-y-5 pt-2 border-t border-[#171714]/10">
          <div className={`grid grid-cols-1 ${compact ? '' : 'sm:grid-cols-2'} gap-5`}>
            <div>
              <label
                htmlFor={`${idPrefix}-event-type`}
                className="block text-xs uppercase tracking-[0.14em] text-[#786B5D] mb-1.5"
              >
                Event Type *
              </label>
              <select
                id={`${idPrefix}-event-type`}
                value={values.eventType}
                onChange={(e) => setValues({ ...values, eventType: e.target.value })}
                className="w-full bg-transparent border-b border-[#171714]/25 py-2.5 text-[15px] text-[#171714] focus:border-[#171714] focus:outline-none cursor-pointer"
              >
                {EVENT_TYPE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt} className="bg-[#F5F1EA]">
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-event-date`}
                className="block text-xs uppercase tracking-[0.14em] text-[#786B5D] mb-1.5"
              >
                Event Date *
              </label>
              <input
                id={`${idPrefix}-event-date`}
                type="date"
                min={minDate}
                value={values.eventDate}
                onChange={(e) => {
                  setValues({ ...values, eventDate: e.target.value });
                  if (errors.eventDate) setErrors({ ...errors, eventDate: undefined });
                }}
                className="w-full bg-transparent border-b border-[#171714]/25 py-2.5 text-[15px] text-[#171714] focus:border-[#171714] focus:outline-none tabular-nums"
              />
              {errors.eventDate && (
                <p className="mt-1 text-xs text-[#9A3412]">{errors.eventDate}</p>
              )}
            </div>
          </div>

          <div className={`grid grid-cols-1 ${compact ? '' : 'sm:grid-cols-2'} gap-5`}>
            <div>
              <label
                htmlFor={`${idPrefix}-guest-count`}
                className="block text-xs uppercase tracking-[0.14em] text-[#786B5D] mb-1.5"
              >
                Expected Number of Guests
              </label>
              <input
                id={`${idPrefix}-guest-count`}
                type="text"
                maxLength={40}
                value={values.guestCount}
                onChange={(e) => setValues({ ...values, guestCount: e.target.value })}
                placeholder="e.g. 120 guests (approx.)"
                className="w-full bg-transparent border-b border-[#171714]/25 py-2.5 text-[15px] text-[#171714] placeholder:text-[#786B5D]/60 focus:border-[#171714] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-food-pref`}
                className="block text-xs uppercase tracking-[0.14em] text-[#786B5D] mb-1.5"
              >
                Food Preference
              </label>
              <select
                id={`${idPrefix}-food-pref`}
                value={values.foodPreference}
                onChange={(e) => setValues({ ...values, foodPreference: e.target.value })}
                className="w-full bg-transparent border-b border-[#171714]/25 py-2.5 text-[15px] text-[#171714] focus:border-[#171714] focus:outline-none cursor-pointer"
              >
                {FOOD_PREFERENCE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt} className="bg-[#F5F1EA]">
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor={`${idPrefix}-decor-req`}
              className="block text-xs uppercase tracking-[0.14em] text-[#786B5D] mb-1.5"
            >
              Decoration Requirements
            </label>
            <input
              id={`${idPrefix}-decor-req`}
              type="text"
              maxLength={240}
              value={values.decorationRequirements}
              onChange={(e) =>
                setValues({ ...values, decorationRequirements: e.target.value })
              }
              placeholder="Floral stage backdrop, mandap, corporate AV, lighting, etc."
              className="w-full bg-transparent border-b border-[#171714]/25 py-2.5 text-[15px] text-[#171714] placeholder:text-[#786B5D]/60 focus:border-[#171714] focus:outline-none"
            />
          </div>
        </div>
      )}

      {/* MODE 3: DINING / GARNET BUFFET / HUMMING HOUR ROOFTOP CAFÉ */}
      {mode === 'dining' && (
        <div className="space-y-5 pt-2 border-t border-[#171714]/10">
          <div className={`grid grid-cols-1 ${compact ? '' : 'sm:grid-cols-2'} gap-5`}>
            <div>
              <label
                htmlFor={`${idPrefix}-dining-venue`}
                className="block text-xs uppercase tracking-[0.14em] text-[#786B5D] mb-1.5"
              >
                Dining Venue / Enquiry
              </label>
              <select
                id={`${idPrefix}-dining-venue`}
                value={values.diningVenue}
                onChange={(e) => setValues({ ...values, diningVenue: e.target.value })}
                className="w-full bg-transparent border-b border-[#171714]/25 py-2.5 text-[15px] text-[#171714] focus:border-[#171714] focus:outline-none cursor-pointer"
              >
                <option value="The Garnet Buffet" className="bg-[#F5F1EA]">
                  The Garnet Buffet &amp; Restaurant
                </option>
                <option value="Humming Hour Rooftop Café" className="bg-[#F5F1EA]">
                  Humming Hour Rooftop Café
                </option>
                <option value="General Dining Enquiry" className="bg-[#F5F1EA]">
                  Both / General Restaurant Enquiry
                </option>
              </select>
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-dining-seating`}
                className="block text-xs uppercase tracking-[0.14em] text-[#786B5D] mb-1.5"
              >
                Seating Preference
              </label>
              <select
                id={`${idPrefix}-dining-seating`}
                value={values.seatingPreference}
                onChange={(e) => setValues({ ...values, seatingPreference: e.target.value })}
                className="w-full bg-transparent border-b border-[#171714]/25 py-2.5 text-[15px] text-[#171714] focus:border-[#171714] focus:outline-none cursor-pointer"
              >
                <option value="Indoor AC Dining Hall" className="bg-[#F5F1EA]">
                  Indoor AC Dining Hall
                </option>
                <option value="Open-Air Courtyard" className="bg-[#F5F1EA]">
                  Open-Air Courtyard
                </option>
                <option value="Humming Hour Rooftop Terrace" className="bg-[#F5F1EA]">
                  Humming Hour Rooftop Terrace
                </option>
              </select>
            </div>
          </div>

          <div className={`grid grid-cols-1 ${compact ? '' : 'sm:grid-cols-2'} gap-5`}>
            <div>
              <label
                htmlFor={`${idPrefix}-dining-date`}
                className="block text-xs uppercase tracking-[0.14em] text-[#786B5D] mb-1.5"
              >
                Preferred Date
              </label>
              <input
                id={`${idPrefix}-dining-date`}
                type="date"
                min={minDate}
                value={values.reservationDate}
                onChange={(e) => setValues({ ...values, reservationDate: e.target.value })}
                className="w-full bg-transparent border-b border-[#171714]/25 py-2.5 text-[15px] text-[#171714] focus:border-[#171714] focus:outline-none tabular-nums"
              />
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-party-size`}
                className="block text-xs uppercase tracking-[0.14em] text-[#786B5D] mb-1.5"
              >
                Number of Guests
              </label>
              <input
                id={`${idPrefix}-party-size`}
                type="text"
                maxLength={24}
                value={values.partySize}
                onChange={(e) => setValues({ ...values, partySize: e.target.value })}
                placeholder="e.g. 4 guests"
                className="w-full bg-transparent border-b border-[#171714]/25 py-2.5 text-[15px] text-[#171714] focus:border-[#171714] focus:outline-none"
              />
            </div>
          </div>
        </div>
      )}

      {/* MODE 4: GENERAL / MAKEUP STUDIO */}
      {mode === 'general' && (
        <div className="pt-2 border-t border-[#171714]/10">
          <label
            htmlFor={`${idPrefix}-type`}
            className="block text-xs uppercase tracking-[0.14em] text-[#786B5D] mb-1.5"
          >
            Enquiry Topic
          </label>
          <select
            id={`${idPrefix}-type`}
            name="enquiryType"
            value={values.enquiryType}
            onChange={(e) =>
              setValues({ ...values, enquiryType: e.target.value as EnquiryCategory })
            }
            className="w-full bg-transparent border-b border-[#171714]/25 py-2.5 text-[15px] text-[#171714] focus:border-[#171714] focus:outline-none cursor-pointer"
          >
            {GENERAL_ENQUIRY_TYPES.map((type) => (
              <option key={type} value={type} className="bg-[#F5F1EA] text-[#171714]">
                {type}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Additional Message */}
      <div>
        <label
          htmlFor={`${idPrefix}-message`}
          className="block text-xs uppercase tracking-[0.14em] text-[#786B5D] mb-1.5"
        >
          {mode === 'general' ? 'Message & Requirements *' : 'Additional Message'}
        </label>
        <textarea
          id={`${idPrefix}-message`}
          name="message"
          rows={compact ? 2 : 3}
          maxLength={2000}
          value={values.message}
          onChange={(e) => {
            setValues({ ...values, message: e.target.value });
            if (errors.message) setErrors({ ...errors, message: undefined });
          }}
          placeholder={
            mode === 'room'
              ? 'Share preferred bedding, early arrival request, or group stay notes...'
              : mode === 'banquet'
                ? 'Share ceremony schedule, preferred timing, or catering questions...'
                : mode === 'dining'
                  ? 'Confirm lunch/dinner session timing, dietary requests, or rooftop table notes...'
                  : 'Share your enquiry details...'
          }
          className="w-full bg-transparent border-b border-[#171714]/25 py-2.5 text-[15px] text-[#171714] placeholder:text-[#786B5D]/60 focus:border-[#171714] focus:outline-none transition-colors resize-y"
        />
        {errors.message && (
          <p className="mt-1 text-xs text-[#9A3412] flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.message}</span>
          </p>
        )}
      </div>

      <div className="pt-2 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#171714] text-[#E8E0D2] text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#A58A61] hover:text-[#171714] transition-colors disabled:opacity-60 cursor-pointer"
        >
          <span>{submitting ? 'Sending Enquiry...' : 'Submit Enquiry'}</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>

        <a
          href={buildWhatsAppEnquiryUrl(values.enquiryType)}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-4 border border-[#171714]/25 text-xs uppercase tracking-[0.14em] font-medium text-[#171714] hover:border-[#A58A61] hover:text-[#A58A61] transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-[#A58A61]" />
          <span>WhatsApp Enquiry</span>
        </a>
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
              Submit an enquiry for Business Class Rooms or Suites, plan a wedding or corporate
              banquet event, reserve dining at The Garnet Buffet, or check Humming Hour Rooftop
              Café availability.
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
                  <p className="text-xs text-[#786B5D] mt-1">{HOTEL_CONTACT.landmarkNote}</p>
                  <a
                    href={HOTEL_CONTACT.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-2 text-xs uppercase tracking-[0.12em] font-medium text-[#171714] underline decoration-[#A58A61] underline-offset-4 hover:text-[#A58A61] transition-colors"
                  >
                    <span>Google Maps Directions</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="w-4 h-4 text-[#A58A61] shrink-0 mt-1" />
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#786B5D] mb-1">
                    Direct Phone &amp; WhatsApp
                  </p>
                  <div className="space-y-1.5">
                    <a
                      href={HOTEL_CONTACT.phoneHref}
                      className="block text-[#171714] hover:text-[#A58A61] transition-colors tabular-nums font-medium"
                    >
                      {HOTEL_CONTACT.phoneDisplay} (Hotel &amp; Banquet Hall)
                    </a>
                    <a
                      href={buildWhatsAppEnquiryUrl('rooms, banquet hall, or dining')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.12em] text-[#171714] underline decoration-[#A58A61] underline-offset-4 hover:text-[#A58A61]"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#A58A61]" />
                      <span>Message on WhatsApp</span>
                    </a>
                    <a
                      href={HOTEL_CONTACT.studioPhoneHref}
                      className="block text-[#171714]/80 hover:text-[#A58A61] transition-colors tabular-nums text-xs pt-1"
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
                    Official Hotel Email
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

          {/* Right: Multi-Mode Structured Enquiry Form */}
          <div className="lg:col-span-7 bg-[#E8E0D2]/55 border border-[#171714]/12 p-6 sm:p-10 lg:p-12">
            <EnquiryForm defaultEnquiryType={defaultEnquiryType} />
          </div>
        </div>
      </div>
    </section>
  );
}
