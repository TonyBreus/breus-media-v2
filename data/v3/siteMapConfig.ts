import type { V3BrandBadgeId, V3MenuIconId } from "@/components/v3/V3MenuIcons";

export type V3Lang = "ru" | "en";
export type V3ThemeMode = "light" | "dark";

export interface V3LocalizedText {
  ru: string;
  en: string;
}

export type V3BranchId = "production" | "digital" | "company";

export interface SiteMapNode {
  id: string;
  path: string;
  level: 1 | 2 | 3;
  branch: V3BranchId;
  parentId?: string;
  isReady: boolean;
  title: V3LocalizedText;
  whatsappTask: string;
}

export const V3_CONTACTS = {
  brand: "BREUS MEDIA",
  phoneDisplay: "+995 501 103 183",
  phoneHref: "tel:+995501103183",
  email: "hello@breus.media",
  emailHref: "mailto:hello@breus.media",
  whatsappBase: "https://wa.me/995501103183",
  telegramHref: "https://t.me/breus_anton",
  city: {
    ru: "Тбилиси",
    en: "Tbilisi",
  },
  timeZone: "Asia/Tbilisi",
} as const;

export function buildWhatsAppHref(
  taskTitle: string,
  locale: V3Lang = "ru"
): string {
  const text =
    locale === "en"
      ? `Hello! I'm interested in: ${taskTitle}. Please share pricing and availability.`
      : `Здравствуйте! Интересует задача: ${taskTitle}. Подскажите условия и сроки.`;
  return `${V3_CONTACTS.whatsappBase}?text=${encodeURIComponent(text)}`;
}

export const SITE_MAP_NODES: SiteMapNode[] = [
  {
    id: "home",
    path: "/v3-preview",
    level: 1,
    branch: "company",
    isReady: true,
    title: { ru: "Главная", en: "Home" },
    whatsappTask: "Консультация по задачам для бизнеса",
  },
  // Съёмка в Грузии (production)
  {
    id: "aerial",
    path: "/v3/aerial",
    level: 2,
    branch: "production",
    isReady: true,
    title: { ru: "Аэросъёмка 4K и FPV", en: "4K Aerial & FPV" },
    whatsappTask: "Аэросъёмка 4K и FPV в Грузии",
  },
  {
    id: "aerial-real-estate",
    path: "/v3/aerial/real-estate",
    level: 3,
    branch: "production",
    parentId: "aerial",
    isReady: true,
    title: { ru: "Аэросъёмка недвижимости", en: "Real Estate Aerial Filming" },
    whatsappTask: "Аэросъёмка недвижимости и ЖК в Тбилиси",
  },
  {
    id: "aerial-hotels",
    path: "/v3/aerial/hotels",
    level: 3,
    branch: "production",
    parentId: "aerial",
    isReady: true,
    title: { ru: "Аэросъёмка отелей и комплексов", en: "Hotels & Resorts Aerial Filming" },
    whatsappTask: "Аэросъёмка отеля или загородного комплекса",
  },
  {
    id: "aerial-restaurants",
    path: "/v3/aerial/restaurants",
    level: 3,
    branch: "production",
    parentId: "aerial",
    isReady: true,
    title: {
      ru: "Аэросъёмка ресторанов и виноделен",
      en: "Restaurant & Winery Aerial Filming",
    },
    whatsappTask: "Аэросъёмка и FPV-пролёт для ресторана в Тбилиси",
  },
  {
    id: "tours-360",
    path: "/v3/tours-360",
    level: 2,
    branch: "production",
    isReady: true,
    title: { ru: "360°-туры", en: "360° Tours" },
    whatsappTask: "Съёмка и сборка 360°-тура для бизнеса",
  },
  {
    id: "tours-360-real-estate",
    path: "/v3/tours-360/real-estate",
    level: 3,
    branch: "production",
    parentId: "tours-360",
    isReady: false,
    title: { ru: "360°-туры для недвижимости", en: "360° Tours for Real Estate" },
    whatsappTask: "360°-тур для квартиры или жилого комплекса",
  },
  {
    id: "tours-360-hotels",
    path: "/v3/tours-360/hotels",
    level: 3,
    branch: "production",
    parentId: "tours-360",
    isReady: true,
    title: { ru: "360°-туры для отелей и глэмпингов", en: "360° Tours for Hotels & Glamping" },
    whatsappTask: "360°-тур для отеля или глэмпинга в Грузии",
  },
  {
    id: "tours-360-restaurants",
    path: "/v3/tours-360/restaurants",
    level: 3,
    branch: "production",
    parentId: "tours-360",
    isReady: false,
    title: {
      ru: "360°-туры для ресторанов и баров",
      en: "360° Tours for Restaurants & Bars",
    },
    whatsappTask: "360°-тур для ресторана или бара в Тбилиси",
  },
  {
    id: "video",
    path: "/v3/video",
    level: 2,
    branch: "production",
    isReady: false,
    title: { ru: "Видео для бизнеса", en: "Business Video" },
    whatsappTask: "Съёмка видео и коротких роликов для бизнеса",
  },
  {
    id: "google-maps",
    path: "/v3/google-maps",
    level: 2,
    branch: "production",
    isReady: false,
    title: { ru: "Оформление Google Карт", en: "Google Maps Listing" },
    whatsappTask: "Оформление и упаковка карточки компании в Google Картах",
  },
  // Веб и 3D (digital)
  {
    id: "websites",
    path: "/v3/websites",
    level: 2,
    branch: "digital",
    isReady: false,
    title: { ru: "Интерактивные сайты", en: "Interactive Websites" },
    whatsappTask: "Разработка интерактивного сайта и калькулятора",
  },
  {
    id: "ai-studio",
    path: "/v3/ai-studio",
    level: 2,
    branch: "digital",
    isReady: true,
    title: { ru: "ИИ-упаковка и меблировка", en: "AI Packaging & Staging" },
    whatsappTask: "ИИ-упаковка карточек и интерьерная меблировка",
  },
  {
    id: "ai-virtual-staging",
    path: "/v3/ai-studio/virtual-staging",
    level: 3,
    branch: "digital",
    parentId: "ai-studio",
    isReady: false,
    title: { ru: "ИИ-меблировка квартир", en: "AI Apartment Staging" },
    whatsappTask: "ИИ-меблировка квартиры до и после",
  },
  {
    id: "ai-food-and-hotels",
    path: "/v3/ai-studio/food-and-hotels",
    level: 3,
    branch: "digital",
    parentId: "ai-studio",
    isReady: false,
    title: { ru: "ИИ-контент для меню и отелей", en: "AI Content for Menus & Hotels" },
    whatsappTask: "ИИ-упаковка меню ресторана и номерного фонда",
  },
  {
    id: "3d-plans",
    path: "/v3/3d-plans",
    level: 2,
    branch: "digital",
    isReady: false,
    title: { ru: "3D-планы помещений", en: "3D Floorplans" },
    whatsappTask: "Разработка 3D-плана помещения или этажа",
  },
  {
    id: "mascots",
    path: "/v3/mascots",
    level: 2,
    branch: "digital",
    isReady: false,
    title: { ru: "Живые веб-маскоты", en: "Live Web Mascots" },
    whatsappTask: "Разработка интерактивного веб-маскота для сайта",
  },
  {
    id: "prototypes",
    path: "/v3/prototypes",
    level: 2,
    branch: "digital",
    isReady: false,
    title: { ru: "Витрина прототипов", en: "Prototype Showcase" },
    whatsappTask: "Демонстрация веб-решений и витрины прототипов",
  },
  {
    id: "real-estate",
    path: "/v3/real-estate",
    level: 2,
    branch: "production",
    isReady: false,
    title: { ru: "Упаковка недвижимости", en: "Real Estate Media" },
    whatsappTask: "Комплексная упаковка недвижимости и ЖК в Грузии",
  },
  {
    id: "web",
    path: "/v3/web",
    level: 2,
    branch: "digital",
    isReady: false,
    title: { ru: "Сайты и 3D-витрины", en: "Websites & 3D Showcases" },
    whatsappTask: "Разработка сайта и интерактивной 3D-витрины",
  },
  // Общие разделы
  {
    id: "portfolio",
    path: "/v3/portfolio",
    level: 2,
    branch: "company",
    isReady: false,
    title: { ru: "Примеры работ", en: "Selected Works" },
    whatsappTask: "Примеры работ Breus Media под мою нишу",
  },
  {
    id: "about",
    path: "/v3/about",
    level: 2,
    branch: "company",
    isReady: false,
    title: { ru: "О студии", en: "About the studio" },
    whatsappTask: "Сотрудничество со студией Breus Media",
  },
];

export function findSiteNode(idOrPath: string): SiteMapNode | undefined {
  return SITE_MAP_NODES.find(
    (node) => node.id === idOrPath || node.path === idOrPath
  );
}

/**
 * Умный рубильник: возвращает внутренний путь при isReady: true,
 * иначе — прямую ссылку WhatsApp с предзаполненным названием задачи.
 */
export function resolveServiceHref(
  idOrPath: string,
  customTaskTitle?: string,
  locale: V3Lang = "ru"
): string {
  const node = findSiteNode(idOrPath);
  if (node?.isReady) {
    return node.path;
  }
  const taskName =
    customTaskTitle ??
    (locale === "en"
      ? node?.title.en
      : node?.whatsappTask ?? node?.title.ru) ??
    idOrPath;
  return buildWhatsAppHref(taskName, locale);
}

export interface ResolvedServiceLink {
  href: string;
  isReady: boolean;
  isExternal: boolean;
}

export function resolveServiceLink(
  idOrPath: string,
  customTaskTitle?: string,
  locale: V3Lang = "ru"
): ResolvedServiceLink {
  const node = findSiteNode(idOrPath);
  if (node?.isReady) {
    return {
      href: node.path,
      isReady: true,
      isExternal: false,
    };
  }
  return {
    href: resolveServiceHref(idOrPath, customTaskTitle, locale),
    isReady: false,
    isExternal: true,
  };
}

export interface V3MenuEntry {
  nodeId: string;
  label: V3LocalizedText;
  description: V3LocalizedText;
  iconId: V3MenuIconId;
  brandBadges?: V3BrandBadgeId[];
}

export const V3_MENU_COLUMNS = {
  production: {
    heading: {
      ru: "СЪЁМКА В ГРУЗИИ",
      en: "FILMING IN GEORGIA",
    },
    items: [
      {
        nodeId: "aerial",
        label: { ru: "Аэросъёмка 4K и FPV", en: "4K Aerial & FPV" },
        description: {
          ru: "Высотные облёты и пролёты внутри помещений",
          en: "Exterior flyovers and indoor FPV flights",
        },
        iconId: "aerial-lens",
        brandBadges: [],
      },
      {
        nodeId: "tours-360",
        label: { ru: "360°-туры", en: "360° Tours" },
        description: {
          ru: "Интерактивные панорамы для сайта и Google Карт",
          en: "Interactive panoramas for web & Google Maps",
        },
        iconId: "orbit-360",
        brandBadges: ["google-maps"],
      },
      {
        nodeId: "video",
        label: { ru: "Видео для бизнеса", en: "Business Video" },
        description: {
          ru: "Ролики для сайта, YouTube Shorts и Instagram Reels",
          en: "Videos for web, YouTube Shorts & Instagram Reels",
        },
        iconId: "cinema-reel",
        brandBadges: ["youtube", "instagram"],
      },
      {
        nodeId: "google-maps",
        label: { ru: "Оформление Google Карт", en: "Google Maps Setup" },
        description: {
          ru: "Карточка компании, фото и панорамы в Google Картах",
          en: "Business profile, photos & 360° on Google Maps",
        },
        iconId: "maps-pin-card",
        brandBadges: ["google-maps"],
      },
    ] satisfies V3MenuEntry[],
  },
  digital: {
    heading: {
      ru: "ВЕБ И 3D",
      en: "WEB & 3D",
    },
    items: [
      {
        nodeId: "websites",
        label: { ru: "Интерактивные сайты", en: "Interactive Websites" },
        description: {
          ru: "Быстрая загрузка, калькуляторы и формы заявок",
          en: "Fast websites, calculators & lead forms",
        },
        iconId: "web-browser",
        brandBadges: [],
      },
      {
        nodeId: "ai-studio",
        label: { ru: "ИИ-упаковка и меблировка", en: "AI Packaging & Staging" },
        description: {
          ru: "Интерьеры до и после, меню и карточки объектов",
          en: "Before/after interiors, menus & product cards",
        },
        iconId: "ai-spark",
        brandBadges: ["ai"],
      },
      {
        nodeId: "3d-plans",
        label: { ru: "3D-планы помещений", en: "3D Floorplans" },
        description: {
          ru: "Объёмные планировки этажей, вилл и коммерции",
          en: "Volumetric floorplans for apartments & venues",
        },
        iconId: "cube-plan",
        brandBadges: [],
      },
      {
        nodeId: "mascots",
        label: { ru: "Живые веб-маскоты", en: "Live Web Mascots" },
        description: {
          ru: "Интерактивные цифровые модули и персонажи для сайта",
          en: "Interactive digital modules & web mascots",
        },
        iconId: "orbital-mascot",
        brandBadges: [],
      },
      {
        nodeId: "prototypes",
        label: { ru: "Витрина прототипов", en: "Prototype Showcase" },
        description: {
          ru: "Готовые демо калькуляторов, 3D-модулей и экранов",
          en: "Live demos of calculators, 3D modules & UI",
        },
        iconId: "proto-grid",
        brandBadges: [],
      },
    ] satisfies V3MenuEntry[],
  },
} as const;

export interface V3PanelSubCard {
  id: string;
  nodeId: string;
  title: V3LocalizedText;
  subtitle: V3LocalizedText;
  customWhatsappTask?: string;
}

export interface V3SplitPanelData {
  id: "production" | "digital";
  eyebrow: V3LocalizedText;
  title: V3LocalizedText;
  image: string;
  imageAlt: V3LocalizedText;
  microLink?: {
    nodeId: string;
    label: V3LocalizedText;
    customWhatsappTask?: string;
  };
  cards: V3PanelSubCard[];
}

export const V3_HOME_COPY = {
  eyebrow: {
    ru: "База в Грузии · Съёмка и веб-технологии",
    en: "Based in Georgia · Filming & Web Technology",
  },
  h1: {
    ru: "Бизнес выбирают глазами — до первого визита",
    en: "Businesses are chosen with the eyes — before the first visit",
  },
  headerDiscuss: {
    ru: "Обсудить задачу",
    en: "Discuss a task",
  },
  menuOpen: {
    ru: "Меню",
    en: "Menu",
  },
  menuClose: {
    ru: "Закрыть",
    en: "Close",
  },
  themeToDark: {
    ru: "Включить тёмную тему",
    en: "Switch to dark theme",
  },
  themeToLight: {
    ru: "Включить светлую тему",
    en: "Switch to light theme",
  },
  menuFooterPortfolio: {
    ru: "Примеры работ",
    en: "Selected works",
  },
  menuFooterAbout: {
    ru: "О студии",
    en: "About the studio",
  },
  floatingHint: {
    ru: "Остались вопросы?",
    en: "Any questions?",
  },
  floatingTitle: {
    ru: "Связаться с нами",
    en: "Contact us",
  },
  floatingWhatsapp: "WhatsApp",
  floatingTelegram: "Telegram",
  floatingCall: {
    ru: "Позвонить",
    en: "Call",
  },
} as const;

export const V3_HOME_PANELS: Record<"production" | "digital", V3SplitPanelData> = {
  production: {
    id: "production",
    eyebrow: {
      ru: "Направление 01",
      en: "Direction 01",
    },
    title: {
      ru: "Съёмка в Грузии",
      en: "Filming in Georgia",
    },
    image: "/media/drone-service/real-estate-1.png",
    imageAlt: {
      ru: "Аэросъёмка комплекса вилл в Грузии на закате",
      en: "Aerial sunset view of a villa complex in Georgia",
    },
    cards: [
      {
        id: "aerial-fpv",
        nodeId: "aerial",
        title: { ru: "Аэросъёмка 4K и FPV", en: "4K Aerial & FPV" },
        subtitle: {
          ru: "Облёты, фасады и масштаб территории",
          en: "Flyovers, facades, and site scale",
        },
      },
      {
        id: "tours-360",
        nodeId: "tours-360",
        title: { ru: "Туры 360°", en: "360° Tours" },
        subtitle: {
          ru: "Для Google Карт и сайта",
          en: "For Google Maps and websites",
        },
      },
      {
        id: "video-business",
        nodeId: "video",
        title: { ru: "Видео для бизнеса", en: "Business Video" },
        subtitle: {
          ru: "Ролики для сайта и соцсетей",
          en: "Videos for websites and socials",
        },
      },
    ],
  },
  digital: {
    id: "digital",
    eyebrow: {
      ru: "Направление 02",
      en: "Direction 02",
    },
    title: {
      ru: "Веб и 3D",
      en: "Web & 3D",
    },
    image: "/media/drone-service/drone-facade-2.png",
    imageAlt: {
      ru: "Светлый современный фасад архитектурного комплекса для веб-витрины и 3D-планов",
      en: "Bright modern architectural facade for web showcase and 3D floorplans",
    },
    microLink: {
      nodeId: "prototypes",
      label: {
        ru: "Все решения →",
        en: "All solutions →",
      },
      customWhatsappTask: "Все веб-решения и витрина прототипов",
    },
    cards: [
      {
        id: "sites-calcs",
        nodeId: "websites",
        title: { ru: "Сайты и калькуляторы", en: "Sites & Calculators" },
        subtitle: {
          ru: "От первого экрана до заявки",
          en: "From first screen to inquiry",
        },
      },
      {
        id: "ai-staging",
        nodeId: "ai-studio",
        title: { ru: "ИИ-упаковка и меблировка", en: "AI Packaging & Staging" },
        subtitle: {
          ru: "Карточки, меню, интерьеры до/после",
          en: "Cards, menus, before/after interiors",
        },
      },
      {
        id: "maps-3d",
        nodeId: "google-maps",
        title: { ru: "Google Карты и 3D-маскоты", en: "Google Maps & 3D Mascots" },
        subtitle: {
          ru: "Видимость на картах, 3D-планы и персонажи",
          en: "Maps visibility, 3D plans, and mascots",
        },
        customWhatsappTask: "Google Карты, 3D-планы помещений и живые веб-маскоты",
      },
    ],
  },
};

export interface V3PrototypeExhibit {
  id: string;
  slotIndex: number;
  slug: string;
  category: "websites" | "calculators" | "3d-plans" | "ai-staging" | "mascots";
  title: V3LocalizedText;
  summary: V3LocalizedText;
  routePath: string;
  isReady: boolean;
  whatsappTask: string;
}

export const PROTOTYPES_CAPACITY = 33;

export const PROTOTYPES: V3PrototypeExhibit[] = [
  {
    id: "proto-01",
    slotIndex: 1,
    slug: "real-estate-roi-calculator",
    category: "calculators",
    title: {
      ru: "Калькулятор окупаемости съёмки ЖК",
      en: "Real Estate Filming ROI Calculator",
    },
    summary: {
      ru: "Расчёт экономии показов и времени отдела продаж с отправкой результата в WhatsApp.",
      en: "Calculates saved viewings and sales hours with direct WhatsApp handoff.",
    },
    routePath: "/v3/prototypes/real-estate-roi-calculator",
    isReady: false,
    whatsappTask: "Прототип: калькулятор окупаемости для недвижимости",
  },
  {
    id: "proto-02",
    slotIndex: 2,
    slug: "interactive-floorplan-3d",
    category: "3d-plans",
    title: {
      ru: "Интерактивный 3D-план этажа",
      en: "Interactive 3D Floorplan",
    },
    summary: {
      ru: "Наглядное переключение планировок и статусов помещений прямо на странице объекта.",
      en: "Clear layout and unit status switching directly on a property page.",
    },
    routePath: "/v3/prototypes/interactive-floorplan-3d",
    isReady: false,
    whatsappTask: "Прототип: интерактивный 3D-план этажа",
  },
  {
    id: "proto-03",
    slotIndex: 3,
    slug: "optical-core-mascot",
    category: "mascots",
    title: {
      ru: "Интерактивное оптическое ядро для сайта",
      en: "Interactive Optical Core Widget",
    },
    summary: {
      ru: "Процедурный цифровой модуль с оптикой стекла, слежением за курсором и реакцией на скролл без тяжёлых библиотек.",
      en: "Procedural glass-optic module with cursor tracking and scroll reaction without heavy bundles.",
    },
    routePath: "/v3/prototypes/optical-core-mascot",
    isReady: false,
    whatsappTask: "Прототип: интерактивное оптическое ядро для сайта",
  },
];

export function resolvePrototypeHref(exhibit: V3PrototypeExhibit): string {
  return exhibit.isReady
    ? exhibit.routePath
    : buildWhatsAppHref(exhibit.whatsappTask);
}
