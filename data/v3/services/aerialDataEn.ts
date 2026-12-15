import { AERIAL_HERO_SLIDES_EN } from "../aerialHeroSlides";
import type { ServicePageData } from "./types";

export const aerialDataEn: ServicePageData = {
  id: "aerial",
  level: 2,
  canonicalPath: "/v3/en/aerial",
  meta: {
    title: "Commercial Aerial Filming in Georgia — 4K & FPV | Breus Media",
    description:
      "4K drone cinematography and smooth indoor FPV fly-throughs in Tbilisi and across Georgia. Packages from 200 ₾, raw footage in 24 hours, edited videos from 1 day.",
  },
  breadcrumbs: [
    { label: "Home", href: "/v3-preview" },
    { label: "Aerial Filming" },
  ],
  hero: {
    title: "Aerial Filming for Business in Georgia",
    subtitle:
      "4K drone cinematography and smooth indoor FPV fly-throughs. Raw footage delivered in 24 hours, edited videos from 1 day.",
    primaryCtaLabel: "",
    primaryWhatsappTask: "4K Aerial & FPV Filming in Georgia",
    anchorCtaLabel: "",
    image: "/media/drone-service/webp/hotels-resorts-5.webp",
    imageAlt: "Mountain hotel in Georgia filmed from above at sunrise",
  },
  heroSlides: AERIAL_HERO_SLIDES_EN,
  facts: [],
  scenarios: {
    heading:
      "We film real estate, hotels, restaurants, construction sites, and land plots across Georgia",
    subheading: "",
    columns: 4,
    items: [
      {
        id: "real-estate",
        title: "Real Estate & Residential Developments",
        description:
          "Facades, courtyards, access roads, and true floor-level views built for property listings.",
        image: "/media/drone-service/webp/real-estate-1.webp",
        imageAlt:
          "Aerial view of a residential villa complex in Georgia at sunset",
        serviceId: "aerial-real-estate",
        whatsappTask: "Real estate & residential aerial filming in Georgia",
        actionLabel: "Explore section →",
      },
      {
        id: "hotels",
        title: "Hotels & Countryside Resorts",
        description:
          "Sunrise and sunset aerials showcasing grounds, pools, vineyards, and mountain surroundings.",
        image: "/media/drone-service/webp/agro-wine-1.webp",
        imageAlt:
          "Aerial view of vineyards and a countryside winery chateau at sunset",
        serviceId: "aerial-hotels",
        whatsappTask:
          "Aerial filming for a hotel or countryside resort in Georgia",
        actionLabel: "Discuss on WhatsApp →",
      },
      {
        id: "restaurants",
        title: "Restaurants, Terraces & Dining Halls",
        description:
          "Panoramic verandas from above and smooth single-take indoor FPV fly-throughs across dining spaces.",
        image: "/media/drone-service/webp/restaurants-3.webp",
        imageAlt: "Panoramic restaurant terrace overlooking Tbilisi at sunset",
        serviceId: "aerial-restaurants",
        whatsappTask:
          "Aerial and indoor FPV filming for a restaurant in Georgia",
        actionLabel: "Explore section →",
      },
      {
        id: "construction",
        title: "Construction Sites, Facades & Land Plots",
        description:
          "Progress tracking, land boundaries, roof inspections, and terrain overviews without aerial lifts.",
        image: "/media/drone-service/webp/construction-monitoring-1.webp",
        imageAlt: "Aerial construction progress monitoring of a residential complex",
        whatsappTask:
          "Aerial monitoring for a construction site, facade, or land plot in Georgia",
        actionLabel: "Discuss on WhatsApp →",
      },
    ],
  },
  tariffs: {
    heading: "Packages & Pricing",
    subheading:
      "Fixed GEL pricing across Tbilisi. Regional travel is quoted upfront — no hidden fees.",
    plans: [
      {
        id: "exterior",
        title: "Essential Flight",
        price: "from 200 ₾",
        description:
          "On-site shoot in Tbilisi, up to 45 minutes of 4K aerial filming, raw video files, and 10+ high-resolution aerial photos delivered within 24 hours.",
        whatsappTask: "Essential Flight (from 200 ₾)",
        ctaLabel: "Select package →",
      },
      {
        id: "flight-and-edit",
        title: "Flight & Edit",
        price: "from 350 ₾",
        description:
          "Planned flight route, a 30–60 second edited video for your website and social media, and 15+ retouched aerial photos.",
        featured: true,
        whatsappTask: "Flight & Edit (from 350 ₾)",
        ctaLabel: "Select package →",
      },
      {
        id: "full-result",
        title: "Full Package: 4K + FPV",
        price: "from 700 ₾",
        description:
          "Morning and golden-hour light, exterior 4K aerials plus indoor FPV fly-throughs, a hero video up to 2 minutes, vertical cutdowns, 20+ edited photos, and Google Maps video clips.",
        whatsappTask: "Full Package: 4K + FPV (from 700 ₾)",
        ctaLabel: "Select package →",
      },
    ],
    addonsLine: "Add-ons: Reels from 150 ₾ · Aerial panorama from 80 ₾",
  },
  process: {
    heading: "How We Work",
    steps: [
      {
        num: "01",
        title: "Brief & Airspace Check",
        description:
          "15-minute GCAA flight-zone verification and shot-list sign-off.",
      },
      {
        num: "02",
        title: "On-Site Filming",
        description:
          "We capture the property from optimal angles along the agreed flight path.",
      },
      {
        num: "03",
        title: "Editing",
        description:
          "Clean assembly and aspect-ratio exports for your website, Google Maps, and social media.",
      },
      {
        num: "04",
        title: "Cloud Delivery",
        description:
          "Direct cloud link: raw footage in 24 hours, finished videos from 1 day.",
      },
    ],
  },
  proofStats: [
    {
      category: "Real Estate",
      metric: "52% of REALTORS® use drones",
      description:
        "Drone photography and video rank as the 3rd most popular real estate tech tool.",
      source: "NAR, REALTOR® Technology Survey, 2025",
    },
    {
      category: "Travel & Hospitality",
      metric: "81% plan from screen",
      description:
        "Gen Z and Millennial travelers plan trips based on destinations seen on screen.",
      source: "Expedia Group, Unpack '26, 2025",
    },
    {
      category: "Construction",
      metric: "+160% site-capture missions",
      description:
        "Year-over-year growth in autonomous drone and robotics construction site-capture missions.",
      source: "DroneDeploy, 2026",
    },
  ],
  answerCapsulesTitle: "Quick Answers on Aerial Filming",
  answerCapsules: [
    {
      question: "How much does drone aerial filming cost in Georgia?",
      answer:
        "Breus Media packages start from 200 ₾ (Essential Flight), from 350 ₾ (Flight & Edit), and from 700 ₾ (Full Package: 4K + FPV). Add-ons: vertical Reels from 150 ₾, 360° aerial panorama from 80 ₾.",
    },
    {
      question: "Are commercial drone flights legal in Tbilisi and across Georgia?",
      answer:
        "Yes — all flights operate strictly under GCAA Open Category rules (up to 120 m altitude, VLOS). We run a 15-min airspace map check upfront; we do not file special-permit applications for restricted zones and instead offer a legal alternative.",
    },
    {
      question: "What drones do you fly and what is included?",
      answer:
        "We fly DJI Air 3S (4K video and 48 MP stills) and DJI Avata 2 FPV for smooth fly-throughs. Essential Flight delivers raw files; edited packages include ready-to-publish video and stills with balanced exposure and natural light.",
    },
    {
      question: "What is the turnaround time?",
      answer:
        "Essential Flight raw files and photos are delivered within 24 hours; Flight & Edit and Full Package: 4K + FPV are delivered from 1 day (typically 1–3 business days) via cloud link.",
    },
  ],
  underwater: {
    heading: "Regulations, Formats & FAQ",
    subheading:
      "Drone flight rules in Georgia, deliverable specs, and frequently asked questions.",
    references: [
      {
        id: "gcaa-rules",
        title: "GCAA Flight Rules & Coverage Areas",
        summary:
          "We operate strictly within Georgia's GCAA Open Category (up to 120 m altitude within visual line of sight) and check airspace restrictions in 15 minutes before every shoot.",
        bullets: [
          "Tbilisi districts covered: Vake, Saburtalo, Didi Dighomi, Vera, Mtatsminda, Sololaki, Old Town, Chugureti, Ortachala, Krtsanisi, and Didube.",
          "Regions across Georgia: Mtskheta, Kakheti (Telavi, wineries, and chateaus), Gudauri, Kazbegi, Borjomi, Kutaisi, and mountain locations.",
          "Restricted airspace (Open Category): no outdoor flights within 6 km of airports or takeoff/landing zones, over government, military, or restricted facilities, or over crowds and public events.",
          "Honest permit policy: we do not file commercial special-permit applications for restricted airspace. If your site falls in a restricted zone, we warn you upfront and offer practical alternatives: a safe permitted vantage point nearby, indoor FPV, 360° panoramas, or ground filming.",
        ],
      },
      {
        id: "gear-formats",
        title: "Shooting Specs & File Formats",
        summary:
          "Compact production kit engineered for fast, unobtrusive on-site turnaround.",
        bullets: [
          "Exterior 4K HDR up to 60 fps in 10-bit video, plus high-resolution JPEG and DNG stills.",
          "Indoor FPV with ultra-wide optics, full propeller guards, and stabilized 4K 60 fps capture.",
          "360° spherical aerial panoramas ready for websites and Google Maps.",
          "Organized delivery: MP4 16:9 for websites and property portals, 9:16 for Reels and Shorts, and neatly sorted edited photos.",
        ],
      },
      {
        id: "six-standards",
        title: "6 Breus Media Production Standards",
        summary:
          "Predictable B2B workflow from initial brief to ready-to-publish files.",
        bullets: [
          "1. Commercial goal and shot list first — flight path comes second.",
          "2. Native horizontal and vertical framing captured on location.",
          "3. Exterior 4K aerials and indoor FPV filmed in one visit with no second-operator fee.",
          "4. Proactive weather checks and free rescheduling for rain or high winds.",
          "5. Official B2B contracts and invoicing for legal entities.",
          "6. Structured cloud folders organized by publishing channel for immediate use.",
        ],
      },
      {
        id: "all-directions",
        title: "Aerial Filming Specializations",
        summary:
          "Key aerial and FPV filming directions we cover in Tbilisi and across Georgia.",
        tags: [
          "Real estate & residential complexes",
          "Hotels & countryside resorts",
          "Restaurants & panoramic terraces",
          "Construction progress monitoring",
          "Land plots & boundaries",
          "Facade & roof inspection",
          "Warehouses, factories & logistics FPV",
          "Auto showrooms & brand films",
          "Wineries & agribusiness in Kakheti",
          "Drone rental with pilot",
        ],
      },
    ],
    faqHeading: "FAQ — Tbilisi & Georgia",
    faq: [
      {
        question:
          "How much does commercial aerial filming cost in Tbilisi and across Georgia?",
        answer:
          "Essential Flight in Tbilisi starts from 200 ₾. Flight & Edit starts from 350 ₾, and Full Package: 4K + FPV starts from 700 ₾. Regional travel to Mtskheta, Kakheti, Kazbegi, or Gudauri is calculated upfront by distance with no hidden fees.",
      },
      {
        question:
          "Is indoor FPV filming safe around guests, staff, and interiors?",
        answer:
          "Yes. We fly a lightweight, compact cinewhoop fitted with full propeller guards. Every fly-through follows a pre-walked route at a smooth, controlled speed — safe for guests, staff, and interior finishes.",
      },
      {
        question: "How do GCAA drone flight zones work in Georgia?",
        answer:
          "Before every shoot we check your address on the GCAA restriction map — it takes about 15 minutes. We operate in the Open Category (up to 120 m VLOS, no outdoor flights within 6 km of airports, over government/military facilities, or over crowds) and do not file commercial special-permit applications for restricted zones. If restrictions apply, we tell you upfront and offer a safe permitted vantage point nearby, indoor FPV, 360° panoramas, or ground filming.",
      },
      {
        question: "What are the delivery turnaround times?",
        answer:
          "Raw 4K clips and base aerial photos are delivered within 24 hours. Edited videos are ready from 1 day (typically 1–3 business days); rush 12-hour delivery is available (+50%).",
      },
      {
        question:
          "What happens if it rains or gets windy in Tbilisi on the shoot day?",
        answer:
          "If rain or gusty winds affect flight safety or footage stability, we reschedule to the next clear day free of charge with no penalties.",
      },
      {
        question: "Can we book aerial photos only, without video editing?",
        answer:
          "Yes. Our Essential Flight package (from 200 ₾) includes 10+ high-resolution aerial photos from the required heights and angles. Submit a request and we will pick the best lighting window.",
      },
    ],
  },
  leadForm: {
    heading: "Let's Discuss Your Project",
    subheading:
      "Leave your contact details and a brief note about the property — we'll check the GCAA flight zone and get back to you with a quote.",
    defaultTask: "4K Aerial & FPV Filming in Georgia",
    taskPlaceholder:
      "City, address or district, property type, and preferred timeline",
  },
  related: {
    heading: "Related Services",
    items: [
      {
        id: "rel-real-estate",
        title: "Real Estate Aerial Photography",
        description:
          "Standout listings for MyHome.ge and SS.ge, ROI calculator, and 3 packages for agents and developers.",
        image: "/media/drone-service/webp/real-estate-1.webp",
        imageAlt: "Real estate aerial photography in Georgia",
        serviceId: "aerial-real-estate",
        whatsappTask: "Real estate & residential aerial filming in Georgia",
      },
      {
        id: "rel-360",
        title: "360° Virtual Tours for Business",
        description:
          "Interactive spherical panoramas for hotels, villas, restaurants, and Google Maps profiles.",
        image: "/media/gazeta/360-tour-2.png",
        imageAlt: "360° spherical panorama in the mountains of Georgia",
        serviceId: "tours-360",
        whatsappTask: "360° virtual tour production for business",
      },
      {
        id: "rel-3d-showcases",
        title: "3D Real Estate Showcases",
        description:
          "Interactive browser-based 3D models of residential developments, villas, and floor plans.",
        image: "/media/drone-service/webp/drone-facade-2.webp",
        imageAlt: "Interactive 3D real estate showcase",
        whatsappTask: "Interactive 3D real estate showcase",
      },
      {
        id: "rel-ai-staging",
        title: "AI Packaging & Virtual Staging",
        description:
          "Interiors from raw concrete, restaurant menus, wine brands, and hotels in 3–5 days.",
        image: "/media/gazeta/360-real-estate-1.png",
        imageAlt: "Virtual interior staging and AI packaging for business",
        whatsappTask: "AI packaging and virtual staging",
      },
    ],
  },
  schema: {
    serviceName: "Commercial Aerial Filming & Indoor FPV in Georgia",
    serviceType: "Drone Aerial Photography and FPV Videography",
    description:
      "4K drone cinematography and smooth indoor FPV fly-throughs in Tbilisi and across Georgia. Packages from 200 ₾, raw footage in 24 hours, edited videos from 1 day.",
    lowPrice: "200",
    highPrice: "700",
    offerCount: "3",
    areaServed: ["Tbilisi", "Georgia"],
  },
};
