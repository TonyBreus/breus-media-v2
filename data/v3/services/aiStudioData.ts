import type { HeroBeforeAfterItem } from "@/components/v3/HeroBeforeAfterShowcase";
import type { ServicePageData } from "./types";

export const AI_STUDIO_MEDIA = {
  heroApartment: {
    before: "/media/ai-studio/hero-apartment-before.webp",
    after: "/media/ai-studio/hero-apartment-after.webp",
  },
  // TODO: drop final generated pair as /media/ai-studio/hero-menu-before.webp & /media/ai-studio/hero-menu-after.webp
  heroMenu: {
    before: "/media/tours-360/demo-lounge-poster.webp",
    after: "/media/drone-service/webp/restaurants-3.webp",
  },
  // TODO: drop final generated pair as /media/ai-studio/hero-wine-before.webp & /media/ai-studio/hero-wine-after.webp
  heroWine: {
    before: "/media/drone-service/webp/brand-video-1.webp",
    after: "/media/drone-service/webp/agro-wine-1.webp",
  },
  // TODO: drop final generated pair as /media/ai-studio/hero-floorplan-before.webp & /media/ai-studio/hero-floorplan-after.webp
  heroFloorplan: {
    before: "/media/drone-service/webp/construction-monitoring-1.webp",
    after: "/media/drone-service/webp/drone-facade-2.webp",
  },
  // TODO: drop final generated pair as /media/ai-studio/scenario-auto-before.webp & /media/ai-studio/scenario-auto-after.webp
  scenarioAuto: {
    before: "/media/tours-360/scenario-showroom.webp",
    after: "/media/drone-service/webp/auto-showroom-1.webp",
  },
  // TODO: drop final generated pair as /media/ai-studio/scenario-hotel-before.webp & /media/ai-studio/scenario-hotel-after.webp
  scenarioHotel: {
    before: "/media/tours-360/demo-hotel-poster.webp",
    after: "/media/drone-service/webp/hotels-resorts-5.webp",
  },
  // TODO: drop final generated pair as /media/ai-studio/scenario-pitch-before.webp & /media/ai-studio/scenario-pitch-after.webp
  scenarioPitch: {
    before: "/media/drone-service/webp/object-inspection-from-territory-1.webp",
    after: "/media/drone-service/webp/real-estate-1.webp",
  },
} as const;

export const aiStudioHeroItems: HeroBeforeAfterItem[] = [
  {
    id: "apartment",
    label: "Квартира",
    beforeSrc: AI_STUDIO_MEDIA.heroApartment.before,
    afterSrc: AI_STUDIO_MEDIA.heroApartment.after,
    beforeAlt: "Пустая гостиная в белом каркасе до AI-меблировки",
    afterAlt: "Меблированная гостиная после гибридного AI-стейджинга",
  },
  {
    id: "glovo-menu",
    label: "Меню Glovo",
    beforeSrc: AI_STUDIO_MEDIA.heroMenu.before,
    afterSrc: AI_STUDIO_MEDIA.heroMenu.after,
    beforeAlt: "Исходный снимок интерьера ресторана до подготовки меню",
    afterAlt: "Аппетитная подача ресторана и веранды для Glovo и Wolt",
  },
  {
    id: "wine-brand",
    label: "Вино / бренд",
    beforeSrc: AI_STUDIO_MEDIA.heroWine.before,
    afterSrc: AI_STUDIO_MEDIA.heroWine.after,
    beforeAlt: "Рабочий кадр локального бренда до предметной постановки",
    afterAlt: "Бутылка грузинского вина с точной этикеткой в тёплом свете",
  },
  {
    id: "floorplan",
    label: "Планировка",
    beforeSrc: AI_STUDIO_MEDIA.heroFloorplan.before,
    afterSrc: AI_STUDIO_MEDIA.heroFloorplan.after,
    beforeAlt: "Строительная стадия объекта до сборки презентационного вида",
    afterAlt: "Объёмная презентация фасада и планировки жилого объекта",
  },
];

const AI_STUDIO_DESCRIPTION_RU =
  "Гибридный AI-продакшн в Тбилиси и по Грузии: стейджинг квартир, 2D/3D-планы, карточки для Glovo и Wolt, каталоги вина, тексты RU/EN/KA. От 300 ₾, сдача за 24–72 часа.";

export const aiStudioData: ServicePageData = {
  id: "ai-studio",
  level: 2,
  canonicalPath: "/v3/ai-studio",
  meta: {
    title: "Гибридный AI-продакшн для бизнеса в Грузии — от 300 ₾ | Breus Media",
    description: AI_STUDIO_DESCRIPTION_RU,
  },
  breadcrumbs: [
    { label: "Главная", href: "/v3-preview" },
    { label: "AI-студия" },
  ],
  hero: {
    title: "Гибридный AI-продакшн для бизнеса в Грузии",
    subtitle:
      "AI ускоряет выпуск до 24–72 часов, а дизайнер и редактор вручную выверяют пропорции, свет, этикетки и тексты RU / EN / KA. Если живая съёмка, дрон или 360°-тур сработают лучше — скажем сразу.",
    primaryCtaLabel: "",
    primaryWhatsappTask: "Гибридный AI-продакшн в Тбилиси",
    anchorCtaLabel: "",
    image: AI_STUDIO_MEDIA.heroApartment.after,
    imageAlt: "Гибридный AI-стейджинг квартиры в Тбилиси до и после",
  },
  facts: [],
  tariffs: {
    heading: "Тарифы",
    subheading:
      "Прозрачные пакеты в лари. Срок и число финальных кадров фиксируем до старта работы.",
    plans: [
      {
        id: "start",
        title: "AI Старт",
        price: "от 300 ₾",
        description:
          "5–10 финальных кадров из ваших фото или 2D-плана: меблировка, блюда для доставки или предметные карточки. Сдача за 24–48 часов.",
        whatsappTask: "Тариф «AI Старт» (от 300 ₾, 5–10 кадров)",
        ctaLabel: "Выбрать AI Старт →",
      },
      {
        id: "standard",
        title: "AI Стандарт",
        badge: "Частый выбор",
        price: "от 600 ₾",
        description:
          "До 20 готовых материалов в едином стиле с ручной доработкой деталей, 1 кругом правок, ресайзами и парами До/После за 48–72 часа.",
        featured: true,
        whatsappTask: "Тариф «AI Стандарт» (от 600 ₾, до 20 материалов)",
        ctaLabel: "Выбрать AI Стандарт →",
      },
      {
        id: "campaign",
        title: "AI Кампейн",
        price: "от 1 500 ₾",
        description:
          "Комплект для пресейла, бренда или меню-релиза: серия сцен, вёрстка буклета или каталога, несколько кругов правок за 3–5 рабочих дней.",
        whatsappTask: "Тариф «AI Кампейн» (от 1 500 ₾, пресейл и каталог)",
        ctaLabel: "Выбрать AI Кампейн →",
      },
    ],
    addonsLine:
      "AI-локализация и редактура текстов RU / EN / KA (описания, меню, FAQ) от 200 ₾ · Ресайзы 1:1 / 4:5 / 9:16 / 16:9 и версии До/После включены.",
  },
  proofStats: [
    {
      category: "Недвижимость и выбор покупателей",
      metric: "83% агентов подтверждают",
      description:
        "Стейджинг помогает покупателю сразу представить пустую квартиру как готовый дом для жизни.",
      source: "NAR, 2025 Profile of Home Staging",
    },
    {
      category: "Скорость экспозиции объекта",
      metric: "49% продавцов отмечают",
      description:
        "Сокращение срока экспозиции объекта на рынке после подготовки меблированных кадров.",
      source: "NAR, 2025 Profile of Home Staging",
    },
    {
      category: "Язык карточки и меню",
      metric: "76% клиентов предпочитают",
      description:
        "Изучать описание товара, сервиса или меню на родном языке — в Грузии это RU, EN и KA.",
      source: "CSA Research, 2020",
    },
  ],
  scenarios: {
    heading:
      "6 задач бизнеса в Грузии, где гибридный AI-продакшн работает на сделках и карточках",
    subheading: "",
    columns: 3,
    items: [
      {
        id: "staging-floorplans",
        title: "Стейджинг и 2D/3D-планы",
        description:
          "Меблировка чёрного и белого каркаса без ремонта плюс понятная планировка для MyHome.ge и SS.ge.",
        resultNote: "С сохранением стен, окон и вида за окном.",
        image: AI_STUDIO_MEDIA.heroApartment.after,
        imageAlt: "Гостиная в Тбилиси после AI-стейджинга с мебелью",
        beforeImage: AI_STUDIO_MEDIA.heroApartment.before,
        beforeImageAlt: "Пустая комната в белом каркасе до AI-стейджинга",
        whatsappTask: "AI-стейджинг квартиры и 2D/3D-планировка для MyHome.ge",
        actionLabel: "Обсудить стейджинг →",
      },
      {
        id: "restaurants-delivery",
        title: "Рестораны, Glovo и Wolt",
        description:
          "Единый чистый свет для карточек блюд в Glovo, Wolt и Bolt Food, плюс печатные и QR-буклеты на RU / EN / KA.",
        resultNote: "По исходным фото с кухни и выверенному названию блюд.",
        image: AI_STUDIO_MEDIA.heroMenu.after,
        imageAlt: "Оформленная подача ресторана для меню и сервисов доставки",
        beforeImage: AI_STUDIO_MEDIA.heroMenu.before,
        beforeImageAlt: "Исходный снимок ресторанного зала до обработки меню",
        whatsappTask: "Оформление карточек меню для Glovo, Wolt и Bolt Food",
        actionLabel: "Обсудить меню →",
      },
      {
        id: "wine-brands",
        title: "Грузинское вино и бренды",
        description:
          "Предметные сцены с бутылками, упаковкой и косметикой при точном переносе оригинальной этикетки и логотипа.",
        resultNote: "Без искажения шрифтов, гербов и формы тары.",
        image: AI_STUDIO_MEDIA.heroWine.after,
        imageAlt: "Сцена грузинского винодельческого бренда с точным светом",
        beforeImage: AI_STUDIO_MEDIA.heroWine.before,
        beforeImageAlt: "Исходный кадр локального бренда до сборки сцены",
        whatsappTask: "Предметные карточки для грузинского вина и локального бренда",
        actionLabel: "Обсудить карточки бренда →",
      },
      {
        id: "auto-dealers",
        title: "Автодилеры и MyAuto.ge",
        description:
          "Замена пёстрой парковки на аккуратный студийный или городской фон с сохранением реального состояния кузова и оптики.",
        resultNote: "Никогда не скрываем сколы, вмятины и зазоры.",
        image: AI_STUDIO_MEDIA.scenarioAuto.after,
        imageAlt: "Автомобиль на чистом фоне для карточки MyAuto.ge",
        beforeImage: AI_STUDIO_MEDIA.scenarioAuto.before,
        beforeImageAlt: "Автомобиль в шоуруме до замены фона",
        whatsappTask: "Чистый фон для карточек автодилера на MyAuto.ge",
        actionLabel: "Обсудить автокарточки →",
      },
      {
        id: "hotels-tourism",
        title: "Отели и туризм (RU / EN / KA)",
        description:
          "Сезонные концепты номеров, маршрутные буклеты и описания туров сразу на русском, английском и грузинском языках.",
        resultNote: "Для готовых отелей честно сочетаем с 360°-туром.",
        image: AI_STUDIO_MEDIA.scenarioHotel.after,
        imageAlt: "Горный отель в Грузии с акцентом на панорамный отдых",
        beforeImage: AI_STUDIO_MEDIA.scenarioHotel.before,
        beforeImageAlt: "Базовый снимок гостиничного номера до оформления",
        whatsappTask: "Сезонные материалы и тексты RU/EN/KA для отеля",
        actionLabel: "Обсудить для отеля →",
      },
      {
        id: "ads-pitch-decks",
        title: "Реклама и питч-деки",
        description:
          "Сцены пресейла, ресайзы под Meta и Google Ads и презентационные деки для инвесторов и партнёров.",
        resultNote: "Чёткая вёрстка цифр, планировок и сроков сдачи.",
        image: AI_STUDIO_MEDIA.scenarioPitch.after,
        imageAlt: "Жилой проект на презентационном слайде для инвесторов",
        beforeImage: AI_STUDIO_MEDIA.scenarioPitch.before,
        beforeImageAlt: "Исходный технический снимок территории до вёрстки",
        whatsappTask: "Рекламные ресайзы и питч-дек для инвесторов",
        actionLabel: "Обсудить презентацию →",
      },
    ],
  },
  answerCapsulesTitle: "Короткие ответы по гибридному AI-продакшну",
  answerCapsules: [
    {
      question: "Сколько стоит AI-упаковка карточек и текстов в Тбилиси?",
      answer:
        "Пакет «AI Старт» (5–10 кадров) — от 300 ₾, «AI Стандарт» (до 20 материалов с правками и ресайзами) — от 600 ₾, «AI Кампейн» (пресейл-серия и буклет) — от 1 500 ₾. Локализация и редактура текстов RU / EN / KA стоит от 200 ₾.",
    },
    {
      question: "Подойдут ли обычные фото на телефон из чёрного или белого каркаса?",
      answer:
        "Да. Достаточно дневных снимков на смартфон с угла комнаты в полный рост проёмов, без широкого «рыбьего глаза». Мы выравниваем перспективу, сохраняем несущие стены и окна и собираем меблированный интерьер за 24–72 часа.",
    },
    {
      question: "Как устроены коммерческие права и честная маркировка AI-кадров?",
      answer:
        "После оплаты вы получаете полные права на публикацию в объявлениях, рекламе и печати. По правилам прозрачности GCCA и стандартам EU AI Act отдаём двойной экспорт: версию с отметкой «AI-концепт» и чистый файл вместе с готовым текстом примечания для карточки.",
    },
    {
      question: "Чем гибридный AI-стейджинг отличается от классического 3D-рендера?",
      answer:
        "Классическая 3D-витрина в CAD делается 2–3 недели и нужна для инженерных чертежей и точных ведомостей мебели. Гибридный AI-продакшн работает от ваших реальных фото или плана и даёт готовые маркетинговые кадры за 24–72 часа с экономией бюджета.",
    },
  ],
  process: {
    heading: "4 шага работы",
    steps: [
      {
        num: "01",
        title: "Бриф и честная проверка задачи",
        description:
          "Смотрим исходники, 2D-план и площадку (MyHome.ge, Glovo, печать). Если лучше подойдёт дрон или 360°-тур — сразу предупреждаем.",
      },
      {
        num: "02",
        title: "Фиксация стиля и 1–2 теста",
        description:
          "Согласовываем свет, палитру мебели или подачи и отправляем 1–2 тестовых кадра до запуска всей серии.",
      },
      {
        num: "03",
        title: "Серия и ручная проверка QA",
        description:
          "Собираем пакет, а дизайнер и редактор вручную проверяют геометрию стен, читаемость этикеток, логотипы и тексты RU / EN / KA.",
      },
      {
        num: "04",
        title: "Ресайзы, облако и мини-гайд",
        description:
          "Передаём ссылку на файлы 1:1, 4:5, 9:16, 16:9, пары До/После и короткую памятку с честной подписью для площадок.",
      },
    ],
  },
  captureZones: {
    heading: "Форматы и площадки Грузии",
    items: [
      {
        venueType: "MyHome.ge и SS.ge",
        zones:
          "пары До/После в пропорциях 4:3 и 16:9, обложки с 3D-планом этажа, честная пометка AI-концепта.",
      },
      {
        venueType: "Glovo, Wolt и Bolt Food",
        zones:
          "чистые карточки блюд 1:1 и 16:9 без лишнего шума, единая температура света и точные названия RU / EN / KA.",
      },
      {
        venueType: "MyAuto.ge и автосалоны",
        zones:
          "замена случайного фона улицы на спокойный павильон при 100% сохранности геометрии кузова, оптики и дисков.",
      },
      {
        venueType: "Вино, еда и локальные бренды",
        zones:
          "точная посадка этикеток из векторных или PNG-файлов в сцену, без искажения шрифтов и грузинской графики.",
      },
      {
        venueType: "Буклеты и презентации (300 DPI)",
        zones:
          "макеты PDF под печать (CMYK 300 DPI) и экранные версии 16:9 для рассылки инвесторам в WhatsApp.",
      },
      {
        venueType: "Исходники на смартфон за 10 минут",
        zones:
          "протираем камеру, встаём в угол на уровне груди, снимаем днём при открытых шторах и прилагаем фото 2D-плана.",
      },
    ],
  },
  underwater: {
    heading: "Регламент, честные границы и исходники",
    subheading:
      "Технические требования к материалам, правила достоверности объектов и случаи, когда живая съёмка незаменима.",
    references: [
      {
        id: "source-prep",
        title: "Подготовка исходных материалов перед стартом",
        summary:
          "Чем точнее исходный кадр, логотип и план, тем выше соответствие финальной серии реальному объекту или продукту.",
        bullets: [
          "Помещения: 2–3 дневных фото каждой комнаты с углов без сильного широкоугольного искажения, плюс фото или PDF 2D-плана с метражом.",
          "Меню и товары: фото блюда сверху и под 45° при ровном свете, логотип и этикетка в PNG на прозрачном фоне, SVG или PDF.",
          "Тексты RU / EN / KA: черновой список позиций, цены, адрес и ключевые преимущества — редактор сверяет смысл на всех трёх языках.",
        ],
      },
      {
        id: "architecture-lock",
        title: "Architecture Lock и честная маркировка AI-концепта",
        summary:
          "Мы работаем строго по принципу достоверности: AI показывает потенциал оформления, не обманывая покупателя о состоянии объекта.",
        bullets: [
          "Запрещено скрывать трещины, сырость, вмятины кузова или переносить несущие стены, окна, балконные проёмы и стояки.",
          "Не подменяем реальный вид за окном: городской пейзаж, горы или соседний корпус на фото остаются такими, какие есть на объекте.",
          "Двойной экспорт: передаём чистые файлы и версию с аккуратным бейджем «AI Concept», а также текст примечания по стандартам прозрачности GCCA и EU AI Act.",
        ],
      },
      {
        id: "commercial-rights",
        title: "Коммерческая лицензия, договор ИП и форматы файлов",
        summary:
          "Официальная оплата на расчётный счёт грузинского ИП (акт и счёт-фактура) и полная передача прав на публикацию.",
        bullets: [
          "Права: ограничений по сроку публикации и каналам нет — готовые изображения и тексты можно использовать на сайте, в MyHome.ge, Glovo, таргетированной рекламе и печати без роялти.",
          "Графика: WebP / JPG / PNG в разрешениях под веб (1:1, 4:5, 9:16, 16:9), а в пакете «AI Кампейн» — PDF в CMYK 300 DPI под типографию.",
          "Не редактируем документы, удостоверения и не генерируем изображения конкретных людей без письменного согласия.",
        ],
      },
      {
        id: "when-real-shoot-wins",
        title: "Когда честнее выбрать живую съёмку вместо AI",
        summary:
          "Мы не навязываем AI-обработку там, где доверие клиента строится только на документальном кадре.",
        bullets: [
          "Готовый бутик-отель, ресторан с вечерней посадкой или клиника: живые люди, реальный сервис и 360°-тур дают больше доверия.",
          "Недвижимость с видом на Мтацминду или море, подъездные дороги и стройплощадка: здесь нужен вылет 4K-дрона с реальной высоты этажа.",
          "Если после брифа видим, что лучше сработает выездная съёмка — прямо предложим перенести бюджет в аэросъёмку или 360°.",
        ],
        links: [
          {
            label: "Аэросъёмка 4K и FPV →",
            serviceId: "aerial",
            whatsappTask: "Аэросъёмка 4K и FPV в Грузии",
          },
          {
            label: "360°-туры для бизнеса →",
            serviceId: "tours-360",
            whatsappTask: "360°-тур для бизнеса в Грузии",
          },
        ],
      },
    ],
    faqHeading: "Частые вопросы по AI-студии в Тбилиси",
    faq: [
      {
        question: "Что именно нужно отправить, чтобы вы начали работу?",
        answer:
          "Достаточно фото помещения, блюда или товара на телефон, 2D-плана (если есть), логотипа или этикетки и короткого комментария о задаче в WhatsApp. После просмотра исходников в течение рабочего дня подтвердим срок и точный пакет.",
      },
      {
        question: "Можно ли сделать меблированный вид и 3D-план только по плоскому 2D-чертежу?",
        answer:
          "Да. По плоскому 2D-плану застройщика или БТИ с размерами мы собираем наглядный объёмный 3D-план этажа или квартиры и концепты комнат. Чтобы точно сохранить реальный свет и вид из окна, лучше дополнить план 2–3 фото с объекта.",
      },
      {
        question: "Как вы готовите и проверяете тексты на русском, английском и грузинском?",
        answer:
          "Мы не отдаём сырой машинный перевод. Сначала формируем структуру описания, меню или карточки под вашу аудиторию, затем редактор и носители проверяют терминологию недвижимости, гастрономии и сервиса на RU, EN и KA.",
      },
      {
        question: "Заменяет ли гибридный AI-продакшн фотографа, дрон или 360°-тур?",
        answer:
          "Нет, они закрывают разные задачи. AI оптимален, когда в квартире ещё нет мебели, дом строится, меню запускается к выходным или нужно унифицировать каталог. Живую атмосферу, 360°-панорамы для Google Карт и реальные облёты дроном AI не заменяет.",
      },
      {
        question: "В каких форматах и пропорциях мы получим готовые материалы?",
        answer:
          "Отдаём готовые файлы для веба (JPG / PNG / WebP) в ресайзах 1:1, 4:5, 9:16 и 16:9, а также пары До/После. Для тарифа «AI Кампейн» и буклетов дополнительно подготавливаем макеты PDF в CMYK 300 DPI для типографии.",
      },
      {
        question: "Сколько кругов правок входит в каждый тариф?",
        answer:
          "В «AI Старт» входит согласование стиля на первом тесте и точечная доводка серии. В «AI Стандарт» включён 1 полный круг правок после сдачи пакета, а в «AI Кампейн» — несколько итераций по графике и вёрстке каталога до финала.",
      },
      {
        question: "Что вы гарантированно не будете дорисовывать или менять с помощью AI?",
        answer:
          "Мы не убираем конструктивные дефекты стен, не исправляем следы ДТП на кузове авто, не пририсовываем несуществующие балконы, потолки выше реальных и вымышленные виды из окна. Все материалы честно отражают геометрию объекта.",
      },
    ],
  },
  leadForm: {
    heading: "Рассчитать AI-пакет под задачу",
    subheading:
      "Опишите объём кадров, формат площадки или язык текстов — подскажем пакет в лари и сроки.",
    defaultTask: "Гибридный AI-продакшн (Breus Media)",
    taskPlaceholder:
      "Например: стейджинг 2-комн. квартиры в Сабуртало или 15 карточек меню для Glovo на RU/EN/KA",
    formatOptions: {
      label: "Что нужно подготовить",
      items: [
        "Стейджинг / планы",
        "Меню и буклеты",
        "Вино / товары",
        "Тексты RU/EN/KA",
      ],
      defaultItem: "Стейджинг / планы",
    },
  },
  related: {
    heading: "Смежные услуги",
    items: [
      {
        id: "rel-aerial",
        title: "Аэросъёмка 4K и FPV",
        description:
          "Реальная высота этажа, фасады, подъезды и панорамы участков.",
        image: "/media/drone-service/webp/hotels-resorts-5.webp",
        imageAlt: "Аэросъёмка 4K в Грузии",
        serviceId: "aerial",
        whatsappTask: "Аэросъёмка 4K и FPV в Грузии",
      },
      {
        id: "rel-tours-360",
        title: "360°-туры для бизнеса",
        description:
          "Панорамы готовых помещений для Google Карт и сайта.",
        image: "/media/tours-360/demo-lounge-poster.webp",
        imageAlt: "Интерактивный 360°-тур интерьера",
        serviceId: "tours-360",
        whatsappTask: "360°-тур для бизнеса в Грузии",
      },
      {
        id: "rel-real-estate",
        title: "Упаковка недвижимости",
        description:
          "Комплексная подача ЖК, вилл и квартир для MyHome.ge и пресейла.",
        image: "/media/drone-service/webp/real-estate-1.webp",
        imageAlt: "Упаковка жилого комплекса и вилл",
        serviceId: "real-estate",
        whatsappTask: "Комплексная упаковка недвижимости и ЖК в Грузии",
      },
      {
        id: "rel-web",
        title: "Сайты и 3D-витрины",
        description:
          "Быстрые лендинги объектов, калькуляторы ROI и интерактивные планы.",
        image: "/media/drone-service/webp/drone-facade-2.webp",
        imageAlt: "Интерактивный сайт и 3D-витрина недвижимости",
        serviceId: "web",
        whatsappTask: "Разработка сайта и интерактивной 3D-витрины",
      },
    ],
  },
  schema: {
    serviceName: "Гибридный AI-продакшн для бизнеса в Грузии",
    serviceType:
      "Hybrid AI Staging, Product Packaging, and Multilingual Copy Production",
    description: AI_STUDIO_DESCRIPTION_RU,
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
