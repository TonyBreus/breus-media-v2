import type { Tours360FormatsData } from "@/components/v3/tours360/Tours360FormatsSection";
import type { ServicePageData } from "./types";

export const tours360HotelsFormatsDataEn: Tours360FormatsData = {
  heading: "Two Publishing Formats for Hotels",
  subheading:
    "Both deliverables are captured in a single visit — we define hosting terms, Maps placement, and booking platform file specs upfront.",
  items: [
    {
      id: "google-maps",
      eyebrow: "Format A",
      title: "Google Maps (Street View)",
      badge: "No hosting subscription fee",
      summary:
        "Travelers step inside your lobby, guest rooms, and terrace directly from Google Search and Maps before booking.",
      bullets: [
        "Publishing and geo-pinning panoramas to your verified Google Business Profile with transition arrow checks.",
        "Hosted on Google servers with no recurring hosting fee from Breus Media.",
        "Moderation timeline and navigation arrow display follow Google platform policies.",
      ],
    },
    {
      id: "website-tour",
      eyebrow: "Format B",
      title: "Interactive Hotel Website Tour",
      badge: "Year 1 cloud & file archive included",
      summary:
        "Standalone tour across room categories and property zones with a direct WhatsApp booking button for commission-free reservations.",
      bullets: [
        "Lightweight embed code (iframe) for your hotel website plus a direct link for WhatsApp, Instagram, and email replies.",
        "Includes Year 1 cloud hosting, ready panorama archive, standalone build, and 1 revision round.",
        "After Year 1, renew cloud hosting (~100 ₾/year) or move the standalone build to your hotel's own server.",
      ],
    },
  ],
  footnote:
    "OTA & booking platforms: for Booking.com (no iframe support) we deliver 2:1 spherical 360° panoramas under 8 MB for your property gallery, wide stills, and a direct link; for Airbnb (no iframe support) we export crisp rectilinear 2D photos and a direct link to send guests after booking.",
};

export const tours360HotelsDataEn: ServicePageData = {
  id: "tours-360-hotels",
  level: 3,
  canonicalPath: "/v3/en/tours-360/hotels",
  meta: {
    title:
      "360° Virtual Tours for Hotels & Glamping in Georgia — Google Maps & Web | Breus Media",
    description:
      "360° tours for hotels, glamping resorts, and boutique stays in Tbilisi and across Georgia: Google Maps Street View, website embed with WhatsApp booking, and 2:1 Booking.com panoramas. From 200 ₾, delivery from 24 hours.",
  },
  breadcrumbs: [
    { label: "Home", href: "/v3-preview" },
    { label: "360° Tours", href: "/v3/en/tours-360" },
    { label: "Hotels & Glamping" },
  ],
  hero: {
    title: "360° Virtual Tours for Hotels & Glamping in Georgia",
    subtitle:
      "Guests explore your lobby, room categories, domes, and terraces before booking — one shoot for Google Maps, your website tour, plus compliant Booking.com and Airbnb files by package.",
    primaryCtaLabel: "",
    primaryWhatsappTask: "360° virtual tour for a hotel or glamping resort in Georgia",
    anchorCtaLabel: "",
    image: "/media/tours-360/demo-hotel-poster.webp",
    imageAlt:
      "Interactive 360° hotel suite and lounge tour demo by Breus Media",
  },
  facts: [],
  tariffs: {
    heading: "Pricing for Hotels & Glamping",
    subheading:
      "Fixed prices in GEL for Tbilisi based on viewpoint count (1 point = 1 room, cabin, or zone). Regional travel is quoted upfront.",
    plans: [
      {
        id: "start",
        title: "Start",
        price: "from 200 ₾",
        description: "Up to 6 points · guesthouse, glamping dome, 1–2 room types",
        features: [
          "1 channel: Google Maps or interactive web tour",
          "Representative room + shared area or terrace view",
          "Ready in 24–48 hours",
        ],
        whatsappTask: "Start 360° Tour package for hotel / glamping (from 200 ₾)",
        ctaLabel: "Choose Start →",
      },
      {
        id: "standard",
        title: "Standard",
        badge: "Best value",
        price: "from 400 ₾",
        description: "Up to 15 points · 3–4★ boutique hotel, mountain lodge, dome camp",
        features: [
          "Both channels in 1 shoot: Google Maps + web tour",
          "2:1 panoramas under 8 MB for Booking.com gallery",
          "Ready in 48–72 hours",
        ],
        featured: true,
        whatsappTask:
          "Standard 360° Tour package for hotel / glamping (from 400 ₾)",
        ctaLabel: "Choose Standard →",
      },
      {
        id: "full-object",
        title: "Full Property",
        price: "from 700 ₾",
        description:
          "Up to 25 points · resort, 4–5★ hotel, spa, pool, MICE halls (25+ custom)",
        features: [
          "Google Maps + web tour + reception QR code",
          "Multiple routes & interactive info cards",
          "Ready in 3–5 days",
        ],
        whatsappTask:
          "Full Property 360° Tour package for hotel / resort (from 700 ₾)",
        ctaLabel: "Choose Full Property →",
      },
    ],
    baseIncludedLine:
      "Every web tour includes: in-tour WhatsApp button, Year 1 cloud hosting, panorama archive, standalone build, and 1 revision round.",
    addonsLine:
      "Extra point +25 ₾ · Multilingual RU/EN/KA labels +100 ₾ · Refresh up to 3 points from 150 ₾ · 360° aerial panorama from 80 ₾",
  },
  proofStats: [
    {
      category: "Hotels & Maps",
      metric: "2× higher booking interest",
      description:
        "Hotel and restaurant listings with photos and a 360° tour on Google Maps; 41% of searches lead to a visit.",
      source: "Google / Ipsos MediaCT",
    },
    {
      category: "Remote Trip Planning",
      metric: "81% want a virtual tour first",
      description:
        "Prefer exploring a property online before booking; +14% lift in direct inquiry conversion.",
      source: "Apartments.com, 2025",
    },
    {
      category: "Listing Engagement",
      metric: "+49% saves · +43% views",
      description:
        "Properties featuring an interactive 3D tour with clear room-to-room navigation.",
      source: "Zillow 3D Home, 2026",
    },
  ],
  answerCapsulesTitle: "Quick Answers for Hoteliers",
  answerCapsules: [
    {
      question:
        "How much does a 360° tour cost for a hotel or glamping site in Tbilisi and regions?",
      answer:
        "Start (up to 6 points) is from 200 ₾, Standard (up to 15 points) from 400 ₾, and Full Property (up to 25 points) from 700 ₾ (25+ points quoted individually). Extra points are +25 ₾ each, and regional travel is quoted upfront.",
    },
    {
      question:
        "How long does filming take in an operating hotel, and what is the turnaround?",
      answer:
        "Capture takes 1–3 hours during the check-out/check-in window (typically 11:00–14:00) without closing the hotel. Delivery takes 24–48 hours (Start), 48–72 hours (Standard), or 3–5 business days (Full Property).",
    },
    {
      question:
        "Where can we publish the tour: website, Google Maps, Booking.com, and Airbnb?",
      answer:
        "Your website gets an embed code (iframe) with a WhatsApp button, and Google Maps links panoramas to your Street View profile. For Booking.com we deliver 2:1 360° panoramas under 8 MB; for Airbnb we export level 2D photos plus a direct link.",
    },
    {
      question:
        "Do you travel outside Tbilisi and can you add a 360° aerial drone panorama?",
      answer:
        "Yes — we travel to Kakheti, Kazbegi, Gudauri, Bakuriani, Borjomi, Racha, and Batumi. A spherical 360° drone panorama can be added from 80 ₾ subject to GCAA airspace clearance (we verify your location in 15 minutes).",
    },
  ],
  captureZones: {
    heading: "Hotel & Glamping Zones We Capture",
    items: [
      {
        venueType: "Standard & Superior Rooms",
        zones:
          "entrance, bedroom layout, work desk, bathroom, and real window or balcony view — one representative unit per room category.",
      },
      {
        venueType: "Suites & Panoramic Rooms",
        zones:
          "living room, bedroom, floor-to-ceiling views, private terrace, or jacuzzi so guests upgrade before arrival.",
      },
      {
        venueType: "Lobby, Reception & Entrance",
        zones:
          "driveway and facade, reception desk, lounge seating, and pathways to elevators or wings for Google Street View continuity.",
      },
      {
        venueType: "Glamping, Geodesic Domes & Cabins",
        zones:
          "dome or A-frame interior, sleeping loft, stove or kitchenette, private deck, fire-pit zone, and surrounding mountain views.",
      },
      {
        venueType: "Spa, Pool, Sauna & Terraces",
        zones:
          "pool deck, loungers, Finnish or steam sauna, treatment suites, and open scenic terraces shot during quiet guest-free hours.",
      },
      {
        venueType: "Restaurant, Marani & MICE Halls",
        zones:
          "breakfast and dining room, wine cellar tasting space, banquet layouts, and conference rooms for corporate planners.",
      },
    ],
  },
  scenarios: {
    heading: "360° Tour Scenarios for Hospitality Across Georgia",
    subheading: "",
    columns: 3,
    items: [
      {
        id: "boutique-tbilisi",
        title: "Urban Boutique Hotel (Tbilisi)",
        description:
          "Lobby, room categories, and courtyard terrace for Google Maps discovery, direct website bookings, and concierge replies.",
        image: "/media/tours-360/demo-lounge-poster.webp",
        imageAlt:
          "Lounge area and interior of an urban boutique hotel for a 360° tour",
        whatsappTask: "360° tour for an urban boutique hotel in Tbilisi",
        actionLabel: "Quote for boutique hotel →",
      },
      {
        id: "mountain-resort",
        title: "Mountain Hotel & Resort",
        description:
          "Kazbegi, Gudauri, Bakuriani, and Racha: showcase rooms, terraces, and mountain vistas in one click with optional 360° aerial view.",
        image: "/media/drone-service/webp/hotels-resorts-5.webp",
        imageAlt:
          "Mountain hotel and resort overlooking the Caucasus peaks in Georgia",
        whatsappTask:
          "360° tour for a mountain hotel or resort (Kazbegi, Gudauri, Bakuriani, Racha)",
        actionLabel: "Quote for mountain resort →",
      },
      {
        id: "apart-hotel",
        title: "Apart-Hotel & Panoramic Suites",
        description:
          "Studios, family suites, and serviced apartments — let long-stay guests verify room proportions and window views remotely.",
        image: "/media/ai-studio/hero-apartment-after.webp",
        imageAlt:
          "Bright panoramic apart-hotel suite prepared for a 360° virtual tour",
        whatsappTask: "360° tour for an apart-hotel and panoramic suites",
        actionLabel: "Quote for apart-hotel →",
      },
      {
        id: "glamping-chalet",
        title: "Glamping, Domes & Wine Chalets",
        description:
          "Geodesic domes, timber cabins, Kakheti wine estates, and secluded retreats where guests book the setting and privacy.",
        // TODO: replace with glamping dome webp when available
        image: "/media/drone-service/webp/tourism-6.webp",
        imageAlt:
          "Scenic countryside retreat and mountain hospitality location in Georgia",
        whatsappTask: "360° tour for glamping domes or a wine chalet",
        actionLabel: "Quote for glamping →",
      },
      {
        id: "restaurant-terrace",
        title: "Hotel Restaurant, Terrace & Scenic Decks",
        description:
          "Breakfast hall, open terrace, and dining spaces attached to your hotel — boosting walk-in table bookings via Google Maps.",
        image: "/media/drone-service/webp/restaurants-3.webp",
        imageAlt:
          "Scenic hotel restaurant terrace illuminated in evening light",
        whatsappTask:
          "360° tour for a hotel restaurant, terrace, and scenic dining areas",
        actionLabel: "Quote for hotel dining →",
      },
      {
        id: "mice-congress",
        title: "Congress Hotel & MICE Venues",
        description:
          "Conference halls, boardrooms, and coffee-break foyers so event planners and corporate buyers inspect capacity remotely.",
        image: "/media/tours-360/scenario-office.webp",
        imageAlt:
          "Modern conference hall and meeting space inside a congress hotel",
        whatsappTask: "360° tour for a congress hotel and MICE venues",
        actionLabel: "Quote for MICE venues →",
      },
    ],
  },
  process: {
    heading: "4-Step Workflow",
    steps: [
      {
        num: "01",
        title: "Zone Plan & Quiet Window",
        description:
          "We confirm room categories (1 sample unit per category is enough), lobby, terrace, and spa, and reserve the 11:00–14:00 turnover window.",
      },
      {
        num: "02",
        title: "On-Site 360° HDR Capture",
        description:
          "On-site capture takes 1–3 hours without closing the property: HDR preserves both warm interior details and bright window views.",
      },
      {
        num: "03",
        title: "Stitching, Leveling & Routes",
        description:
          "We align verticals and exposure, link viewpoints into a clear category flow, add zone labels and a WhatsApp button, plus multiple routes and info cards (Full Property).",
      },
      {
        num: "04",
        title: "Google Maps & OTA Files",
        description:
          "We publish to Google Maps and/or deliver the website embed code (iframe), standalone build, plus 2:1 panoramas under 8 MB for Booking.com and 2D stills for Airbnb according to your chosen package. One revision round is included.",
      },
    ],
  },
  underwater: {
    heading: "Specifications, OTA Rules & Hotel FAQ",
    subheading:
      "Technical limits for Booking.com and Airbnb, Google Maps and server hosting terms, room preparation, and Georgia regional travel.",
    references: [
      {
        id: "hotel-tasks",
        title: "How a 360° Tour Drives Direct Hotel Bookings",
        summary:
          "Travelers inspect properties on Google Maps and your own website before turning to OTAs — transparent 360° views remove doubts about room size and view.",
        bullets: [
          "More direct inquiries: an in-tour WhatsApp button routes interested guests straight to your reservations desk without OTA commissions.",
          "Higher category upgrades: guests clearly compare Standard, Superior, and Terrace Suite layouts before arrival.",
          "Faster MICE & group approvals: event planners verify seating layouts, breakout rooms, and lobby flow from a single link.",
        ],
      },
      {
        id: "ota-and-channels",
        title: "Channel Rules: Website, Google Maps, Booking.com & Airbnb",
        summary:
          "Each platform enforces different technical rules — we prepare the exact compliant files upfront without false iframe claims.",
        bullets: [
          "Hotel website: lightweight lazy-loaded embed code (iframe) and direct link (Year 1 cloud hosting and standalone build included).",
          "Google Maps (Street View): attached to your hotel Business Profile with no hosting fee; moderation and arrow display follow Google policies.",
          "Booking.com (no iframe): 2:1 spherical panoramas under 8 MB for your photo gallery, plus wide stills and a direct link.",
          "Airbnb (no iframe): crisp rectilinear 2D photos exported from panoramas plus a direct tour link to message guests after booking.",
        ],
      },
      {
        id: "hosting-and-terms",
        title: "Hosting Terms, Archive & Georgian IE Contract",
        summary:
          "You keep full control of your panoramas and tour files with zero monthly subscription lock-in.",
        bullets: [
          "Every web tour includes the WhatsApp button, Year 1 cloud hosting, ready panorama archive, standalone build, and 1 revision round.",
          "After Year 1, renew cloud hosting (~100 ₾/year) or move the standalone build onto your hotel's own server.",
          "Official Georgian sole-proprietor (IE) billing: service agreement, invoice, completion certificate, and full commercial usage rights.",
        ],
      },
      {
        id: "prep-and-regions",
        title: "Room Preparation & Regional Coverage",
        summary:
          "We shoot between check-out and check-in so housekeeping and guest arrivals stay on schedule.",
        bullets: [
          "Before shooting: finish room turnover, switch on warm even lighting and bedside lamps, clear loose cables, papers, and clutter from reception.",
          "Tbilisi with no travel surcharge: all central and hillside districts.",
          "Regions of Georgia: Kakheti (Telavi, Sighnaghi, wineries), Gudauri, Kazbegi, Bakuriani, Borjomi, Racha, Kutaisi, and Batumi quoted upfront.",
        ],
      },
    ],
    faqHeading: "FAQ on 360° Tours for Hotels & Glamping",
    faq: [
      {
        question: "Do we need to shoot every single room or only room categories?",
        answer:
          "Shooting one representative unit per room category (for example Standard, Deluxe, Suite) plus the lobby, restaurant, spa, and terrace is enough. It keeps costs within the 6–25 point packages and gives guests a complete picture of your property.",
      },
      {
        question: "What is the difference between Google Maps (Street View) and a website tour?",
        answer:
          "Google Maps links panoramas to your hotel profile in Search with no recurring hosting fee (moderation and transition arrows follow Google rules). A dedicated web tour opens on your site via embed code (iframe) or direct link with room labels, a WhatsApp button, and multi-route info cards in Full Property.",
      },
      {
        question: "What happens to the website tour after the first year?",
        answer:
          "Year 1 cloud hosting, the panorama archive, and a standalone build are included in your package. After Year 1, you can renew cloud hosting (~100 ₾/year) or move the standalone build to your hotel's own server at no ongoing cost.",
      },
      {
        question: "How should we prepare guest rooms, glamping domes, and the spa before arrival?",
        answer:
          "About 15 minutes prior, make sure housekeeping is finished, all lights match in color temperature, curtains are open to show the view, and spa or dining areas are temporarily free of staff and guests.",
      },
      {
        question: "Can we add multilingual labels and a reception QR code?",
        answer:
          "Yes. Multilingual RU/EN/KA room and zone labels can be added (+100 ₾). In the Full Property package, we also deliver a print-ready QR code for your reception desk, brochures, and room folders.",
      },
      {
        question: "What if we renovate a room later or have more than 25 points?",
        answer:
          "If you refresh a room or open a new terrace, we update up to 3 points from 150 ₾ without re-shooting the whole hotel. Large resorts needing over 25 points receive a custom quote and schedule.",
      },
    ],
  },
  leadForm: {
    heading: "Request a 360° Hotel & Glamping Quote",
    subheading:
      "Share your room types, key zones, and city — we'll recommend a package and quiet shoot window.",
    defaultTask: "360° virtual tour for a hotel or glamping resort in Georgia",
    taskPlaceholder:
      "e.g. Boutique hotel in Sololaki: 4 room types, lobby, terrace",
    formatOptions: {
      label: "Where you need the 360° tour",
      items: [
        "Google Maps + Site + Booking / Airbnb",
        "Google Maps (Street View)",
        "Interactive Website Tour",
      ],
      defaultItem: "Google Maps + Site + Booking / Airbnb",
    },
  },
  related: {
    heading: "Related Services for Hotels",
    items: [
      {
        id: "rel-tours-360",
        title: "All 360° Business Tours",
        description:
          "Restaurants, clinics, showrooms, and real estate across Georgia.",
        image: "/media/tours-360/demo-lounge-poster.webp",
        imageAlt: "Interactive 360° tour of a contemporary interior",
        serviceId: "tours-360",
        whatsappTask: "Interactive 360° virtual tour for business in Georgia",
      },
      {
        id: "rel-aerial",
        title: "4K Aerial & Indoor FPV",
        description:
          "Facade orbits and smooth FPV fly-throughs across lobbies and terraces.",
        image: "/media/drone-service/webp/hotels-resorts-5.webp",
        imageAlt: "Aerial filming of a mountain hotel and resort in Georgia",
        serviceId: "aerial",
        whatsappTask: "4K Aerial & FPV filming for a hotel in Georgia",
      },
      {
        id: "rel-aerial-hotels",
        title: "Hotels & Resorts Aerial Filming",
        description:
          "Property grounds, mountain vistas, and access routes from the air.",
        image: "/media/drone-service/webp/tourism-6.webp",
        imageAlt: "Aerial view of a resort complex and Georgian mountains",
        whatsappTask: "Aerial filming for a hotel or countryside resort in Georgia",
      },
      {
        id: "rel-ai-staging",
        title: "AI Packaging & Virtual Staging",
        description:
          "Virtual room furnishing for hotels nearing completion.",
        image: "/media/ai-studio/hero-apartment-after.webp",
        imageAlt: "Bright hotel suite interior after virtual AI staging",
        serviceId: "ai-studio",
        whatsappTask: "AI packaging and virtual staging for hotel rooms",
      },
    ],
  },
  schema: {
    serviceName: "360° Virtual Tours for Hotels & Glamping in Georgia",
    serviceType:
      "Hotel and Glamping 360-Degree Virtual Tour Photography and Google Street View",
    description:
      "360° tours for hotels, glamping resorts, and boutique stays in Tbilisi and across Georgia: Google Maps Street View, website embed with WhatsApp booking, and 2:1 Booking.com panoramas. From 200 ₾, delivery from 24 hours.",
    priceCurrency: "GEL",
    lowPrice: "200",
    highPrice: "700",
    offerCount: "3",
    areaServed: [
      "Tbilisi",
      "Kazbegi",
      "Gudauri",
      "Bakuriani",
      "Kakheti",
      "Borjomi",
      "Batumi",
      "Racha",
      "Georgia",
    ],
  },
};
