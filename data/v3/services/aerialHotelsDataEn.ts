import type { ServicePageData } from "./types";

const DESC_EN =
  "4K aerial photography, video, and indoor FPV flythroughs for hotels, wine estates, mountain resorts, and aparthotels across Tbilisi, Kakheti, Kazbegi, Gudauri, and Bakuriani. Fixed Tbilisi packages from 200 ₾ to 700 ₾ under GCAA Open Category rules.";

export const aerialHotelsDataEn: ServicePageData = {
  id: "aerial-hotels",
  level: 3,
  canonicalPath: "/v3/en/aerial/hotels",
  meta: {
    title: "Hotel & Resort Drone Filming in Tbilisi & Georgia | Breus Media",
    description: DESC_EN,
  },
  breadcrumbs: [
    { label: "Home", href: "/v3-preview" },
    { label: "Aerial Filming", href: "/v3/en/aerial" },
    { label: "Hotels & Resorts" },
  ],
  hero: {
    title: "Hotel & Resort Drone Filming in Tbilisi & Across Georgia",
    subtitle:
      "Show guests your grounds, pool, panoramic views, and interiors before they book. Exterior 4K aerial filming and smooth indoor FPV flythroughs — ready-to-publish assets for your website, Booking, Airbnb, and social channels in one visit.",
    primaryCtaLabel: "",
    primaryWhatsappTask: "Hotel or resort aerial filming in Georgia",
    anchorCtaLabel: "",
    image: "/media/drone-service/webp/hotels-resorts-5.webp",
    imageAlt: "Mountain resort hotel and surrounding grounds filmed from above at sunrise",
  },
  facts: [],
  proofStats: [
    {
      category: "Listing Trust",
      metric: "2.7x higher hotel trust",
      description:
        "A complete Google Business Profile with photos and video earns significantly stronger guest confidence on maps.",
      source: "Google Business Profile",
    },
    {
      category: "Guest Visits",
      metric: "70% more likely to attract a visit",
      description:
        "Complete photo and video coverage makes travelers noticeably more likely to move from discovery to a visit.",
      source: "Google Business Profile",
    },
    {
      category: "Direct Bookings",
      metric: "1.5–2.5% average hotel website conversion",
      description:
        "Clear aerial overviews of grounds and room views help keep guests on your direct booking channel without OTA fees.",
      source: "Hotel Tech Report",
    },
  ],
  scenarios: {
    heading: "Aerial Filming Scenarios for Hotels, Wine Estates & Resorts",
    subheading: "",
    columns: 3,
    items: [
      {
        id: "boutique-tbilisi",
        title: "City Boutique Hotel (Tbilisi)",
        description:
          "Highlight the facade, rooftop terrace, street placement, and Old Tbilisi skyline so guests immediately understand location and surroundings.",
        resultNote:
          "Deliverables: 4K overview film, vertical social cuts, and aerial photo set.",
        // TODO: replace with dedicated Tbilisi boutique hotel rooftop .webp when available
        image: "/media/drone-service/webp/restaurants-terrace-1.webp",
        imageAlt: "Rooftop terrace and Tbilisi cityscape captured from above",
        whatsappTask: "Aerial filming for a city boutique hotel in Tbilisi",
        actionLabel: "Request a quote →",
      },
      {
        id: "wine-hotel-kakheti",
        title: "Wine Estate & Hotel in Kakheti",
        description:
          "Capture vineyard scale, marani cellar buildings, and Alazani Valley panoramas in warm sunset light — from entrance driveway to view terraces.",
        resultNote:
          "Deliverables: hero film, 3–5 short social clips, and 20+ edited photos.",
        image: "/media/drone-service/webp/agro-wine-1.webp",
        imageAlt: "Kakheti wine hotel and vineyards filmed from above at sunset",
        whatsappTask: "Aerial filming for a wine hotel and estate in Kakheti",
        actionLabel: "Request a quote →",
      },
      {
        id: "mountain-resort",
        title: "Mountain Resort (Kazbegi, Gudauri, Bakuriani)",
        description:
          "Film mountain peaks, ski slopes, approach roads, and overhead room views. Includes a weather backup day at no extra rescheduling fee.",
        resultNote:
          "Deliverables: panoramic showcase film, web clips, and weather backup window.",
        image: "/media/drone-service/webp/hotels-resorts-5.webp",
        imageAlt: "Mountain resort hotel nestled in the Caucasus peaks from above",
        whatsappTask: "Aerial filming for a mountain hotel in Kazbegi, Gudauri, or Bakuriani",
        actionLabel: "Request a quote →",
      },
      {
        id: "aparthotel-airbnb",
        title: "Aparthotel & Airbnb Portfolio",
        description:
          "Refresh photo and video assets for multiple apartments or cottages in a single visit: building entry, elevation views, and smooth interior flow.",
        resultNote:
          "Deliverables: aerial photo pack and short clips organized per unit.",
        // TODO: replace with dedicated aparthotel/Airbnb exterior .webp if needed
        image: "/media/drone-service/webp/real-estate-1.webp",
        imageAlt: "Aparthotel and residential complex viewed from above at dusk",
        whatsappTask: "Batch filming for an aparthotel or Airbnb portfolio",
        actionLabel: "Request a quote →",
      },
      {
        id: "travel-operators",
        title: "Travel Projects & Tour Operators",
        description:
          "Connect partner hotels, scenic landscapes, mountain roads, and viewpoints in one cohesive pace for seasonal Georgia travel campaigns.",
        resultNote:
          "Deliverables: route promo film and vertical social media series.",
        image: "/media/drone-service/webp/tourism-6.webp",
        imageAlt: "Scenic mountain valley and Georgian travel route filmed from above",
        whatsappTask: "Aerial filming for a travel project and partner hotels",
        actionLabel: "Request a quote →",
      },
      {
        id: "hotel-chain",
        title: "International Hotel Brand",
        description:
          "Execute strictly against English brand guidelines and shot lists under GCAA rules — consistent angles, natural light, and clear reporting.",
        resultNote:
          "Deliverables: clean 4K masters and cutdowns compliant with brand standards.",
        // TODO: replace with dedicated international hotel chain exterior .webp when available
        image: "/media/drone-service/webp/drone-facade-2.webp",
        imageAlt: "Modern hotel facade and glass elevation filmed from above",
        whatsappTask: "Hotel chain aerial filming to English brand guidelines",
        actionLabel: "Request a quote →",
      },
    ],
  },
  answerCapsulesTitle: "Quick Answers on Hotel Aerial Filming",
  answerCapsules: [
    {
      question: "What does a hotel receive from a single shoot?",
      answer:
        "Exterior 4K coverage of your facade and grounds, an optional indoor FPV flythrough across the lobby, restaurant, and pool, plus a full photo set sorted into folders for your website, Booking, Google Maps, and social media.",
    },
    {
      question: "Why do countryside and mountain hotels need aerial footage?",
      answer:
        "Ground cameras cannot show full estate boundaries, access roads, pool decks, vineyards, or surrounding mountain ridges. Thirty seconds of aerial video gives guests immediate spatial context.",
    },
    {
      question: "How do you film without disrupting operations or guest privacy?",
      answer:
        "Flights run at sunrise or during quiet post-breakfast hours. We never block reception or dining service, and indoor flythrough routes are timed and framed to exclude guest faces.",
    },
    {
      question: "How do Tbilisi packages and regional trips work?",
      answer:
        "Tbilisi shoots use fixed packages at 200 / 350 / 700 ₾ with city travel included. For Kakheti, Kazbegi, Gudauri, and Bakuriani, we quote logistics upfront and include a weather backup day at no rescheduling fee.",
    },
  ],
  tariffs: {
    heading: "Packages & Pricing",
    subheading:
      "Fixed rates in GEL for Tbilisi properties. City travel is included; regional logistics are quoted upfront by route.",
    plans: [
      {
        id: "hotels-basic",
        title: "Essential Flight",
        price: "from 200 ₾",
        description:
          "On-site visit in Tbilisi with up to 45 minutes of exterior 4K filming (facade, grounds, pool, surrounding views). Raw 4K MP4 clips and 10+ aerial photos delivered via Google Drive within 24 hours.",
        whatsappTask: "Hotels: Essential Flight package (from 200 ₾)",
        ctaLabel: "Choose from 200 ₾ →",
      },
      {
        id: "hotels-edit",
        title: "Flight & Edit",
        price: "from 350 ₾",
        description:
          "Planned flight path, a 30–60s edited film in 16:9 or 9:16, 15+ retouched photos, stabilization, and balanced light matching. Includes 1 revision round, delivered in 3–5 business days.",
        featured: true,
        whatsappTask: "Hotels: Flight & Edit package (from 350 ₾)",
        ctaLabel: "Choose from 350 ₾ →",
      },
      {
        id: "hotels-full-fpv",
        title: "Full Package: 4K + FPV",
        price: "from 700 ₾",
        description:
          "Exterior 4K aerials plus a smooth indoor FPV flythrough of your lobby, view suites, pool, and terrace. Includes a hero film up to 2–3 min, Reels/Shorts, 20+ photos, a 360° aerial panorama, and Google Maps assets.",
        whatsappTask: "Hotels: Full Package: 4K + FPV (from 700 ₾)",
        ctaLabel: "Choose from 700 ₾ →",
      },
    ],
    addonsLine: "Add-ons: Reels from 150 ₾ · 360° aerial panorama from 80 ₾",
  },
  process: {
    heading: "How Hotel Filming Works",
    steps: [
      {
        num: "01",
        title: "Brief & 15-Min GCAA Airspace Check",
        description:
          "Confirm priority zones, distribution channels, and shot list. We verify your coordinates on the GCAA map in 15 minutes and lock a weather backup day for mountain resorts.",
      },
      {
        num: "02",
        title: "On-Site Filming in Quiet Hours",
        description:
          "We shoot for 45 minutes to 3 hours at sunrise or after breakfast without blocking reception, kitchen, or housekeeping, keeping guest faces out of frame.",
      },
      {
        num: "03",
        title: "Editing, Stabilization & Channel Sorting",
        description:
          "We assemble crisp cuts, stabilize motion, balance exposure and lighting across shots, and organize every file into dedicated channel folders.",
      },
      {
        num: "04",
        title: "Google Drive Delivery",
        description:
          "Essential Flight raw assets arrive within 24 hours; edited packages are delivered in 3–7 business days with 1 revision round included.",
      },
    ],
  },
  underwater: {
    heading: "Flight Rules, Formats & FAQs",
    subheading:
      "Operational standards for hotel managers, marketing leads, and aparthotel owners across Georgia.",
    references: [
      {
        id: "hotels-gcaa",
        title: "GCAA Flight Rules & Mountain Weather Backup",
        summary:
          "We fly strictly within GCAA Open Category limits (up to 120 m altitude, direct line of sight (VLOS)) after a 15-minute pre-booking coordinate check.",
        bullets: [
          "No-fly restrictions without exception: no outdoor flights within 6 km of airports, over government or military facilities, or over crowds.",
          "Transparent permit policy: we do not file commercial special-permit applications for restricted airspace — if a pin is restricted, we recommend legal alternatives upfront: a nearby public vantage point, indoor FPV flythrough, 360° tour, or ground filming.",
          "Mountain weather policy: Kazbegi, Gudauri, and Bakuriani bookings include a standby weather day at zero rescheduling cost.",
        ],
      },
      {
        id: "hotels-formats",
        title: "Channels & Google Drive Delivery Folders",
        summary:
          "Files are pre-formatted so your hospitality team can upload directly without re-encoding.",
        bullets: [
          "Website folder: 16:9 4K MP4 masters plus lightweight JPG/WebP photos for fast page loads.",
          "Booking & Airbnb folder: wide exterior, amenity, and room-view stills sized for OTA photo galleries.",
          "Social Media folder: 9:16 vertical edits ready for Reels, Shorts, and messaging apps.",
          "Google Maps folder: short highlight clip, curated stills, and a 360° aerial panorama; Archive folder holds unedited 4K masters.",
        ],
      },
      {
        id: "hotels-geo",
        title: "Coverage Across Georgia",
        summary:
          "On-location filming in the capital and Georgia's core hospitality and wine regions.",
        bullets: [
          "Tbilisi: city travel is built into all fixed package rates.",
          "Kakheti: Telavi, Sighnaghi, Tsinandali, and Kvareli — wine chateaus, marani cellars, and valley estates.",
          "Mountain resorts: Kazbegi and Stepantsminda, Gudauri, and Bakuriani with planned wind windows and a weather backup day.",
          "Aparthotels & Airbnb nationwide: single boutique properties or multi-unit shoots completed in one scheduled day.",
        ],
      },
      {
        id: "hotels-directions",
        title: "Hospitality Aerial Filming Specialties",
        summary:
          "Core accommodation formats we film across Tbilisi and Georgia's resort regions.",
        tags: [
          "Tbilisi Boutique Hotels",
          "Kakheti Wine Chateaus",
          "Mountain Resorts",
          "Aparthotels & Airbnb",
          "Travel Projects",
          "Hotel Chains",
        ],
      },
    ],
    faqHeading: "6 Frequently Asked Questions",
    faq: [
      {
        question:
          "How does an indoor hotel FPV flythrough differ from exterior 4K drone filming?",
        answer:
          "Exterior 4K filming captures building architecture, grounds, pool areas, and surrounding views from high altitude. An indoor FPV flythrough uses a compact ducted-propeller aircraft to glide smoothly in one continuous take through your lobby, dining room, view suite, and out onto the terrace.",
      },
      {
        question:
          "Which file formats and usage rights are included for Booking, Airbnb, and paid ads?",
        answer:
          "You receive MP4 (H.264/H.265) in 16:9 and 9:16 plus JPG/WebP stills organized by platform folder. Your hotel receives full commercial usage rights across your website, OTA listings, social media, and ad campaigns.",
      },
      {
        question:
          "How long does filming take on property, and when are files ready?",
        answer:
          "An Essential Flight exterior shoot takes about 45 minutes on site; combined exterior 4K and indoor FPV shoots take 1.5 to 3 hours. Raw files are delivered within 24 hours, and edited packages take 3–5 business days (up to 7 business days for large multi-building resorts).",
      },
      {
        question:
          "What aviation rules (GCAA) govern hotel drone filming in Georgia?",
        answer:
          "All outdoor flights follow GCAA Open Category rules: maximum 120 m altitude within direct line of sight, safe clearance from uninvolved people, and strict avoidance of 6 km airport zones and government facilities. We verify every pin in 15 minutes before confirming dates.",
      },
      {
        question:
          "Can we film multiple properties in one trip and pay via B2B contract?",
        answer:
          "Yes. For hospitality groups, aparthotel operators, and tour companies, we combine several nearby properties into a single production schedule and quote. We work under a registered Individual Entrepreneur B2B contract with invoice, completion act, and GEL bank transfer.",
      },
      {
        question:
          "How should the hotel team prepare rooms and grounds before arrival?",
        answer:
          "About 20 minutes before we arrive, clear service carts, cables, and cleaning gear from terraces and pool decks, open curtains in model rooms, switch on warm uniform lighting in the lobby, and brief front-desk staff on our flight route.",
      },
    ],
  },
  leadForm: {
    heading: "Discuss Your Hotel Shoot",
    subheading:
      "Share your property location and format — we verify the GCAA zone in 15 minutes and prepare an exact quote.",
    defaultTask: "Hotel or resort aerial filming in Georgia",
    taskPlaceholder:
      "City or resort (Tbilisi, Kakheti, Kazbegi, Gudauri), property type, and preferred dates",
    formatOptions: {
      label: "Property format",
      items: [
        "City hotel",
        "Wine hotel",
        "Mountain resort",
        "Aparthotel/Airbnb",
        "Georgia region",
      ],
      defaultItem: "City hotel",
    },
  },
  related: {
    heading: "Related Services for Hotels",
    items: [
      {
        id: "rel-360-hotels",
        title: "360° Virtual Tours for Hotels & Glamping",
        description:
          "Interactive panoramas of room categories, lobbies, spas, and terraces for direct website bookings and Google Maps.",
        image: "/media/tours-360/demo-hotel-poster.webp",
        imageAlt: "Hotel room interior prepared for a 360° virtual tour",
        serviceId: "tours-360-hotels",
        whatsappTask: "360° virtual tour for a hotel or glamping site in Georgia",
      },
      {
        id: "rel-aerial",
        title: "4K Aerial & FPV Filming in Georgia",
        description:
          "Full range of commercial drone services across Georgia: resorts, wineries, travel routes, and architecture.",
        image: "/media/drone-service/webp/tourism-6.webp",
        imageAlt: "Georgian mountain landscape captured from above",
        serviceId: "aerial",
        whatsappTask: "4K aerial and FPV filming for business in Georgia",
      },
      {
        id: "rel-aerial-restaurants",
        title: "Restaurant & Winery Aerial Filming",
        description:
          "Drone and indoor FPV coverage of hotel restaurants, rooftop terraces, and marani cellars without service disruption.",
        image: "/media/drone-service/webp/restaurants-3.webp",
        imageAlt: "Rooftop restaurant terrace overlooking Tbilisi at sunset",
        serviceId: "aerial-restaurants",
        whatsappTask: "Aerial and indoor FPV filming for a hotel restaurant",
      },
      {
        id: "rel-ai-studio",
        title: "AI Packaging & Room Refresh",
        description:
          "Virtual room styling, design previews, and listing photo upgrades without renovation downtime.",
        image: "/media/ai-studio/hero-apartment-after.webp",
        imageAlt: "Upgraded apartment interior concept",
        serviceId: "ai-studio",
        whatsappTask: "AI packaging and staging for hotel rooms",
      },
    ],
  },
  schema: {
    serviceName: "Hotel & Resort Drone Filming in Tbilisi & Georgia",
    serviceType: "Hotel and Resort Drone Photography and Indoor FPV Videography",
    description: DESC_EN,
    priceCurrency: "GEL",
    lowPrice: "200",
    highPrice: "700",
    offerCount: "3",
    areaServed: [
      "Tbilisi",
      "Kakheti",
      "Kazbegi",
      "Gudauri",
      "Bakuriani",
      "Georgia",
    ],
  },
};
