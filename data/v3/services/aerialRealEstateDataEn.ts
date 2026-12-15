import type { ServicePageData } from "./types";

export const aerialRealEstateDataEn: ServicePageData = {
  id: "aerial-real-estate",
  level: 3,
  canonicalPath: "/v3/en/aerial/real-estate",
  meta: {
    title:
      "Real Estate & Residential Complex Aerial Filming in Tbilisi | Breus Media",
    description:
      "4K drone filming for apartments, villas, residential complexes, and land plots in Tbilisi and Georgia. Essential Flight from 200 ₾, Flight & Edit from 350 ₾, Full 4K + FPV from 700 ₾. Ready in 24–48 hours.",
  },
  breadcrumbs: [
    { label: "Home", href: "/v3-preview" },
    { label: "Aerial Filming", href: "/v3/en/aerial" },
    { label: "Real Estate" },
  ],
  hero: {
    title: "Real Estate & Residential Complex Aerial Filming in Tbilisi",
    subtitle:
      "Showcase facades, courtyards, floor-level views, and neighborhood infrastructure from above. Publication-ready 4K visuals for MyHome.ge, SS.ge, developer websites, and remote deals in 24–48 hours.",
    primaryCtaLabel: "",
    primaryWhatsappTask: "Real estate aerial filming in Tbilisi",
    anchorCtaLabel: "",
    image: "/media/drone-service/webp/drone-facade-2.webp",
    imageAlt:
      "4K aerial view of a residential building facade and courtyard in Tbilisi",
  },
  facts: [],
  scenarios: {
    heading:
      "Aerial Filming for Residential Complexes, Villas, Apartments, Land Plots & Commercial Property Across Tbilisi and Georgia",
    subheading: "",
    columns: 3,
    items: [
      {
        id: "realtors",
        title: "Realtors & Agencies",
        description:
          "Make listings stand out on MyHome.ge and SS.ge: buyers see the street, courtyard, access roads, and real floor-level view before booking an in-person tour.",
        resultNote:
          "Deliverables: 30–60s overview film, 10+ aerial photos, and vertical clips for messaging apps.",
        image: "/media/drone-service/webp/real-estate-1.webp",
        imageAlt:
          "Aerial view of residential villas and apartments for real estate listings",
        whatsappTask: "Real estate aerial filming for MyHome.ge and SS.ge",
        actionLabel: "Request a quote",
      },
      {
        id: "developers",
        title: "Residential Developers",
        description:
          "Capture plot scale, road connections, construction stages, and typical-floor elevation views for project websites, sales offices, and investor updates.",
        resultNote:
          "Deliverables: 4K showcase film, stage-by-stage photo packs, and ad cutdowns.",
        image: "/media/drone-service/webp/construction-monitoring-1.webp",
        imageAlt: "Residential development construction site seen from above",
        whatsappTask:
          "Aerial filming and progress tracking for a residential complex",
        actionLabel: "Request a quote",
      },
      {
        id: "owners-investors",
        title: "Property Owners & Investors",
        description:
          "Replace guesswork for remote buyers with clear plot boundaries, terrain slopes, neighboring buildings, and a smooth indoor FPV walk-through of the villa or apartment.",
        resultNote:
          "Deliverables: 2–3 min horizontal film, 20+ photos, and 360° aerial panorama.",
        image: "/media/gazeta/360-real-estate-1.png",
        imageAlt: "Apartment interior with panoramic city view",
        whatsappTask:
          "Aerial and FPV real estate filming for remote investor deals",
        actionLabel: "Request a quote",
      },
    ],
  },
  interactiveSlot: {
    kind: "roi-calculator",
    heading: "Estimate Time & Viewing Savings",
    subheading:
      "See how quickly aerial filming pays back by filtering out mismatched on-site viewings in Tbilisi.",
  },
  tariffs: {
    heading: "Packages & Pricing",
    subheading:
      "Transparent rates for Tbilisi properties. Final quote confirmed after a 15-minute GCAA airspace check.",
    plans: [
      {
        id: "re-basic",
        title: "Essential Flight",
        price: "from 200 ₾",
        description:
          "On-site visit in Tbilisi, up to 45 minutes of exterior 4K aerial filming (facade, courtyard, access roads, floor-level views). Raw 4K video files and 10+ hi-res aerial photos delivered within 24 hours.",
        whatsappTask: "Essential Flight (from 200 ₾) — real estate aerial filming",
        ctaLabel: "Book Essential Flight",
      },
      {
        id: "re-edit",
        title: "Flight & Edit",
        price: "from 350 ₾",
        description:
          "Planned exterior flight route, 30–60s edited overview video tailored for MyHome.ge, SS.ge, websites, and social media, plus 15+ edited aerial photos. Ideal for realtors and listings without indoor filming.",
        featured: true,
        whatsappTask: "Flight & Edit (from 350 ₾) — real estate aerial filming",
        ctaLabel: "Book Flight & Edit",
      },
      {
        id: "re-full-fpv",
        title: "Full Package: 4K + FPV",
        price: "from 700 ₾",
        description:
          "Exterior 4K aerials combined with a smooth indoor FPV fly-through (lobby, showroom, apartment, or villa), hero film up to 2–3 min, vertical Reels/Shorts, 20+ photos, 360° aerial panorama, and Google Maps clips.",
        whatsappTask:
          "Full Package: 4K + FPV (from 700 ₾) — real estate filming",
        ctaLabel: "Book Full Package",
      },
    ],
    addonsLine: "Add-ons: Reels from 150 ₾ · Aerial panorama from 80 ₾",
  },
  process: {
    heading: "How We Work",
    steps: [
      {
        num: "01",
        title: "Brief & Channels",
        description:
          "Confirm property type and goals (MyHome.ge, SS.ge, developer site, investor deck, or social media). Same-day quote.",
      },
      {
        num: "02",
        title: "GCAA Zone & Light Check",
        description:
          "Run a 15-minute Open Category airspace check and pick optimal sunlight for facade orientation and views.",
      },
      {
        num: "03",
        title: "On-Site Filming Without Disruption",
        description:
          "Shoot exterior 4K and optional indoor FPV in 45–180 minutes without interrupting residents, sales teams, or site crews.",
      },
      {
        num: "04",
        title: "Editing & Structured Delivery",
        description:
          "Deliver publication-ready 16:9, 9:16, and JPG files sorted by channel folder within 24–48 hours. One revision round included.",
      },
    ],
  },
  proofStats: [
    {
      category: "Real Estate",
      metric: "52% of REALTORS® use drones",
      description:
        "Use drone photography and video to market residential and commercial listings.",
      source: "NAR, REALTOR® Technology Survey, 2025",
    },
    {
      category: "Online Buyers",
      metric: "81% value listing photos",
      description:
        "Online home buyers rate listing photos as a very useful website feature.",
      source: "NAR, Profile of Home Buyers and Sellers, 2025",
    },
    {
      category: "Video Impact",
      metric: "85% convinced by video",
      description:
        "Consumers say watching a video convinced them to buy a product or service.",
      source: "Wyzowl, State of Video Marketing, 2026",
    },
  ],
  answerCapsulesTitle: "Quick Answers on Real Estate Aerial Filming",
  answerCapsules: [
    {
      question: "How much does real estate drone filming cost in Tbilisi?",
      answer:
        "Breus Media packages start from 200 ₾ (Essential Flight), from 350 ₾ (Flight & Edit), and from 700 ₾ (Full Package: 4K + FPV exterior + interior). Add-ons: Reels from 150 ₾, 360° aerial panorama from 80 ₾.",
    },
    {
      question: "What does aerial footage show remote buyers and investors?",
      answer:
        "A single flight reveals true plot boundaries, access roads, courtyard layout, floor-level views, and neighborhood infrastructure that ground photos cannot capture.",
    },
    {
      question: "How do you handle flight rules over residential districts?",
      answer:
        "We fly strictly under GCAA Open Category (up to 120 m, VLOS, safe clearance) after a 15-min airspace check. We do not file special-permit applications for restricted zones — we suggest a legal vantage point nearby, indoor FPV, or a 360° tour.",
    },
    {
      question:
        "Can we combine 4K drone footage, Reels, and a 360° aerial panorama in one visit?",
      answer:
        "Yes — one site visit covers 4K video, listing photos for MyHome.ge / SS.ge, vertical Reels (from 150 ₾), and a 360° aerial panorama (from 80 ₾), delivered from 24 hours.",
    },
  ],
  underwater: {
    heading: "Regulations, Formats & Standards",
    subheading:
      "Clear rules for Tbilisi districts, file delivery, and production quality.",
    references: [
      {
        id: "re-gcaa",
        title: "Tbilisi Districts & GCAA Open Category Rules",
        summary:
          "We operate strictly within Georgia's GCAA Open Category (up to 120 m altitude, VLOS, no flights over crowds, 6 km buffer around airports, government, and military sites). We verify your exact pin in 15 minutes before booking and do not file special-permit applications for restricted zones.",
        bullets: [
          "Historic center (Mtatsminda, Sololaki, Old Tbilisi, Avlabari): check government-zone buffers first; if restricted, we offer 4 legal alternatives — rooftop/terrace tripod 4K, indoor FPV fly-through, 360° virtual tour, or high-vantage telephoto shots.",
          "Residential & business districts (Vake, Vera, Saburtalo, Didi Digomi, Ortachala, Krtsanisi): capture exact floor-level view heights before sales launch.",
          "Suburban villas, land plots & chateaus (Mtskheta, Tskneti, Tabakhmela, Kakheti): show access roads, elevation slopes, plot boundaries, and surrounding builds.",
        ],
      },
      {
        id: "re-formats",
        title:
          "Ready-to-Upload Formats for MyHome.ge, SS.ge & Sales Teams",
        summary:
          "Every channel gets ready-to-publish files with no re-encoding required.",
        bullets: [
          "4K UHD (3840×2160) MP4 H.264/H.265 in 16:9 for developer websites, YouTube, and investor presentations.",
          "Lightweight 9:16 vertical cuts for fast WhatsApp/Telegram client sharing, Instagram Reels, and YouTube Shorts.",
          "High-resolution JPG photos with straightened facade geometry and natural, true-to-life tones.",
        ],
      },
      {
        id: "re-standards",
        title: "6 Breus Media Standards for Real Estate Filming",
        summary:
          "Production rules that save sales-team time and eliminate reshoots.",
        bullets: [
          "1. Capture genuine window views from the exact elevation of each featured floor.",
          "2. Show real context: parks, schools, highway access, parking, and neighboring density.",
          "3. Film seamless exterior-to-interior FPV transitions in one smooth take where booked.",
          "4. Keep facade and interior tones natural — no oversaturated filters that mislead buyers.",
          "5. Save GPS waypoint coordinates for repeat flights as construction floors progress.",
          "6. Deliver via a direct cloud link with clean channel-based folders.",
        ],
      },
      {
        id: "re-directions",
        title: "Related Real Estate & Development Use Cases",
        summary:
          "Complementary filming and visual packaging formats for Georgian real estate.",
        tags: [
          "General Aerial Filming in Georgia",
          "360° Tours for Apartments & Showrooms",
          "AI Virtual Staging for Empty Spaces",
          "Stage-by-Stage Construction Monitoring",
          "Land Plot Aerial Surveys",
          "3D Floor Plans for Developer Sites",
        ],
      },
    ],
    faqHeading: "Frequently Asked Questions",
    faq: [
      {
        question:
          "How do you check if a drone can legally fly at my Tbilisi address?",
        answer:
          "Before booking, we verify your exact pin on the GCAA restriction map in 15 minutes. We fly strictly in the Open Category (up to 120 m altitude within visual line of sight, no outdoor flights within 6 km of airports, over government or military facilities, or over crowds) and do not file commercial special-permit applications for restricted airspace. If your pin falls inside a restricted zone, we warn you upfront and offer 4 legal alternatives: rooftop/terrace tripod 4K, indoor FPV fly-through, 360° virtual tour, or high-vantage telephoto shots.",
      },
      {
        question:
          "What is the difference between Essential Flight (200 ₾) and Flight & Edit (350 ₾)?",
        answer:
          "Essential Flight (from 200 ₾) covers up to 45 minutes of exterior 4K filming in Tbilisi and delivers raw video clips plus 10+ hi-res aerial photos within 24 hours without video editing. Flight & Edit (from 350 ₾) adds a planned route, a 30–60s edited overview video ready for MyHome.ge, SS.ge, your website, and social media, plus 15+ edited photos.",
      },
      {
        question: "When should we choose the Full Package: 4K + FPV (700 ₾)?",
        answer:
          "Choose Full Package: 4K + FPV (from 700 ₾) when buyers need to see both the building exterior and the interior flow in one presentation — for example, a residential lobby and model apartment, a villa with a yard and pool, or a remote investor deal. It includes exterior 4K aerials, a smooth indoor FPV fly-through, a hero film up to 2–3 min, vertical Reels/Shorts, 20+ photos, a 360° aerial panorama, and Google Maps clips.",
      },
      {
        question: "How fast do we receive the photos and video?",
        answer:
          "Raw 4K clips and hi-res aerial photos in Essential Flight are delivered within 24 hours. Edited packages (Flight & Edit and Full Package: 4K + FPV) are ready in 24–48 hours, neatly organized into channel folders.",
      },
      {
        question:
          "Can you capture exact window views from a specific future floor before a building is finished?",
        answer:
          "Yes. Within GCAA Open Category limits (up to 120 m altitude), we hover at the exact height of the planned floor so developers and agents can show buyers genuine panoramic views from each level and save GPS waypoints for repeat stage-by-stage monitoring.",
      },
      {
        question:
          "Do you shoot outside Tbilisi (Mtskheta, Tskneti, Batumi, Kakheti)?",
        answer:
          "Yes. We travel to Mtskheta, Tskneti, Tabakhmela, Kakheti, Gudauri, Kazbegi, Batumi, and other regions across Georgia. Travel costs are quoted upfront, and we run the same 15-minute GCAA airspace check before the trip (including coastal zones near airports).",
      },
      {
        question:
          "What happens if weather or wind prevents a safe flight?",
        answer:
          "If rain or gusty winds affect flight safety or footage stability on the shoot day, we reschedule free of charge to the next clear weather window.",
      },
    ],
  },
  leadForm: {
    heading: "Request a Quote & Airspace Check",
    subheading:
      "Send the property pin or address — we check the GCAA zone in 15 minutes and confirm the best package.",
    defaultTask: "Real estate aerial filming in Tbilisi",
    taskPlaceholder:
      "Property address or pin, type (apartment, residential complex, villa, land plot), and preferred package",
  },
  related: {
    heading: "Often Ordered Together",
    items: [
      {
        id: "rel-360-re",
        title: "360° Virtual Tours for Real Estate",
        description:
          "Interactive panoramas of apartments, villas, and showrooms for embedding on developer websites and listings.",
        image: "/media/gazeta/360-real-estate-2.png",
        imageAlt:
          "Apartment interior with panoramic glazing for a 360° virtual tour",
        serviceId: "tours-360-real-estate",
        whatsappTask: "360° virtual tour for an apartment or residential complex",
      },
      {
        id: "rel-ai-staging",
        title: "AI Virtual Staging for Empty Apartments",
        description:
          "Realistic before-and-after furnishing concepts for bare-shell concrete and empty rooms.",
        image: "/media/gazeta/360-real-estate-1.png",
        imageAlt: "Furnished duplex apartment interior visualization",
        serviceId: "ai-virtual-staging",
        whatsappTask: "AI virtual staging before and after for an apartment",
      },
    ],
  },
  schema: {
    serviceName: "Real Estate Aerial Filming in Tbilisi",
    serviceType: "Real Estate Drone Photography and Videography",
    description:
      "4K drone filming for apartments, villas, residential complexes, and land plots in Tbilisi and Georgia. Essential Flight from 200 ₾, Flight & Edit from 350 ₾, Full 4K + FPV from 700 ₾. Ready in 24–48 hours.",
    lowPrice: "200",
    highPrice: "700",
    offerCount: "3",
    areaServed: [
      "Tbilisi",
      "Mtatsminda",
      "Sololaki",
      "Vake",
      "Avlabari",
      "Saburtalo",
      "Georgia",
    ],
  },
};
