import type { HeroBeforeAfterItem } from "@/components/v3/HeroBeforeAfterShowcase";
import type { AiStudioHubItem } from "@/components/v3/AiStudioIndustryHub";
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
    id: "food-menu",
    label: "Food menu",
    beforeSrc: AI_STUDIO_MEDIA.heroMenu.before,
    afterSrc: AI_STUDIO_MEDIA.heroMenu.after,
    beforeAlt: "Raw restaurant dining photo before menu preparation",
    afterAlt: "Prepared restaurant dining and dish presentation for delivery apps",
  },
  {
    id: "wine-brand",
    label: "Wine & brand",
    beforeSrc: AI_STUDIO_MEDIA.heroWine.before,
    afterSrc: AI_STUDIO_MEDIA.heroWine.after,
    beforeAlt: "Initial local brand shot before scene assembly",
    afterAlt: "Georgian wine bottle scene with accurate label lighting",
  },
  {
    id: "floorplan",
    label: "2D → 3D plan",
    beforeSrc: AI_STUDIO_MEDIA.heroFloorplan.before,
    afterSrc: AI_STUDIO_MEDIA.heroFloorplan.after,
    beforeAlt: "Construction site and flat layout before 3D plan assembly",
    afterAlt: "Finished architectural facade and 3D floorplan presentation view",
  },
];

export const aiStudioIndustryHubsEn: AiStudioHubItem[] = [
  {
    id: "real-estate",
    title: "Real Estate",
    summary: "Room staging, lighting cleanup, redesign, and 2D → 3D floorplans.",
    leadFormat: "Real Estate",
    subtasks: [
      {
        id: "re-staging",
        title: "Room staging",
        description:
          "Furnish black-frame or white-frame apartments to scale while keeping walls and window views intact.",
      },
      {
        id: "re-lighting",
        title: "Lighting & frame cleanup",
        description:
          "Straighten verticals, remove construction clutter, and balance natural daylight across rooms.",
      },
      {
        id: "re-redesign",
        title: "Photo-based renovation concept",
        description:
          "Show refurbishment potential for older interiors without altering load-bearing structure.",
      },
      {
        id: "re-floorplan",
        title: "2D → 3D plan & isometric view",
        description:
          "Turn flat developer or cadastre drawings into clear volumetric floorplan layouts.",
      },
    ],
  },
  {
    id: "food-cafes",
    title: "Food & Cafes",
    summary: "Delivery dish cards, QR menus, drinks, and seasonal promos.",
    leadFormat: "Food & Cafes",
    subtasks: [
      {
        id: "food-delivery",
        title: "Delivery dish cards",
        description:
          "Clean backdrops and consistent lighting for Glovo, Wolt, and Bolt Food from kitchen phone shots.",
      },
      {
        id: "food-qr",
        title: "QR menu & digital catalog",
        description:
          "Hi-res 16:9 digital PDFs and structured dish sets with verified RU / EN / KA titles.",
      },
      {
        id: "food-seasonal",
        title: "Seasonal specials & promos",
        description:
          "Fast 1:1, 4:5, and 9:16 campaign sets for seasonal launches and lunch deals.",
      },
      {
        id: "food-drinks",
        title: "Coffee, pastry & drinks",
        description:
          "Styled tabletop frames for beverages, desserts, and bar menus matching your venue mood.",
      },
    ],
  },
  {
    id: "wine-brands",
    title: "Wine & Brands",
    summary: "Bottles in interiors, marketplace sets, packaging & banners.",
    leadFormat: "Wine & Brands",
    subtasks: [
      {
        id: "wine-bottle",
        title: "Bottle & label in interior scenes",
        description:
          "Exact label transfer from transparent PNG or SVG files without distorting Georgian or Latin scripts.",
      },
      {
        id: "wine-market",
        title: "Marketplace scene sets",
        description:
          "Cohesive 6–8 frame product series with consistent angle, lighting, and detail shots.",
      },
      {
        id: "wine-packaging",
        title: "Packaging & banner concepts",
        description:
          "Gift box concepts, export decks, and ad-ready aspect-ratio assets across social channels.",
      },
    ],
  },
  {
    id: "auto-hotels",
    title: "Auto & Hotels",
    summary: "Clean car backdrops, room refreshes, twilight terraces & OTAs.",
    leadFormat: "Auto & Hotels",
    subtasks: [
      {
        id: "ah-auto",
        title: "Clean studio & city backdrops for cars",
        description:
          "Swap noisy parking lots for clean backdrops while keeping bodywork, trim, and condition honest.",
      },
      {
        id: "ah-rooms",
        title: "Hotel room inventory refresh",
        description:
          "Test soft-goods, textiles, and warm lighting updates before purchasing physical furniture.",
      },
      {
        id: "ah-facades",
        title: "Facades, terraces & dusk lighting",
        description:
          "Warm evening ambiance on terraces and exterior elevations for resort presentations.",
      },
      {
        id: "ah-booking",
        title: "Booking platform cards",
        description:
          "Uniform listing sets paired with multilingual RU / EN / KA descriptions to lift direct bookings.",
      },
    ],
  },
];

const AI_STUDIO_DESCRIPTION_EN =
  "Hybrid AI studio in Tbilisi and across Georgia: apartment staging, 2D → 3D floorplans, food delivery menus, wine product sets, and RU/EN/KA copy. Pilot test 1–2 frames for $35 (100 ₾), delivered in 24–72h.";

export const aiStudioDataEn: ServicePageData = {
  id: "ai-studio",
  level: 2,
  canonicalPath: "/v3/en/ai-studio",
  meta: {
    title: "Hybrid AI Studio for Business in Georgia — $35 Pilot | Breus Media",
    description: AI_STUDIO_DESCRIPTION_EN,
  },
  breadcrumbs: [
    { label: "Home", href: "/v3-preview" },
    { label: "AI Studio" },
  ],
  hero: {
    title: "Hybrid AI Studio for Business in Georgia",
    subtitle:
      "AI speeds delivery to 24–72 hours while our two-person studio manually checks proportions, lighting, labels, and RU / EN / KA copy. If live photography, drone, or a 360° tour fits better — we say so upfront.",
    primaryCtaLabel: "",
    primaryWhatsappTask: "Hybrid AI studio production in Tbilisi and Georgia",
    anchorCtaLabel: "",
    image: AI_STUDIO_MEDIA.heroApartment.after,
    imageAlt: "Hybrid AI apartment staging before and after in Tbilisi",
  },
  facts: [],
  tariffs: {
    heading: "Cost Benchmarks",
    subheading:
      "We scope each project by volume and source inputs before work begins, without rigid tiers.",
    plans: [],
    addonsLine:
      "Pilot test: 1–2 frames on your source material — $35 (100 ₾), fully credited toward the main project.",
  },
  proofStats: [
    {
      category: "Time on Market",
      metric: "49% of sellers' agents",
      description:
        "Reported decreased time on market after preparing staged property frames for listings.",
      source: "NAR, 2025 Profile of Home Staging",
    },
    {
      category: "Real Estate Buyer Clarity",
      metric: "83% of buyers' agents",
      description:
        "Confirm that staging makes it easier for buyers to picture an empty unit as a future home.",
      source: "NAR, 2025 Profile of Home Staging",
    },
    {
      category: "Multilingual Listings & Menus",
      metric: "76% of buyers prefer product info in their native language",
      description:
        "Reviewing property specs, menu items, and product details in Russian, English, and Georgian.",
      source: "CSA Research, 2020",
    },
  ],
  scenarios: {
    heading: "4 industries in Georgia where our hybrid AI studio speeds up sales",
    subheading: "",
    columns: 4,
    items: [],
  },
  answerCapsulesTitle: "Quick Answers on Hybrid AI Studio",
  answerCapsules: [
    {
      question: "How much does a hybrid AI set cost, and how does the pilot test work?",
      answer:
        "We quote by scene count: typical benchmarks are $160 (450 ₾) for a 4–6 room apartment, $200 (550 ₾) for an 8–10 dish menu, and $240 (650 ₾) for a 6–8 frame product or wine set. You can start with a $35 (100 ₾) pilot of 1–2 frames on your own material, 100% credited toward the full project.",
    },
    {
      question: "Are smartphone photos of black-frame or white-frame units enough?",
      answer:
        "Yes. Daylight phone photos taken from room corners at chest height without ultra-wide distortion are enough. We align verticals, keep existing walls and window views untouched, and deliver staged rooms within 24–72 hours.",
    },
    {
      question: "What about commercial rights and honest AI staging disclosure?",
      answer:
        "Upon payment via Georgian sole-proprietor invoice and act of completion (VAT-exempt), you receive full commercial rights across listings, ads, and digital PDFs. Aligned with GCCA fairness rules and EU AI Act transparency, we provide dual export: an 'AI Concept' badged file and a clean file.",
    },
    {
      question: "How does hybrid AI staging compare to classic 3D rendering?",
      answer:
        "Classic interior 3D rendering in 3ds Max or CAD takes 2–3 weeks and fits millimeter-accurate engineering specs. Our hybrid AI studio works from your real photos in 24–72 hours, while for interactive floor and unit browsing on your website we build our dedicated interactive web 3D Residence Showcase.",
    },
  ],
  process: {
    heading: "4-Step Workflow",
    steps: [
      {
        num: "01",
        title: "Brief & Honest Method Check",
        description:
          "We review your source photos, 2D plan, and target channels (MyHome.ge, Glovo, social ads). If live drone or 360° filming fits better, we tell you upfront.",
      },
      {
        num: "02",
        title: "Pilot: 1–2 Test Frames",
        description:
          "We lock lighting, palette, or plating on 1–2 frames on your material for $35 (100 ₾), credited 100% toward the main project.",
      },
      {
        num: "03",
        title: "Set assembly & manual review",
        description:
          "We assemble the full set and manually verify wall geometry, label typography, logos, and RU / EN / KA copy accuracy.",
      },
      {
        num: "04",
        title: "Resizes, Cloud Link & Guide",
        description:
          "You receive a cloud link with 1:1, 4:5, 9:16, and 16:9 exports, screen 16:9 PDF, Before/After pairs, and an 'AI Concept' disclosure note.",
      },
    ],
  },
  captureZones: {
    heading: "Formats & Georgian Platforms",
    items: [
      {
        venueType: "Georgian Property Portals",
        zones:
          "4:3 and 16:9 Before/After pairs for MyHome.ge and SS.ge, 3D floorplan cover cards, and clear AI-concept disclosure text.",
      },
      {
        venueType: "Food Delivery Platforms",
        zones:
          "clean 1:1 and 16:9 dish cards for Glovo, Wolt, and Bolt Food with uniform lighting and verified RU / EN / KA names.",
      },
      {
        venueType: "Auto Listings & Showrooms",
        zones:
          "swap cluttered street parking for a calm backdrop on MyAuto.ge while preserving exact bodywork and trim.",
      },
      {
        venueType: "Georgian Wine & Retail Cards",
        zones:
          "accurate label placement from vector or PNG files without distorting Georgian scripts or crests.",
      },
      {
        venueType: "Booklets & Screen PDF (16:9)",
        zones:
          "hi-res digital PDF presentations in 16:9 alongside lightweight QR menus for WhatsApp sharing (print prepress quoted separately).",
      },
      {
        venueType: "Ads & social media (9:16, 4:5, 1:1)",
        zones:
          "ready-to-run aspect ratios for paid social campaigns, reels covers, carousels, and marketplace listings.",
      },
    ],
  },
  underwater: {
    heading: "Terms, Honest Boundaries & Source Files",
    subheading:
      "Input guidelines, architectural accuracy rules, commercial rights, and when on-site filming outperforms AI.",
    references: [
      {
        id: "source-prep",
        title: "Preparing Source Photos, Plans & Labels",
        summary:
          "Better source frames and crisp vector assets yield higher accuracy in the final set.",
        bullets: [
          "Real estate: 2–3 daylight phone photos per room from corners at chest height without ultra-wide distortion, plus a PDF or clear photo of the 2D floorplan.",
          "Menus & products: dish photos shot at 45 degrees and top-down in even light, plus transparent PNG, SVG, or PDF label/logo files.",
          "RU / EN / KA copy: share raw prices, specs, address, and dish ingredients — we check terminology and clarity across all three languages.",
        ],
      },
      {
        id: "architecture-lock",
        title: "Real geometry preservation & AI-concept labeling",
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
          "Official Georgian sole-proprietor (IE) invoice and act of completion (VAT-exempt) with full commercial usage rights.",
        bullets: [
          "Usage rights: publish finished images and copy without time limits or ongoing royalties across websites, portals, delivery apps, and paid ads.",
          "File formats: WebP / JPG / PNG sized for 1:1, 4:5, 9:16, and 16:9, plus hi-res digital PDF (16:9). Print prepress preparation is quoted separately.",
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
            label: "4K Aerial & FPV",
            serviceId: "aerial",
            whatsappTask: "4K Aerial & FPV Filming in Georgia",
          },
          {
            label: "360° Virtual Tours",
            serviceId: "tours-360",
            whatsappTask: "Interactive 360° virtual tour for business in Georgia",
          },
        ],
      },
    ],
    faqHeading: "Frequently Asked Questions on AI Studio in Tbilisi",
    faq: [
      {
        question: "Why don't you use rigid package tiers, and how does the $35 pilot work?",
        answer:
          "Fixed 10- or 20-image bundles often force clients to overpay for unused frames. Instead, we share clear project benchmarks ($160–$240 for a typical set) and offer a $35 (100 ₾) pilot: 1–2 test frames on your own source photos, 100% credited toward the main project.",
      },
      {
        question: "What materials do we need to send before you start?",
        answer:
          "Send smartphone photos of your space, dish, or product, a 2D floorplan if available, your logo or label files, and a brief WhatsApp note on where you plan to publish. We confirm scope, estimate, and timeline the same business day.",
      },
      {
        question: "Can you build furnished views and 3D plans from a flat 2D floorplan?",
        answer:
          "Yes. From a flat developer or cadastre 2D floorplan with dimensions, we create volumetric 3D floorplans and room concepts. Adding 2–3 site photos helps keep ceiling height and real window sightlines accurate.",
      },
      {
        question: "How do you write and verify RU / EN / KA copy and menus?",
        answer:
          "We never hand over raw machine translation. We structure descriptions, property listings, or menu names for clarity first, then manually verify real estate, culinary, and service terminology across Russian, English, and Georgian.",
      },
      {
        question: "Does hybrid AI production replace photographers, drone pilots, or 360° tours?",
        answer:
          "No — each solves a different job. Hybrid AI excels for empty shells, off-plan developments, rapid delivery menu launches, and catalog cleanup. It does not replace real hotel walkthroughs on Google Maps or authentic 4K drone altitude views.",
      },
      {
        question: "What will you never fake or retouch with AI?",
        answer:
          "We never erase structural cracks, moisture damage, or car body dents, never invent balconies or higher ceilings, and never replace real neighborhood views outside windows with fabricated scenery.",
      },
    ],
  },
  leadForm: {
    heading: "Request a Quote or $35 Pilot Test",
    subheading:
      "Share your asset count and task — we will reply with exact USD / GEL pricing and start with 1–2 pilot frames.",
    defaultTask: "Hybrid AI Studio (Breus Media)",
    taskPlaceholder:
      "For example: stage a 2-bedroom shell in Saburtalo or 10 delivery dish cards in RU/EN/KA",
    formatOptions: {
      label: "Industry focus",
      items: ["Real Estate", "Food & Cafes", "Wine & Brands", "Auto & Hotels"],
      defaultItem: "Real Estate",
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
        title: "Real Estate Filming",
        description:
          "On-site photo and video filming of residences, villas, and apartments for listings and pre-sales.",
        image: "/media/drone-service/webp/real-estate-1.webp",
        imageAlt: "Residential development and villas filming",
        serviceId: "real-estate",
        whatsappTask: "Real estate photo and video filming in Georgia",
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
    serviceName: "Hybrid AI Studio for Business in Georgia",
    serviceType:
      "Hybrid AI Staging, Product Packaging, and Multilingual Copy Production",
    description: AI_STUDIO_DESCRIPTION_EN,
    priceCurrency: "USD",
    lowPrice: "35",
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
    offerCatalog: {
      name: "Breus Media Hybrid AI Studio Directions",
      items: [
        {
          name: "Real Estate: room staging, lighting cleanup, redesign & 2D → 3D plans",
          description:
            "Virtual furnishing of black- and white-frame interiors from real photos and drawings with intact wall geometry and views.",
        },
        {
          name: "Food & Cafes: delivery dish cards, QR menus & seasonal promos",
          description:
            "Consistent dish and beverage sets for delivery platforms, 16:9 digital PDFs, and social formats in RU / EN / KA.",
        },
        {
          name: "Wine & Brands: bottle scenes, marketplace sets & packaging concepts",
          description:
            "Product staging with exact label typography transfer from transparent PNG or SVG source files.",
        },
        {
          name: "Auto & Hotels: clean vehicle backdrops, room refreshes & twilight terraces",
          description:
            "Background cleanup for auto listings without hiding body condition, plus seasonal hospitality refreshes.",
        },
      ],
    },
  },
};
