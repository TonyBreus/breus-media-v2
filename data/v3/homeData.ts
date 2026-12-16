export type HomeLocale = "ru" | "en";
export type HomeStatus = "live" | "request";
export type HomeCoverKey =
  | "estate3d"
  | "sites"
  | "mascots"
  | "ai_studio"
  | "calc"
  | "assist"
  | "aerial360"
  | "video"
  | "maps";

export interface HomeLocalizedText {
  ru: string;
  en: string;
}

export interface HomeChildItem {
  id: string;
  group?: HomeLocalizedText;
  title: HomeLocalizedText;
  desc?: HomeLocalizedText;
  status: HomeStatus;
  href?: string;
  whatsappTask: HomeLocalizedText;
}

export interface HomeDirectionCover {
  src: string;
  alt: HomeLocalizedText;
  hasExistingFile: boolean;
  fallbackTone: "dark" | "stone" | "warm" | "map";
  fallbackKey: HomeCoverKey;
}

export interface HomeDirectionItem {
  id: HomeCoverKey;
  chapterId: "digital" | "filming";
  status: HomeStatus;
  title: HomeLocalizedText;
  menuTitle?: HomeLocalizedText;
  sheetTitle?: HomeLocalizedText;
  desc: HomeLocalizedText;
  geo?: HomeLocalizedText;
  href?: string;
  whatsappTask: HomeLocalizedText;
  cover: HomeDirectionCover;
  children?: HomeChildItem[];
}

export interface HomeChapter {
  id: "digital" | "filming";
  title: HomeLocalizedText;
  items: HomeDirectionItem[];
}

export const HOME_DATA: { chapters: HomeChapter[] } = {
  chapters: [
    {
      id: "digital",
      title: {
        ru: "Цифровые продукты",
        en: "Digital Products",
      },
      items: [
        {
          id: "estate3d",
          chapterId: "digital",
          status: "request",
          title: {
            ru: "3D-витрины недвижимости",
            en: "3D Real Estate Showcases",
          },
          desc: {
            ru: "Интерактивный выбор корпусов, этажей и планировок прямо в браузере.",
            en: "Interactive buildings, floors, and apartment layouts directly in the browser.",
          },
          whatsappTask: {
            ru: "3D-витрина недвижимости и интерактивные планировки",
            en: "3D Real Estate Showcase and interactive floorplans",
          },
          cover: {
            src: "/media/drone-service/webp/real-estate-1.webp",
            alt: {
              ru: "Жилой комплекс для интерактивной 3D-витрины недвижимости",
              en: "Residential development for an interactive 3D real estate showcase",
            },
            hasExistingFile: true,
            fallbackTone: "dark",
            fallbackKey: "estate3d",
          },
        },
        {
          id: "sites",
          chapterId: "digital",
          status: "request",
          title: {
            ru: "Сайты для бизнеса",
            en: "Business Websites",
          },
          desc: {
            ru: "Быстрые страницы с понятной структурой и прямым выходом на заявку.",
            en: "Fast pages with clear structure and a direct path to inquiries.",
          },
          whatsappTask: {
            ru: "Разработка сайта для бизнеса",
            en: "Business website development",
          },
          cover: {
            src: "/media/home/sites.jpg",
            alt: {
              ru: "Быстрый сайт для бизнеса на компьютере и телефоне",
              en: "Fast business website across desktop and mobile",
            },
            hasExistingFile: false,
            fallbackTone: "stone",
            fallbackKey: "sites",
          },
        },
        {
          id: "mascots",
          chapterId: "digital",
          status: "request",
          title: {
            ru: "Живые персонажи для сайта",
            en: "Interactive Web Mascots",
          },
          desc: {
            ru: "Анимированный герой встречает гостей и ведёт по ключевым разделам.",
            en: "An animated character greets visitors and guides them through key sections.",
          },
          whatsappTask: {
            ru: "Интерактивный персонаж для сайта",
            en: "Interactive web mascot for a website",
          },
          cover: {
            src: "/media/home/mascots.jpg",
            alt: {
              ru: "Интерактивный цифровой персонаж в интерфейсе сайта",
              en: "Interactive digital mascot inside a website interface",
            },
            hasExistingFile: false,
            fallbackTone: "warm",
            fallbackKey: "mascots",
          },
        },
        {
          id: "ai_studio",
          chapterId: "digital",
          status: "live",
          href: "/v3/ai-studio",
          title: {
            ru: "Интерьеры и ИИ-контент",
            en: "Interiors & AI Content",
          },
          menuTitle: {
            ru: "Интерьеры и фотоконтент",
            en: "Interiors & AI Content",
          },
          sheetTitle: {
            ru: "Интерьеры и фотоконтент",
            en: "Interiors & AI Content",
          },
          desc: {
            ru: "Варианты интерьера до ремонта, стейджинг квартир, кадры меню и каталогов.",
            en: "Interior concepts before renovation, apartment staging, menu and catalog imagery.",
          },
          whatsappTask: {
            ru: "Интерьеры и фотоконтент для объектов и каталогов",
            en: "Interiors & AI content for properties and catalogs",
          },
          cover: {
            src: "/media/ai-studio/hero-apartment-after.webp",
            alt: {
              ru: "Готовый интерьер квартиры после меблировки",
              en: "Furnished apartment interior after staging",
            },
            hasExistingFile: true,
            fallbackTone: "stone",
            fallbackKey: "ai_studio",
          },
          children: [
            {
              id: "ai-studio-main",
              title: {
                ru: "Основной раздел — студия контента",
                en: "Main Section — AI Studio",
              },
              desc: {
                ru: "Примеры до/после, форматы и ориентиры по стоимости",
                en: "Before/after examples, formats, and pricing benchmarks",
              },
              status: "live",
              href: "/v3/ai-studio",
              whatsappTask: {
                ru: "Студия интерьеров и фотоконтента",
                en: "Interiors & AI Content Studio",
              },
            },
            {
              id: "ai-staging",
              group: {
                ru: "Направления по запросу",
                en: "On request",
              },
              title: {
                ru: "Стейджинг квартир и планировок",
                en: "Apartment & Floorplan Staging",
              },
              desc: {
                ru: "Меблировка пустых помещений и вариантов отделки",
                en: "Furnishing empty rooms and interior finish options",
              },
              status: "request",
              whatsappTask: {
                ru: "Стейджинг квартир и планировок",
                en: "Apartment & Floorplan Staging",
              },
            },
            {
              id: "ai-menu",
              group: {
                ru: "Направления по запросу",
                en: "On request",
              },
              title: {
                ru: "Карточки меню для отелей и ресторанов",
                en: "Menu Cards for Hotels & Restaurants",
              },
              desc: {
                ru: "Единый стиль блюд, напитков и сервисных позиций",
                en: "Consistent dish, beverage, and hospitality imagery",
              },
              status: "request",
              whatsappTask: {
                ru: "Карточки меню для отелей и ресторанов",
                en: "Menu Cards for Hotels & Restaurants",
              },
            },
            {
              id: "ai-catalog",
              group: {
                ru: "Направления по запросу",
                en: "On request",
              },
              title: {
                ru: "Каталоги товаров и вина",
                en: "Product & Wine Catalogs",
              },
              desc: {
                ru: "Серия кадров для сайта, прайс-листов и витрин",
                en: "Clean product shots for websites, price lists, and storefronts",
              },
              status: "request",
              whatsappTask: {
                ru: "Каталоги товаров и вина",
                en: "Product & Wine Catalogs",
              },
            },
          ],
        },
        {
          id: "calc",
          chapterId: "digital",
          status: "request",
          title: {
            ru: "Онлайн-калькуляторы и виджеты",
            en: "Online Calculators & Widgets",
          },
          desc: {
            ru: "Клиент сам выбирает параметры, видит расчёт и отправляет готовую заявку.",
            en: "Clients pick parameters, see an instant estimate, and send a structured inquiry.",
          },
          whatsappTask: {
            ru: "Разработка онлайн-калькулятора или виджета для сайта",
            en: "Custom online calculator or widget for a website",
          },
          cover: {
            src: "/media/home/calc.jpg",
            alt: {
              ru: "Интерактивный онлайн-калькулятор расчёта стоимости",
              en: "Interactive online pricing calculator widget",
            },
            hasExistingFile: false,
            fallbackTone: "stone",
            fallbackKey: "calc",
          },
        },
        {
          id: "assist",
          chapterId: "digital",
          status: "request",
          title: {
            ru: "Умные ассистенты и автоматизация",
            en: "Smart Assistants & Automation",
          },
          desc: {
            ru: "Отвечают на типовые вопросы, записывают клиентов и передают заявки в CRM.",
            en: "Answer routine questions, book appointments, and route leads straight to CRM.",
          },
          whatsappTask: {
            ru: "Умный ассистент и автоматизация заявок",
            en: "Smart assistant and lead automation",
          },
          cover: {
            src: "/media/home/assist.jpg",
            alt: {
              ru: "Цифровой ассистент и передача заявок в CRM",
              en: "Digital assistant and automated CRM lead routing",
            },
            hasExistingFile: false,
            fallbackTone: "dark",
            fallbackKey: "assist",
          },
        },
      ],
    },
    {
      id: "filming",
      title: {
        ru: "Съёмка, видео и карты",
        en: "Filming, Video & Maps",
      },
      items: [
        {
          id: "aerial360",
          chapterId: "filming",
          status: "live",
          href: "/v3/aerial",
          geo: {
            ru: "Грузия",
            en: "Georgia",
          },
          title: {
            ru: "Аэросъёмка и 360°-туры",
            en: "Aerial Filming & 360° Tours",
          },
          desc: {
            ru: "Высотные 4K-облёты, FPV-пролёты и панорамные туры для сайтов и карт.",
            en: "4K aerial flyovers, indoor FPV flights, and panoramic tours for web and maps.",
          },
          whatsappTask: {
            ru: "Аэросъёмка и 360°-туры в Грузии",
            en: "Aerial filming and 360° tours in Georgia",
          },
          cover: {
            src: "/media/drone-service/webp/hotels-resorts-5.webp",
            alt: {
              ru: "Аэросъёмка курортного отеля и территории в Грузии",
              en: "Aerial filming of a hotel and resort property in Georgia",
            },
            hasExistingFile: true,
            fallbackTone: "stone",
            fallbackKey: "aerial360",
          },
          children: [
            {
              id: "aerial-hub",
              group: {
                ru: "Аэросъёмка 4K и FPV",
                en: "4K Aerial & FPV",
              },
              title: {
                ru: "Аэросъёмка 4K и FPV",
                en: "4K Aerial & FPV",
              },
              desc: {
                ru: "Общий обзор услуги, форматы и тарифы",
                en: "Service overview, filming formats, and packages",
              },
              status: "live",
              href: "/v3/aerial",
              whatsappTask: {
                ru: "Аэросъёмка 4K и FPV в Грузии",
                en: "4K Aerial & FPV filming in Georgia",
              },
            },
            {
              id: "aerial-real-estate",
              group: {
                ru: "Аэросъёмка 4K и FPV",
                en: "4K Aerial & FPV",
              },
              title: {
                ru: "Недвижимость и ЖК",
                en: "Real Estate & Developments",
              },
              desc: {
                ru: "Жилые комплексы, виллы и участки с высоты",
                en: "Residential complexes, villas, and land plots from the air",
              },
              status: "live",
              href: "/v3/aerial/real-estate",
              whatsappTask: {
                ru: "Аэросъёмка недвижимости и ЖК",
                en: "Real estate aerial filming",
              },
            },
            {
              id: "aerial-hotels",
              group: {
                ru: "Аэросъёмка 4K и FPV",
                en: "4K Aerial & FPV",
              },
              title: {
                ru: "Отели и курорты",
                en: "Hotels & Resorts",
              },
              desc: {
                ru: "Территория, панорамные виды и заезды",
                en: "Property grounds, views, and guest arrival paths",
              },
              status: "live",
              href: "/v3/aerial/hotels",
              whatsappTask: {
                ru: "Аэросъёмка отелей и курортов",
                en: "Hotels & resorts aerial filming",
              },
            },
            {
              id: "aerial-restaurants",
              group: {
                ru: "Аэросъёмка 4K и FPV",
                en: "4K Aerial & FPV",
              },
              title: {
                ru: "Рестораны и винодельни",
                en: "Restaurants & Wineries",
              },
              desc: {
                ru: "Террасы, залы и пролёты в один кадр",
                en: "Terraces, dining halls, and continuous indoor fly-throughs",
              },
              status: "live",
              href: "/v3/aerial/restaurants",
              whatsappTask: {
                ru: "Аэросъёмка ресторанов и виноделен",
                en: "Restaurants & wineries aerial filming",
              },
            },
            {
              id: "tours-360-hub",
              group: {
                ru: "360°-туры для бизнеса",
                en: "360° Tours for Business",
              },
              title: {
                ru: "360°-туры для бизнеса",
                en: "360° Tours for Business",
              },
              desc: {
                ru: "Интерактивные панорамы для сайта и карт",
                en: "Interactive panoramas for websites and maps",
              },
              status: "live",
              href: "/v3/tours-360",
              whatsappTask: {
                ru: "360°-туры для бизнеса",
                en: "360° Tours for Business",
              },
            },
            {
              id: "tours-360-hotels",
              group: {
                ru: "360°-туры для бизнеса",
                en: "360° Tours for Business",
              },
              title: {
                ru: "360° для отелей и глэмпингов",
                en: "360° for Hotels & Glamping",
              },
              desc: {
                ru: "Номера, лобби и домики до бронирования",
                en: "Rooms, lobbies, and cabins before booking",
              },
              status: "live",
              href: "/v3/tours-360/hotels",
              whatsappTask: {
                ru: "360°-тур для отелей и глэмпингов",
                en: "360° tour for hotels & glamping",
              },
            },
            {
              id: "tours-360-request",
              group: {
                ru: "360°-туры для бизнеса",
                en: "360° Tours for Business",
              },
              title: {
                ru: "360° для недвижимости и ресторанов",
                en: "360° for Real Estate & Restaurants",
              },
              desc: {
                ru: "Квартиры, шоурумы, залы и террасы",
                en: "Apartments, showrooms, dining halls, and terraces",
              },
              status: "request",
              whatsappTask: {
                ru: "360°-тур для недвижимости и ресторанов",
                en: "360° tour for real estate & restaurants",
              },
            },
          ],
        },
        {
          id: "video",
          chapterId: "filming",
          status: "request",
          title: {
            ru: "Видео и монтаж роликов",
            en: "Video & Editing",
          },
          desc: {
            ru: "Короткие ролики для сайта, Reels и YouTube Shorts из новой или вашей съёмки.",
            en: "Short videos for websites, Reels, and YouTube Shorts from new or existing footage.",
          },
          whatsappTask: {
            ru: "Видеосъёмка и монтаж роликов для бизнеса",
            en: "Video filming and editing for business",
          },
          cover: {
            src: "/media/drone-service/webp/brand-video-1.webp",
            alt: {
              ru: "Коммерческая видеосъёмка и монтаж роликов",
              en: "Commercial video filming and editing",
            },
            hasExistingFile: true,
            fallbackTone: "dark",
            fallbackKey: "video",
          },
        },
        {
          id: "maps",
          chapterId: "filming",
          status: "request",
          title: {
            ru: "Google Карты для бизнеса",
            en: "Google Maps for Business",
          },
          desc: {
            ru: "Оформление карточки компании, фото, панорамы и порядок в локальной выдаче.",
            en: "Business profile setup, photography, panoramas, and clean local map presence.",
          },
          whatsappTask: {
            ru: "Оформление и настройка Google Карт для бизнеса",
            en: "Google Maps setup and business profile optimization",
          },
          cover: {
            src: "/media/home/maps.jpg",
            alt: {
              ru: "Карточка компании и отметка на карте",
              en: "Business profile pin and local map presence",
            },
            hasExistingFile: false,
            fallbackTone: "map",
            fallbackKey: "maps",
          },
        },
      ],
    },
  ],
};

export const HOME_ALL_ITEMS: HomeDirectionItem[] = HOME_DATA.chapters.flatMap(
  (chapter) => chapter.items
);

export function formatDirectionsCount(count: number, locale: HomeLocale): string {
  if (locale === "en") {
    return `${count} options +`;
  }
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) {
    return `${count} направление +`;
  }
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${count} направления +`;
  }
  return `${count} направлений +`;
}

export const HOME_UI_COPY = {
  brand: "Breus Media",
  nav: {
    products: { ru: "Продукты", en: "Products" },
    studio: { ru: "О студии", en: "Studio" },
    contact: { ru: "Контакт", en: "Contact" },
    menuOpen: { ru: "Меню", en: "Menu" },
    menuClose: { ru: "Закрыть", en: "Close" },
    menuFooterStudio: { ru: "О студии", en: "About the studio" },
    menuFooterContact: { ru: "Связаться с нами", en: "Contact us" },
  },
  hero: {
    h1: {
      ru: "Цифровые продукты и контент для вашего бизнеса",
      en: "Digital products and content for your business",
    },
  },
  sheet: {
    close: { ru: "Закрыть", en: "Close" },
    openPage: { ru: "Открыть", en: "Open" },
    discussWa: { ru: "WhatsApp", en: "WhatsApp" },
  },
  studio: {
    label: { ru: "О студии", en: "About the studio" },
    title: {
      ru: "Breus Media — студия цифровых продуктов и коммерческой съёмки",
      en: "Breus Media — a digital product and commercial filming studio",
    },
    body: {
      ru: "Базируемся в Тбилиси и снимаем объекты по всей Грузии. Веб-сервисы, 3D-витрины и цифровые инструменты создаём для компаний в любой стране.",
      en: "We are based in Tbilisi and film properties across Georgia. Websites, 3D showcases, and digital tools we build for companies in any country.",
    },
    mapGeorgiaTitle: {
      ru: "На месте в Грузии",
      en: "On-site in Georgia",
    },
    mapGeorgiaSub: {
      ru: "Тбилиси и регионы страны",
      en: "Tbilisi & across Georgia",
    },
    mapWorldTitle: {
      ru: "Для любой страны",
      en: "For any country",
    },
    mapWorldSub: {
      ru: "Веб-продукты и 3D онлайн",
      en: "Web products & 3D online",
    },
  },
  contact: {
    label: { ru: "Связаться с нами", en: "Contact us" },
    title: {
      ru: "Опишите задачу в двух словах — подскажем, с чего начать.",
      en: "Describe your task in a few words — we will suggest where to start.",
    },
    subtitle: {
      ru: "Можно приложить ссылку на сайт, фото объекта или пример, который нравится.",
      en: "Feel free to share a website link, a photo of your property, or a reference you like.",
    },
    email: { ru: "Почта", en: "Email" },
    whatsapp: { ru: "WhatsApp", en: "WhatsApp" },
    telegram: { ru: "Telegram", en: "Telegram" },
    call: { ru: "Звонок", en: "Call" },
    waDefaultTask: {
      ru: "Консультация по задаче для бизнеса",
      en: "Business project consultation",
    },
  },
  footer: {
    location: { ru: "Тбилиси, Грузия", en: "Tbilisi, Georgia" },
  },
} as const;
