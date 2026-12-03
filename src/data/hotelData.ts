export type EnquiryCategory =
  | 'Room & Suite Stay'
  | 'Weddings & Banquet Hall'
  | 'Engagement & Social Parties'
  | 'Corporate Events'
  | 'Dining & Rooftop Lounge'
  | 'The Garnet Buffet'
  | 'Humming Hour Rooftop Café'
  | 'Emperio Makeup Studio'
  | 'General Enquiry';

export type GalleryCategory =
  | 'Hotel Interiors'
  | 'Reception'
  | 'Rooms'
  | 'Banquet Hall'
  | 'Wedding Decorations'
  | 'Restaurant'
  | 'Rooftop Café';

export interface RoomShowcaseItem {
  id: string;
  index: string;
  title: string;
  category: string;
  subtitle: string;
  description: string;
  roomSize: string;
  bedConfiguration: string;
  maxOccupancy: string;
  pricingNote: string;
  highlights: string[];
  image: string;
  secondaryImage: string;
  imageAlt: string;
  caption: string;
  enquiryType: EnquiryCategory;
}

export interface RoomComparisonRow {
  attribute: string;
  businessClass: string;
  suites: string;
}

export interface EventPillar {
  id: string;
  index: string;
  title: string;
  capacityNote: string;
  description: string;
  features: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  caption: string;
  src: string;
  alt: string;
}

export interface HospitalityPillar {
  index: string;
  title: string;
  detail: string;
  note: string;
}

export interface SpatialStation {
  id: string;
  index: string;
  label: string;
  title: string;
  description: string;
  image: string;
  position: [number, number, number];
  rotationY: number;
  cameraOffset: [number, number, number];
}

export interface MakeupLookItem {
  id: string;
  index: string;
  title: string;
  occasion: string;
  description: string;
}

export interface VenueFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SocialUpdateItem {
  id: string;
  format: 'Reel' | 'Post';
  category: 'Weddings & Banquets' | 'Culinary & Stay';
  handle: string;
  title: string;
  caption: string;
  image: string;
  imageAlt: string;
  instagramUrl: string;
  featured?: boolean;
}

export interface BuffetCourseCategory {
  id: string;
  title: string;
  dietaryTag: 'Veg' | 'Veg & Non-Veg' | 'Live Counter';
  description: string;
  items: string[];
}

export const HOTEL_IMAGES = {
  logo: '/images/real/logo.png',
  exteriorFacade: '/images/real/wedding_1.jpg',
  grandLobby: '/images/real/hero_1.jpg',
  lobbyPortrait: '/images/real/gal_50.jpg',
  roomTwin: '/images/real/room_5.jpg',
  roomExecutive: '/images/real/room_6.jpg',
  roomPortrait: '/images/real/gal_51.jpg',
  roomBath: '/images/real/gal_48.jpg',
  roomAlternate: '/images/real/gal_49.jpg',
  banquetCelebration: '/images/real/wedding_2.jpg',
  banquetHall: '/images/real/banquet_alambagh.jpg',
  banquetStage: '/images/real/gal_52.jpg',
  floralDetail: '/images/real/gal_53.jpg',
  engagementCeremony: '/images/real/engagement_1.jpg',
  rooftopHummingHour: '/images/real/rooftop_26.jpg',
  hummingBarNight1: '/images/real/humming_bar_1.jpg',
  hummingBarNight2: '/images/real/humming_bar_2.jpg',
  garnetBuffetIndoor: '/images/real/garnet_buffet_1.jpg',
  garnetBuffetOutdoor: '/images/real/garnet_buffet_2.jpg',
  loungeBar: '/images/real/hero_3.jpg',
  makeupBridal: '/assets/aistudio/Aesthetic_Makeup_Collection_Flatlay_219f3103.jpg',
} as const;

export const HOTEL_VIDEOS = {
  grandBanquet: {
    src: '/videos/banquet-desktop.mp4',
    mobileSrc: '/videos/banquet-mobile.mp4',
    fallbackSrc: '/assets/aistudio/download_cba9f87a.mp4',
    poster: '/images/real/banquet_alambagh.jpg',
    width: 638,
    height: 480,
  },
  hotelReception: {
    src: '/videos/reception-desktop.mp4',
    mobileSrc: '/videos/reception-mobile.mp4',
    fallbackSrc: '/assets/aistudio/viggle-default-5da992cf8892846e_a968373d.mp4',
    poster: '/images/real/hero_1.jpg',
    width: 1280,
    height: 732,
    trimEndSeconds: 4.82,
  },
  luxuryLounge: {
    src: '/videos/lounge-desktop.mp4',
    mobileSrc: '/videos/lounge-mobile.mp4',
    fallbackSrc:
      '/assets/aistudio/hailuo-03_Create_a_cinematic_luxury_hotel_interior_video_from_this_original_photograph._Us-0_d3ee1bf4.mp4',
    poster: '/images/real/hero_1.jpg',
    width: 1280,
    height: 732,
  },
} as const;

export const HOTEL_CONTACT = {
  brandName: 'Emperio Grand',
  fullName: 'Hotel Emperio Grand & Banquet Hall',
  city: 'Lucknow',
  addressLine1: 'Plot No. 16, Kanpur Road, Sector B, Bargawan, LDA Colony',
  addressLine2: 'Lucknow, Uttar Pradesh 226005, India',
  landmarkNote: 'Adjacent to Phoenix United Mall, Alambagh',
  phoneDisplay: '+91 85744 00640',
  phoneHref: 'tel:+918574400640',
  whatsappNumber: '918574400640',
  whatsappBaseUrl: 'https://wa.me/918574400640',
  email: 'emperiograndlucknow@gmail.com',
  emailHref: 'mailto:emperiograndlucknow@gmail.com',
  studioPhoneDisplay: '+91 73177 81887',
  studioPhoneHref: 'tel:+917317781887',
  studioAddress: 'Plot No. 16/01, Inside Hotel Emperio Grand, Sector B, Bargawan, LDA Colony, Lucknow 226005',
  mapsUrl: 'https://maps.app.goo.gl/6kEr4WxMhCPx1PPn7',
  checkIn: '12:00 PM',
  checkOut: '11:00 AM',
  landmarks: [
    'Plot No. 16, Kanpur Road, Sector B, Bargawan, LDA Colony',
    'Adjacent to Phoenix United Mall, Alambagh',
    'Convenient road access toward Krishna Nagar & Lucknow Airport',
  ],
  instagramHandle: '@hotelemperiogrand',
  instagramUrl: 'https://www.instagram.com/hotelemperiogrand/',
  socials: [
    { label: 'Instagram · @hotelemperiogrand', href: 'https://www.instagram.com/hotelemperiogrand/' },
    { label: 'Google Maps', href: 'https://maps.app.goo.gl/6kEr4WxMhCPx1PPn7' },
  ],
} as const;

export function buildWhatsAppEnquiryUrl(topic?: string): string {
  const text = topic
    ? `Hello Hotel Emperio Grand & Banquet Hall, I would like to enquire about ${topic}.`
    : 'Hello Hotel Emperio Grand & Banquet Hall, I would like to make an enquiry.';
  return `${HOTEL_CONTACT.whatsappBaseUrl}?text=${encodeURIComponent(text)}`;
}

// ============================================================================
// ACCOMMODATIONS — VERIFIED CATEGORIES ONLY (BUSINESS CLASS ROOM & SUITES)
// Note: Room size, exact bed configuration, max occupancy, and nightly tariff
// are kept as enquiry-confirmed fields until management confirms static values.
// ============================================================================
export const ACCOMMODATION_SHOWCASE: RoomShowcaseItem[] = [
  {
    id: 'business-class-room',
    index: '01',
    title: 'Business Class Room',
    category: 'Business & Executive Stay',
    subtitle: 'Category 01 · Practical Comfort on Kanpur Road',
    description:
      'Appointed for corporate visitors, solo travellers, and family guests seeking quiet rest in LDA Colony, Lucknow—featuring twin bedding shown in our property photographs, dedicated seating, air conditioning, and round-the-clock room service.',
    roomSize: 'Confirmed on enquiry',
    bedConfiguration: 'Twin / Single bedding options (confirm preference)',
    maxOccupancy: 'Confirmed upon booking',
    pricingNote: 'Enquiry-based tariff · Confirm current rates with reservations desk',
    highlights: [
      'Air Conditioning & Recessed Cove Lighting',
      'Complimentary Wi-Fi Connectivity',
      'Flat-Screen Smart Television & Work Surface',
      'Tea & Coffee Maker Setup',
      'En-Suite Modern Washroom & Bottled Water',
      'Daily Housekeeping & 24-Hour Room Service',
    ],
    image: HOTEL_IMAGES.roomExecutive,
    secondaryImage: HOTEL_IMAGES.roomBath,
    imageAlt: 'Business Class Room interior at Hotel Emperio Grand featuring twin beds, wood flooring, armchairs, and AC',
    caption: 'Hotel Emperio Grand, Lucknow — Actual Business Class Room Interior',
    enquiryType: 'Room & Suite Stay',
  },
  {
    id: 'suites',
    index: '02',
    title: 'Suites',
    category: 'Upgraded Stay & Family Hospitality',
    subtitle: 'Category 02 · Extended Living & Seating Space',
    description:
      'Suited for extended stays, wedding families, and guests desiring additional breathing room in Alambagh—offering generous bedroom and lounge seating quarters paired with full front-desk and dining support.',
    roomSize: 'Confirmed on enquiry',
    bedConfiguration: 'Confirmed upon booking (contact desk for bed layout)',
    maxOccupancy: 'Confirmed upon booking',
    pricingNote: 'Enquiry-based tariff · Confirm current suite rates with reservations desk',
    highlights: [
      'Expanded Living & Guest Seating Quarters',
      'Air Conditioning & High-Speed Wi-Fi',
      'Flat-Screen Smart TV & Dedicated Dressing Area',
      'Tea & Coffee Setup & Daily Housekeeping',
      'Priority Room Service for Families & Wedding Guests',
      'Check-In 12:00 PM · Check-Out 11:00 AM',
    ],
    image: HOTEL_IMAGES.roomTwin,
    secondaryImage: HOTEL_IMAGES.roomPortrait,
    imageAlt: 'Suite accommodation interior at Hotel Emperio Grand with upholstered headboards and warm lighting',
    caption: 'Hotel Emperio Grand, Lucknow — Actual Guest Room & Seating Interior',
    enquiryType: 'Room & Suite Stay',
  },
];

export const ROOM_COMPARISON_SPEC: RoomComparisonRow[] = [
  {
    attribute: 'Room Category',
    businessClass: 'Business Class Room',
    suites: 'Suites',
  },
  {
    attribute: 'Recommended For',
    businessClass: 'Business travellers, short city stays & individual guests',
    suites: 'Wedding families, extended stays & small groups',
  },
  {
    attribute: 'Room Size',
    businessClass: 'Confirmed by management upon enquiry',
    suites: 'Larger footprint · Confirmed by management upon enquiry',
  },
  {
    attribute: 'Bed Configuration',
    businessClass: 'Twin / single beds (confirm at booking)',
    suites: 'Upgraded layout · Confirm preferred configuration',
  },
  {
    attribute: 'Max Occupancy',
    businessClass: 'Confirmed at booking',
    suites: 'Confirmed at booking',
  },
  {
    attribute: 'Confirmed In-Room Basics',
    businessClass: 'AC, Wi-Fi, Smart TV, Seating, Tea/Coffee Maker, En-Suite Bath',
    suites: 'AC, Wi-Fi, Smart TV, Seating Lounge, Tea/Coffee Maker, En-Suite Bath',
  },
  {
    attribute: 'Tariff & Availability',
    businessClass: 'Direct enquiry with front desk (+91 85744 00640)',
    suites: 'Direct enquiry with front desk (+91 85744 00640)',
  },
];

// ============================================================================
// WEDDINGS, BANQUETS & CORPORATE EVENTS
// Note: Public sources list conflicting capacities; therefore exact seating/
// floating figures and hall dimensions are intentionally omitted until verified.
// ============================================================================
export const WEDDING_EVENT_PILLARS: EventPillar[] = [
  {
    id: 'weddings',
    index: '01',
    title: 'Wedding Celebrations & Receptions',
    capacityNote: 'Indoor Air-Conditioned Banquet Hall · Capacity confirmed by management',
    description:
      'Host full wedding celebrations and formal receptions inside our air-conditioned indoor banquet hall along Kanpur Road—supported by custom stage décor, multi-cuisine menus, and attentive floor service.',
    features: [
      'Custom floral stage themes, chandelier ceiling lighting & mandap/dais arrangements',
      'On-site Business Class Rooms & Suites for bride, groom, and travelling relatives',
      'Convenient access to Emperio Makeup Studio inside the hotel premises',
    ],
  },
  {
    id: 'engagements',
    index: '02',
    title: 'Engagement Ceremonies & Pre-Wedding Functions',
    capacityNote: 'Flexible Seating Configurations · Management-confirmed layouts',
    description:
      'From ring ceremonies, Haldi mornings, and Mehndi gatherings to Sangeet evenings and traditional Nikkahs, our venue layout and dining setup adapt smoothly to your family customs.',
    features: [
      'Adaptor-friendly seating arrangements for rituals, dining & cultural ceremonies',
      'Dedicated photography lighting and curated floral backdrop installations',
      'On-site event team coordination from guest arrival to ceremony close',
    ],
  },
  {
    id: 'milestones',
    index: '03',
    title: 'Birthday Parties & Anniversary Celebrations',
    capacityNote: 'Private Indoor Hall & Rooftop Formats Available',
    description:
      'Celebrate milestone birthdays, anniversaries, naming ceremonies, and family dinners with tailored seating plans, custom décor styling, and multi-course or buffet catering.',
    features: [
      'Choice of indoor air-conditioned banquet setting or rooftop dining formats',
      'Custom celebration cake, buffet table, and themed floral balloon/lighting accents',
      'Vegetarian, non-vegetarian, and blended family menu curation',
    ],
  },
  {
    id: 'corporate',
    index: '04',
    title: 'Corporate Events, Conferences & Seminars',
    capacityNote: 'Audio-Visual Ready · Kanban Road Business Location',
    description:
      'Situated on Kanpur Road near LDA Colony and Phoenix United Mall, our banquet hall accommodates company offsites, dealer meets, product presentations, seminars, and formal dinners.',
    features: [
      'Theatre, classroom, or roundtable seating arranged by enquiry',
      'High-speed Wi-Fi and audio-visual setup for presentations & addresses',
      'Scheduled tea/coffee breaks and executive buffet or plated lunches',
    ],
  },
  {
    id: 'catering-decor',
    index: '05',
    title: 'In-House Catering & Decoration Arrangements',
    capacityNote: 'Custom Vegetarian & Non-Vegetarian Menus · Bespoke Décor',
    description:
      'Every celebration benefits from cohesive event planning—combining curated Indian and multi-cuisine menus, live counters, attentive dining staff, and custom floral or stage decoration.',
    features: [
      'Configurable vegetarian, non-vegetarian, and mixed dining spreads',
      'Live snack and chaat stations paired with plated or buffet service',
      'Tailored stage backdrops, floral centerpieces, and chair drapery coordination',
    ],
  },
];

// ============================================================================
// EDITABLE GARNET BUFFET MENU & PRICING STRUCTURE
// Hotel management can update `publishedReferencePrice`, `isPriceVerifiedActive`,
// `timingsNote`, and any `courseCategories` array items directly below.
// ============================================================================
export const GARNET_BUFFET_CONFIG = {
  title: 'The Garnet Buffet & Restaurant',
  tagline: 'Indoor Air-Conditioned Dining Hall & Open-Air Courtyard Seating',
  // Admin Editable Pricing & Status Flags:
  publishedReferencePrice: '₹399 per person',
  publishedDishSummary: '40+ dishes (previously published reference)',
  isPriceVerifiedActive: false, // Set to true once management confirms active tariff
  activePriceDisclaimer:
    'Published archive pricing (₹399 per person for 40+ dishes) requires confirmation with the dining desk prior to booking.',
  timingsNote: 'Dining session timings confirmed by hotel management upon enquiry.',
  indoorImage: HOTEL_IMAGES.garnetBuffetIndoor,
  outdoorImage: HOTEL_IMAGES.garnetBuffetOutdoor,
  description:
    'The Garnet Buffet offers both air-conditioned indoor dining and open-air courtyard seating for families, corporate groups, and celebratory meals—featuring vegetarian and non-vegetarian selections across live counters, starters, main courses, Indian breads, and desserts.',
  courseCategories: [
    {
      id: 'welcome-drinks',
      title: 'Welcome Drinks',
      dietaryTag: 'Veg',
      description: 'Chilled welcome mocktails and seasonal refreshments served upon seating.',
      items: ['Seasonal Welcome Mocktail', 'Fresh Lime Refresher', 'Chilled Mint Cooler'],
    },
    {
      id: 'live-counters',
      title: 'Live Counters',
      dietaryTag: 'Live Counter',
      description: 'Freshly prepared street food and beverage stations tended live by chefs.',
      items: ['Fresh Pani Puri', 'Veg Bhel Counter', 'Matka Chaas'],
    },
    {
      id: 'starters',
      title: 'Starters',
      dietaryTag: 'Veg & Non-Veg',
      description: 'Warm appetizers prepared separately across vegetarian and non-vegetarian kitchens.',
      items: [
        'Assorted Vegetarian Starters',
        'Chef-Prepared Non-Vegetarian Starters',
        'Crispy Garden Snacks & Chutneys',
      ],
    },
    {
      id: 'main-course',
      title: 'Main Course',
      dietaryTag: 'Veg & Non-Veg',
      description: 'North Indian curries, dals, rice preparations, and aromatic biryani.',
      items: [
        'Signature Paneer & Vegetable Curries',
        'Traditional Non-Vegetarian Gravy Preparations',
        'Slow-Tempered Dal & Steamed / Flavoured Rice',
        'Aromatic Biryani Selection',
      ],
    },
    {
      id: 'indian-breads',
      title: 'Indian Breads',
      dietaryTag: 'Veg',
      description: 'Assorted fresh tandoori breads served warm to the table.',
      items: ['Tandoori Roti', 'Plain & Butter Naan', 'Garlic Naan & Lachha Paratha'],
    },
    {
      id: 'desserts',
      title: 'Desserts',
      dietaryTag: 'Veg',
      description: 'Traditional warm Indian sweets paired with chilled desserts.',
      items: ['Traditional Warm Halwa', 'Classic Indian Sweet Delights', 'Ice Cream Selection'],
    },
  ] as BuffetCourseCategory[],
};

// ============================================================================
// HUMMING HOUR ROOFTOP CAFÉ (SEPARATE VERIFIED SECTION)
// Strictly factual—does not invent operating hours, drinks/bar claims, or menu prices.
// ============================================================================
export const HUMMING_HOUR_DETAILS = {
  id: 'humming-hour',
  eyebrow: 'Open-Air Terrace · Hotel Emperio Grand',
  title: 'Humming Hour Rooftop Café',
  description:
    'Situated above Hotel Emperio Grand in Alambagh, Humming Hour Rooftop Café offers open-air pergola seating, lush rooftop greenery, and cushioned lounge booths suited for unhurried evening conversations, casual get-togethers, and small family meals under the sky.',
  seatingHighlight: 'Open-Air Glass-Canopy Pergolas & Velvet Lounge Booths',
  menuStatusNote: 'Current café menu selections & seasonal beverages are shared directly at the venue or on enquiry.',
  timingsStatusNote: 'Operating hours are confirmed by hotel management prior to table reservation.',
  images: {
    daylightPergolas: HOTEL_IMAGES.rooftopHummingHour,
    eveningTerrace: HOTEL_IMAGES.hummingBarNight2,
    loungeSeating: HOTEL_IMAGES.hummingBarNight1,
  },
  imageAlts: {
    daylightPergolas: 'Humming Hour Rooftop Café open-air glass-canopy pergolas and lounge chairs at Hotel Emperio Grand',
    eveningTerrace: 'Humming Hour illuminated rooftop terrace seating area in Alambagh, Lucknow',
    loungeSeating: 'Evening staircase and booth seating inside Humming Hour Rooftop Café',
  },
};

export interface DiningVenueItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  enquiryType: EnquiryCategory;
  highlights: string[];
}

export const DINING_VENUES: DiningVenueItem[] = [
  {
    id: 'garnet-buffet',
    title: GARNET_BUFFET_CONFIG.title,
    tagline: GARNET_BUFFET_CONFIG.tagline,
    description: GARNET_BUFFET_CONFIG.description,
    image: GARNET_BUFFET_CONFIG.indoorImage,
    imageAlt: 'The Garnet Buffet indoor dining hall at Hotel Emperio Grand, Lucknow',
    enquiryType: 'The Garnet Buffet',
    highlights: [
      'Air-conditioned indoor hall & open-air courtyard seating',
      'Separate vegetarian & non-vegetarian kitchen preparation',
      GARNET_BUFFET_CONFIG.timingsNote,
    ],
  },
  {
    id: 'humming-hour',
    title: HUMMING_HOUR_DETAILS.title,
    tagline: HUMMING_HOUR_DETAILS.eyebrow,
    description: HUMMING_HOUR_DETAILS.description,
    image: HUMMING_HOUR_DETAILS.images.daylightPergolas,
    imageAlt: HUMMING_HOUR_DETAILS.imageAlts.daylightPergolas,
    enquiryType: 'Humming Hour Rooftop Café',
    highlights: [
      HUMMING_HOUR_DETAILS.seatingHighlight,
      HUMMING_HOUR_DETAILS.menuStatusNote,
      HUMMING_HOUR_DETAILS.timingsStatusNote,
    ],
  },
];

export const MAKEUP_STUDIO_LOOKS: MakeupLookItem[] = [
  {
    id: 'bridal-beauty',
    index: '01',
    title: 'Bridal Beauty',
    occasion: 'Weddings & Ceremonies',
    description:
      'On-site bridal makeup and styling coordinated directly with your wedding schedule inside Hotel Emperio Grand.',
  },
  {
    id: 'red-carpet',
    index: '02',
    title: 'Reception & Gala Styling',
    occasion: 'Receptions & Formal Gatherings',
    description:
      'Even-toned complexion and hair styling suited for banquet hall chandelier lighting and photography.',
  },
  {
    id: 'glamour-goddess',
    index: '03',
    title: 'Engagement & Festive Looks',
    occasion: 'Engagements, Sangeet & Milestone Evenings',
    description:
      'Defined eye artistry and long-wear finishes tailored to match traditional attire and evening events.',
  },
  {
    id: 'classic-elegance',
    index: '04',
    title: 'Classic Natural Finish',
    occasion: 'Family Celebrations & Guest Styling',
    description:
      'Clean, understated makeup preparation available steps away from guest rooms and event spaces.',
  },
];

export const VENUE_FAQS: VenueFaqItem[] = [
  {
    id: 'faq-rooms',
    question: 'What room categories are available and what are the check-in timings?',
    answer:
      'Hotel Emperio Grand & Banquet Hall offers Business Class Rooms and Suites. Standard check-in is 12:00 PM and check-out is 11:00 AM. Current room rates, bed layouts, and occupancy details are confirmed directly by our front desk on enquiry.',
  },
  {
    id: 'faq-banquet',
    question: 'How do I check banquet hall capacity, dimensions, and availability?',
    answer:
      'Our indoor air-conditioned banquet hall hosts weddings, engagements, receptions, milestone parties, and corporate conferences. Because seating requirements vary by event format, exact guest capacity, floor layout, and available dates are confirmed by banquet management via our Plan Your Event form or +91 85744 00640.',
  },
  {
    id: 'faq-buffet',
    question: 'What dining options are available at The Garnet Buffet and Humming Hour?',
    answer:
      'Guests can dine indoors or in the open-air courtyard at The Garnet Buffet (offering vegetarian and non-vegetarian menus across starters, live counters, main courses, Indian breads, and desserts) or visit Humming Hour Rooftop Café upstairs. Please contact our desk to verify current buffet pricing and daily timings.',
  },
  {
    id: 'faq-location',
    question: 'Where is Hotel Emperio Grand located in Lucknow?',
    answer:
      'We are located at Plot No. 16, Kanpur Road, Sector B, Bargawan, LDA Colony, Lucknow, Uttar Pradesh 226005, adjacent to Phoenix United Mall in Alambagh.',
  },
  {
    id: 'faq-enquiry',
    question: 'How does enquiry submission work on this website?',
    answer:
      'Every room, banquet, and dining enquiry is stored in our reservation database and relayed to our hotel concierge email (emperiograndlucknow@gmail.com). For immediate assistance, guests can also call or message on WhatsApp at +91 85744 00640.',
  },
];

// ============================================================================
// REAL-PROPERTY PHOTOGRAPHY GALLERY (7 REQUIRED CATEGORIES)
// Strictly uses authentic photographs from /public/images/real/
// ============================================================================
export const GALLERY_CATEGORIES: Array<'All' | GalleryCategory> = [
  'All',
  'Hotel Interiors',
  'Reception',
  'Rooms',
  'Banquet Hall',
  'Wedding Decorations',
  'Restaurant',
  'Rooftop Café',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-facade-exterior',
    title: 'Hotel Emperio Grand — Kanpur Road Exterior',
    category: 'Hotel Interiors',
    caption: 'Illuminated hotel entrance on Kanpur Road, Sector B, Bargawan, LDA Colony, Lucknow',
    src: HOTEL_IMAGES.exteriorFacade,
    alt: 'Hotel Emperio Grand illuminated exterior facade on Kanpur Road, Lucknow',
  },
  {
    id: 'gal-interior-lounge',
    title: 'Illuminated Lounge & Hospitality Bar',
    category: 'Hotel Interiors',
    caption: 'Stone-clad evening counter and warm timber finishes inside the property',
    src: HOTEL_IMAGES.loungeBar,
    alt: 'Hotel Emperio Grand illuminated evening bar counter and hospitality seating',
  },
  {
    id: 'gal-interior-bath',
    title: 'Modern Guest Washroom Interior',
    category: 'Hotel Interiors',
    caption: 'Dark marble paneling and illuminated vanity mirror in guest rooms',
    src: HOTEL_IMAGES.roomBath,
    alt: 'Hotel Emperio Grand dark marble bathroom interior with backlit mirror',
  },
  {
    id: 'gal-reception-main',
    title: 'The Grand Reception Desk',
    category: 'Reception',
    caption: 'Curved stone front desk beneath sculpted wooden ceiling waves and ring chandelier',
    src: HOTEL_IMAGES.grandLobby,
    alt: 'Hotel Emperio Grand curved stone reception desk and sculpted wood atrium ceiling',
  },
  {
    id: 'gal-reception-atrium',
    title: 'Reception Atrium & Chandelier',
    category: 'Reception',
    caption: 'Architectural ceiling detail welcoming guests into Hotel Emperio Grand',
    src: HOTEL_IMAGES.lobbyPortrait,
    alt: 'Hotel Emperio Grand reception atrium featuring timber waves and ring chandelier',
  },
  {
    id: 'gal-room-business-1',
    title: 'Business Class Guest Room',
    category: 'Rooms',
    caption: 'Twin bedding, warm cove ceiling lighting, armchairs, and air conditioning',
    src: HOTEL_IMAGES.roomExecutive,
    alt: 'Business Class Room with twin beds, warm cove lighting, and armchairs at Hotel Emperio Grand',
  },
  {
    id: 'gal-room-business-2',
    title: 'Guest Room & Seating Arrangement',
    category: 'Rooms',
    caption: 'Restful twin layout with bedside console and full blackout drapery',
    src: HOTEL_IMAGES.roomTwin,
    alt: 'Hotel Emperio Grand guest bedroom with twin beds and beige and brown accents',
  },
  {
    id: 'gal-room-portrait',
    title: 'Wood-Floor Guest Bedroom',
    category: 'Rooms',
    caption: 'Upholstered headboards and hardwood flooring in our guest quarters',
    src: HOTEL_IMAGES.roomPortrait,
    alt: 'Hotel Emperio Grand guest room featuring tall tufted headboards and wood floor',
  },
  {
    id: 'gal-room-cove',
    title: 'Suite & Twin Bed Study',
    category: 'Rooms',
    caption: 'Ambient ceiling illumination and comfortable lounging armchairs',
    src: HOTEL_IMAGES.roomAlternate,
    alt: 'Quiet bedroom accommodation at Hotel Emperio Grand Lucknow',
  },
  {
    id: 'gal-banquet-hall-1',
    title: 'Air-Conditioned Indoor Banquet Hall',
    category: 'Banquet Hall',
    caption: 'Circular illuminated ceiling coffer with cushioned lounge seating and banquet chairs',
    src: HOTEL_IMAGES.banquetHall,
    alt: 'Hotel Emperio Grand air-conditioned indoor banquet hall prepared for gatherings',
  },
  {
    id: 'gal-banquet-hall-2',
    title: 'Banquet Celebration Layout',
    category: 'Banquet Hall',
    caption: 'Gold-and-ivory draped seating arranged facing the main ceremony stage',
    src: HOTEL_IMAGES.banquetCelebration,
    alt: 'Banquet hall seating rows in ivory and gold prepared for a wedding reception',
  },
  {
    id: 'gal-decor-stage',
    title: 'Wedding Stage & Floral Archways',
    category: 'Wedding Decorations',
    caption: 'Draped backdrop with illuminated pink and white floral arches inside the hall',
    src: HOTEL_IMAGES.banquetStage,
    alt: 'Wedding stage adorned with floral arches and hanging ceiling accents',
  },
  {
    id: 'gal-decor-engagement',
    title: 'Engagement & Ceremony Moments',
    category: 'Wedding Decorations',
    caption: 'Traditional ceremonies and family celebrations hosted inside Hotel Emperio Grand',
    src: HOTEL_IMAGES.engagementCeremony,
    alt: 'Engagement ring ceremony hosted inside Hotel Emperio Grand Banquet Hall',
  },
  {
    id: 'gal-decor-florals',
    title: 'Fresh Floral Centerpiece Styling',
    category: 'Wedding Decorations',
    caption: 'Rose and foliage table arrangements curated for weddings and engagements',
    src: HOTEL_IMAGES.floralDetail,
    alt: 'Fresh pink and red rose floral decoration inside the banquet venue',
  },
  {
    id: 'gal-restaurant-indoor',
    title: 'The Garnet Buffet — Indoor Dining',
    category: 'Restaurant',
    caption: 'Air-conditioned indoor dining room prepared for family and group meals',
    src: HOTEL_IMAGES.garnetBuffetIndoor,
    alt: 'Guests dining indoors at The Garnet Buffet restaurant in Hotel Emperio Grand',
  },
  {
    id: 'gal-restaurant-outdoor',
    title: 'The Garnet Buffet — Outdoor Courtyard',
    category: 'Restaurant',
    caption: 'Open-air courtyard buffet service with evening garden illumination',
    src: HOTEL_IMAGES.garnetBuffetOutdoor,
    alt: 'Open-air courtyard seating and buffet station at The Garnet Buffet',
  },
  {
    id: 'gal-rooftop-pergolas',
    title: 'Humming Hour — Glass Pergola Deck',
    category: 'Rooftop Café',
    caption: 'Open-air rooftop terrace with glass-canopy pergolas and upholstered booths',
    src: HOTEL_IMAGES.rooftopHummingHour,
    alt: 'Humming Hour Rooftop Café pergola canopies and plush seating during daylight',
  },
  {
    id: 'gal-rooftop-evening',
    title: 'Humming Hour — Evening Rooftop Terrace',
    category: 'Rooftop Café',
    caption: 'Illuminated rooftop staircase, upper cabanas, and open-air lounge seating',
    src: HOTEL_IMAGES.hummingBarNight2,
    alt: 'Humming Hour Rooftop Café illuminated terrace and upper deck cabanas in the evening',
  },
  {
    id: 'gal-rooftop-seating',
    title: 'Humming Hour — Upper-Deck Cabanas',
    category: 'Rooftop Café',
    caption: 'Tiered open-air rooftop seating framed by warm step lighting',
    src: HOTEL_IMAGES.hummingBarNight1,
    alt: 'Illuminated steps and open-air rooftop seating at Humming Hour Café',
  },
];

export const SOCIAL_UPDATES: SocialUpdateItem[] = [
  {
    id: 'ig-reel-festivities',
    format: 'Reel',
    category: 'Weddings & Banquets',
    handle: '@hotelemperiogrand',
    title: 'Haldi, Engagements & Wedding Festivities',
    caption:
      'Sharing glimpses from recent Haldi mornings, engagement ceremonies, and wedding receptions hosted at Hotel Emperio Grand on Kanpur Road.',
    image: HOTEL_IMAGES.engagementCeremony,
    imageAlt: 'Engagement and wedding festivities celebrated at Hotel Emperio Grand Lucknow',
    instagramUrl: 'https://www.instagram.com/reel/DCqo9FQxJoE/',
    featured: true,
  },
  {
    id: 'ig-reel-comfort',
    format: 'Reel',
    category: 'Culinary & Stay',
    handle: '@hotelemperiogrand',
    title: 'Welcome Inside Hotel Emperio Grand',
    caption:
      'Step inside our reception atrium and guest rooms in Alambagh, Lucknow—located adjacent to Phoenix United Mall on Kanpur Road.',
    image: HOTEL_IMAGES.grandLobby,
    imageAlt: 'Hotel Emperio Grand curved stone reception and timber lobby ceiling',
    instagramUrl: 'https://www.instagram.com/reel/DCGe0QGSEOF/',
  },
  {
    id: 'ig-post-wedding-season',
    format: 'Post',
    category: 'Weddings & Banquets',
    handle: '@hotelemperiogrand',
    title: 'Wedding Stage & Floral Décor',
    caption:
      'Custom floral styling, backdrop lighting, and table arrangements prepared inside our air-conditioned indoor banquet hall.',
    image: HOTEL_IMAGES.floralDetail,
    imageAlt: 'Floral decoration detail inside Hotel Emperio Grand banquet hall',
    instagramUrl: 'https://www.instagram.com/p/DCjRaJVznHC/',
  },
  {
    id: 'ig-post-culinary',
    format: 'Post',
    category: 'Culinary & Stay',
    handle: '@hotelemperiogrand',
    title: 'Dining at The Garnet Buffet',
    caption:
      'Indoor and open-air buffet dining bringing vegetarian and non-vegetarian starters, live counters, main courses, Indian breads, and desserts together.',
    image: HOTEL_IMAGES.garnetBuffetIndoor,
    imageAlt: 'The Garnet Buffet indoor dining presentation at Hotel Emperio Grand',
    instagramUrl: 'https://www.instagram.com/p/DAx89bBv5U0/',
  },
  {
    id: 'ig-reel-banquet',
    format: 'Reel',
    category: 'Weddings & Banquets',
    handle: '@hotelemperiogrand',
    title: 'Inside the Alambagh Banquet Hall',
    caption:
      'Configured for weddings, engagements, receptions, birthday celebrations, and corporate events with custom seating and catering.',
    image: HOTEL_IMAGES.banquetHall,
    imageAlt: 'Air-conditioned indoor banquet hall prepared for celebratory gatherings in Alambagh',
    instagramUrl: 'https://www.instagram.com/reel/DAld2xKPk7b/',
  },
  {
    id: 'ig-post-rooftop-events',
    format: 'Post',
    category: 'Culinary & Stay',
    handle: '@hotelemperiogrand',
    title: 'Evenings at Humming Hour Rooftop Café',
    caption:
      'Open-air pergola booths and illuminated terrace seating atop Hotel Emperio Grand in LDA Colony, Lucknow.',
    image: HOTEL_IMAGES.hummingBarNight2,
    imageAlt: 'Humming Hour Rooftop Café illuminated terrace at Hotel Emperio Grand',
    instagramUrl: 'https://www.instagram.com/p/DAK1AbFKif6/',
  },
];

export const SPATIAL_STATIONS: SpatialStation[] = [
  {
    id: 'facade',
    index: '01',
    label: 'Exterior',
    title: 'Kanpur Road Arrival',
    description:
      'Plot No. 16, Kanpur Road, Sector B, Bargawan, LDA Colony—adjacent to Phoenix United Mall in Alambagh.',
    image: HOTEL_IMAGES.exteriorFacade,
    position: [-5.6, 2.1, -3.2],
    rotationY: 0.55,
    cameraOffset: [-2.6, 2.15, 0.3],
  },
  {
    id: 'lobby',
    index: '02',
    label: 'Reception',
    title: 'The Grand Reception',
    description:
      'Front desk welcome beneath sculpted timber ceiling waves and a multi-ring chandelier.',
    image: HOTEL_IMAGES.grandLobby,
    position: [-2.9, 2.1, -5.6],
    rotationY: 0.22,
    cameraOffset: [-1.4, 2.1, -1.6],
  },
  {
    id: 'rooms',
    index: '03',
    label: 'Rooms',
    title: 'Business Class & Suites',
    description:
      'Air-conditioned Business Class Rooms and Suites with Wi-Fi, Smart TV, and 24-hour room service.',
    image: HOTEL_IMAGES.roomExecutive,
    position: [0, 2.1, -6.4],
    rotationY: 0,
    cameraOffset: [0, 2.1, -2.3],
  },
  {
    id: 'banquet',
    index: '04',
    label: 'Banquet',
    title: 'Indoor Banquet Hall',
    description:
      'Air-conditioned venue for weddings, engagements, receptions, milestone parties, and corporate meetings.',
    image: HOTEL_IMAGES.banquetCelebration,
    position: [2.9, 2.1, -5.6],
    rotationY: -0.22,
    cameraOffset: [1.4, 2.1, -1.6],
  },
  {
    id: 'rooftop',
    index: '05',
    label: 'Humming Hour',
    title: 'Humming Hour Rooftop Café',
    description:
      'Open-air pergola seating and lounge booths perched atop Hotel Emperio Grand in Lucknow.',
    image: HOTEL_IMAGES.rooftopHummingHour,
    position: [5.6, 2.1, -3.2],
    rotationY: -0.55,
    cameraOffset: [2.6, 2.15, 0.3],
  },
];

export const HOSPITALITY_PILLARS: HospitalityPillar[] = [
  {
    index: '01',
    title: '24-Hour Front Desk & Room Service',
    detail:
      'Consistent arrival support with standard 12:00 PM check-in, 11:00 AM check-out, and round-the-clock room service for resident guests.',
    note: 'Check-In 12:00 PM · Check-Out 11:00 AM',
  },
  {
    index: '02',
    title: 'In-House Banquet & Restaurant Catering',
    detail:
      'Coordinated vegetarian and non-vegetarian menus across wedding feasts, corporate conferences, The Garnet Buffet, and daily guest dining.',
    note: 'The Garnet Buffet · Event Catering · Humming Hour Rooftop Café',
  },
  {
    index: '03',
    title: 'Accessible Kanpur Road Address',
    detail:
      'Positioned at Plot No. 16, Sector B, Bargawan, LDA Colony—directly adjacent to Phoenix United Mall with straightforward travel access across Lucknow.',
    note: 'Plot No. 16, Kanpur Road, Lucknow 226005',
  },
  {
    index: '04',
    title: 'On-Site Celebrations & Styling Convenience',
    detail:
      'Pair guest accommodation, indoor banquet hall celebrations, and on-site Emperio Makeup Studio appointments under one Lucknow address.',
    note: 'Rooms · Banquet Hall · Makeup Studio · Rooftop Café',
  },
];

// Admin checklist documenting claims requiring confirmation from Hotel Emperio Grand management
export const MANAGEMENT_VERIFICATION_ITEMS = [
  'Exact seating & floating guest capacities and square-footage dimensions for the Banquet Hall(s) (conflicting figures appear across public listings).',
  'Room count, verified square-footage sizes, exact bed configurations, and maximum occupancy for Business Class Rooms vs Suites.',
  'Current room tariff range and package inclusions (e.g., whether breakfast or kitchenette appliances are included in specific categories).',
  'Active validity of The Garnet Buffet pricing (whether ₹399 per person and 40+ dish count remain current) and daily buffet session timings.',
  'Confirmed daily operating hours, active menu, and beverage options for Humming Hour Rooftop Café.',
  'Official confirmation on whether optional amenities (laundry, airport shuttle, valet parking, makeup studio service list & pricing) should be listed publicly.',
] as const;
