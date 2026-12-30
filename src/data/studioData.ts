// Central configurable assets & business data for Aurelia Bridal Atelier.
// Update phone numbers, email, studio addresses, and social URLs here.

export const STUDIO_IMAGES = {
  // Newly generated authentic regional Indian bridal collection
  heroIndian: '/src/assets/images/hero_indian_bridal_1798484144212.jpg',
  maharashtrian: '/src/assets/images/maharashtrian_bride_1798484147851.jpg',
  northIndian: '/src/assets/images/north_indian_bride_1798484147399.jpg',
  southIndian: '/src/assets/images/traditional_bridal_look_1798480464870.jpg',
  gujarati: '/src/assets/images/gujarati_bride_1798484147910.jpg',
  punjabi: '/src/assets/images/punjabi_bride_1798484148525.jpg',
  bengali: '/src/assets/images/bengali_bride_1798484148862.jpg',
  // Supporting craft & transformation assets
  artistPortrait: '/src/assets/images/artist_portrait_1798480466720.jpg',
  receptionGlam: '/src/assets/images/modern_editorial_glam_1798480467132.jpg',
  beforeNatural: '/src/assets/images/bridal_before_natural_1798480467932.jpg',
  afterGlam: '/src/assets/images/bridal_after_glam_1798480468052.jpg',
} as const;

export const STUDIO_CONTACT = {
  brandName: 'Aurelia Bridal Atelier',
  shortBrand: 'Aurelia Bridal',
  artistName: 'Ananya Deshmukh',
  title: 'Founder & Senior Indian Bridal Makeup Artist',
  whatsappNumber: '919820411890',
  displayPhone: '+91 98204 11890',
  email: 'concierge@aureliabridal.in',
  instagramHandle: '@aureliabridal.in',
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
      id: 'pune',
      city: 'Pune Bridal Suite',
      address: 'Lane 7, Koregaon Park, Pune 411001',
      hours: 'Wednesdays & Select Bridal Weeks · Private Trials',
      coordinates: '18.5362° N, 73.8940° E',
      mapsUrl: 'https://maps.google.com/?q=Koregaon+Park+Pune',
    },
    {
      id: 'udaipur',
      city: 'Destination Desk',
      address: 'Udaipur · Jaipur · Goa · Delhi · Dubai · Worldwide',
      hours: 'Available for multi-day heritage & palace weddings',
      coordinates: '24.5854° N, 73.7125° E',
      mapsUrl: 'https://maps.google.com/?q=Lake+Pichola+Udaipur',
    },
  ],
} as const;

export const STUDIO_STATS = [
  {
    value: 12,
    suffix: '+',
    label: 'Years of Heritage Artistry',
    detail: 'Dedicated to Indian bridal & regional traditions',
  },
  {
    value: 750,
    suffix: '+',
    label: 'Indian Brides Styled',
    detail: 'Across Maharashtra, Rajasthan, Gujarat, Punjab & Bengal',
  },
  {
    value: 6,
    suffix: '',
    label: 'Regional Traditions Mastered',
    detail: 'Authentic draping, jewellery & undertone expertise',
  },
  {
    value: 18,
    suffix: '',
    label: 'Destination Wedding Cities',
    detail: 'Udaipur, Jaipur, Goa, Chennai, Kolkata & Dubai',
  },
] as const;

export interface RegionalBridalCategory {
  id: string;
  index: string;
  region: string;
  name: string;
  shortLabel: string;
  tagline: string;
  description: string;
  image: string;
  imageClass?: string;
  outfitNotes: string;
  jewelleryNotes: string;
  makeupFinish: string;
  highlights: string[];
  swatches: { name: string; hex: string }[];
}

export const REGIONAL_BRIDAL_CATEGORIES: RegionalBridalCategory[] = [
  {
    id: 'maharashtrian',
    index: '01',
    region: 'Maharashtra',
    name: 'Maharashtrian Bridal Makeup',
    shortLabel: 'Maharashtrian',
    tagline: 'Nauvari & Paithani silk · Mundavalya · Chandrakor bindi · Pearl Nath',
    description:
      'Rooted in Maratha royal poise, our Maharashtrian bridal aesthetic celebrates luminous warm skin paired with delicate pearl Mundavalya draping, an exact crescent chandrakor bindi, traditional pearl Nath placement, and fresh mogra gajra woven around classic ambada buns.',
    image: STUDIO_IMAGES.maharashtrian,
    imageClass: 'object-top',
    outfitNotes: 'Traditional emerald, maroon & antique-gold Nauvari and Paithani silk sarees',
    jewelleryNotes: 'Mundavalya, Brahmani/Peshwai Nath, Kolhapuri Saaj, Thushi & green chooda',
    makeupFinish: 'Fresh dewy satin skin crafted for early-morning muhurat sunlight',
    highlights: [
      'Authentic Nauvari & Paithani pleat draping',
      'Hand-drawn crescent chandrakor bindi',
      'Classic ambada bun with layered mogra gajra',
    ],
    swatches: [
      { name: 'Paithani Emerald', hex: '#1E5338' },
      { name: 'Antique Gold', hex: '#C8A464' },
      { name: 'Rosewood', hex: '#9D615B' },
      { name: 'Kumkum Maroon', hex: '#631D28' },
    ],
  },
  {
    id: 'north-indian',
    index: '02',
    region: 'North India',
    name: 'North Indian Bridal Makeup',
    shortLabel: 'North Indian',
    tagline: 'Crimson & pastel lehengas · Kundan & Polki heirloom sets · Regal veils',
    description:
      'Balanced for grand palace pheras and double-dupatta lehenga silhouettes. We harmonize luminous wheatish and golden skin undertones with soft-smokey bronze eyes, balanced Kundan and Polki framing, and velvety muted rose or royal crimson lips.',
    image: STUDIO_IMAGES.northIndian,
    imageClass: 'object-top',
    outfitNotes: 'Deep maroon velvet, heritage crimson zardozi & pastel blush bridal lehengas',
    jewelleryNotes: 'Polki & Kundan chokers, chandbalis, statement maang tikka & bridal nath',
    makeupFinish: 'Velvet-luminous HD & humidity-resistant airbrush for 16-hour pheras',
    highlights: [
      'Double-dupatta veil & maang tikka balancing',
      'Custom bronze-kohl sculpted eye depth',
      'Tear-proof & camera-flash calibrated base',
    ],
    swatches: [
      { name: 'Royal Maroon', hex: '#591620' },
      { name: 'Zardozi Gold', hex: '#C9A15C' },
      { name: 'Warm Bronze', hex: '#8B5E42' },
      { name: 'Muted Rose', hex: '#A85F61' },
    ],
  },
  {
    id: 'south-indian',
    index: '03',
    region: 'South India',
    name: 'South Indian Bridal Makeup',
    shortLabel: 'South Indian',
    tagline: 'Kanjeevaram silk · Antique temple jewellery · Classical gajra styling',
    description:
      'Designed around the rich sheen of pure Kanjeevaram weaves and sacred temple gold. Expect breathable, sweat-proof second-skin radiance engineered for coastal humidity, crisp expressive eye lining, soft rose-mauve lips, and intricate jasmine-laden braids or buns.',
    image: STUDIO_IMAGES.southIndian,
    imageClass: 'object-top',
    outfitNotes: 'Handloom Kanjeevaram, Kasavu ivory-gold & pattu bridal sarees',
    jewelleryNotes: 'Antique matte gold Lakshmi haram, jhumkas, vanki & netti chutti',
    makeupFinish: 'Sweat-proof soft satin complexion tuned for warm temple lighting',
    highlights: [
      'Precision Kanjeevaram saree box-pleat draping',
      'Expressive kohl & antique-gold lid illumination',
      'Traditional flower jadai & dense mogra styling',
    ],
    swatches: [
      { name: 'Ivory Kanjeevaram', hex: '#EDE2CE' },
      { name: 'Temple Gold', hex: '#C39A4E' },
      { name: 'Dusty Rose', hex: '#A97875' },
      { name: 'Deep Espresso', hex: '#3A2820' },
    ],
  },
  {
    id: 'gujarati',
    index: '04',
    region: 'Gujarat',
    name: 'Gujarati Bridal Makeup',
    shortLabel: 'Gujarati',
    tagline: 'Panetar & Gharchola drapes · Seedha pallu · Pearl & Kundan artistry',
    description:
      'Honoring the luminous warmth of ivory-and-crimson Panetar and Gharchola heirloom weaves. We pair soft glowing undertones with delicate champagne eye sheen, refined terracotta-rose lips, and secure Gujarati seedha pallu pleating that moves gracefully through every ritual.',
    image: STUDIO_IMAGES.gujarati,
    imageClass: 'object-top',
    outfitNotes: 'Ivory, crimson & gold Panetar silk and bandhani Gharchola sarees',
    jewelleryNotes: 'Layered Kundan-pearl haar, matha patti, hathphool & classic red-gold bindi',
    makeupFinish: 'Radiant soft-focus cream-to-powder finish built for warm festivities',
    highlights: [
      'Traditional Gujarati seedha pallu precision',
      'Warm daylight-balanced undertone blending',
      'Lightweight floral chignon & pearl pinning',
    ],
    swatches: [
      { name: 'Panetar Ivory', hex: '#F2E8D8' },
      { name: 'Sindoor Red', hex: '#8E2326' },
      { name: 'Terracotta Rose', hex: '#BA7E6E' },
      { name: 'Antique Pearl', hex: '#E1D2B8' },
    ],
  },
  {
    id: 'punjabi',
    index: '05',
    region: 'Punjab',
    name: 'Punjabi Bridal Makeup',
    shortLabel: 'Punjabi',
    tagline: 'Couture lehengas · Crimson Chooda & gold Kalire · Romantic chandelier glow',
    description:
      'Radiant, joyful glamour tailored for Anand Karaj mornings and opulent evening receptions. Whether dressed in pastel rose or regal wine velvet, we sculpt lifted cheekbones, luminous bronze eyes, and soft hydrated lips that complement glistening Chooda and gold Kalire.',
    image: STUDIO_IMAGES.punjabi,
    imageClass: 'object-top',
    outfitNotes: 'Blush-maroon zardozi, pastel champagne & royal crimson Punjabi lehengas',
    jewelleryNotes: 'Traditional red-ivory Chooda, gold Kalire, layered Polki & statement tikka',
    makeupFinish: 'Glowing glass-satin HD complexion with long-wear evening radiance',
    highlights: [
      'Balanced glamour for blush & maroon palettes',
      'Head-veil pin security for Anand Karaj & pheras',
      'Chandelier-proof champagne highlighter placement',
    ],
    swatches: [
      { name: 'Blush Mauve', hex: '#C79B9A' },
      { name: 'Chooda Crimson', hex: '#7A1C24' },
      { name: 'Champagne Dust', hex: '#DFC38D' },
      { name: 'Emerald Accent', hex: '#285441' },
    ],
  },
  {
    id: 'bengali',
    index: '06',
    region: 'Bengal',
    name: 'Bengali Bridal Makeup',
    shortLabel: 'Bengali',
    tagline: 'Red-ivory Banarasi · Shola Mukut · Hand-painted chandana kolka & alta',
    description:
      'Poetic artistry rooted in Kolkata heritage. Our Bengali bridal signature elevates iconic kohl-rimmed almond eyes, hand-painted white and red chandana kolka motifs, secure Shola Mukut crowning, luminous golden skin, and delicate alta detailing along fingertips.',
    image: STUDIO_IMAGES.bengali,
    imageClass: 'object-top',
    outfitNotes: 'Handwoven red-and-gold Banarasi silk and ivory-bordered Baluchari sarees',
    jewelleryNotes: 'Carved white Shola Mukut, gold sitahar, shakha-pola bangles & delicate nath',
    makeupFinish: 'Golden-ivory satin base with expressive smudge-proof classic kohl',
    highlights: [
      'Custom fine-brush chandana kolka forehead art',
      'Invisible grip securing for Shola Mukut & veil',
      'Rich kohl-defined almond eye symmetry',
    ],
    swatches: [
      { name: 'Banarasi Crimson', hex: '#9A1F24' },
      { name: 'Shola Ivory', hex: '#F7F2E7' },
      { name: 'Alta Vermilion', hex: '#B82D2A' },
      { name: 'Heritage Gold', hex: '#D1A64E' },
    ],
  },
];

export interface WeddingFunctionItem {
  id: string;
  label: string;
  timeOfDay: string;
  headline: string;
  description: string;
  outfitDirection: string;
  jewelleryDirection: string;
  makeupDirection: string;
  duration: string;
  image: string;
  imageClass?: string;
}

export const WEDDING_FUNCTIONS: WeddingFunctionItem[] = [
  {
    id: 'engagement',
    label: 'Engagement',
    timeOfDay: 'Evening · Cocktail Hour',
    headline: 'Soft-Focus Romance for the Ring Ceremony',
    description:
      'Refined champagne-rose shimmer, lifted brows, and velvet nude lips that feel effortlessly modern while harmonizing with pastel gowns, Indo-western drapes, and diamond solitaires.',
    outfitDirection: 'Pastel lehengas, ivory tissue sarees & crystal-draped gowns',
    jewelleryDirection: 'Polki, uncut diamond chokers & delicate drop earrings',
    makeupDirection: 'Translucent luminous HD base with soft rose-champagne lids',
    duration: '2 Hours',
    image: STUDIO_IMAGES.receptionGlam,
    imageClass: 'object-center',
  },
  {
    id: 'haldi',
    label: 'Haldi',
    timeOfDay: 'Morning · Open Courtyard',
    headline: 'Sun-Kissed Dewy Freshness',
    description:
      'Breathable, water-resistant skin prep designed to glow through turmeric blessings, marigold showers, and bright morning sun without ever turning patchy or heavy.',
    outfitDirection: 'Marigold yellow, ivory cotton-silk & mirror-work shararas',
    jewelleryDirection: 'Fresh floral gajra, seashell tassels & pearl studs',
    makeupDirection: 'Ultra-light waterproof tint, cream blush & sheer lip balm',
    duration: '75 Minutes',
    image: STUDIO_IMAGES.gujarati,
    imageClass: 'object-[50%_18%] brightness-[1.04] saturate-[1.06]',
  },
  {
    id: 'mehendi',
    label: 'Mehendi',
    timeOfDay: 'Afternoon · Garden Soirée',
    headline: 'Playful Botanical Warmth & Fresh Glow',
    description:
      'Luminous warm peach undertones, feathery natural brows, and fluttery individual lashes calibrated for vibrant courtyard photography, dancing, and hours of henna artistry.',
    outfitDirection: 'Emerald, sage, lime organza & colorful bandhani silhouettes',
    jewelleryDirection: 'Floral haathphool, pastel jhumkas & antique gold bangles',
    makeupDirection: 'Airy dewy skin, warm apricot cheeks & long-wear satin stain',
    duration: '90 Minutes',
    image: STUDIO_IMAGES.maharashtrian,
    imageClass: 'object-[50%_16%] brightness-[1.02]',
  },
  {
    id: 'sangeet',
    label: 'Sangeet',
    timeOfDay: 'Night · Dance Floor & Stage',
    headline: 'High-Impact Shimmer & Stage Precision',
    description:
      'Sweat-locked, sculpted evening glamour engineered for spotlight stages and nonstop dancing — combining softly smoked bronze eyes, crisp lashes, and sculpted cheekbone light.',
    outfitDirection: 'Mirror-work lehengas, wine velvet & metallic cocktail drapes',
    jewelleryDirection: 'Statement diamond drops, cuffs & sleek sleeked-back hair',
    makeupDirection: 'Transfer-proof airbrush glow with bronze-champagne shimmer',
    duration: '2 Hours',
    image: STUDIO_IMAGES.punjabi,
    imageClass: 'object-[50%_20%] contrast-[1.04]',
  },
  {
    id: 'wedding',
    label: 'Wedding Ceremony',
    timeOfDay: 'Muhurat · Pheras',
    headline: 'Timeless Regional Bridal Perfection',
    description:
      'Your centerpiece ceremony look — honoring every regional ornament, veil pin, bindi, and heirloom saree weave while keeping your natural Indian skin luminous for sixteen uninterrupted hours.',
    outfitDirection: 'Nauvari, Kanjeevaram, Panetar, Banarasi & crimson velvet lehengas',
    jewelleryDirection: 'Heirloom temple gold, Polki, Kundan, Mundavalya or Shola Mukut',
    makeupDirection: 'Tear-proof HD / airbrush velvet complexion tailored to your tradition',
    duration: '3 Hours',
    image: STUDIO_IMAGES.heroIndian,
    imageClass: 'object-[72%_20%]',
  },
  {
    id: 'reception',
    label: 'Reception',
    timeOfDay: 'Night · Grand Ballroom',
    headline: 'Candlelight Elegance & Modern Couture',
    description:
      'A dramatic yet poised transition from ceremony tradition to regal evening couture — sleek Hollywood waves or Parisian chignons paired with deep espresso eyes and velvety rose-mauve lips.',
    outfitDirection: 'Champagne Banarasi, deep wine velvet & ivory sequin gowns',
    jewelleryDirection: 'Layered emerald-diamond necklaces & sculptural earrings',
    makeupDirection: 'Ballroom-calibrated luminous finish with zero strobe flashback',
    duration: '2.5 Hours',
    image: STUDIO_IMAGES.afterGlam,
    imageClass: 'object-top',
  },
];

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
    id: 'regional-bridal',
    index: '01',
    name: 'Signature Regional Bridal Makeup',
    category: 'Muhurat Couture',
    duration: '3 Hours',
    investment: 'Custom Proposal',
    description:
      'End-to-end styling for Maharashtrian, North Indian, South Indian, Gujarati, Punjabi, and Bengali brides — honoring authentic jewellery, regional drapes, bindis, and skin luminosity.',
    highlights: ['Undertone-calibrated Indian shades', 'Jewellery & veil balancing', 'Personal touch-up kit'],
    image: STUDIO_IMAGES.maharashtrian,
    imageClass: 'object-top',
  },
  {
    id: 'hd-bridal',
    index: '02',
    name: 'HD Bridal Makeup',
    category: '4K Camera Precision',
    duration: '3 Hours',
    investment: 'Custom Proposal',
    description:
      'Light-diffusing luxury cream formulations built to look like radiant real skin in person and completely seamless under 4K cinema lenses and candid wedding flash.',
    highlights: ['Zero flashback under flash', 'Breathable 16-hour wear', 'Skin-like velvet depth'],
    image: STUDIO_IMAGES.northIndian,
    imageClass: 'object-top',
  },
  {
    id: 'airbrush-bridal',
    index: '03',
    name: 'Waterproof Airbrush Makeup',
    category: 'Humidity & Tear Proof',
    duration: '2.5 Hours',
    investment: 'Custom Proposal',
    description:
      'Fine micro-atomized silicone-mist coverage ideal for coastal Goa, Chennai, and Udaipur summer weddings where sweat-proof longevity meets whisper-thin comfort.',
    highlights: ['Tear & humidity resistant', 'Zero-transfer longevity', 'Seamless matte-luminous glow'],
    image: STUDIO_IMAGES.southIndian,
    imageClass: 'object-top',
  },
  {
    id: 'pre-wedding',
    index: '04',
    name: 'Haldi, Mehendi & Sangeet Glam',
    category: 'Pre-Wedding Functions',
    duration: '75–120 Minutes',
    investment: 'By Enquiry',
    description:
      'Distinct curated looks for each wedding celebration so your photographs evolve seamlessly from sunlit Haldi freshness to high-energy Sangeet stage glamour.',
    highlights: ['Function-matched lighting test', 'Quick look transitions', 'Sweat-proof dance hold'],
    image: STUDIO_IMAGES.punjabi,
    imageClass: 'object-top',
  },
  {
    id: 'reception-glam',
    index: '05',
    name: 'Reception & Engagement Makeup',
    category: 'Evening Couture',
    duration: '2–2.5 Hours',
    investment: 'By Enquiry',
    description:
      'Elevated modern glamour featuring sleek sculpted waves, smoldering espresso eyes, and luminous glass highlights crafted for candlelit ballrooms and diamond jewellery.',
    highlights: ['Candlelight shimmer balance', 'Custom satin lip blend', 'Hollywood wave & chignon prep'],
    image: STUDIO_IMAGES.afterGlam,
    imageClass: 'object-top',
  },
  {
    id: 'hairstyling-gajra',
    index: '06',
    name: 'Bridal Hairstyling & Floral Gajra',
    category: 'Hair Architecture',
    duration: '60–90 Minutes',
    investment: 'By Enquiry',
    description:
      'Classic Maharashtrian ambada buns, dense South Indian jasmine jadai braids, sculpted Hollywood waves, and seamless hair extension blending engineered to stay weightless.',
    highlights: ['Fresh mogra & rose layering', 'Extension & tikka locking', 'Wind & humidity hold'],
    image: STUDIO_IMAGES.bengali,
    imageClass: 'object-top',
  },
  {
    id: 'draping-styling',
    index: '07',
    name: 'Nauvari, Kanjeevaram & Lehenga Draping',
    category: 'Heritage Finishing',
    duration: '45–60 Minutes',
    investment: 'By Enquiry',
    description:
      'Precision saree and double-dupatta draping across regional styles including Nauvari, Paithani, Gujarati seedha pallu, Kanjeevaram box pleats, and royal Banarasi silhouettes.',
    highlights: ['Invisible safety-pin craft', 'Shola Mukut & Mundavalya setup', 'Silhouette symmetry check'],
    image: STUDIO_IMAGES.gujarati,
    imageClass: 'object-top',
  },
  {
    id: 'family-bridesmaids',
    index: '08',
    name: 'Mothers, Sisters & Bridesmaids',
    category: 'Senior Team Styling',
    duration: '75–90 Minutes',
    investment: 'Group Rate',
    description:
      'Dedicated senior makeup artists and hairstylists trained in Aurelia Atelier’s soft-glam ethos so mothers, sisters, and close family feel radiant and timeless alongside the bride.',
    highlights: ['Age-graceful mature skin prep', 'Coordinated event timelines', 'Simultaneous multi-artist team'],
    image: STUDIO_IMAGES.receptionGlam,
    imageClass: 'object-center',
  },
];

export type PortfolioCategory =
  | 'All'
  | 'Maharashtrian'
  | 'North Indian'
  | 'South Indian'
  | 'Gujarati'
  | 'Punjabi'
  | 'Bengali'
  | 'Reception';

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Maharashtrian',
  'North Indian',
  'South Indian',
  'Gujarati',
  'Punjabi',
  'Bengali',
  'Reception',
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
    id: 'p-mh',
    title: 'Paithani & Pearl Mundavalya',
    client: 'Sayali Joshi',
    category: 'Maharashtrian',
    location: 'Laxmi Vilas Lawns, Pune',
    year: '2026',
    aspect: 'tall',
    image: STUDIO_IMAGES.maharashtrian,
    imageClass: 'object-top',
    finish: 'Luminous Muhurat Satin',
    description:
      'Emerald-gold Nauvari Paithani paired with pearl Mundavalya, crisp chandrakor bindi, classic pearl Nath, and dense fresh mogra gajra.',
    palette: ['Paithani Emerald', 'Pearl Ivory', 'Rosewood Satin'],
  },
  {
    id: 'p-ni',
    title: 'Royal Crimson Zardozi',
    client: 'Naina Malhotra',
    category: 'North Indian',
    location: 'Taj Lake Palace, Udaipur',
    year: '2026',
    aspect: 'portrait',
    image: STUDIO_IMAGES.northIndian,
    imageClass: 'object-top',
    finish: 'Velvet HD Bridal',
    description:
      'Deep maroon embroidered velvet lehenga framed by heirloom Kundan-emerald Polki sets, warm bronze smokey lids, and soft crimson-rose lips.',
    palette: ['Royal Maroon', 'Burnished Bronze', 'Kundan Gold'],
  },
  {
    id: 'p-si',
    title: 'Temple Gold Kanjeevaram',
    client: 'Kavya Subramanian',
    category: 'South Indian',
    location: 'ITC Grand Chola, Chennai',
    year: '2026',
    aspect: 'tall',
    image: STUDIO_IMAGES.southIndian,
    imageClass: 'object-top',
    finish: 'Humidity-Locked Satin',
    description:
      'Antique matte gold Lakshmi jewellery harmonized with sheer ivory-gold silk, expressive espresso liner, and breathable coastal-ready skin.',
    palette: ['Antique Gold', 'Ivory Silk', 'Muted Mauve'],
  },
  {
    id: 'p-pj',
    title: 'Blush Chooda & Kalire',
    client: 'Harleen Gill',
    category: 'Punjabi',
    location: 'Taj Chandigarh',
    year: '2026',
    aspect: 'portrait',
    image: STUDIO_IMAGES.punjabi,
    imageClass: 'object-top',
    finish: 'Glass-Satin Airbrush',
    description:
      'Soft rose-maroon couture lehenga complemented by classic crimson-ivory Chooda, cascading gold Kalire, and glowing Polki radiance.',
    palette: ['Blush Rose', 'Crimson Wine', 'Champagne Gold'],
  },
  {
    id: 'p-gj',
    title: 'Heritage Panetar Grace',
    client: 'Devanshi Shah',
    category: 'Gujarati',
    location: 'House of MG, Ahmedabad',
    year: '2026',
    aspect: 'portrait',
    image: STUDIO_IMAGES.gujarati,
    imageClass: 'object-top',
    finish: 'Soft-Focus Natural Glow',
    description:
      'Ivory and crimson Panetar Gharchola draped in authentic seedha pallu style, finished with Kundan-pearl layers and terracotta-rose lips.',
    palette: ['Panetar Ivory', 'Sindoor Red', 'Warm Terracotta'],
  },
  {
    id: 'p-bg',
    title: 'Shola Mukut & Alta',
    client: 'Sohini Chatterjee',
    category: 'Bengali',
    location: 'Rajbari Bawali, Kolkata',
    year: '2025',
    aspect: 'tall',
    image: STUDIO_IMAGES.bengali,
    imageClass: 'object-top',
    finish: 'Golden-Ivory Velvet',
    description:
      'Iconic crimson-and-gold Banarasi silk topped with an intricately carved white Shola Mukut, fine chandana kolka motifs, and classic kohl eyes.',
    palette: ['Banarasi Red', 'Shola White', 'Heritage Gold'],
  },
  {
    id: 'p-hero',
    title: 'Palace Twilight Bride',
    client: 'Meera Rathore',
    category: 'North Indian',
    location: 'Rambagh Palace, Jaipur',
    year: '2026',
    aspect: 'wide',
    image: STUDIO_IMAGES.heroIndian,
    imageClass: 'object-[74%_20%]',
    finish: 'Candlelight Airbrush Couture',
    description:
      'Deep wine velvet lehenga with antique gold zardozi, statement Polki choker, delicate pearl nath, and warm golden-hour radiance.',
    palette: ['Deep Wine', 'Champagne Zardozi', 'Warm Sand'],
  },
  {
    id: 'p-rec',
    title: 'Modern Reception Waves',
    client: 'Anjali Menon',
    category: 'Reception',
    location: 'Four Seasons, Mumbai',
    year: '2026',
    aspect: 'square',
    image: STUDIO_IMAGES.afterGlam,
    imageClass: 'object-top',
    finish: 'Evening HD Luminous',
    description:
      'Transitioning from ceremony to grand ballroom with sculpted Hollywood waves, luminous champagne lids, and velvety rose-nude lips.',
    palette: ['Champagne Pearl', 'Soft Rose', 'Espresso Smoke'],
  },
];

export interface BridalPackage {
  id: string;
  tier: string;
  name: string;
  idealFor: string;
  duration: string;
  pricingNote: string;
  featured?: boolean;
  includes: string[];
}

export const BRIDAL_PACKAGES: BridalPackage[] = [
  {
    id: 'essential-muhurat',
    tier: 'Tier 01',
    name: 'The Muhurat Signature',
    idealFor: 'Intimate single-ceremony Indian brides',
    duration: '1 Primary Event',
    pricingNote: 'Custom Proposal',
    includes: [
      'Luxury skin barrier & cryo-soothing hydration prep',
      'Signature HD or Airbrush Bridal Makeup by Ananya',
      'Regional hairstyling, fresh mogra gajra or extensions blend',
      'Authentic saree, Nauvari, Panetar or dupatta draping',
      'Jewellery setting, Mundavalya / Mukut / veil pinning',
      'Curated mini touch-up kit for the wedding mandap',
    ],
  },
  {
    id: 'royal-suite',
    tier: 'Tier 02 · Most Requested',
    name: 'The Royal Bridal Suite',
    idealFor: 'Ceremony + Reception or Sangeet celebrations',
    duration: '2–3 Wedding Functions',
    pricingNote: 'Bespoke Quote',
    featured: true,
    includes: [
      'Dedicated private bridal consultation & skin timeline guide',
      'In-studio bridal makeup trial at Mumbai or Pune atelier',
      'Distinct curated looks for Sangeet / Engagement, Pheras & Reception',
      'Full regional draping, chandrakor / kolka artistry & floral styling',
      'Dedicated on-site assistant for dupatta & veil changes',
      'Priority WhatsApp concierge through the wedding weekend',
    ],
  },
  {
    id: 'destination-trousseau',
    tier: 'Tier 03',
    name: 'The Destination Trousseau',
    idealFor: 'Multi-day heritage & palace weddings worldwide',
    duration: 'Full 3-Day Celebration',
    pricingNote: 'By Consultation',
    includes: [
      'Complete styling for Haldi, Mehendi, Sangeet, Wedding & Reception',
      'Lead artist + senior team for mothers, sisters & bridesmaids',
      'Seamless outdoor, humid-coastal & ballroom lighting calibration',
      'Custom lookbooks aligned with every designer outfit swatch',
      'Dedicated touch-up artist on standby through pheras & portraits',
      'Transparent domestic & international travel coordination',
    ],
  },
];

export interface TechniqueItem {
  number: string;
  title: string;
  description: string;
}

export const PROFESSIONAL_TECHNIQUES: TechniqueItem[] = [
  {
    number: '01',
    title: 'Indian Undertone Calibration',
    description:
      'Custom micro-blending for golden, olive, wheatish, and deep melanin-rich complexions — zero greyness, zero chalky flashback.',
  },
  {
    number: '02',
    title: 'Climate & Tear-Proof Layering',
    description:
      'Engineered to hold through sacred havan warmth, coastal humidity, emotional vidai tears, and 16-hour celebration schedules.',
  },
  {
    number: '03',
    title: 'Skin-First Prep Ritual',
    description:
      '40 minutes of soothing lymphatic massage, pH-balanced hydration, and silicone-light priming so makeup merges like second skin.',
  },
  {
    number: '04',
    title: 'Flash & Cinema Lens Testing',
    description:
      'Every complexion, shimmer grain, and brow edge is calibrated under both warm mandap light and 4K candid photography flash.',
  },
];

export const LUXURY_BRAND_HOUSES = [
  'Giorgio Armani Beauty',
  'Charlotte Tilbury',
  'NARS Cosmetics',
  'Dior Backstage',
  'Bobbi Brown',
  'MAC Studio',
  'Temptu Pro Airbrush',
  'Huda Beauty',
  'Laura Mercier',
  'YSL Beauty',
] as const;

export interface TestimonialItem {
  id: string;
  name: string;
  tradition: string;
  venue: string;
  date: string;
  quote: string;
  image: string;
  imageClass?: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't-mh',
    name: 'Sayali Joshi',
    tradition: 'Maharashtrian Bride',
    venue: 'Pune',
    date: 'November 2026',
    quote:
      'Finding an artist who truly understands the grace of a Nauvari Paithani, delicate Mundavalya placement, and a sharp yet natural chandrakor bindi is rare. My morning muhurat glow felt effortless, calm, and unmistakably Marathi.',
    image: STUDIO_IMAGES.maharashtrian,
    imageClass: 'object-top',
  },
  {
    id: 't-ni',
    name: 'Naina Malhotra',
    tradition: 'North Indian Bride',
    venue: 'Taj Lake Palace, Udaipur',
    date: 'October 2026',
    quote:
      'My crimson velvet lehenga and heirloom Polki choker needed quiet strength, never heavy frosting. Ananya delivered luminous skin that stayed spotless through outdoor pheras, happy tears, and midnight dancing.',
    image: STUDIO_IMAGES.northIndian,
    imageClass: 'object-top',
  },
  {
    id: 't-si',
    name: 'Kavya Subramanian',
    tradition: 'South Indian Bride',
    venue: 'Chennai',
    date: 'September 2026',
    quote:
      'Chennai humidity usually destroys bridal bases within hours, yet my airbrush finish looked freshly laid through the entire muhurtham and reception. My Kanjeevaram pleats and temple jewellery felt completely secure all day.',
    image: STUDIO_IMAGES.southIndian,
    imageClass: 'object-top',
  },
  {
    id: 't-pj',
    name: 'Harleen Gill',
    tradition: 'Punjabi Bride',
    venue: 'Chandigarh',
    date: 'August 2026',
    quote:
      'From my sun-kissed Haldi tint to the chandelier glamour of my Sangeet and blush-maroon Anand Karaj look, every single transition felt cohesive, joyful, and deeply flattering to my natural skin tone.',
    image: STUDIO_IMAGES.punjabi,
    imageClass: 'object-top',
  },
  {
    id: 't-bg',
    name: 'Sohini Chatterjee',
    tradition: 'Bengali Bride',
    venue: 'Kolkata',
    date: 'February 2026',
    quote:
      'Her fine-brush chandana kolka work and calm precision with my Shola Mukut moved my entire family. My kohl-lined eyes looked timeless and luminous against my mother’s red Banarasi saree.',
    image: STUDIO_IMAGES.bengali,
    imageClass: 'object-top',
  },
  {
    id: 't-gj',
    name: 'Devanshi Shah',
    tradition: 'Gujarati Bride',
    venue: 'Ahmedabad',
    date: 'January 2026',
    quote:
      'Ananya draped my ivory-and-crimson Panetar Gharchola with such delicacy and gave me a warm sunlit base that looked completely natural in every family portrait and candid reel.',
    image: STUDIO_IMAGES.gujarati,
    imageClass: 'object-top',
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
    category: 'Regional Styling',
    question: 'Are regional drapes and traditional ornaments included?',
    answer:
      'Yes. We specialize in authentic regional bridal finishing including Maharashtrian Nauvari & Paithani pleats, Mundavalya, chandrakor bindi, South Indian Kanjeevaram draping & mogra jadai, Gujarati seedha pallu, Punjabi Chooda/Kalire balancing, and Bengali Shola Mukut & chandana kolka art.',
  },
  {
    id: 'f2',
    category: 'Advance Booking',
    question: 'How far in advance should I book for peak Indian wedding muhurats?',
    answer:
      'Auspicious wedding dates between October and March fill quickly. We recommend securing your bridal slot 6 to 10 months in advance, especially for multi-day destination weddings or morning muhurat timings.',
  },
  {
    id: 'f3',
    category: 'Makeup Trials',
    question: 'Do you offer pre-wedding bridal trials?',
    answer:
      'Yes. Private 2.5-hour trials are hosted by appointment at our Mumbai and Pune suites. We test undertone calibration, HD versus airbrush longevity, eye depth, and lip harmony under daylight and warm flash alongside photos of your outfit and jewellery.',
  },
  {
    id: 'f4',
    category: 'Destination Weddings',
    question: 'Do you travel across India and internationally for weddings?',
    answer:
      'Absolutely. Our team travels regularly to Udaipur, Jaipur, Goa, Pune, Delhi, Ahmedabad, Chandigarh, Kolkata, Chennai, and Dubai. Travel and suite accommodation near the bridal room are transparently outlined in your custom proposal.',
  },
  {
    id: 'f5',
    category: 'Family Bookings',
    question: 'Can your team handle mothers, sisters, and bridesmaids too?',
    answer:
      'Yes. Our senior associate artists and hairstylists accompany Ananya to style mothers, sisters, and bridesmaids in cohesive, soft-glam looks — ensuring everyone is ready calmly on time before family portraits.',
  },
  {
    id: 'f6',
    category: 'Retainer & Policy',
    question: 'What are your payment and date-change policies?',
    answer:
      'A 40% non-refundable retainer blocks your wedding dates exclusively in our calendar. The remaining 60% balance is due 14 days prior to your first wedding function. Postponed dates may be rescheduled once within 12 months subject to availability.',
  },
];

export const INSTAGRAM_POSTS = [
  {
    id: 'ig1',
    image: STUDIO_IMAGES.maharashtrian,
    imageClass: 'object-top',
    caption: 'Paithani emerald, pearl Mundavalya & morning muhurat radiance.',
    tag: 'Maharashtrian Bride',
  },
  {
    id: 'ig2',
    image: STUDIO_IMAGES.northIndian,
    imageClass: 'object-top',
    caption: 'Crimson velvet zardozi & heirloom Polki in Udaipur.',
    tag: 'North Indian Bride',
  },
  {
    id: 'ig3',
    image: STUDIO_IMAGES.southIndian,
    imageClass: 'object-top',
    caption: 'Sacred temple gold & luminous Kanjeevaram grace.',
    tag: 'South Indian Bride',
  },
  {
    id: 'ig4',
    image: STUDIO_IMAGES.gujarati,
    imageClass: 'object-top',
    caption: 'Ivory-and-crimson Panetar Gharchola heritage drape.',
    tag: 'Gujarati Bride',
  },
  {
    id: 'ig5',
    image: STUDIO_IMAGES.punjabi,
    imageClass: 'object-top',
    caption: 'Crimson Chooda, cascading Kalire & candlelit blush couture.',
    tag: 'Punjabi Bride',
  },
  {
    id: 'ig6',
    image: STUDIO_IMAGES.bengali,
    imageClass: 'object-top',
    caption: 'Shola Mukut, chandana kolka & red-gold Banarasi poetry.',
    tag: 'Bengali Bride',
  },
];

export const BOOKING_CATEGORIES = [
  'Maharashtrian Bridal Makeup',
  'North Indian Bridal Makeup',
  'South Indian Bridal Makeup',
  'Gujarati Bridal Makeup',
  'Punjabi Bridal Makeup',
  'Bengali Bridal Makeup',
  'Other Indian Regional Tradition',
] as const;

export const BOOKING_FUNCTIONS = [
  'Wedding Ceremony (Muhurat / Pheras)',
  'Engagement / Ring Ceremony',
  'Haldi Ceremony',
  'Mehendi Function',
  'Sangeet / Cocktail Night',
  'Wedding Reception',
  'Multi-Event Bridal Trousseau',
] as const;

export const LIGHTING_MODES = [
  {
    id: 'muhurat',
    label: 'Morning Muhurat',
    filter: 'brightness(1.02) contrast(1.0) saturate(1.0)',
    tint: 'bg-transparent',
    note: 'Neutral 5600K morning daylight revealing pure, skin-like clarity.',
  },
  {
    id: 'mandap',
    label: 'Golden Hour Pheras',
    filter: 'brightness(1.04) contrast(1.03) saturate(1.08) sepia(0.09)',
    tint: 'bg-amber-200/12',
    note: 'Warm sunset light harmonizing bronze lids and antique gold jewellery.',
  },
  {
    id: 'ballroom',
    label: 'Reception Ballroom',
    filter: 'brightness(0.93) contrast(1.09) saturate(1.04) sepia(0.14)',
    tint: 'bg-[#4A141E]/12',
    note: 'Warm chandelier ambience highlighting cheek sculpture and satin lips.',
  },
  {
    id: 'flash',
    label: 'Wedding Flash',
    filter: 'brightness(1.05) contrast(1.07) saturate(0.97)',
    tint: 'bg-white/5',
    note: 'Candid strobe test confirming zero greyness or chalky flashback.',
  },
] as const;
