import type { HeroBeforeAfterItem } from "@/components/v3/HeroBeforeAfterShowcase";
import { AI_STUDIO_MEDIA } from "./aiStudioData";
import type { ServicePageData } from "./types";

export const aiStudioHeroItemsEn: HeroBeforeAfterItem[] = [
  {
    id: "apartment",
    label: "Apartment",
    beforeSrc: AI_STUDIO_MEDIA.heroApartment.before,
    afterSrc: AI_STUDIO_MEDIA.heroApartment.after,
    beforeAlt: "Empty white-frame living room before hybrid AI staging",
    afterAlt: "Furnished living room after hybrid AI staging",
  },
  {
    id: "glovo-menu",
    label: "Glovo Menu",
    beforeSrc: AI_STUDIO_MEDIA.heroMenu.before,
    afterSrc: AI_STUDIO_MEDIA.heroMenu.after,
    beforeAlt: "Raw restaurant hall photo before menu production",
    afterAlt: "Prepared restaurant dining and terrace view for Glovo and Wolt",
  },
  {
    id: "wine-brand",
    label: "Wine / Brand",
    beforeSrc: AI_STUDIO_MEDIA.heroWine.before,
    afterSrc: AI_STUDIO_MEDIA.heroWine.after,
    beforeAlt: "Initial local brand shot before product scene assembly",
    afterAlt: "Georgian wine bottle and vineyard scene with accurate label lighting",
  },
  {
    id: "floorplan",
    label: "Floorplan",
    beforeSrc: AI_STUDIO_MEDIA.heroFloorplan.before,
    afterSrc: AI_STUDIO_MEDIA.heroFloorplan.after,
    beforeAlt: "Construction site stage before presentation layout assembly",
    afterAlt: "Finished architectural facade and floorplan presentation view",
  },
];

const AI_STUDIO_DESCRIPTION_EN =
  "Hybrid AI production in Tbilisi and across Georgia: apartment staging, 2D/3D floorplans, Glovo & Wolt menus, Georgian wine cards, and RU/EN/KA copy. From 300 ₾, delivered in 24–72h.";

export const aiStudioDataEn: ServicePageData = {
  id: "ai-studio",
  level: 2,
  canonicalPath: "/v3/en/ai-studio",
  meta: {
    title: "Hybrid AI Production for Business in Georgia — from 300 ₾ | Breus Media",
    description: AI_STUDIO_DESCRIPTION_EN,
  },
  breadcrumbs: [
    { label: "Home", href: "/v3-preview" },
    { label: "AI Studio" },
  ],
  hero: {
    title: "Hybrid AI Production for Business in Georgia",
    subtitle:
      "AI accelerates delivery to 24–72 hours while a designer and editor manually verify proportions, lighting, labels, and RU / EN / KA copy. If live photography, drone, or a 360° tour works better — we say so upfront.",
    primaryCtaLabel: "",
    primaryWhatsappTask: "Hybrid AI production in Tbilisi and Georgia",
    anchorCtaLabel: "",
    image: AI_STUDIO_MEDIA.heroApartment.after,
    imageAlt: "Hybrid AI apartment staging before and after in Tbilisi",
  },
  facts: [],
  tariffs: {
    heading: "Pricing",
    subheading:
      "Fixed GEL packages. Delivery timeline and exact asset count are locked before work starts.",
    plans: [
      {
        id: "start",
        title: "AI Start",
        price: "from 300 ₾",
        description:
          "5–10 finished assets from your photos or 2D floorplan: room staging, delivery dishes, or product cards. Ready in 24–48h.",
        whatsappTask: "AI Start package (from 300 ₾, 5–10 frames)",
        ctaLabel: "Choose AI Start →",
      },
      {
        id: "standard",
        title: "AI Standard",
        badge: "Best value",
        price: "from 600 ₾",
        description:
          "Up to 20 cohesive assets with manual QA on geometry and labels, 1 revision round, multi-format resizes & Before/After pairs in 48–72h.",
        featured: true,
        whatsappTask: "AI Standard package (from 600 ₾, up to 20 assets)",
        ctaLabel: "Choose AI Standard →",
      },
      {
        id: "campaign",
        title: "AI Campaign",
        price: "from 1 500 ₾",
        description:
          "Full pre-sale or brand release set plus print/digital booklet or catalog layout, multiple revision rounds, delivered in 3–5 business days.",
        whatsappTask: "AI Campaign package (from 1 500 ₾, pre-sale & booklet)",
        ctaLabel: "Choose AI Campaign →",
      },
    ],
    addonsLine:
      "Add-on: RU / EN / KA copy & menu localization from 200 ₾ · Multi-format resizes (1:1, 4:5, 9:16, 16:9) & Before/After pairs included.",
  },
  proofStats: [
    {
      category: "Real Estate Buyer Clarity",
      metric: "83% of buyer's agents",
      description:
        "Confirm that staging makes it easier for buyers to picture an empty unit as a future home.",
      source: "NAR, 2025 Profile of Home Staging",
    },
    {
      category: "Time on Market",
      metric: "49% of seller's agents",
      description:
        "Reported decreased time on market after preparing staged property frames for listings.",
      source: "NAR, 2025 Profile of Home Staging",
    },
    {
      category: "Multilingual Listings & Menus",
      metric: "76% of shoppers prefer",
      description:
        "Reading product and menu details in their native language — RU, EN, and KA across Georgia.",
      source: "CSA Research, 2020",
    },
  ],
  scenarios: {
    heading:
      "6 business use cases in Georgia where hybrid AI production speeds up sales and listings",
    subheading: "",
    columns: 3,
    items: [
      {
        id: "staging-floorplans",
        title: "Real Estate Staging & 2D/3D Plans",
        description:
          "Virtual furnishing for black-frame and white-frame units plus clear floorplans for MyHome.ge and SS.ge.",
        resultNote: "Walls, windows, and real window views stay intact.",
        image: AI_STUDIO_MEDIA.heroApartment.after,
        imageAlt: "Tbilisi apartment living room after hybrid AI staging",
        beforeImage: AI_STUDIO_MEDIA.heroApartment.before,
        beforeImageAlt: "Empty white-frame room before AI staging",
        whatsappTask: "AI apartment staging & 2D/3D floorplan for MyHome.ge",
        actionLabel: "Discuss staging →",
      },
      {
        id: "restaurants-delivery",
        title: "Restaurants, Glovo & Wolt",
        description:
          "Consistent studio lighting for dish cards on Glovo, Wolt, and Bolt Food, plus print or QR booklets in RU / EN / KA.",
        resultNote: "Built from kitchen smartphone photos and verified dish names.",
        image: AI_STUDIO_MEDIA.heroMenu.after,
        imageAlt: "Prepared restaurant dining scene for delivery menus",
        beforeImage: AI_STUDIO_MEDIA.heroMenu.before,
        beforeImageAlt: "Original restaurant lounge photo before menu production",
        whatsappTask: "Delivery menu cards for Glovo, Wolt & Bolt Food",
        actionLabel: "Discuss menus →",
      },
      {
        id: "wine-brands",
        title: "Georgian Wine & Local Brands",
        description:
          "Product scenes for bottles, packaging, and local goods with exact transfer of your original label and crest.",
        resultNote: "No distorted typography or altered bottle geometry.",
        image: AI_STUDIO_MEDIA.heroWine.after,
        imageAlt: "Georgian wine bottle scene with accurate label lighting",
        beforeImage: AI_STUDIO_MEDIA.heroWine.before,
        beforeImageAlt: "Initial local brand shot before scene assembly",
        whatsappTask: "Product cards for Georgian wine and local brands",
        actionLabel: "Discuss brand cards →",
      },
      {
        id: "auto-dealers",
        title: "Auto Dealers & MyAuto.ge",
        description:
          "Replace cluttered parking lots with a clean studio or Tbilisi backdrop while keeping body condition and trim authentic.",
        resultNote: "We never mask scratches, dents, or panel gaps.",
        image: AI_STUDIO_MEDIA.scenarioAuto.after,
        imageAlt: "Vehicle on a clean backdrop for MyAuto.ge listings",
        beforeImage: AI_STUDIO_MEDIA.scenarioAuto.before,
        beforeImageAlt: "Vehicle inside showroom before background cleanup",
        whatsappTask: "Clean backdrop cards for auto dealers on MyAuto.ge",
        actionLabel: "Discuss auto cards →",
      },
      {
        id: "hotels-tourism",
        title: "Hotels & Tourism (RU / EN / KA)",
        description:
          "Seasonal room concepts, excursion booklets, and multilingual property copy prepared in Russian, English, and Georgian.",
        resultNote: "Paired honestly with 360° tours for operating hotels.",
        image: AI_STUDIO_MEDIA.scenarioHotel.after,
        imageAlt: "Mountain hotel resort scene in Georgia",
        beforeImage: AI_STUDIO_MEDIA.scenarioHotel.before,
        beforeImageAlt: "Standard hotel room frame before seasonal preparation",
        whatsappTask: "Seasonal hotel assets and RU/EN/KA tourism copy",
        actionLabel: "Discuss for hotels →",
      },
      {
        id: "ads-pitch-decks",
        title: "Commercial Ads & Pitch Decks",
        description:
          "Pre-sale scenes, Meta and Google Ads aspect-ratio sets, and investor pitch decks with clear floorplan layouts.",
        resultNote: "Structured figures, timelines, and clean typography.",
        image: AI_STUDIO_MEDIA.scenarioPitch.after,
        imageAlt: "Residential development presentation scene for investors",
        beforeImage: AI_STUDIO_MEDIA.scenarioPitch.before,
        beforeImageAlt: "Raw territory frame before pitch deck layout",
        whatsappTask: "Commercial ad resizes and investor pitch deck",
        actionLabel: "Discuss pitch deck →",
      },
    ],
  },
  answerCapsulesTitle: "Quick Answers on Hybrid AI Production",
  answerCapsules: [
    {
      question: "How much does hybrid AI production cost in Tbilisi?",
      answer:
        "Packages start from 300 ₾ for AI Start (5–10 frames), from 600 ₾ for AI Standard (up to 20 assets with QA, resizes, and 1 revision round), and from 1 500 ₾ for AI Campaign (pre-sale set and booklet). RU / EN / KA copy localization starts from 200 ₾.",
    },
    {
      question: "Are smartphone photos of black-frame or white-frame units enough?",
      answer:
        "Yes. Daylight phone photos taken from room corners at chest height without ultra-wide distortion are enough. We align verticals, keep existing walls and window views untouched, and deliver staged rooms within 24–72 hours.",
    },
    {
      question: "What about commercial rights and honest AI staging disclosure?",
      answer:
        "Upon payment you receive full commercial usage rights across portals, ads, and print. Aligned with GCCA fairness rules and EU AI Act transparency, we provide dual export: a file marked 'AI Concept' plus a clean file with ready listing disclaimer copy.",
    },
    {
      question: "How does hybrid AI staging compare to traditional CAD 3D rendering?",
      answer:
        "Traditional CAD 3D takes 2–3 weeks and fits millimeter-accurate engineering specs. Hybrid AI works from your real photos or 2D floorplan to deliver marketing assets in 24–72 hours at a fraction of the cost.",
    },
  ],
  process: {
    heading: "4-Step Workflow",
    steps: [
      {
        num: "01",
        title: "Brief & Honest Method Check",
        description:
          "We review your source photos, 2D plan, and target channels (MyHome.ge, Glovo, print). If live drone or 360° filming fits better, we tell you upfront.",
      },
      {
        num: "02",
        title: "Style Lock & 1–2 Test Frames",
        description:
          "We align lighting, furniture palette, or menu plating on 1–2 test frames before producing the full batch.",
      },
      {
        num: "03",
        title: "Batch Build & Manual QA",
        description:
          "We generate the batch and manually inspect wall geometry, label typography, logos, and RU / EN / KA copy accuracy.",
      },
      {
        num: "04",
        title: "Resizes, Cloud Link & Guide",
        description:
          "You receive a cloud link with 1:1, 4:5, 9:16, and 16:9 exports, Before/After pairs, and a short publishing disclosure note.",
      },
    ],
  },
  captureZones: {
    heading: "Inputs & Georgian Platforms",
    items: [
      {
        venueType: "MyHome.ge & SS.ge",
        zones:
          "4:3 and 16:9 Before/After pairs, floorplan cover cards, and clear AI-concept disclosure text.",
      },
      {
        venueType: "Glovo, Wolt & Bolt Food",
        zones:
          "clean 1:1 and 16:9 dish cards with uniform lighting and verified RU / EN / KA dish titles.",
      },
      {
        venueType: "MyAuto.ge & Auto Showrooms",
        zones:
          "swap cluttered street parking for a calm pavilion backdrop while preserving exact bodywork and trim.",
      },
      {
        venueType: "Georgian Wine & Retail Cards",
        zones:
          "accurate label placement from vector or PNG files without distorting Georgian scripts or crests.",
      },
      {
        venueType: "Print Booklets (CMYK 300 DPI)",
        zones:
          "press-ready PDF layouts (CMYK 300 DPI) alongside lightweight 16:9 decks for WhatsApp investor sharing.",
      },
      {
        venueType: "10-Minute Smartphone Input Guide",
        zones:
          "clean the lens, shoot from room corners at chest height in daylight with curtains open, and attach a 2D plan.",
      },
    ],
  },
  underwater: {
    heading: "Specifications, Honesty Rules & Source Prep",
    subheading:
      "Input guidelines, architectural accuracy rules, commercial rights, and when on-site filming outperforms AI.",
    references: [
      {
        id: "source-prep",
        title: "Preparing Source Photos, Plans & Labels",
        summary:
          "Better source frames and crisp vector assets yield higher accuracy in the final set.",
        bullets: [
          "Real estate: 2–3 daylight phone photos per room from corners without ultra-wide lens warp, plus a PDF or clear photo of the 2D floorplan.",
          "Menus & products: dish photos shot at 45 degrees and top-down in even light, plus transparent PNG, SVG, or PDF label/logo files.",
          "RU / EN / KA copy: share raw prices, specs, address, and dish ingredients — our editor checks phrasing across all three languages.",
        ],
      },
      {
        id: "architecture-lock",
        title: "Architecture Lock & Honest AI Disclosure",
        summary:
          "We enforce strict accuracy rules so staged concepts show interior potential without misleading buyers.",
        bullets: [
          "Never hide structural cracks, dampness, or vehicle dents, and never move load-bearing walls, windows, risers, or balconies.",
          "Never fake the view outside windows: Tbilisi streets, mountains, or neighboring buildings remain faithful to your real unit.",
          "Dual export: every delivery includes an 'AI Concept' badged copy and a clean file paired with ready listing disclosure text aligned with GCCA and EU AI Act guidelines.",
        ],
      },
      {
        id: "commercial-rights",
        title: "Commercial License, Georgian IE Billing & Deliverables",
        summary:
          "Official Georgian sole-proprietor (IE) invoice, contract, and completion act with full commercial usage rights.",
        bullets: [
          "Usage rights: publish across websites, portals, paid ads, and print catalogs with zero ongoing royalties or expiration.",
          "File formats: WebP / JPG / PNG sized for 1:1, 4:5, 9:16, and 16:9, plus CMYK 300 DPI print PDFs in the AI Campaign package.",
          "Boundaries: we do not alter official documents or generate likenesses of real individuals without written consent.",
        ],
      },
      {
        id: "when-real-shoot-wins",
        title: "When On-Site Filming Beats AI",
        summary:
          "When buyer trust relies on documentary proof, we recommend live cameras instead of AI generation.",
        bullets: [
          "Operating boutique hotels, busy dining rooms, and clinics: real guests, real finishes, and an interactive 360° tour build stronger trust.",
          "Properties with Mtatsminda, river, or sea views, road access, and construction sites: 4K aerial drone footage proves exact floor-level sightlines.",
          "If your brief shows live filming will convert better, we advise moving your budget directly into aerial or 360° capture.",
        ],
        links: [
          {
            label: "4K Aerial & FPV →",
            serviceId: "aerial",
            whatsappTask: "4K Aerial & FPV Filming in Georgia",
          },
          {
            label: "360° Virtual Tours →",
            serviceId: "tours-360",
            whatsappTask: "Interactive 360° virtual tour for business in Georgia",
          },
        ],
      },
    ],
    faqHeading: "Frequently Asked Questions on AI Studio in Tbilisi",
    faq: [
      {
        question: "What materials do we need to send before you start?",
        answer:
          "Send smartphone photos of your space, dish, or product, a 2D floorplan if available, your logo or label files, and a brief WhatsApp note on where you plan to publish. We confirm scope, package, and timeline the same business day.",
      },
      {
        question: "Can you build furnished views and 3D plans from a flat 2D floorplan?",
        answer:
          "Yes. From a flat developer or cadastre 2D floorplan with dimensions, we create volumetric 3D floorplans and room concepts. Adding 2–3 site photos helps keep ceiling height and real window sightlines accurate.",
      },
      {
        question: "How do you write and verify RU / EN / KA copy and menus?",
        answer:
          "We never hand over raw machine translation. We structure descriptions, property listings, or menu names for clarity first, then verify real estate, culinary, and service terminology across Russian, English, and Georgian.",
      },
      {
        question: "Does hybrid AI production replace photographers, drone pilots, or 360° tours?",
        answer:
          "No — each solves a different job. Hybrid AI excels for empty shells, off-plan developments, rapid delivery menu launches, and catalog cleanup. It does not replace real hotel walkthroughs on Google Maps or authentic 4K drone altitude views.",
      },
      {
        question: "Which file formats, aspect ratios, and print deliverables are included?",
        answer:
          "Every package includes web-ready JPG / PNG / WebP files in 1:1, 4:5, 9:16, and 16:9 aspect ratios plus Before/After pairs. AI Campaign also delivers press-ready CMYK 300 DPI PDF booklets and 16:9 presentation decks.",
      },
      {
        question: "How many revision rounds are included in each package?",
        answer:
          "AI Start includes style sign-off on initial test frames plus minor polish. AI Standard includes 1 full revision round across the delivered set, and AI Campaign includes multiple revision rounds covering both imagery and booklet layout.",
      },
      {
        question: "What will you never fake or retouch with AI?",
        answer:
          "We never erase structural cracks, moisture damage, or car body dents, never invent balconies or higher ceilings, and never replace real neighborhood views outside windows with fabricated scenery.",
      },
    ],
  },
  leadForm: {
    heading: "Request a Hybrid AI Quote",
    subheading:
      "Share your asset count, target platform, or RU / EN / KA copy needs — we will reply with GEL pricing and timing.",
    defaultTask: "Hybrid AI Production (Breus Media)",
    taskPlaceholder:
      "For example: stage a 2-bedroom shell in Saburtalo or 15 Glovo menu cards in RU/EN/KA",
    formatOptions: {
      label: "What you need prepared",
      items: [
        "Staging & Plans",
        "Menus & Booklets",
        "Wine & Products",
        "RU/EN/KA Copy",
      ],
      defaultItem: "Staging & Plans",
    },
  },
  related: {
    heading: "Related Services",
    items: [
      {
        id: "rel-aerial",
        title: "4K Aerial & FPV",
        description:
          "True floor-level views, facades, access roads, and land plots.",
        image: "/media/drone-service/webp/hotels-resorts-5.webp",
        imageAlt: "4K drone aerial view in Georgia",
        serviceId: "aerial",
        whatsappTask: "4K Aerial & FPV Filming in Georgia",
      },
      {
        id: "rel-tours-360",
        title: "360° Virtual Tours",
        description:
          "Interactive panoramas for finished interiors on Google Maps and web.",
        image: "/media/tours-360/demo-lounge-poster.webp",
        imageAlt: "Interactive 360° interior tour",
        serviceId: "tours-360",
        whatsappTask: "Interactive 360° virtual tour for business in Georgia",
      },
      {
        id: "rel-real-estate",
        title: "Real Estate Media",
        description:
          "Full residential, villa, and apartment packaging for MyHome.ge and pre-sales.",
        image: "/media/drone-service/webp/real-estate-1.webp",
        imageAlt: "Residential development and villas showcase",
        serviceId: "real-estate",
        whatsappTask: "Full real estate media packaging in Georgia",
      },
      {
        id: "rel-web",
        title: "Websites & 3D Showcases",
        description:
          "Fast property landing pages, ROI calculators, and interactive floor selectors.",
        image: "/media/drone-service/webp/drone-facade-2.webp",
        imageAlt: "Interactive website and 3D real estate showcase",
        serviceId: "web",
        whatsappTask: "Interactive website and 3D showcase development",
      },
    ],
  },
  schema: {
    serviceName: "Hybrid AI Production for Business in Georgia",
    serviceType:
      "Hybrid AI Staging, Product Packaging, and Multilingual Copy Production",
    description: AI_STUDIO_DESCRIPTION_EN,
    priceCurrency: "GEL",
    lowPrice: "300",
    highPrice: "1500",
    offerCount: "3",
    areaServed: [
      "Tbilisi",
      "Vake",
      "Saburtalo",
      "Mtatsminda",
      "Sololaki",
      "Old Tbilisi",
      "Batumi",
      "Kakheti",
      "Georgia",
    ],
  },
};
