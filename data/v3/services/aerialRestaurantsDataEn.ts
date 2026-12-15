import type { ServicePageData } from "./types";

const DESC_EN =
  "4K drone & indoor FPV filming for restaurants, terraces, cafes, and Kakheti wineries in Tbilisi. From 200 ₾, raw files in 24h, edited cuts in 24–48h.";

export const aerialRestaurantsDataEn: ServicePageData = {
  id: "aerial-restaurants",
  level: 3,
  canonicalPath: "/v3/en/aerial/restaurants",
  meta: {
    title: "Restaurant Drone & FPV Filming in Tbilisi & Kakheti | Breus Media",
    description: DESC_EN,
  },
  breadcrumbs: [
    { label: "Home", href: "/v3-preview" },
    { label: "Aerial Filming", href: "/v3/en/aerial" },
    { label: "Restaurants & Cafes" },
  ],
  hero: {
    title:
      "Drone & Indoor FPV Filming for Restaurants, Terraces & Wineries in Tbilisi",
    subtitle:
      "Showcase your facade, terrace views, city panorama, and dining room atmosphere from above and in one smooth FPV fly-through. Ready-to-publish 4K footage and photos for your website, Google Maps, Reels, Wolt, and Glovo in 24–48 hours.",
    primaryCtaLabel: "",
    primaryWhatsappTask:
      "Restaurant 4K drone and indoor FPV filming in Tbilisi",
    anchorCtaLabel: "",
    image: "/media/drone-service/webp/restaurants-3.webp",
    imageAlt:
      "Panoramic restaurant terrace in Tbilisi captured by drone at sunset",
  },
  facts: [],
  proofStats: [
    {
      category: "Venue Discovery",
      metric: "74% of diners",
      description:
        "Use social media to choose a restaurant before ever opening the menu.",
      source: "Cropink, 2025",
    },
    {
      category: "Bookings",
      metric: "57% of guests",
      description:
        "Book a table or place an order after viewing photos and videos on the venue profile.",
      source: "Cropink, 2025",
    },
    {
      category: "Google Maps",
      metric: "2.7× higher trust",
      description:
        "A complete profile on Google Search and Maps increases trust by 2.7× and lifts order intent by 50%.",
      source: "Google Business Profile",
    },
  ],
  scenarios: {
    heading:
      "We Film Restaurants, Rooftop Bars, Cafes, Kakheti Wineries & Event Venues Across Tbilisi and Georgia",
    subheading: "",
    columns: 3,
    items: [
      {
        id: "fine-dining",
        title: "Fine-Dining Restaurant",
        description:
          "A continuous indoor FPV fly-through from the entrance past the bar and open kitchen to set tables, capturing lighting, seating flow, and atmosphere in one take.",
        resultNote:
          "Deliverables: hero 4K film, vertical Reels cut, and 15+ photos.",
        image: "/media/drone-service/webp/restaurants-interior-1.webp",
        imageAlt:
          "Evening fine-dining hall with set tables overlooking Old Tbilisi",
        whatsappTask:
          "Indoor FPV fly-through and 4K filming for a fine-dining restaurant",
        actionLabel: "Request a quote",
      },
      {
        id: "rooftop-terrace",
        title: "Rooftop Bar or Scenic Terrace",
        description:
          "Highlight terrace seating, Old Tbilisi or mountain panoramas, evening lighting, and rooftop scale filmed during golden hour.",
        resultNote:
          "Deliverables: sunset 4K orbit, Google Maps clips, and photos.",
        image: "/media/drone-service/webp/restaurants-terrace-1.webp",
        imageAlt:
          "Mountain-view open restaurant terrace captured from a drone",
        whatsappTask: "4K aerial filming for a rooftop bar or scenic terrace",
        actionLabel: "Request a quote",
      },
      {
        id: "cafe-entrance",
        title: "Hidden Courtyard Cafe or Bar",
        description:
          "Capture the courtyard approach, signage, facade, and smooth transition from street to dining room so guests recognize the entrance immediately on the map.",
        resultNote:
          "Deliverables: 30–60s orientation video and facade photo pack.",
        image: "/media/tours-360/demo-lounge-poster.webp",
        imageAlt:
          "Cozy lounge bar and cafe interior with warm ambient lighting",
        whatsappTask: "Courtyard entrance and indoor filming for a cafe or bar",
        actionLabel: "Request a quote",
      },
      {
        id: "wine-bar-kakheti",
        title: "Kakheti Winery & Wine Bar",
        description:
          "Aerial sweeps over vineyards, chateau grounds, and tasting terraces paired with a smooth fly-through of the marani and cellar for tourism portals and websites.",
        resultNote:
          "Deliverables: up to 2-min 4K film, 20+ photos, and vertical cuts.",
        image: "/media/drone-service/webp/agro-wine-1.webp",
        imageAlt:
          "Aerial view of vineyards and a winery estate in Kakheti, Georgia",
        whatsappTask: "4K drone and FPV filming for a Kakheti winery",
        actionLabel: "Request a quote",
      },
      {
        id: "hotel-restaurant",
        title: "Hotel or Resort Restaurant",
        description:
          "Connect the hotel grounds, pool deck, panoramic veranda, and main dining hall in one sequence for your website, Google Maps, and direct bookings.",
        resultNote:
          "Deliverables: 4K overview film plus a photo & video pack for listings.",
        image: "/media/drone-service/webp/hotels-resorts-5.webp",
        imageAlt:
          "Aerial view of a resort hotel with pool deck and restaurant veranda",
        whatsappTask: "Aerial filming for a hotel or resort restaurant",
        actionLabel: "Request a quote",
      },
      {
        id: "event-venue",
        title: "Banquet & Private Event Venue",
        description:
          "Show hall capacity, wedding and corporate zoning, driveway access, and parking so event planners can evaluate the venue before visiting.",
        resultNote:
          "Deliverables: showcase film, vertical cuts, and 360° aerial panorama.",
        image: "/media/drone-service/webp/events-1.webp",
        imageAlt:
          "Aerial shot of a banquet and private event venue with outdoor grounds",
        whatsappTask: "Aerial filming for a banquet or private event venue",
        actionLabel: "Request a quote",
      },
    ],
  },
  tariffs: {
    heading: "Packages for Restaurants & Wineries",
    subheading:
      "Fixed rates in GEL across Tbilisi. Kakheti and regional travel costs are quoted upfront with zero hidden fees.",
    plans: [
      {
        id: "rest-basic",
        title: "Basic Flight",
        price: "from 200 ₾",
        description:
          "On-site visit in Tbilisi, up to 45 minutes of exterior 4K filming (facade, terrace, courtyard, views), raw 4K video files, and 10+ hi-res aerial photos delivered within 24 hours.",
        whatsappTask: "Restaurant: Basic Flight package (from 200 ₾)",
        ctaLabel: "Book from 200 ₾",
      },
      {
        id: "rest-edit",
        title: "Flight & Edit",
        price: "from 350 ₾",
        description:
          "Planned flight route timed for optimal light, 30–60s edited film tailored for your website, Instagram, and Google Maps, plus 15+ edited aerial photos.",
        featured: true,
        whatsappTask: "Restaurant: Flight & Edit package (from 350 ₾)",
        ctaLabel: "Book from 350 ₾",
      },
      {
        id: "rest-full",
        title: "Full Package: 4K + FPV",
        price: "from 700 ₾",
        description:
          "Exterior 4K aerials combined with a smooth indoor FPV fly-through (entrance, bar, seating, terrace), hero film up to 2 min, vertical Reels cuts, 20+ photos, and Google Maps clips.",
        whatsappTask: "Restaurant: Full Package 4K + FPV (from 700 ₾)",
        ctaLabel: "Book from 700 ₾",
      },
    ],
    addonsLine:
      "Add-ons: Reels editing from 150 ₾ · 360° aerial panorama from 80 ₾",
  },
  process: {
    heading: "How We Work",
    steps: [
      {
        num: "01",
        title: "Brief & Channels",
        description:
          "Confirm your venue layout (facade, terrace, bar, dining room) and target platforms: website, Google Maps, Instagram Reels, Wolt, or Glovo.",
      },
      {
        num: "02",
        title: "15-Min GCAA Check & Lighting Window",
        description:
          "Check your pin on the GCAA airspace map prior to dispatch and pick optimal light — crisp morning light for courtyards or golden hour for rooftop terraces.",
      },
      {
        num: "03",
        title: "Filming Before Opening or Off-Peak",
        description:
          "Shoot during quiet hours without interrupting kitchen prep or service, walking the indoor FPV path with your manager before takeoff.",
      },
      {
        num: "04",
        title: "Folder-Sorted Delivery",
        description:
          "Deliver raw 4K footage and photos in 24h, or edited 16:9 web cuts, 9:16 Reels, and Google Maps clips sorted by channel folder within 24–48 hours.",
      },
    ],
  },
  answerCapsulesTitle: "Quick Answers on Restaurant Drone Filming",
  answerCapsules: [
    {
      question:
        "How much does restaurant drone filming cost and what are the 3 packages?",
      answer:
        "Three fixed GEL packages: Basic Flight from 200 ₾, Flight & Edit from 350 ₾, and Full Package: 4K + FPV from 700 ₾. Add-ons: Reels editing from 150 ₾ and 360° aerial panorama from 80 ₾.",
    },
    {
      question: "Which platforms and formats are covered in one visit?",
      answer:
        "A single shoot delivers 16:9 4K video for your website, 9:16 vertical cuts for Reels and TikTok, short clips for Google Maps, and hi-res photos for Wolt and Glovo — all sorted into clean folders.",
    },
    {
      question:
        "How does indoor FPV filming work and what needs to be prepared?",
      answer:
        "Before takeoff, we walk the exact route with your manager (entrance, dining hall, bar, terrace) to check framing and lighting. Set tables and turned-on interior lights are all we need — no furniture moves required.",
    },
    {
      question:
        "How long does the shoot take and how fast are files delivered?",
      answer:
        "Exterior flights take up to 45 minutes; combined 4K + FPV shoots run 1.5–3 hours. Raw 4K files and photos are delivered via direct cloud link within 24 hours; edited cuts arrive in 24–48 hours (3–5 business days for multi-zone estates).",
    },
  ],
  underwater: {
    heading: "Airspace Rules, Delivery Formats & Coverage",
    subheading:
      "Key production details for restaurant managers, winery owners, and event venues before booking.",
    references: [
      {
        id: "rest-gcaa",
        title: "Tbilisi Airspace & GCAA Open Category Rules",
        summary:
          "We operate strictly under GCAA Open Category (up to 120m VLOS) with a 15-minute restriction check before dispatch and no special permits required.",
        bullets: [
          "We do not file commercial special-permit applications for restricted zones and do not fly outdoors within 6 km of airports, over government sites, or over crowds.",
          "If your facade or terrace sits inside a restricted central buffer, we recommend a legal alternative upfront: a permitted nearby vantage point, indoor FPV fly-through, or a 360° virtual tour.",
          "Across Old Tbilisi, Sololaki, and Mtatsminda, we plan around elevation drops, overhead wires, and sunset shadow lines.",
        ],
      },
      {
        id: "rest-formats",
        title:
          "Ready-to-Upload Formats for Web, Social, Google Maps, Wolt & Glovo",
        summary:
          "Every channel receives ready-to-upload photos and video clips sorted by folder, with zero manual re-encoding.",
        bullets: [
          "4K MP4 (16:9, H.264/H.265) for hero website headers, investor decks, and in-venue screens.",
          "9:16 vertical edits for Instagram Reels, TikTok, and YouTube Shorts.",
          "Hi-res JPG photos and short clips for Google Maps (publishing on Google Maps carries no recurring fee under Google rules), plus clean facade and seating shots for Wolt and Glovo.",
        ],
      },
      {
        id: "rest-standards",
        title: "Breus Media Production Standards for Hospitality",
        summary:
          "Breus Media — Interactive Web Products Studio: guest-journey framing filmed smoothly during off-peak hours.",
        bullets: [
          "1. Follow the real guest journey from street arrival and signage to seating, bar, and terrace panorama.",
          "2. Film prior to opening or between seating waves so kitchen and floor staff work undisturbed.",
          "3. Preserve natural daylight and warm interior ambiance without harsh artificial filters.",
          "4. Respect guest privacy by scheduling indoor FPV flights when dining rooms are clear.",
          "5. Deliver via direct cloud link organized into clean channel-ready folders.",
        ],
      },
      {
        id: "rest-districts",
        title: "Tbilisi Districts & Regional Coverage",
        summary:
          "On-site coverage across Tbilisi dining neighborhoods and Georgia's main wine regions.",
        tags: [
          "Old Tbilisi",
          "Sololaki",
          "Mtatsminda",
          "Vera",
          "Vake",
          "Saburtalo",
          "Didi Dighomi",
          "Avlabari",
          "Chugureti",
          "Marjanishvili",
          "Orbeliani",
          "Lisi",
          "Kakheti",
          "Mtskheta & Greater Tbilisi",
        ],
      },
    ],
    faqHeading: "6 Frequently Asked Questions",
    faq: [
      {
        question: "Do we need to close the restaurant during filming?",
        answer:
          "No. We schedule shoots before opening hours or during quiet off-peak windows so your kitchen and floor service run normally.",
      },
      {
        question:
          "Is indoor FPV drone filming safe inside the dining room, near the bar and open kitchen?",
        answer:
          "Yes. We use a compact indoor FPV drone with full propeller guards, film during quiet hours with no guests along the flight path, and keep safe clearance from fixtures and open flames.",
      },
      {
        question:
          "Do you travel to wineries in Kakheti and venues outside Tbilisi?",
        answer:
          "Yes. We film wineries, chateaus, and restaurants across Kakheti (Telavi, Sighnaghi, Tsinandali, Kvareli), Mtskheta, and all of Georgia, with travel quoted upfront.",
      },
      {
        question: "Are special permits needed to fly in central Tbilisi?",
        answer:
          "We operate within GCAA Open Category (120m VLOS) with no special permits and verify your address on the restriction map in 15 minutes. Near embassies or restricted zones, we propose a legal nearby vantage point or indoor FPV.",
      },
      {
        question:
          "Is there a recurring fee for Google Maps, and can video be embedded via iframe on Booking.com or Airbnb?",
        answer:
          "Publishing on Google Maps carries no recurring fee under Google rules. For Booking.com and Airbnb, we deliver compliant photo and video files, and never promise iframe embedding because those platforms do not support it.",
      },
      {
        question:
          "What happens in bad weather, and do you work on B2B contracts in GEL?",
        answer:
          "If high wind or rain affects outdoor flight safety, we reschedule the exterior shoot to the next clear day at no extra cost (indoor FPV can proceed on schedule). We work under B2B agreements with fixed pricing in ₾.",
      },
    ],
  },
  leadForm: {
    heading: "Discuss Your Restaurant Shoot",
    subheading:
      "Share your district and venue format — we run a 15-minute GCAA check and recommend the right package.",
    defaultTask: "Restaurant 4K drone and indoor FPV filming in Tbilisi",
    taskPlaceholder:
      "District (Vake, Sololaki, Old Tbilisi) or Kakheti, indoor/terrace scope, and preferred date",
  },
  related: {
    heading: "Related Services",
    items: [
      {
        id: "rel-aerial-hotels",
        title: "Hotels & Resorts Aerial Filming",
        description:
          "4K aerial coverage of hotel grounds, pools, spas, and rooms to drive direct bookings.",
        image: "/media/drone-service/webp/hotels-resorts-5.webp",
        imageAlt: "Resort hotel and pool deck photographed from a drone",
        serviceId: "aerial-hotels",
        whatsappTask: "Aerial filming for a hotel or resort complex",
      },
      {
        id: "rel-360-restaurants",
        title: "360° Tours for Restaurants",
        description:
          "Interactive panoramic walkthroughs of dining halls, terraces, and banquet rooms.",
        image: "/media/tours-360/demo-lounge-poster.webp",
        imageAlt: "Restaurant lounge interior prepared for a 360° tour",
        serviceId: "tours-360-restaurants",
        whatsappTask: "360° virtual tour for a restaurant or bar in Tbilisi",
      },
      {
        id: "rel-aerial-hub",
        title: "4K Aerial & FPV Filming",
        description:
          "All drone and FPV scenarios across Tbilisi and Georgia for hospitality, tourism, events, and real estate.",
        image: "/media/drone-service/webp/restaurants-3.webp",
        imageAlt: "Sunset aerial view of a terrace restaurant in Tbilisi",
        serviceId: "aerial",
        whatsappTask: "4K aerial and FPV filming for business in Georgia",
      },
    ],
  },
  schema: {
    serviceName: "Restaurant Drone & FPV Filming in Tbilisi & Kakheti",
    serviceType: "Restaurant Drone Photography and Indoor FPV Videography",
    description: DESC_EN,
    priceCurrency: "GEL",
    lowPrice: "200",
    highPrice: "700",
    offerCount: "3",
    areaServed: [
      "Tbilisi",
      "Old Tbilisi",
      "Sololaki",
      "Mtatsminda",
      "Vake",
      "Kakheti",
      "Georgia",
    ],
  },
};
