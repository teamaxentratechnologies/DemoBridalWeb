export const STUDIO_IMAGES = {
  heroBridal: '/src/assets/images/hero_bridal_editorial_1798480466809.jpg',
  artistPortrait: '/src/assets/images/artist_portrait_1798480466720.jpg',
  traditionalBridal: '/src/assets/images/traditional_bridal_look_1798480464870.jpg',
  modernEditorial: '/src/assets/images/modern_editorial_glam_1798480467132.jpg',
  beforeNatural: '/src/assets/images/bridal_before_natural_1798480467932.jpg',
  afterGlam: '/src/assets/images/bridal_after_glam_1798480468052.jpg',
} as const;

export const STUDIO_CONTACT = {
  brandName: 'Aurelia Atelier',
  artistName: 'Ananya Deshmukh',
  title: 'Founder & Lead Bridal Makeup Artist',
  whatsappNumber: '919820411890',
  displayPhone: '+91 98204 11890',
  email: 'concierge@aureliaatelier.studio',
  instagramHandle: '@aurelia.atelier',
  instagramUrl: 'https://instagram.com',
  pinterestUrl: 'https://pinterest.com',
  youtubeUrl: 'https://youtube.com',
  studios: [
    {
      id: 'mumbai',
      city: 'Mumbai Flagship',
      address: '42 Pali Hill Promenade, Bandra West, Mumbai 400050',
      hours: 'Tuesday – Sunday · 10:00 AM – 7:30 PM (By Appointment)',
      coordinates: '19.0607° N, 72.8286° E',
      mapsUrl: 'https://maps.google.com/?q=Pali+Hill+Bandra+West+Mumbai',
    },
    {
      id: 'dubai',
      city: 'Dubai Seasonal Suite',
      address: 'Al Wasl Road, Villa 18, Jumeirah 2, Dubai, UAE',
      hours: 'Select Bridal Weeks · Private Bookings Only',
      coordinates: '25.1972° N, 55.2504° E',
      mapsUrl: 'https://maps.google.com/?q=Jumeirah+2+Dubai',
    },
  ],
} as const;

export const STUDIO_STATS = [
  { value: 11, suffix: '+', label: 'Years of Artistry', detail: 'International bridal & editorial practice' },
  { value: 680, suffix: '+', label: 'Brides Styled', detail: 'Across Mumbai, Udaipur, Dubai & Europe' },
  { value: 1450, suffix: '+', label: 'Completed Makeovers', detail: 'Weddings, receptions & runway campaigns' },
  { value: 14, suffix: '', label: 'Global Destinations', detail: 'Palace, coastal & vineyard ceremonies' },
] as const;

export interface ServiceItem {
  id: string;
  index: string;
  name: string;
  category: string;
  duration: string;
  investment: string;
  description: string;
  highlights: string[];
  image: string;
  imageClass?: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'bridal-makeup',
    index: '01',
    name: 'Bridal Makeup',
    category: 'Signature Couture',
    duration: '3 Hours',
    investment: 'Custom Proposal',
    description:
      'Our flagship bridal service combining luxury skin preparation, weightless micro-concealing, and harmonious tonal sculpting tailored to your attire, jewelry, and wedding lighting.',
    highlights: ['Bespoke skin barrier prep', 'Individual lash architecture', 'Touch-up kit included'],
    image: STUDIO_IMAGES.traditionalBridal,
    imageClass: 'object-top',
  },
  {
    id: 'hd-bridal-makeup',
    index: '02',
    name: 'HD Bridal Makeup',
    category: 'Camera Precision',
    duration: '3 Hours',
    investment: 'Custom Proposal',
    description:
      'Ultra-refined light-diffusing formulations engineered to look skin-like in person and impeccably luminous under 4K cinema lenses and high-flash editorial photography.',
    highlights: ['4K lens-ready micro-finish', 'Breathable 16-hour wear', 'Soft velvet dimension'],
    image: STUDIO_IMAGES.afterGlam,
    imageClass: 'object-top',
  },
  {
    id: 'airbrush-makeup',
    index: '03',
    name: 'Airbrush Makeup',
    category: 'Silicone-Mist Finish',
    duration: '2.5 Hours',
    investment: 'Custom Proposal',
    description:
      'Micro-atomized waterproof pigment diffused in gossamer layers for outdoor ceremonies, humid coastal destinations, and brides seeking effortless second-skin perfection.',
    highlights: ['Humidity & tear resistant', 'Zero-transfer longevity', 'Seamless porcelain glow'],
    image: STUDIO_IMAGES.modernEditorial,
    imageClass: 'object-center',
  },
  {
    id: 'engagement-makeup',
    index: '04',
    name: 'Engagement Makeup',
    category: 'Romantic Glow',
    duration: '2 Hours',
    investment: 'By Enquiry',
    description:
      'Soft-focus luminosity paired with champagne-rose accents, brushed brows, and delicate blush placement designed to celebrate your ring ceremony with understated romance.',
    highlights: ['Daylight-calibrated tones', 'Custom lip blend', 'Soft radiant sculpting'],
    image: STUDIO_IMAGES.heroBridal,
    imageClass: 'object-[78%_20%]',
  },
  {
    id: 'reception-makeup',
    index: '05',
    name: 'Reception Makeup',
    category: 'Evening Glamour',
    duration: '2.5 Hours',
    investment: 'By Enquiry',
    description:
      'Architectural warmth, smoldering espresso-and-gold eyes, and luminous glass highlights crafted to shimmer effortlessly beneath chandelier and candlelight ballrooms.',
    highlights: ['Candlelight shimmer balance', 'Long-wear satin lip', 'Sculpted cheekbone finish'],
    image: STUDIO_IMAGES.modernEditorial,
    imageClass: 'object-[50%_28%] brightness-[0.94] contrast-[1.06]',
  },
  {
    id: 'party-makeup',
    index: '06',
    name: 'Party Makeup',
    category: 'Guest & Family',
    duration: '90 Minutes',
    investment: 'By Enquiry',
    description:
      'Elevated, fresh-faced occasion glamour for mothers of the bride, sisters, bridesmaids, and black-tie gala guests seeking timeless elegance without heaviness.',
    highlights: ['Fresh luminous base', 'Coordinated event styling', 'Fast team turnaround'],
    image: STUDIO_IMAGES.afterGlam,
    imageClass: 'object-[50%_25%] saturate-[0.9]',
  },
  {
    id: 'editorial-makeup',
    index: '07',
    name: 'Fashion & Editorial Makeup',
    category: 'Campaign & Couture',
    duration: 'Half / Full Day',
    investment: 'Day Rate',
    description:
      'Conceptual beauty direction for luxury bridal lookbooks, magazine covers, designer campaigns, and celebrity red-carpet appearances worldwide.',
    highlights: ['Moodboard collaboration', 'On-set look changes', 'International shoot kits'],
    image: STUDIO_IMAGES.modernEditorial,
    imageClass: 'object-center grayscale contrast-[1.08]',
  },
  {
    id: 'pre-wedding-makeup',
    index: '08',
    name: 'Pre-Wedding Makeup',
    category: 'Sangeet · Mehendi · Shoots',
    duration: '2 Hours',
    investment: 'By Enquiry',
    description:
      'Sun-kissed dewy artistry built for golden-hour pre-wedding portraits, sunlit courtyard Mehendis, and high-energy cocktail or Sangeet celebrations.',
    highlights: ['Outdoor sun-test finish', 'Multiple look transitions', 'Sweat-proof setting veil'],
    image: STUDIO_IMAGES.heroBridal,
    imageClass: 'object-[72%_18%] saturate-[1.05]',
  },
  {
    id: 'hairstyling',
    index: '09',
    name: 'Hairstyling',
    category: 'Editorial Hair Design',
    duration: '60–90 Minutes',
    investment: 'By Enquiry',
    description:
      'From sleek Parisian chignons and sculpted Hollywood waves to intricate floral bridal buns engineered to stay weightless and secure through every dance and veil change.',
    highlights: ['Fresh floral integration', 'Seamless extensions blend', 'Humidity-locked hold'],
    image: STUDIO_IMAGES.traditionalBridal,
    imageClass: 'object-[50%_15%] scale-[1.05]',
  },
  {
    id: 'draping-styling',
    index: '10',
    name: 'Draping & Complete Bridal Styling',
    category: 'Finishing Atelier',
    duration: '45–60 Minutes',
    investment: 'By Enquiry',
    description:
      'Precision saree, lehenga dupatta, and couture veil draping paired with heirloom jewelry placement, ensuring balanced proportions and effortless movement.',
    highlights: ['Couture pleat precision', 'Secure veil & jewelry pinwork', 'Final portrait silhouette check'],
    image: STUDIO_IMAGES.artistPortrait,
    imageClass: 'object-[50%_22%]',
  },
];

export type PortfolioCategory =
  | 'All'
  | 'Traditional'
  | 'Modern'
  | 'Reception'
  | 'Engagement'
  | 'Party'
  | 'Editorial';

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Traditional',
  'Modern',
  'Reception',
  'Engagement',
  'Party',
  'Editorial',
];

export interface PortfolioItem {
  id: string;
  title: string;
  client: string;
  category: Exclude<PortfolioCategory, 'All'>;
  location: string;
  year: string;
  aspect: 'tall' | 'portrait' | 'square' | 'wide';
  image: string;
  imageClass?: string;
  finish: string;
  description: string;
  palette: string[];
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'p1',
    title: 'Ivory Temple Gold',
    client: 'Meera Kapoor',
    category: 'Traditional',
    location: 'Taj Lake Palace, Udaipur',
    year: '2026',
    aspect: 'tall',
    image: STUDIO_IMAGES.traditionalBridal,
    imageClass: 'object-top',
    finish: 'Satin Velvet HD',
    description:
      'Antique gold lid wash, whisper-soft espresso wing liner, and muted rosewood lips complementing heirloom temple gold jewelry and a sheer champagne organza veil.',
    palette: ['Antique Gold', 'Espresso Silk', 'Dusty Rosewood'],
  },
  {
    id: 'p2',
    title: 'Glass Skin Chignon',
    client: 'Rhea Varma',
    category: 'Editorial',
    location: 'Paris Couture Lookbook',
    year: '2026',
    aspect: 'portrait',
    image: STUDIO_IMAGES.modernEditorial,
    imageClass: 'object-center',
    finish: 'Luminous Dewy Skin',
    description:
      'Sculpted bone structure bathed in diffused champagne strobe shimmer, feathered editorial brows, and a cashmere-nude glossed lip.',
    palette: ['Champagne Frost', 'Warm Taupe', 'Cashmere Nude'],
  },
  {
    id: 'p3',
    title: 'Golden Hour Silk',
    client: 'Sophia Laurent',
    category: 'Engagement',
    location: 'Villa Balbiano, Lake Como',
    year: '2026',
    aspect: 'wide',
    image: STUDIO_IMAGES.heroBridal,
    imageClass: 'object-[78%_20%]',
    finish: 'Second-Skin Airbrush',
    description:
      'Weightless airbrush veil tuned for late-afternoon Mediterranean light, luminous apricot-nude blush, and softly pinned romantic waves.',
    palette: ['Warm Apricot', 'Ivory Pearl', 'Sienna Bronze'],
  },
  {
    id: 'p4',
    title: 'Soft Hollywood Waves',
    client: 'Anjali Menon',
    category: 'Modern',
    location: 'Four Seasons, Mumbai',
    year: '2025',
    aspect: 'tall',
    image: STUDIO_IMAGES.afterGlam,
    imageClass: 'object-top',
    finish: 'HD Velvet Luminous',
    description:
      'Flawless color-corrected complexion without masking natural texture, framed by champagne-smokey eyes, natural wispy lashes, and loose sculpted waves.',
    palette: ['Rose Quartz', 'Toasted Almond', 'Soft Ivory'],
  },
  {
    id: 'p5',
    title: 'Monochrome Atelier Study',
    client: 'Campaign Issue IX',
    category: 'Editorial',
    location: 'Mumbai Studio',
    year: '2025',
    aspect: 'square',
    image: STUDIO_IMAGES.modernEditorial,
    imageClass: 'object-center grayscale contrast-[1.12]',
    finish: 'Sculptural Light & Shadow',
    description:
      'Editorial contour study designed solely around texture contrast — satin cheekbones, luminous brow ridges, and feathered natural lashes.',
    palette: ['Onyx Charcoal', 'Silver Pearl', 'Velvet Mist'],
  },
  {
    id: 'p6',
    title: 'Candlelight Reception',
    client: 'Nandini Singhania',
    category: 'Reception',
    location: 'Burj Al Arab, Dubai',
    year: '2025',
    aspect: 'portrait',
    image: STUDIO_IMAGES.traditionalBridal,
    imageClass: 'object-[50%_22%] brightness-[0.95] contrast-[1.05] saturate-[0.88]',
    finish: 'Ballroom Glow Airbrush',
    description:
      'Richly diffused golden-bronze eye depth calibrated for warm chandelier lighting, paired with velvety terracotta-rose lips.',
    palette: ['Burnished Bronze', 'Warm Sand', 'Muted Mauve'],
  },
  {
    id: 'p7',
    title: 'Champagne Soirée',
    client: 'Tara Deshpande',
    category: 'Party',
    location: 'The Oberoi, New Delhi',
    year: '2025',
    aspect: 'square',
    image: STUDIO_IMAGES.afterGlam,
    imageClass: 'object-[50%_22%] brightness-[1.02] saturate-[0.92]',
    finish: 'Effortless Satin',
    description:
      'Elevated cocktail glamour featuring soft brown kohl smudging, lifted cheekbones, and effortless nude-pink hydration.',
    palette: ['Soft Petal', 'Cocoa Kohl', 'Nude Balm'],
  },
  {
    id: 'p8',
    title: 'Silk Veil Minimalism',
    client: 'Elena Rossi',
    category: 'Modern',
    location: 'Amalfi Coast, Italy',
    year: '2025',
    aspect: 'wide',
    image: STUDIO_IMAGES.heroBridal,
    imageClass: 'object-[75%_16%] brightness-[1.03] saturate-[0.92]',
    finish: 'Translucent Glow',
    description:
      'Modern minimalist bride look celebrating freckles and skin breathability, accented with delicate champagne lid luster.',
    palette: ['Sandstone', 'Sheer Champagne', 'Blush Veil'],
  },
];

export interface SignatureLook {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  finish: string;
  idealFor: string;
  image: string;
  imageClass?: string;
  swatches: { name: string; hex: string }[];
}

export const SIGNATURE_LOOKS: SignatureLook[] = [
  {
    id: 'royal-ivory',
    number: 'Look 01',
    title: 'The Heritage Ivory Bride',
    subtitle: 'Traditional ceremonies · Temple gold · Sheer organza veils',
    description:
      'Crafted to honor heirloom craftsmanship while keeping the complexion effortlessly luminous. Soft espresso smoke adds timeless depth without overpowering expressive eyes, anchored by antique-gold highlights and a plush dusty-rose lip.',
    finish: 'Satin Velvet HD with soft micro-luminosity',
    idealFor: 'Daytime pheras, palace weddings, and ivory-gold bridal ensembles',
    image: STUDIO_IMAGES.traditionalBridal,
    imageClass: 'object-top',
    swatches: [
      { name: 'Champagne Gold', hex: '#D4B483' },
      { name: 'Dusty Rose', hex: '#B98C88' },
      { name: 'Warm Espresso', hex: '#4A362C' },
      { name: 'Ivory Pearl', hex: '#F3EDE3' },
    ],
  },
  {
    id: 'luminous-editorial',
    number: 'Look 02',
    title: 'The Sculpted Glass-Skin Bride',
    subtitle: 'Modern minimalism · Couture receptions · Editorial portraits',
    description:
      'Our most requested international look. Inspired by Parisian runway beauty, skin is prepped for forty minutes with cryo-soothing hydration so foundation disappears into the dermis, letting light bounce naturally from cheekbones, lids, and brow arches.',
    finish: 'High-clarity translucent dewy airbrush',
    idealFor: 'Modern white gowns, sleek chignons, and evening black-tie receptions',
    image: STUDIO_IMAGES.modernEditorial,
    imageClass: 'object-center',
    swatches: [
      { name: 'Liquid Pearl', hex: '#EDE2D3' },
      { name: 'Cashmere Nude', hex: '#C69D88' },
      { name: 'Raw Taupe', hex: '#8F7B6C' },
      { name: 'Silk Bronze', hex: '#A57B5B' },
    ],
  },
  {
    id: 'velvet-romance',
    number: 'Look 03',
    title: 'The Timeless Soft-Glam Bride',
    subtitle: 'Destination weddings · Soft waves · Golden hour vows',
    description:
      'An ultra-photogenic harmony of neutral champagne lids, fluttery individual lashes, and diffused rosy warmth. Designed specifically to feel weightless through twelve-hour celebrations and look timeless decades from now.',
    finish: 'Breathable soft-focus cream-to-powder veil',
    idealFor: 'Engagement soirées, vineyard weddings, and sunlit outdoor portraits',
    image: STUDIO_IMAGES.afterGlam,
    imageClass: 'object-top',
    swatches: [
      { name: 'Rose Nude', hex: '#C9968E' },
      { name: 'Almond Matte', hex: '#B58D70' },
      { name: 'Champagne Dust', hex: '#E3CAA8' },
      { name: 'Deep Umber', hex: '#3B2D26' },
    ],
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  venue: string;
  date: string;
  quote: string;
  service: string;
  image: string;
  imageClass?: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Meera Kapoor',
    role: 'Bride',
    venue: 'Taj Lake Palace, Udaipur',
    date: 'November 2026',
    service: 'Bridal & Reception Makeup',
    quote:
      'Ananya has an extraordinary gift for restraint. I walked out feeling unmistakably like myself — only quieter, calmer, and more radiant than I had ever imagined. From morning sunlight through the final midnight song, my skin never creased or felt heavy.',
    image: STUDIO_IMAGES.traditionalBridal,
    imageClass: 'object-top',
  },
  {
    id: 't2',
    name: 'Sophia Laurent',
    role: 'Bride',
    venue: 'Villa Balbiano, Lake Como',
    date: 'September 2026',
    service: 'Airbrush Bridal & Styling',
    quote:
      'Having worked with artists in Paris and Milan, I was genuinely moved by Aurelia Atelier’s calm precision. The skin prep felt like a luxury facial, and every photograph from our golden-hour ceremony looks like an editorial magazine spread.',
    image: STUDIO_IMAGES.heroBridal,
    imageClass: 'object-[78%_18%]',
  },
  {
    id: 't3',
    name: 'Anjali Menon',
    role: 'Bride',
    venue: 'Four Seasons Hotel, Mumbai',
    date: 'February 2026',
    service: 'HD Bridal Makeup & Hair',
    quote:
      'My biggest fear was looking overdone or masked under layers of product. Seeing my natural redness gently calmed while keeping real skin luminosity brought tears to my mother’s eyes. Our entire bridal morning felt serene and unrushed.',
    image: STUDIO_IMAGES.afterGlam,
    imageClass: 'object-top',
  },
  {
    id: 't4',
    name: 'Rhea Varma',
    role: 'Creative Director & Bride',
    venue: 'Jumeirah Bay, Dubai',
    date: 'January 2026',
    service: 'Editorial Reception Glam',
    quote:
      'Their understanding of lighting, undertone, and hair geometry is unmatched. Every veil pin, lip shade, and highlight placement was thoughtfully composed around my couture lehenga and diamond choker.',
    image: STUDIO_IMAGES.modernEditorial,
    imageClass: 'object-center',
  },
];

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: 'f1',
    category: 'Bookings',
    question: 'How do I reserve Aurelia Atelier for my wedding dates?',
    answer:
      'Submit your event date, venue, and desired services via our WhatsApp enquiry form below. Once availability is confirmed, we share a bespoke proposal covering styling timelines, senior team requirements, and studio policies. Dates are exclusively blocked upon receipt of the retainer agreement.',
  },
  {
    id: 'f2',
    category: 'Timeline',
    question: 'How far in advance should I book my bridal makeup?',
    answer:
      'We accept a curated number of brides each month to guarantee undivided attention. For peak wedding season (October to March) and international destination celebrations, we recommend booking 6 to 10 months in advance. Intimate ceremonies may be accommodated on shorter notice based on calendar openings.',
  },
  {
    id: 'f3',
    category: 'Trials',
    question: 'Are bridal makeup trials available before the wedding?',
    answer:
      'Yes. Private 2.5-hour bridal consultations and trials are conducted at our Mumbai flagship atelier. During your session, we analyze your skin barrier, test HD versus airbrush textures under daylight and warm flash, and map out eye, brow, and lip tones tailored to your outfit swatches.',
  },
  {
    id: 'f4',
    category: 'Travel',
    question: 'Do you travel globally for destination weddings?',
    answer:
      'We regularly travel across Udaipur, Jaipur, Goa, Dubai, Abu Dhabi, Lake Como, London, and Bali. Outstation quotes transparently detail artist fees, return business-class or flexible travel logistics, and hotel accommodation adjacent to the bridal suite.',
  },
  {
    id: 'f5',
    category: 'Packages',
    question: 'What is included in a complete bridal makeup package?',
    answer:
      'Every bridal booking includes luxury international skincare prep (featuring cryo-soothing hydration), customized HD or airbrush complexion work, artisanal false lashes, coordinated editorial hairstyling, couture draping and veil pinning, and a personalized mini touch-up kit for your celebration.',
  },
  {
    id: 'f6',
    category: 'Policies',
    question: 'What are your payment and cancellation policies?',
    answer:
      'A 40% non-refundable booking retainer secures your wedding date exclusively. The remaining 60% balance is due 14 days prior to the first event. In the rare event of a date change, retainers may be transferred once within 12 months subject to artist availability.',
  },
];

export const INSTAGRAM_POSTS = [
  {
    id: 'ig1',
    image: STUDIO_IMAGES.traditionalBridal,
    imageClass: 'object-top',
    caption: 'Quiet radiance in heirloom ivory and antique temple gold.',
    tag: 'Udaipur Bride',
  },
  {
    id: 'ig2',
    image: STUDIO_IMAGES.modernEditorial,
    imageClass: 'object-center',
    caption: 'Glass-skin alchemy sculpted solely with soft champagne light.',
    tag: 'Editorial Close-Up',
  },
  {
    id: 'ig3',
    image: STUDIO_IMAGES.artistPortrait,
    imageClass: 'object-top',
    caption: 'Inside the Bandra atelier — mornings begin with calm and fine sable.',
    tag: 'Behind the Chair',
  },
  {
    id: 'ig4',
    image: STUDIO_IMAGES.afterGlam,
    imageClass: 'object-top',
    caption: 'Soft-focus HD velvet and loose sculpted waves.',
    tag: 'Bridal Transformation',
  },
  {
    id: 'ig5',
    image: STUDIO_IMAGES.heroBridal,
    imageClass: 'object-[78%_18%]',
    caption: 'Mediterranean dusk vows in sheer ivory silk.',
    tag: 'Lake Como',
  },
  {
    id: 'ig6',
    image: STUDIO_IMAGES.modernEditorial,
    imageClass: 'object-center grayscale contrast-[1.1]',
    caption: 'When beauty reduces to shadow, texture, and stillness.',
    tag: 'Monochrome Study',
  },
];

export const EVENT_TYPES = [
  'Bridal Ceremony',
  'Wedding Reception',
  'Engagement / Ring Ceremony',
  'Pre-Wedding / Sangeet / Mehendi',
  'Destination Wedding (Multi-Event)',
  'Party / Black-Tie Gala',
  'Fashion / Editorial Shoot',
] as const;

export const LIGHTING_MODES = [
  {
    id: 'daylight',
    label: 'Natural Daylight',
    filter: 'brightness(1.02) contrast(1.0) saturate(1.0)',
    tint: 'bg-transparent',
    note: 'Neutral 5600K morning studio balance showing true skin clarity.',
  },
  {
    id: 'golden',
    label: 'Golden Hour',
    filter: 'brightness(1.04) contrast(1.03) saturate(1.08) sepia(0.1)',
    tint: 'bg-amber-200/12',
    note: 'Warm sunset radiance amplifying bronze and champagne highlights.',
  },
  {
    id: 'candlelight',
    label: 'Candlelight Ballroom',
    filter: 'brightness(0.92) contrast(1.1) saturate(1.05) sepia(0.16)',
    tint: 'bg-orange-900/14',
    note: 'Intimate evening warmth highlighting eye depth and satin lip sheen.',
  },
  {
    id: 'flash',
    label: 'Evening Flash',
    filter: 'brightness(1.06) contrast(1.08) saturate(0.96)',
    tint: 'bg-white/6',
    note: '4K & strobe flash test verifying zero flashback or heavy sheen.',
  },
] as const;
