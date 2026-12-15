import type { Tours360FormatsData } from "@/components/v3/tours360/Tours360FormatsSection";
import type { ServicePageData } from "./types";

export const tours360FormatsDataEn: Tours360FormatsData = {
  heading: "Two Publishing Formats",
  subheading:
    "Both deliverables can be captured in a single visit — we define hosting terms and platform capabilities clearly upfront.",
  items: [
    {
      id: "google-maps",
      eyebrow: "Format A",
      title: "Google Maps (Street View)",
      badge: "No hosting subscription fee",
      summary:
        "Guests step inside your space directly from Google Search and Maps to inspect the interior, seating, and entrance before visiting.",
      bullets: [
        "Publishing and geo-pinning panoramas to your verified Google Business Profile with transition arrow checks.",
        "Hosted on Google servers with no recurring hosting fee from Breus Media.",
        "Publication timeline, moderation, and navigation arrow rendering are governed by Google platform rules.",
      ],
    },
    {
      id: "website-tour",
      eyebrow: "Format B",
      title: "Interactive Website Tour",
      badge: "Year 1 cloud & file archive included",
      summary:
        "Standalone web tour with zone labels, room-to-room navigation, and an in-tour WhatsApp button (included in all web tours; Full Property also adds info cards and multiple routes).",
      bullets: [
        "Direct link for MyHome.ge, SS.ge, and WhatsApp chats plus lightweight embed code for your own website.",
        "Includes Year 1 cloud hosting, ready panorama archive, standalone offline/self-hosted build, and 1 revision round.",
        "After Year 1, renew cloud hosting (~100 ₾/year) or move the standalone build to your own server.",
      ],
    },
  ],
  footnote:
    "Booking platforms: for Booking.com we prepare 2:1 spherical 360° panoramas under 8 MB for your property gallery alongside wide stills; for Airbnb we export crisp rectilinear 2D photos and a direct tour link to share after booking.",
};

export const tours360DataEn: ServicePageData = {
  id: "tours-360",
  level: 2,
  canonicalPath: "/v3/en/tours-360",
  meta: {
    title: "360° Virtual Tours for Business in Georgia — Google Maps & Web | Breus Media",
    description:
      "Interactive 360° tours in Tbilisi and across Georgia: Google Maps Street View publishing and web tours for websites, MyHome.ge, SS.ge, and WhatsApp. From 200 ₾, delivery from 24 hours.",
  },
  breadcrumbs: [
    { label: "Home", href: "/v3-preview" },
    { label: "360° Tours" },
  ],
  hero: {
    title: "Interactive 360° Tours for Business in Georgia",
    subtitle:
      "One visit, two deliverables: Google Maps Street View and an interactive web tour for your site and WhatsApp.",
    primaryCtaLabel: "",
    primaryWhatsappTask: "Interactive 360° virtual tour for business in Georgia",
    anchorCtaLabel: "",
    image: "/media/tours-360/demo-lounge-poster.webp",
    imageAlt: "Interactive 360° interior tour demo by Breus Media",
  },
  facts: [],
  tariffs: {
    heading: "Pricing",
    subheading:
      "Fixed GEL packages across Tbilisi based on viewpoint count (1 point = 1 room or zone). Regional travel is quoted upfront.",
    plans: [
      {
        id: "start",
        title: "Start",
        price: "from 200 ₾",
        description: "Up to 6 points · apartment, cafe, studio",
        features: [
          "1 channel: Google Maps or web tour",
          "All transition arrows verified",
          "Ready in 24–48 hours",
        ],
        whatsappTask: "Start 360° Tour package (from 200 ₾)",
        ctaLabel: "Choose Start →",
      },
      {
        id: "standard",
        title: "Standard",
        badge: "Best value",
        price: "from 400 ₾",
        description: "Up to 15 points · restaurant, clinic, showroom, villa",
        features: [
          "Both channels in 1 shoot: Google Maps + web tour",
          "Website embed + link for MyHome.ge & SS.ge",
          "Ready in 48–72 hours",
        ],
        featured: true,
        whatsappTask: "Standard 360° Tour package (from 400 ₾)",
        ctaLabel: "Choose Standard →",
      },
      {
        id: "full-object",
        title: "Full Property",
        price: "from 700 ₾",
        description: "Up to 25 points · hotel, resort, multi-floor (25+ custom)",
        features: [
          "Google Maps + web tour + print QR code",
          "Multiple routes & interactive info cards",
          "Ready in 3–5 days",
        ],
        whatsappTask: "Full Property 360° Tour package (from 700 ₾)",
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
      category: "Real Estate",
      metric: "+49% saves · +43% views",
      description:
        "Property listings featuring a 3D virtual tour and interactive floor plan.",
      source: "Zillow 3D Home, 2026",
    },
    {
      category: "Rentals & Remote Buyers",
      metric: "81% want a virtual tour first",
      description:
        "Prefer exploring a property online before visiting; +14% lift in inquiry conversion.",
      source: "Apartments.com, 2025",
    },
    {
      category: "Hotels, Restaurants & Maps",
      metric: "2× higher booking interest",
      description:
        "Hotel and restaurant listings with photos and a 360° tour on Google Maps; 41% of searches lead to a visit.",
      source: "Google / Ipsos MediaCT",
    },
  ],
  answerCapsulesTitle: "Quick Answers on 360° Tours",
  answerCapsules: [
    {
      question: "How much does a 360° tour cost in Tbilisi?",
      answer:
        "Starting at 200 ₾ for up to 6 points, 400 ₾ for up to 15 points, and 700 ₾ for up to 25 points. Each additional shooting point is +25 ₾.",
    },
    {
      question: "How fast is delivery and how long does filming take?",
      answer:
        "On-site capture takes 1–2 hours during quiet hours (up to 3 hours for larger venues). Delivery ranges from 24–48 hours to 3–5 business days depending on scope.",
    },
    {
      question: "Where can I publish the 360° tour?",
      answer:
        "On Google Maps Street View, embedded on your website, or shared via direct link on MyHome.ge, SS.ge, and WhatsApp. For Booking.com we deliver 2:1 panoramas under 8 MB; for Airbnb — 2D stills plus a post-booking link.",
    },
    {
      question: "Does it work for remote buyers and international guests?",
      answer:
        "Yes — remote guests and investors can walk through rooms and halls directly on their phone with no app required, qualifying interest upfront and filtering out unproductive visits.",
    },
  ],
  captureZones: {
    heading: "What We Capture by Venue Type",
    items: [
      {
        venueType: "Apartments & Residential Complexes",
        zones:
          "entrance and courtyard, living-kitchen area, bedrooms, bathroom, balcony or terrace view, lobby, and parking.",
      },
      {
        venueType: "Hotels & Glamping",
        zones:
          "reception and lobby, key room categories, breakfast area, terrace, pool, or cabin exterior view.",
      },
      {
        venueType: "Restaurants & Bars",
        zones:
          "facade and entrance, main dining hall, bar counter, outdoor terrace, private dining rooms, and wine display.",
      },
      {
        venueType: "Clinics & Showrooms",
        zones:
          "waiting lounge, reception and treatment rooms, product displays, fitting or demo areas.",
      },
      {
        venueType: "Offices & Coworking Spaces",
        zones:
          "open-plan workspace, meeting rooms, lounge and coffee area, phone booths, and reception entrance.",
      },
    ],
  },
  scenarios: {
    heading:
      "We film real estate, hotels, restaurants, clinics, showrooms, and offices across Georgia",
    subheading: "",
    columns: 3,
    items: [
      {
        id: "real-estate",
        title: "Real Estate & Apartments",
        description:
          "Apartments, villas, and residential layouts with a direct link for MyHome.ge, SS.ge, and remote international buyers.",
        image: "/media/gazeta/360-real-estate-2.png",
        imageAlt: "Evening apartment bedroom panorama for a 360° virtual tour",
        serviceId: "tours-360-real-estate",
        whatsappTask: "360° tour for real estate and apartments in Georgia",
        actionLabel: "Discuss for real estate →",
      },
      {
        id: "hotels",
        title: "Hotels & Glamping",
        description:
          "Room categories, lobby, spa, and grounds for your hotel website, Google Maps, Booking.com gallery, and guest inquiries.",
        image: "/media/drone-service/webp/hotels-resorts-5.webp",
        imageAlt: "Mountain hotel with open terrace overlooking the Caucasus",
        serviceId: "tours-360-hotels",
        whatsappTask: "360° tour for a hotel or glamping resort in Georgia",
        actionLabel: "Explore section →",
      },
      {
        id: "restaurants",
        title: "Restaurants & Wine Bars",
        description:
          "Main dining hall, wine room, outdoor terrace, and private tables so guests pick their seating for dinner or events.",
        image: "/media/drone-service/webp/restaurants-3.webp",
        imageAlt: "Scenic restaurant terrace in Tbilisi during evening light",
        whatsappTask: "360° tour for a restaurant or wine bar in Tbilisi",
        actionLabel: "Discuss for restaurants →",
      },
      {
        id: "clinics",
        title: "Clinics & Beauty Studios",
        description:
          "Reception desk, clean treatment rooms, and modern equipment — helping patients feel comfortable before their first visit.",
        image: "/media/tours-360/scenario-clinic.webp",
        imageAlt: "Bright modern clinic treatment room for a 360° virtual tour",
        whatsappTask: "360° tour for a clinic or salon in Tbilisi",
        actionLabel: "Discuss for clinics →",
      },
      {
        id: "showrooms",
        title: "Showrooms & Retail Spaces",
        description:
          "Auto dealerships, furniture galleries, fitness clubs, and retail floors to showcase layouts and display inventory.",
        image: "/media/tours-360/scenario-showroom.webp",
        imageAlt: "Modern showroom and exhibition space for a 360° virtual tour",
        whatsappTask: "360° tour for a showroom or commercial hall",
        actionLabel: "Discuss for showrooms →",
      },
      {
        id: "offices",
        title: "Offices, Coworking & Campuses",
        description:
          "Meeting rooms, open workspaces, lecture halls, and campuses so tenants and teams can review layouts remotely.",
        image: "/media/tours-360/scenario-office.webp",
        imageAlt: "Contemporary office and meeting room for a 360° virtual tour",
        whatsappTask: "360° tour for an office, coworking space, or campus",
        actionLabel: "Discuss for offices →",
      },
    ],
  },
  process: {
    heading: "4-Step Workflow",
    steps: [
      {
        num: "01",
        title: "Viewpoint Plan & Scheduling",
        description:
          "We confirm the list of rooms, entrances, and viewpoints, and book pre-opening, quiet hours, or zone-by-zone capture.",
      },
      {
        num: "02",
        title: "On-Site Capture",
        description:
          "We shoot every viewpoint on an Insta360 X5 in HDR: typically 1–2 hours, or up to 3 hours for larger properties up to 25 points, without closing for the day.",
      },
      {
        num: "03",
        title: "Stitching & Route Assembly",
        description:
          "We level horizons and balance exposure, link viewpoints into a clear route, add zone labels and a WhatsApp button (all web tours), plus info cards and multi-route navigation in Full Property.",
      },
      {
        num: "04",
        title: "Publishing & File Handover",
        description:
          "We publish to Google Maps and/or deliver the standalone build and website link according to your chosen package. One revision round is included.",
      },
    ],
  },
  underwater: {
    heading: "Specifications, Platforms & Reference",
    subheading:
      "Capture parameters, third-party platform rules, hosting terms, and service coverage across Tbilisi and Georgia.",
    references: [
      {
        id: "business-tasks",
        title: "Business Outcomes of a 360° Virtual Tour",
        summary:
          "Unlike static photos or a linear video edit, a 360° tour lets prospective guests explore the layout at their own pace.",
        bullets: [
          "Buyers and tenants immediately understand room connections, true proportions, ceiling height, and window views.",
          "Fewer wasted site visits: in-person viewings happen with prospects who have already pre-qualified the space.",
          "Remote investors, tourists, and corporate planners make booking or viewing decisions from a single WhatsApp link.",
        ],
      },
      {
        id: "platforms-and-formats",
        title: "Platforms & Formats: Website, MyHome.ge, SS.ge, Booking & Airbnb",
        summary:
          "Each platform has distinct technical limits — we prepare the exact compliant deliverables for each channel upfront.",
        bullets: [
          "Your website: lightweight lazy-loaded iframe embed code plus a direct tour link.",
          "MyHome.ge, SS.ge & WhatsApp: a clean direct link inside your listing description or chat (these portals do not accept external iframes).",
          "Booking.com: ready 2:1 spherical 360° panoramas under 8 MB for your property gallery alongside wide interior photos.",
          "Airbnb: crisp rectilinear 2D photos exported from panoramas plus a direct tour link to message guests after booking.",
        ],
      },
      {
        id: "hosting-and-contract",
        title: "Hosting Terms, Rights & Official Contract",
        summary:
          "We separate Google platform hosting from independent web-tour cloud storage and full file ownership.",
        bullets: [
          "Google Maps (Street View): hosted on Google servers with no recurring fee; moderation timelines and arrow display follow Google platform policies.",
          "Standalone web tour: Year 1 cloud hosting, ready panorama archive, standalone build, and 1 revision round are included.",
          "After Year 1, renew cloud hosting (~100 ₾/year) or move the standalone build to your own server without lock-in to Breus Media.",
          "Georgian sole-proprietor (IE) billing: official contract, invoice, completion act, and full commercial usage rights.",
        ],
      },
      {
        id: "prep-and-geography",
        title: "Space Preparation & Coverage Areas",
        summary:
          "A spherical camera captures everything around the tripod, and preparing the venue takes around 15 minutes before arrival.",
        bullets: [
          "Before arrival: switch on even lighting in all zones, clear boxes, cables, and personal items from surfaces, and open doors along the route.",
          "Tbilisi with no travel surcharge: Vake, Saburtalo, Vera, Mtatsminda, Sololaki, Old Tbilisi, Chugureti, Avlabari, Ortachala, Krtsanisi, Isani, Didube, Didi Dighomi.",
          "Regions of Georgia: Mtskheta, Kakheti (Telavi, wineries, chateaus), Gudauri, Kazbegi, Borjomi, and other locations quoted in advance.",
        ],
      },
    ],
    faqHeading: "Frequently Asked Questions on 360° Tours in Tbilisi & Georgia",
    faq: [
      {
        question: "What is the difference between Google Maps publishing and a website tour?",
        answer:
          "On Google Maps (Street View), panoramas attach to your verified Business Profile with no recurring hosting fee, while moderation and transition arrow visibility follow Google platform rules. A dedicated web tour opens via direct link or website embed code, includes zone labels and a WhatsApp button, and in the Full Property package also adds info cards and multiple navigation routes.",
      },
      {
        question: "What happens to web-tour hosting after the first year?",
        answer:
          "Year 1 cloud hosting, the ready panorama archive, and a standalone build are already included in your package. After the first year, you can renew cloud hosting (~100 ₾/year) or move the standalone build to your own server while keeping full commercial usage rights.",
      },
      {
        question: "How much do packages cost, and what if we need more than 25 points?",
        answer:
          "Three fixed Tbilisi packages apply: Start (up to 6 points) from 200 ₾, Standard (up to 15 points) from 400 ₾, and Full Property (up to 25 points) from 700 ₾. Each additional point beyond a package is +25 ₾, and venues over 25 points are quoted individually.",
      },
      {
        question: "How can we use the 360° tour on MyHome.ge, SS.ge, Booking.com, and Airbnb?",
        answer:
          "Your own website supports both the iframe embed code and direct link. For MyHome.ge, SS.ge, and WhatsApp chats we provide a clean direct tour link. For Booking.com we prepare 2:1 360° panoramas under 8 MB for the gallery, and for Airbnb we export level 2D photos plus a link to send guests after booking.",
      },
      {
        question: "Do we need to close our restaurant, clinic, or salon during the shoot?",
        answer:
          "No full-day closure is required. On-site capture typically takes 1–2 hours, or up to 3 hours for larger venues up to 25 points: we schedule before opening, during quiet hours, or work zone by zone. Delivery takes 24–48 hours for Start, 48–72 hours for Standard, and 3–5 business days for Full Property.",
      },
      {
        question: "How should we prepare the property before the operator arrives?",
        answer:
          "About 15 minutes before shooting, wipe mirrors and glass partitions, remove boxes, loose cables, and personal clutter from counters, check all lights, and open interior doors along the route. We verify every angle on-site before capturing.",
      },
      {
        question: "Can we update a tour after renovation or add an aerial view?",
        answer:
          "Yes. If furniture changes or a new terrace opens, we refresh up to 3 points from 150 ₾ without re-shooting the whole venue. You can also order multilingual RU/EN/KA zone labels (+100 ₾) or add a 360° drone aerial panorama from 80 ₾ (subject to GCAA airspace clearance — we check your address in 15 minutes).",
      },
    ],
  },
  leadForm: {
    heading: "Request a 360° Tour Quote",
    subheading:
      "Share your space type, room count, and Tbilisi district or Georgian city — we will recommend the right package and publishing format.",
    defaultTask: "Interactive 360° virtual tour for business in Georgia",
    taskPlaceholder:
      "For example: restaurant in Vake (2 halls + terrace) or apartment for Google Maps & website",
    formatOptions: {
      label: "Where you need the 360° tour",
      items: [
        "Google Maps + Website",
        "Google Maps (Street View)",
        "Interactive Website Tour",
      ],
      defaultItem: "Google Maps + Website",
    },
  },
  related: {
    heading: "Related Services",
    items: [
      {
        id: "rel-aerial",
        title: "4K Aerial & Indoor FPV",
        description:
          "Aerial facade orbits and smooth indoor FPV fly-throughs.",
        image: "/media/drone-service/webp/hotels-resorts-5.webp",
        imageAlt: "Mountain hotel filmed from above in Georgia",
        serviceId: "aerial",
        whatsappTask: "4K Aerial & FPV Filming in Georgia",
      },
      {
        id: "rel-aerial-real-estate",
        title: "Real Estate Aerial Filming",
        description:
          "District scale, access roads, and true floor-level views.",
        image: "/media/drone-service/webp/drone-facade-2.webp",
        imageAlt: "Residential building facade aerial view in Tbilisi",
        serviceId: "aerial-real-estate",
        whatsappTask: "Real estate & residential aerial filming in Georgia",
      },
      {
        id: "rel-3d-showcase",
        title: "3D Real Estate Showcases",
        description:
          "Interactive floor plans and 3D unit selection for websites.",
        image: "/media/drone-service/webp/real-estate-1.webp",
        imageAlt: "Residential complex for an interactive 3D showcase",
        whatsappTask: "Interactive 3D real estate showcase",
      },
      {
        id: "rel-ai-staging",
        title: "AI Packaging & Virtual Staging",
        description:
          "Virtual furnishing and finish options for empty interiors.",
        image: "/media/gazeta/360-real-estate-1.png",
        imageAlt: "Modern apartment interior for virtual AI staging",
        whatsappTask: "AI packaging and virtual staging",
      },
    ],
  },
  schema: {
    serviceName: "Interactive 360° Virtual Tours for Business in Georgia",
    serviceType:
      "360-Degree Virtual Tour Photography and Google Street View Publishing",
    description:
      "Interactive 360° tours in Tbilisi and across Georgia: Google Maps Street View publishing and web tours for websites, MyHome.ge, SS.ge, and WhatsApp. From 200 ₾, delivery from 24 hours.",
    lowPrice: "200",
    highPrice: "700",
    offerCount: "3",
    areaServed: [
      "Tbilisi",
      "Vake",
      "Saburtalo",
      "Mtatsminda",
      "Sololaki",
      "Old Tbilisi",
      "Georgia",
    ],
  },
};
