export const HERO_IMAGE =
  'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=2200&q=85';

export const ABOUT_IMAGES = {
  primary:
    'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=85',
  secondary:
    'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1000&q=85',
  tertiary:
    'https://images.unsplash.com/photo-1551384745-01b8c3f3fd41?auto=format&fit=crop&w=900&q=85',
};

export const NEWSLETTER_IMAGE =
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=80';

export const DESTINATIONS = [
  {
    slug: 'bali-indonesia',
    name: 'Bali',
    country: 'Indonesia',
    region: 'Asia',
    tagline: 'Emerald rice terraces, sacred temples, and serene ocean cliffs.',
    description:
      'Drift between misty Ubud valleys, golden Uluwatu sunsets, and private cliffside villas shaped by centuries of Balinese artistry.',
    longDescription:
      'Bali blends spiritual calm with effortless coastal beauty. Start your mornings above the layered emerald fields of Tegallalang, spend afternoons learning Balinese cooking or tracing hidden waterfall trails, and unwind beside turquoise coves in Nusa Penida. Every itinerary we craft balances iconic landmarks with quiet corners far from the crowds.',
    startingPrice: 29999,
    duration: '5 Days',
    bestTime: 'April – October',
    rating: 4.9,
    reviews: 342,
    climate: '27°C · Tropical',
    image:
      'https://images.unsplash.com/photo-1555400038-63f5ba517a47?auto=format&fit=crop&w=1200&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1555400038-63f5ba517a47?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1627357059324-0346e7f7fb7e?auto=format&fit=crop&w=1200&q=85',
    ],
    highlights: [
      'Sunrise trek overlooking Tegallalang rice terraces',
      'Private boat charter around Nusa Penida lagoons',
      'Water purification ceremony at Tirta Empul',
      'Cliffside sunset dining at Uluwatu Temple',
    ],
    relatedPackageSlug: 'bali-paradise-escape',
  },
  {
    slug: 'swiss-alps-switzerland',
    name: 'Swiss Alps',
    country: 'Switzerland',
    region: 'Europe',
    tagline: 'Glacier peaks, panoramic rail routes, and timeless alpine villages.',
    description:
      'Wake to crisp mountain air, mirror-still glacial lakes, and wooden chalets tucked beneath towering snow-dusted peaks.',
    longDescription:
      'Few landscapes feel as storybook-perfect as the Swiss Alps. Journey across sky-high viaducts aboard panoramic trains, stroll car-free cobblestone streets beneath the Matterhorn, and glide above green meadows by cable car into eternal snow. Our curated Swiss escapes pair heritage mountain hotels with seamless rail passes.',
    startingPrice: 89999,
    duration: '7 Days',
    bestTime: 'May – September',
    rating: 4.9,
    reviews: 218,
    climate: '14°C · Alpine Crisp',
    image:
      'https://images.unsplash.com/photo-1646581765162-42f5396a5abf?auto=format&fit=crop&w=1200&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1646581765162-42f5396a5abf?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1689805796483-1ca8b90582ef?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=85',
    ],
    highlights: [
      'First-class scenic rail through Grindelwald & Interlaken',
      'Guided summit excursion to Jungfraujoch',
      'Private lakeside cruise on turquoise Lake Brienz',
      'Traditional fondue evening in a century-old chalet',
    ],
    relatedPackageSlug: 'swiss-alpine-adventure',
  },
  {
    slug: 'santorini-greece',
    name: 'Santorini',
    country: 'Greece',
    region: 'Europe',
    tagline: 'Whitewashed cliffs, sapphire domes, and unforgettable Aegean light.',
    description:
      'Wander sun-drenched marble alleys above the volcanic caldera and watch the sky turn amber over iconic blue domes.',
    longDescription:
      'Perched dramatically on the rim of a sunken caldera, Santorini is a study in light, architecture, and slow Mediterranean living. Taste crisp Assyrtiko wines at hillside vineyards, sail across deep cobalt waters to hidden hot springs, and retreat to cave-carved suites with uninterrupted horizon views.',
    startingPrice: 74999,
    duration: '6 Days',
    bestTime: 'May – October',
    rating: 4.8,
    reviews: 279,
    climate: '24°C · Mediterranean',
    image:
      'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1516091877740-fde016699f2c?auto=format&fit=crop&w=1200&q=85',
    ],
    highlights: [
      'Catamaran sunset sail across the Santorini caldera',
      'Private morning photography walk through Oia',
      'Volcanic estate wine tasting & Cycladic dinner',
      'Cliffside boutique stay overlooking the Aegean Sea',
    ],
    relatedPackageSlug: 'swiss-alpine-adventure',
  },
  {
    slug: 'kyoto-japan',
    name: 'Kyoto',
    country: 'Japan',
    region: 'Asia',
    tagline: 'Quiet cedar temples, lantern alleys, and timeless seasonal grace.',
    description:
      'Step into tranquil bamboo groves, sip whisked matcha inside heritage machiya townhouses, and admire crimson pagodas.',
    longDescription:
      'Kyoto preserves the poetic soul of old Japan. From the golden calm of Zen rock gardens at dawn to lantern-lit evenings along Gion’s wooden facades, every corner invites slower observation. We pair boutique ryokan stays with private cultural guides who open doors to authentic tea ceremonies and artisan workshops.',
    startingPrice: 94999,
    duration: '6 Days',
    bestTime: 'March – May, Oct – Nov',
    rating: 4.9,
    reviews: 196,
    climate: '19°C · Temperate',
    image:
      'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=1200&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=85',
    ],
    highlights: [
      'Early-access stroll through Arashiyama bamboo grove',
      'Private tea ceremony with a Kyoto tea master',
      'Guided twilight walk across historic Higashiyama',
      'Authentic kaiseki dining & ryokan hot-spring stay',
    ],
    relatedPackageSlug: 'bali-paradise-escape',
  },
  {
    slug: 'maldives',
    name: 'Maldives',
    country: 'Maldives',
    region: 'Islands',
    tagline: 'Glass-clear lagoons, coral gardens, and pure barefoot luxury.',
    description:
      'Step straight from your private overwater deck into luminous turquoise waters framed by endless Indian Ocean skies.',
    longDescription:
      'A constellation of tranquil coral atolls, the Maldives is built for restorative stillness. Arrive by scenic seaplane over jewel-toned reefs, snorkel beside sea turtles directly from your villa ladder, and dine beneath a canopy of stars on your own secluded sandbank.',
    startingPrice: 49999,
    duration: '4 Days',
    bestTime: 'November – April',
    rating: 5.0,
    reviews: 412,
    climate: '29°C · Island Sun',
    image:
      'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1200&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1516091877740-fde016699f2c?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1509512658157-a8f3e5536669?auto=format&fit=crop&w=1200&q=85',
    ],
    highlights: [
      'Overwater villa stay with direct lagoon access',
      'Speedboat or scenic seaplane island transfers',
      'Guided reef snorkeling & sunset dolphin cruise',
      'Floating breakfast & private beach candlelit dinner',
    ],
    relatedPackageSlug: 'maldives-luxury-retreat',
  },
  {
    slug: 'manali-india',
    name: 'Manali',
    country: 'India',
    region: 'India',
    tagline: 'Cedar forests, snow-rimmed valleys, and warm Himalayan hospitality.',
    description:
      'Follow winding mountain roads through pine-scented valleys, glacial rivers, and cozy wooden cafes high in Himachal.',
    longDescription:
      'Nestled in the Kullu Valley beside the rushing Beas River, Manali brings together alpine adventure and laid-back mountain charm. Sip artisanal coffee in Old Manali, cross dramatic high-altitude passes toward Solang and Atal Tunnel, and unwind beside roaring fireplaces in hand-picked boutique retreats.',
    startingPrice: 14999,
    duration: '5 Days',
    bestTime: 'March – June, Oct – Feb',
    rating: 4.8,
    reviews: 524,
    climate: '16°C · Mountain Breeze',
    image:
      'https://images.unsplash.com/photo-1636788236886-90de63beab48?auto=format&fit=crop&w=1200&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1636788236886-90de63beab48?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1551384745-01b8c3f3fd41?auto=format&fit=crop&w=1200&q=85',
    ],
    highlights: [
      'Scenic drive through Atal Tunnel & Sissu Valley',
      'Guided pine-forest hike to Jogini Waterfall',
      'Cafe-hopping & artisan markets in Old Manali',
      'Boutique mountain cabin stay with bonfire evenings',
    ],
    relatedPackageSlug: 'bali-paradise-escape',
  },
];

export const PACKAGES = [
  {
    slug: 'bali-paradise-escape',
    title: 'Bali Paradise Escape',
    destination: 'Bali, Indonesia',
    duration: '5 Days / 4 Nights',
    daysCount: 5,
    price: 29999,
    originalPrice: 38500,
    badge: 'Best Seller',
    rating: 4.9,
    reviews: 286,
    image:
      'https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?auto=format&fit=crop&w=1200&q=85',
    summary:
      'An effortless blend of emerald Ubud villas, island hopping across Nusa Penida, serene temples, and sunset coastal dining.',
    facilities: [
      '4-Star Pool Villa Stay',
      'Daily Breakfast & 2 Dinners',
      'Private Airport Transfers',
      'Guided Temple & Island Tour',
    ],
    inclusions: [
      '4 nights in curated boutique pool villas (Ubud & Seminyak)',
      'Daily tropical breakfast and a floating breakfast experience',
      'Private air-conditioned vehicle with English-speaking local guide',
      'Full-day Nusa Penida island excursion with speedboat tickets',
      'Sunset visit to Uluwatu Temple with Kecak fire dance seats',
      'All monument entry fees & 24/7 Wanderly concierge support',
    ],
    exclusions: [
      'International return airfare & visa on arrival fee',
      'Personal expenses, spa upgrades, and optional water sports',
      'Travel insurance (available as add-on)',
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Arrival in Bali & Ubud Sanctuary',
        detail:
          'Meet your private Wanderly chauffeur at Ngurah Rai Airport, transfer to your lush jungle villa in Ubud, and unwind with a welcome flower bath.',
      },
      {
        day: 'Day 02',
        title: 'Rice Terraces, Waterfalls & Culture',
        detail:
          'Begin with sunrise light across Tegallalang rice terraces, visit Tirta Empul temple, and enjoy lunch overlooking a tropical ravine.',
      },
      {
        day: 'Day 03',
        title: 'Nusa Penida Turquoise Cliffs',
        detail:
          'Board a morning fast boat to Nusa Penida to explore Kelingking Beach, Broken Beach, and crystal snorkeling bays before heading to Seminyak.',
      },
      {
        day: 'Day 04',
        title: 'Coastal Leisure & Uluwatu Sunset',
        detail:
          'Spend a slow morning at beach clubs or boutique markets, then witness dramatic cliffside sunsets at Uluwatu followed by a seafood dinner on Jimbaran Bay.',
      },
      {
        day: 'Day 05',
        title: 'Farewell Morning & Departure',
        detail:
          'Savor a relaxed floating breakfast by your private pool before your seamless private transfer back to the airport.',
      },
    ],
  },
  {
    slug: 'swiss-alpine-adventure',
    title: 'Swiss Alpine Adventure',
    destination: 'Zurich · Interlaken · Zermatt',
    duration: '7 Days / 6 Nights',
    daysCount: 7,
    price: 89999,
    originalPrice: 108000,
    badge: 'Most Scenic',
    rating: 4.9,
    reviews: 194,
    image:
      'https://images.unsplash.com/photo-1689805796483-1ca8b90582ef?auto=format&fit=crop&w=1200&q=85',
    summary:
      'Carved peaks, glacier express rail journeys, emerald alpine lakes, and heritage chalet comfort across Switzerland’s finest valleys.',
    facilities: [
      'Swiss Travel Rail Pass',
      'Alpine Boutique Hotels',
      'Jungfraujoch Excursion',
      'Daily Gourmet Breakfast',
    ],
    inclusions: [
      '6 nights in handpicked 4-star alpine hotels in Lucerne, Interlaken & Zermatt',
      'Swiss Travel Pass covering panoramic trains, buses, and lake steamers',
      'Round-trip excursion to Jungfraujoch — Top of Europe',
      'Mt. Titlis cable car experience & cliff walk access',
      'Daily Swiss breakfast buffet and one traditional fondue dinner',
      'Dedicated trip specialist & real-time rail itinerary app',
    ],
    exclusions: [
      'International flights & Schengen visa fees',
      'Lunches and unscheduled evening dining',
      'City tourist taxes payable directly at properties',
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Arrival in Zurich & Lucerne',
        detail:
          'Glide straight from Zurich Airport by Swiss train to lakeside Lucerne. Stroll across Chapel Bridge and dine along the softly lit waterfront.',
      },
      {
        day: 'Day 02',
        title: 'Mount Titlis & Glacial Panoramas',
        detail:
          'Ascend via the rotating Titlis Rotair gondola to eternal snow, cross Europe’s highest suspension bridge, and return to Lucerne by dusk.',
      },
      {
        day: 'Day 03',
        title: 'Panoramic Train to Interlaken',
        detail:
          'Travel along the shimmering waters of Lake Brienz on the GoldenPass route into Interlaken, framed by towering Eiger and Jungfrau peaks.',
      },
      {
        day: 'Day 04',
        title: 'Jungfraujoch — Top of Europe',
        detail:
          'Ride the Eiger Express and cogwheel railway to the highest train station in Europe for sweeping views over the Aletsch Glacier.',
      },
      {
        day: 'Day 05',
        title: 'Lauterbrunnen Waterfalls & Zermatt',
        detail:
          'Explore the dramatic valley of 72 waterfalls before travelling south to car-free Zermatt at the foot of the iconic Matterhorn.',
      },
      {
        day: 'Day 06',
        title: 'Gornergrat Ridge & Alpine Leisure',
        detail:
          'Climb aboard the open-window Gornergrat railway for unforgettable Matterhorn reflections, followed by a celebratory Swiss fondue dinner.',
      },
      {
        day: 'Day 07',
        title: 'Morning Views & Return to Zurich',
        detail:
          'Enjoy one last crisp espresso facing the peaks before boarding your scenic rail transfer back to Zurich Airport.',
      },
    ],
  },
  {
    slug: 'maldives-luxury-retreat',
    title: 'Maldives Luxury Retreat',
    destination: 'North Malé Atoll, Maldives',
    duration: '4 Days / 3 Nights',
    daysCount: 4,
    price: 49999,
    originalPrice: 64500,
    badge: 'Couples Favorite',
    rating: 5.0,
    reviews: 338,
    image:
      'https://images.unsplash.com/photo-1516091877740-fde016699f2c?auto=format&fit=crop&w=1200&q=85',
    summary:
      'Unwind above luminous lagoons in a private overwater retreat with curated dining, sunset cruises, and effortless island transfers.',
    facilities: [
      'Overwater Villa Stay',
      'Half-Board Gourmet Dining',
      'Speedboat Return Transfers',
      'Sunset Dolphin Cruise',
    ],
    inclusions: [
      '3 nights in an overwater lagoon villa with private ocean deck',
      'Daily gourmet breakfast and curated chef’s dinner (Half-Board)',
      'Return speedboat transfers directly from Malé International Airport',
      'Complimentary guided reef snorkeling & kayak equipment',
      'One romantic sunset dolphin cruise for two',
      '20% savings on signature overwater spa rituals',
    ],
    exclusions: [
      'International flights to Malé',
      'Seaplane upgrade (available on request)',
      'Premium beverages and private sandbank dining upgrades',
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Arrival & Lagoon Welcome',
        detail:
          'Skim over crystalline waters by luxury speedboat to your private island resort. Check in to your overwater villa and greet the sunset from your deck.',
      },
      {
        day: 'Day 02',
        title: 'House Reef & Sunset Cruise',
        detail:
          'Slip straight into the lagoon for guided coral reef snorkeling in the morning, spend the afternoon poolside, then embark on a twilight dolphin cruise.',
      },
      {
        day: 'Day 03',
        title: 'Restorative Spa & Starlight Dinner',
        detail:
          'Indulge in a peaceful oceanfront spa morning, try complimentary paddleboarding at golden hour, and savor a coastal tasting dinner beneath the stars.',
      },
      {
        day: 'Day 04',
        title: 'Barefoot Morning & Departure',
        detail:
          'Take a final morning swim in calm turquoise shallows before your smooth speedboat transfer back to Malé.',
      },
    ],
  },
];

export const WHY_CHOOSE_FEATURES = [
  {
    id: 'handpicked',
    title: 'Handpicked Destinations',
    description:
      'Every stay, viewpoint, and hidden neighborhood is personally scouted by our travel editors for genuine character and comfort.',
    stat: '50+ curated regions',
  },
  {
    id: 'affordable',
    title: 'Affordable Travel Packages',
    description:
      'Transparent, all-clear pricing with direct local partnerships — luxury-level planning without inflated agency markups.',
    stat: 'No hidden fees',
  },
  {
    id: 'guides',
    title: 'Expert Travel Guides',
    description:
      'Explore alongside storytellers, historians, and outdoor specialists who turn well-known sights into personal memories.',
    stat: 'Verified local hosts',
  },
  {
    id: 'personalized',
    title: 'Personalized Experiences',
    description:
      'From honeymoon pacing to family-friendly logistics, every itinerary adapts flexibly around your rhythm and interests.',
    stat: '24/7 trip concierge',
  },
];

export const ABOUT_STATS = [
  { value: 10, suffix: 'K+', label: 'Happy Travellers' },
  { value: 50, suffix: '+', label: 'Destinations' },
  { value: 200, suffix: '+', label: 'Travel Packages' },
  { value: 98, suffix: '%', label: 'Customer Satisfaction' },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Ananya Sharma',
    destination: 'Bali Paradise Escape',
    location: 'Mumbai, India',
    rating: 5,
    date: 'October 2026',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=85',
    quote:
      'Every single detail felt thoughtfully choreographed without ever feeling rushed. Our Ubud pool villa at sunrise and the quiet boat ride to Nusa Penida are memories we will talk about for years.',
  },
  {
    id: 2,
    name: 'Rohan Malhotra',
    destination: 'Swiss Alpine Adventure',
    location: 'Bengaluru, India',
    rating: 5,
    date: 'August 2026',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=85',
    quote:
      'Wanderly handled every Swiss train connection, mountain pass, and chalet check-in seamlessly. Stepping off the train in Zermatt with the Matterhorn framed in golden light was pure magic.',
  },
  {
    id: 3,
    name: 'Kabir Verma',
    destination: 'Maldives Luxury Retreat',
    location: 'New Delhi, India',
    rating: 5,
    date: 'November 2026',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=85',
    quote:
      'We booked our anniversary retreat three weeks before flying and expected compromises — instead, Wanderly secured an overwater upgrade and surprised us with a private beach dinner under the stars.',
  },
];

export const BLOG_POSTS = [
  {
    slug: '10-beautiful-places-to-visit-in-india',
    category: 'Destinations',
    date: 'December 12, 2026',
    readTime: '6 min read',
    author: 'Meera Nair',
    title: '10 Beautiful Places to Visit in India',
    excerpt:
      'From misty Himalayan passes and sandstone palaces to quiet backwaters, discover ten timeless corners that capture India’s extraordinary diversity.',
    image:
      'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=85',
    sections: [
      {
        heading: 'From Alpine Peaks to Tranquil Coasts',
        body: 'Few countries shift landscapes as vividly as India. Within a single week you can wake beneath snow-capped peaks in Himachal, trace centuries-old marble craftsmanship in Agra, and end your journey drifting quietly along palm-shaded waterways in Kerala.',
      },
      {
        heading: 'Our Top Curated Highlights',
        body: '1. Agra & the Taj Mahal at first light — arrive thirty minutes before sunrise to experience the monument in soft amber hush. 2. Manali & Sissu Valley — pine forests, glacial rivers, and cozy mountain cafés. 3. Udaipur — shimmering lakes framed by arched sandstone palaces. 4. Alleppey Backwaters — slow timber houseboats gliding past emerald paddies. 5. Spiti Valley — high-altitude monasteries and crystal night skies.',
      },
      {
        heading: 'More Unforgettable Corners',
        body: '6. Munnar — rolling clouds over fragrant tea estates. 7. Hampi — surreal boulder landscapes and carved Vijayanagara ruins. 8. Rishikesh — serene riverside mornings beside the Ganges. 9. Andaman Islands — untouched turquoise reefs ideal for quiet diving. 10. Meghalaya — living root bridges and mist-draped waterfalls.',
      },
    ],
  },
  {
    slug: 'complete-guide-to-exploring-bali',
    category: 'Travel Guide',
    date: 'November 28, 2026',
    readTime: '8 min read',
    author: 'Arjun Patel',
    title: 'A Complete Guide to Exploring Bali',
    excerpt:
      'Where to stay, the calmest seasons to visit, cultural etiquette, and how to balance Ubud’s jungle serenity with southern cliffside beaches.',
    image:
      'https://images.unsplash.com/photo-1627357059324-0346e7f7fb7e?auto=format&fit=crop&w=1200&q=85',
    sections: [
      {
        heading: 'Choosing Your Perfect Base',
        body: 'Split your trip between at least two distinct regions so Bali reveals its full rhythm. Spend your first two or three nights surrounded by Ubud’s rice paddies and healing spas, then move toward Uluwatu, Canggu, or Seminyak for coastal cliffs and golden sunsets.',
      },
      {
        heading: 'Best Time to Travel',
        body: 'The dry season runs from April through October, delivering bright skies and calm seas ideal for snorkeling in Nusa Penida. May, June, and September offer the sweetest balance between pleasant sunshine and calmer resort pricing.',
      },
      {
        heading: 'Local Etiquette & Smart Tips',
        body: 'Bring a lightweight sarong when visiting sacred water temples, greet locals warmly with a smile, and allow extra travel time between regions as Bali’s winding village roads are best enjoyed unhurried.',
      },
    ],
  },
  {
    slug: 'how-to-plan-your-first-international-trip',
    category: 'Planning Tips',
    date: 'November 10, 2026',
    readTime: '5 min read',
    author: 'Devika Sen',
    title: 'How to Plan Your First International Trip',
    excerpt:
      'A calm, step-by-step checklist covering passports, visas, budgeting, smart packing, and building breathing room into your very first overseas itinerary.',
    image:
      'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=85',
    sections: [
      {
        heading: 'Start With Paperwork Early',
        body: 'Double-check that your passport has at least six months of validity beyond your return date and at least two blank pages. Research visa rules early — destinations like Bali and Thailand offer smooth entry processes, while European trips require scheduling Schengen appointments well ahead.',
      },
      {
        heading: 'Build Breathing Room Into Every Day',
        body: 'The most common first-trip mistake is cramming five landmarks into one afternoon. Anchor each day with one standout morning experience and one relaxed evening plan, leaving space for unexpected cafés, street walks, and genuine discovery.',
      },
      {
        heading: 'Money, Connectivity & Peace of Mind',
        body: 'Pair a zero-forex travel card with a small reserve of local cash for markets and tips. Pre-order an eSIM before takeoff so maps and translation work the second your plane lands, and never skip comprehensive travel insurance.',
      },
    ],
  },
];

export const formatINR = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
