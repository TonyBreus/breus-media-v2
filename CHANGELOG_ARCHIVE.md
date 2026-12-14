✅ Release Stage 2.1 `/v3/tours-360` + `/v3-preview` + `/v3/aerial` — Чистка, Коробчонок и выравнивание (2026-12-12):
- polish(v3-tours-360): убрана сетка и видоискатель, центрирован первый экран с одной кнопкой `Смотреть тарифы ↓`, очищена панорама `PanoramaStage360.tsx` со стрелками `←`/`→`, обновлены 4 факта, кликабельные карточки тарифов, единая терминология (`Insta360 X5` 1 раз в `<details>`) и 1 кнопка в `ServiceLeadForm.tsx`.
- fix(v3-preview-aerial): возвращён картонный `KorobchonokModule.tsx` без белого круга, обновлено светлое фото правой панели (`/media/drone-service/drone-facade-2.png`), H1 на `1440px` в 1 строку; на `/v3/aerial` выровнены кнопки тарифов (`mt-auto`) и проверен SSR DOM вкладок.
- verify & preview: grep (0 нарушений), `tsc --noEmit` (0), `next build` (141 маршрут, 0), SSR `curl` + Playwright `light`/`dark` `1440×900`/`390×844` (PASS), Preview `https://breus-media-v2-escmrcyqh-tony-breus-projects.vercel.app/v3/tours-360`.

✅ Release Stage 2 `/v3/tours-360` — Страница 2-го уровня «Архитектурная оптика 360°» (2026-12-12):
- feat(v3-tours-360): созданы `app/v3/tours-360/page.tsx` (`robots: { index: false, follow: false }`), `data/v3/services/tours360Data.ts`, `components/v3/tours360/PanoramaStage360.tsx`, `SpatialCompassSlot.tsx` (`MascotSlot`), `Tours360View.tsx`, изолированные стили `[data-v3-skin="optics-360"]` (`light` + `dark`) в `components/v3/v3-theme.css`.
- feat(v3-tours-360-data): перенесены 3 тарифа (200 ₾ / 450 ₾ / 900 ₾) и доп-опции из `/360-tours-service`, разграничены условия Google Карт и веб-тура на сайт, подключены `ServiceLeadForm` с выбором формата и `ServiceJsonLd` (`+995 501 103 183`).
- feat(v3-sitemap): активирован узел `tours-360` (`isReady: true`) в `data/v3/siteMapConfig.ts`.
- verify & preview: grep (0), `tsc --noEmit` (0), `NEXT_PUBLIC_DEBUG_MODE=false npm run build` (141 маршрут, 0), SSR `curl` + Playwright `1440×900`/`390×844` `light`/`dark` (PASS), Preview URL `https://breus-media-v2-56bjweh4j-tony-breus-projects.vercel.app/v3/tours-360`.

✅ Release Stage 1 `/v3-preview` — Тестовая лаборатория верхней страницы-разводки и 3 вариантов меню (2026-12-08):
- feat(v3-preview): создан изолированный маршрут `app/v3-preview/page.tsx` (`robots: { index: false, follow: false }`) и компоненты `components/v3-preview/` без изменения существующих страниц и корневого `/`.
- feat(v3-lab-bar): верхний переключатель 3 вариантов поверхности (Студийный свет / Глубокий контраст / Воздушная витрина) и 3 вариантов меню (Два крыла / Вкладки направлений / Компактный список с ценами).
- feat(v3-hero-wings): фон `#090B10` с тёплым янтарно-золотым `#E8BE5A` и стальным светом, часы Тбилиси, переход `BREUS MEDIA` в шапку, два крыла («Съёмка в Грузии» и «Цифровые решения и витрина»), полоса из 4 фактов.
- feat(v3-menu-mascot): исправленные 3 варианта меню, изолированный прототип «Коробчонка» (включая режим 56px) и очищенная кнопка связи с подсказкой «Остались вопросы?».
- fix(floating-wa): роут `/v3-preview` исключён в `components/gazeta/FloatingWhatsAppButton.tsx`.
- verify & preview: `tsc --noEmit` (0), `NEXT_PUBLIC_DEBUG_MODE=false npm run build` (0), Playwright 390px/1440px (PASS), Preview URL `https://breus-media-v2-v6fae7enx-tony-breus-projects.vercel.app/v3-preview`.

✅ Release Drone Real Estate V4 (`/drone-services/drone-real-estate-v4`) — Visual Comparison, 4-Fact Trust Strip, 100% SSR Tabs, Native Details FAQ & Sticky CTA Fix (2026-10-14):
- feat(drone-real-estate-v4): создан изолированный роут `app/drone-services/drone-real-estate-v4/page.tsx` с `robots: { index: false, follow: false }` для A/B тестирования.
- feat(drone-real-estate-v4-trust): внедрён блок `DroneRealEstateTrustStripV4` (4 ключевых факта: 24ч сдача, официальный B2B договор, DJI Air 3S + Avata 2, полёты по всей Грузии).
- feat(drone-real-estate-v4-comparison): внедрён блок визуального контраста `DroneRealEstateComparisonV4` («Обычные фото с земли ✕» vs «4K-съёмка дроном Breus Media ✓»).
- feat(drone-real-estate-v4-niches): компонент `DroneRealEstateNichesV4` переведён на 100% SSR рендеринг всех 5 таб-панелей в начальный DOM (доступно для краулеров SearchGPT и Googlebot) с полной доступностью (`role="tablist"`, `aria-selected`, `aria-controls`, `aria-labelledby`).
- feat(drone-real-estate-v4-faq): интерактивный FAQ на нативных тегах HTML `<details>` и `<summary>` (нулевой Layout Shift, компактность, 100% индексация текста в DOM).
- fix(drone-real-estate-v4-schema): 100% паритет между видимым FAQ и `FAQPage` JSON-LD (все 7 вопросов вместо 4).
- fix(drone-real-estate-v4-sticky): добавлен `id="drone-real-estate-hero"` на Hero секцию и `id="contact"` на форму для восстановления работы `DroneStickyCta`.
- fix(floating-wa): добавлен роут `/drone-services/drone-real-estate-v4` в список исключений `FloatingWhatsAppButton.tsx`.

✅ Release Drone Real Estate V3 (`/drone-services/drone-real-estate-v3`) — Portfolio Swipe, 5-Tab Niche Scenarios, 3 Clear Packages & Full SSR FAQ (2026-10-14):
- feat(drone-real-estate-v3): создан изолированный роут `app/drone-services/drone-real-estate-v3/page.tsx` с `robots: { index: false, follow: false }` для A/B тестирования.
- feat(drone-real-estate-v3-portfolio): внедрен блок `DroneRealEstatePortfolioV3` с 6 реальными кадрами объектов (ЖК, фасады, стройка, 360°) и горизонтальным свайпом `snap-x` на мобильных.
- feat(drone-real-estate-v3-niches): создан интерактивный компонент `DroneRealEstateNichesV3` с 5 сценариями (риелтор, застройщик, инвестор, земля, апарт-отель) по связке «Боль ➔ Решение ➔ Результат ➔ WhatsApp».
- feat(drone-real-estate-v3-pricing): оптимизированы 3 тарифа (250 ₾ / 500 ₾ / от 900 ₾), устранен паралич выбора.
- feat(drone-real-estate-v3-faq): внедрен B2B FAQ со снятием возражений (GCAA, погода, монтаж) и разметкой `FAQPage` + `Service` JSON-LD.
- fix(floating-wa): добавлен роут `/drone-services/drone-real-estate-v3` в список исключений `FloatingWhatsAppButton.tsx`.

✅ Release Drone Service `/drone-service-v13` — 6 Categories Catalog Refactoring & AEO Answer Capsules (2026-09-16):
- feat(drone-v13-catalog): создан изолированный компонент `DroneServicesCatalogV13.tsx` с 6 отраслевыми категориями: `real-estate-land` (Недвижимость и участки), `horeca` (Отели и рестораны), `construction-inspection` (Стройка и инспекции), `brands-fpv` (Бренды и FPV), `events-tourism` (События и туризм), `pilot-rental` (Аренда с пилотом).
- feat(drone-v13-capsules): внедрены десктопные Answer Capsules с утвержденной AEO-фактурой без цен, появляющиеся при выборе соответствующей категории.
- feat(drone-v13-sorting): в дефолтном режиме «Все» карточки со статусом `ready` выводятся первыми (`nedvizhimost`, `oteli-kurorty`, `restorany`), затем все карточки `soon`.
- feat(drone-v13-routing): для готовых карточек активна кнопка «Открыть» со ссылкой на L3-страницы (`/drone-services/drone-real-estate`, `/drone-services/drone-hotels-tourism`, `/drone-services/drone-restaurants`) и кнопка «Обсудить»; для остальных карточек кнопка «Открыть» заменена на некликабельный бейдж «В разработке» (без холостого клика и сброса экрана), а «Обсудить» формирует прямую WhatsApp-ссылку с предзаполненным названием услуги.
- feat(drone-v13-mobile): компактная однострочная лента табов на экранах < 768px (`flex overflow-x-auto no-scrollbar gap-2 px-4`) и горизонтальный свайп карточек (`snap-x`) без раздувания вертикального пространства.
- feat(drone-v13-routes): создан роут `app/drone-services/drone-hotels-tourism/page.tsx` для 100% паритета ссылок. Проверен Next.js build (130 страниц, 0 ошибок).

✅ Release Drone Service `/drone-service-v13` — Compact Kinetic Glass & Silhouette Depth (2026-09-13):
- feat(drone-v13-glass): создан `DroneHeaderV13.tsx` с мягким стеклом `bg-black/35 backdrop-blur-[6px]` и микротенями на типографике, дающими эффект просвечивания живых силуэтов букв при скролле без потери читаемости.
- feat(drone-v13-compact): зазор между бегущей строкой и шапкой сокращен вдвое, высота основной шапки уменьшена до 44px (`h-11 md:h-12`), пустое пространство под логотипом сокращено на 50%.
- feat(drone-v13-route): развернут изолированный роут `app/drone-service-v13/page.tsx`, исключен из глобального WhatsApp.

✅ Release Drone Service `/drone-service-v12` — Ultra-Light Crystal Glass Navigation (2026-09-13):
- feat(drone-v12-header): создан `DroneHeaderV12.tsx` с ультралегким затемнением 10-12% (`bg-black/[0.12]`), диффузией `backdrop-blur-2xl` и микрограницей `border-white/[0.05]`. Шапка обрела хрустальную воздушность, полностью освободив визуальное пространство вверху экрана.
- feat(drone-v12-route): развернут изолированный роут `app/drone-service-v12/page.tsx`, сохраняющий всю актуальную воронку V10/V11. Настроено исключение в `FloatingWhatsAppButton.tsx`.

✅ Release Drone Service `/drone-service-v11` — Announcement Bar Ticker & Unified Top Navigation (2026-09-13):
- feat(drone-v11-header): создан `DroneHeaderV11.tsx`, объединяющий Announcement Bar и основную навигацию в единый фиксированный контейнер (`fixed top-0 left-0 w-full z-50 flex flex-col`).
- feat(drone-v11-ticker): реализован Вариант 2 — бегущая строка расположена над шапкой в едином монолитном стеклянном контейнере; место под строку зафиксировано (`h-6 md:h-7`), появление через плавный fade-in на 180px полностью устранило прыжок шапки (Layout Shift = 0).
- feat(drone-v11-glass): полностью ликвидирован шов между строкой и шапкой; устранена тяжелая чернота — затемнение снижено с 65% до 25% (`bg-black/25`), блюр усилен до ультраматового `backdrop-blur-xl`, убрана тяжелая тень. Шапка стала максимально воздушной и легкой, не съедая пространство первого экрана. Текст строки усилен ярким золотом `#F59E0B`.
- feat(drone-v11-hero): в `DroneHeroV11.tsx` скорректированы отступы (`pt-20 md:pt-28`) и сохранено оптическое центрирование (`-translate-y-6 sm:-translate-y-10 md:-translate-y-12`), текст и H1 идеально сбалансированы.
- feat(drone-v11-route): развернут изолированный роут `app/drone-service-v11/page.tsx`, исключен из глобального WhatsApp. Проверен Next.js build (127 страниц, 0 ошибок).

✅ Hero Lift (10-15%) & B2C Integration in `/drone-service-v10` (2026-09-13):
- feat(drone-v10-hero): создан изолированный компонент `DroneHeroV10.tsx` со смещением контейнера вверх (`-translate-y-8 sm:-translate-y-12`, верхний отступ `pt-16 md:pt-24`), устраняющим визуальное проседание к нижней границе экрана на смартфонах (390px).
- copy(drone-v10-hero): обновлен подзаголовок с добавлением B2C-сегмента: «Съёмка на дроны DJI снаружи и манёвренные FPV внутри помещений в Тбилиси и регионах Грузии. 4K-видео и фото для недвижимости, ресторанов, отелей, брендов, а также частных объектов и личных проектов. Готовые материалы от 24 часов.».
- meta(drone-v10): обновлен description в `app/drone-service-v10/page.tsx` в соответствии с новым позиционированием.

✅ Drone Service Evolution V2–V10 & Full Production Synchronization (2026-09-12 / 2026-09-13):
- feat(drone-v2): L3-архитектура «Айсберг» для `/drone-services/drone-real-estate-v2` (30 факторов в компактный блок с переключением Accordion/Swipe-таблица, сохранение SEO через CSS-скрытие).
- feat(drone-v3): изолированный роут `/drone-service-v3`, новая шапка, Hero без тяжелой боковой карусели, A/B плавающий виджет связи (глобальная кнопка WhatsApp отключена на этих роутах).
- feat(drone-v4): прозрачная шапка при скролле, возврат переключателя языка [RU] в мобильной шапке, тест 3 вариантов виджетов (выбран Вариант А: темный компактный с золотым акцентом).
- feat(drone-v5): связка Hero ➔ Прогрев: клик по «Смотреть направления» скроллит к `#proof-metrics` (цифры и доказательства), убран лишний текст перед каталогом.
- feat(drone-v6): мобильная эргономика: Hero поднят, кнопка «Тарифы» перенесена под метрики, из мобильной шапки ссылка на тарифы убрана в бургер-меню, виджет связи скрыт на первом экране (появляется при scrollY > 180px).
- feat(drone-v7): восстановление привычного первого экрана: возврат кнопки «Тарифы» в Hero под «Смотреть направления», сохранение скрытого виджета и компактной шапки.
- feat(drone-v8): горизонтальный свайп-каталог карточек (`w-[85vw] snap-center`) по образцу v1 с горизонтальной строкой чипов категорий.
- feat(drone-v9): статичная сетка категорий 2x2 вместо горизонтального скролла чипов, заголовок «Направления съёмки» (все элементы первого экрана каталога помещаются в 1 экран смартфона без вертикальной прокрутки); добавлен блок «Айсберг» (нативные HTML `<details>`) с регламентами и базой знаний.
- feat(drone-v10): полномасштабная синхронизация и финализация воронки по образцу v1:
  1. Создан блок `DroneAddonsV10` («Дополнительно к любому выезду»: Reels от 150 ₾, 4K от 250 ₾, 360° от 100 ₾, экспресс +50%) сразу после тарифов.
  2. Создан `DroneProcessV10` с 4 чистыми шагами процесса работы.
  3. Переработан `DroneIcebergDeepSpecsV10`: 5 нативных аккордеонов с восстановлением текстов из v1 слово в слово (6 бизнес-задач с болями и решениями, официальный регламент GCAA и список оборудования, интерактивная таблица сравнения DJI Air 3S vs Avata 2, 6 стандартов продакшна Breus Media, полный реестр 18 направлений с перелинковкой на L3).
  4. Создан `DronePricingV10`: восстановлены все 5 оригинальных тарифов (от 200 ₾ до 700 ₾, включая FPV и комплексные пакеты) с генерацией умных прямых ссылок в WhatsApp с предзаполненным названием тарифа и ценой.
  5. Логика страницы: Hero ➔ Метрики ➔ Каталог ➔ Тарифы ➔ Допы ➔ Процесс ➔ Айсберг ➔ FAQ.

✅ Upgraded Audit & Roaster Skills v3.0 with Cluster 3 SSR Drawer/Accordion validation (strict ban on client-only {isOpen && <Content />}, SearchGPT/Googlebot DOM readiness verified via curl) and instituted Vercel Preview testing protocol (replacing localhost; 2 live links: Было vs Стало v3.0 for mobile Safari/Chrome testing) documented in PROJECT_RULES.md (2026-09-05)
✅ Synchronized Audit & Roaster Skills v3.0 into repository (`site-docs/skills/PAGE_AUDITOR_30_FACTOR.md`, `site-docs/skills/WEBSITE_CONVERSION_ROASTER.md`) and instituted mandatory "Lexical Clarity Filter" + "Human-in-the-Loop Gateway" table review before any copywriting/pricing/FAQ commit and deploy (2026-09-05)
✅ Executed master Card 3.0 overhaul across NichesStack desktop sections 02-12: embedded titles inside photos, purged legacy tags (HOT, ХОД, СТАРТ, SALE, eyebrow), expanded clamp to 3 lines with zero ellipses, and mapped direct L3 links (2026-09-04)
✅ Lifted Hero H1 block an additional 10% closer to clock capsule (-top-2.5 sm:-top-3.5) with zero layout shift on lower elements (2026-09-04)
✅ Isolated Hero H1 block and lifted closer to clock capsule (mb-3 sm:mb-4) while strictly preserving exact position of description card, WhatsApp CTA, and BREUS MEDIA (2026-09-04)
✅ Aligned Hero H1 and location badge with proportional optical vertical centering between top clock capsule and lower description window (2026-09-04)
✅ Lifted Hero layout towards clock capsule, increased H1 size by 10%, compacted vertical spacing, and re-anchored BREUS MEDIA kinetic start to 68vh to guarantee 100% visibility in iOS Chrome & Safari (2026-09-04)
✅ Fixed whitespace typography in HeroSection sublead: inserted explicit space between 'Google' and 'и внедряем' on mobile viewports (2026-09-04)
✅ Finalized mobile Hero architecture: removed redundant outer glass card around WhatsApp CTA, anchored button 1-2cm directly beneath copy, and docked BREUS MEDIA at 78vh bottom safe-zone with balanced horizontal padding (2026-09-04)
✅ Fixed mobile SmartHeader 'ОБСУДИТЬ' click handler (smooth scrollIntoView to #contact), eliminated ambiguous 'площадки' wording in AboutSection (replaced with ready-to-post on web/maps/socials from 24h), and aligned audit capsule copy (2026-09-04)
✅ Calibrated Hero to 100svh for iOS Chrome toolbar resilience, hid floating WhatsApp on Hero screen (reveals on scroll), lifted CTA dock to bottom-[calc(85px+safe-area)], and centered BREUS MEDIA at 60vh on mobile (2026-09-04)
✅ Cleaned contact action sheet (symmetric WA/TG/Call buttons), elevated AboutSection manifesto to digital-presence positioning (24-48h turnaround), and upgraded audit wedge to Free 24h Business Audit (2026-09-04)
✅ Stabilized mobile chooser vertical flow (replaced justify-between with justify-center to fix iOS Chrome dynamic bar jump), embedded sleek audit capsule under AboutSection, updated Scanner hook to loss-prevention B2B copy, and freed contact form screen (2026-09-03)
✅ Rebuilt mobile burger menu to full-screen 100dvh solid overlay (fixed background bleed-through bug, synced 6 services matrix, and hid floating WhatsApp while menu is active) (2026-09-03)
✅ Upgraded mobile typography to 2026 accessibility standard: boosted Hero body text to 14-15px text-sm, increased card subtext to 12px text-xs, and calibrated photo height to 92px so all 3 rows fit viewport without bottom clipping (2026-09-03)
✅ Polished 'Ваш бизнес' card copy with conversion-oriented 2-line descriptions (eliminated mid-word ellipses) and decoupled duplicate hotel/tourism images (2026-09-03)
✅ Integrated 140vh scroll runway with Sticky Hold for calm mobile reading, and transformed Scanner into a sleek 1-line prompt above the contact form to eliminate CTA conflict (2026-09-03)
✅ Expanded AboutSection with 3-paragraph B2B manifesto (removed scanner), and restored autonomous ScannerBanner directly above contact form (2026-09-03)
✅ Scaled up chooser photos to 120px, combined About manifesto with Scanner on mobile Screen 3 (removed camera hardware specs), and freed Screen 4 for frictionless contact form submission (2026-09-03)
✅ Stripped legacy badges ('ХОД', 'HOT', 'СТАРТ', 'SALE') across desktop niche cards, boosted description typography to 14px, and eliminated spacing voids (2026-09-03)
✅ Fit mobile card descriptions to 50 chars (no ellipsis), condensed AboutSection into 1 single iPhone screen, removed scroll lock before contact form, and upgraded WhatsApp button to calm breathing animation with Telegram/Call options (2026-09-03)
✅ Fixed desktop header-to-nav gap by pinning steps bar to top-64px and cards to top-104px, upgraded desktop cards to Card 3.0 standard (title inside image, removed upper hashtags, tight button spacing), and locked mobile sheets to freeze-and-stack flow (2026-09-03)
✅ Implemented mobile freeze-and-stack sheet scroll mechanics, slimmed down ScannerBanner (removed english badge), and embedded titles inside image cards for desktop 360 Tours (2026-09-03)
✅ Restored desktop NichesStack sticky navigation 01-10 (md:overflow-visible), implemented mobile 4-sheet stacking layout (Hero -> Chooser -> About -> Contact) with sticky top-60px and rounded-t-26px borders (2026-09-03)
✅ Re-architected desktop Hero to vertical pyramid layout: lifted H1, lowered BREUS MEDIA kinetic start to 70vh below copy, and anchored WhatsApp CTA to bottom to eliminate text overlaps (2026-09-03)
✅ Added Hero text contrast backdrop with staggered blur-reveal animation, updated chooser tab to 'Ваш бизнес (6)', expanded cards with 2-line complete descriptions, and enabled soft snap-proximity navigation (2026-09-03)
✅ Updated HeroSection positioning copy: Visual Production & Digital Solutions (RU/EN), balanced B2B messaging across drone, 360, web, maps, and AI solutions (2026-09-03)
✅ Fixed Hero down-arrow scroll-mt landing, added 1-line human micro-copy to 6x6 cards, calibrated drawer height to 75vh with top backdrop reveal, and hid floating WhatsApp button when drawer is open (2026-09-03)
✅ Fixed MultiStepServiceDrawer height to stable 82vh, enabled touch swipe gestures left/right between slides, and redesigned ScannerBanner to premium dark-gold palette moved above contact form (2026-09-02)
✅ Mobile Hero Chrome bottom toolbar safe-area lift, 6x6 chooser header cleanup to fit 1 iPhone screen, isolated md:hidden, and eliminated empty black space in desktop Aerial & 360 cards (2026-09-02)
# CHANGELOG ARCHIVE — Breus Media
Append-only архив изменений. Старые записи не удаляются.

## 2026-09-05 — Release [DRONE-V3.0] Synthesis (Niche Tabs, Segmented Plan Switcher, Dense AEO Hero)
- feat(niche-filter-chips): внедрены интерактивные чипы-фильтры по нишам бизнеса над сеткой услуг в `DroneServicesStitch` (`Все направления 17`, `Недвижимость и стройка 5`, `Отели, рестораны и ивенты 3`, `Инспекции и агро 5`, `FPV, бренд и авто 4`) — ликвидирована проблема скролл-усталости от 18 карточек, при этом все карточки на 100% сохраняются в первичном DOM для SSR/SEO.
- feat(pricing-switcher): над ценовым блоком в `DronePricingStitch` добавлен мобильный сегментированный переключатель тарифов (`Все тарифы 4`, `250 ₾ Снаружи`, `350 ₾ FPV`, `500 ₾ Полный`, `от 900 ₾ С готовым`), позволяющий в 1 клик сфокусироваться на нужном пакете без длинной вертикальной простыни.
- feat(hero-aeo): мобильный Hero в `DroneHeroStitch` усилен плотной B2B Answer Capsule с прямым указанием парка техники (DJI Mavic 3 Pro, FPV), локации (Тбилиси и регионы Грузии), формата 4K и сроков от 24 часов.
- feat(page-registry): создан `site-docs/PAGE_VERSION_REGISTRY.md` с полной историей всех версий (`DRONE-V1.0`, `DRONE-V2.0`, `DRONE-V3.0`) и их живыми ссылками Vercel Preview.
- deploy(vercel-preview): развернут предпросмотр `DRONE-V3.0`: `https://breus-media-v2-li0oxs9p7-tony-breus-projects.vercel.app/drone-service`.

## 2026-09-05 — Upgrade /drone-service to Standard v3.0 (Zero Fluff, GEL Pricing, SSR & Conversion Overhaul)
- feat(hero-ux): замедлена карусель до 10 секунд (устранена эпилептичность); поднят видимый семантический H1 «Аэросъёмка дроном для бизнеса в Тбилиси и Грузии»; на мобилке заменен 4-абзацный текст на четкий B2B-оффер с прямой кнопкой WhatsApp и якорем на тарифы #pricing.
- feat(services-cards): заменены внешние Unsplash-ссылки на локальные фото `/media/drone-service/`; разделены цены и теги (чистый прайс `от 250 ₾` золотом + аккуратные спецификации `4K · MYHOME.GE · SS.GE`).
- fix(mobile-scroll): удален дублирующий блок `DroneServicesMobileList` (18 кнопок списком прямо перед 18 карточками услуг), сэкономив пользователю до 14 экранов пустого скролла.
- feat(geo-aeo): внедрены Answer Capsules (первые 40-60 слов под H2) с локальными GEO-якорями (Ваке, Сабуртало, Диди Дигоми, Старый город, Батуми, GCAA) в разделы Цены (`DronePricingStitch`), Процесс (`DroneProcessStitch`) и FAQ (`DroneFAQExpanded`).
- feat(contact-cro): в форме `DroneContactStitch` удалено барьерное поле «Ваши соцсети или сайт»; кнопка WhatsApp выведена в статус полноценного яркого CTA рядом с кнопкой отправки заявки.
- feat(floating-whatsapp): в `FloatingWhatsAppButton` добавлен контекстный авто-текст для дрона: «Здравствуйте! Хочу обсудить аэросъёмку дроном в Тбилиси / Грузии.».
- test(ssr-validation): подтверждена 100% отдача всех карточек, цен в лари и ответов FAQ в первичном HTML-ответе через `vercel curl` без необходимости клиентского JS.
- deploy(vercel-preview): развернут предпросмотр `https://breus-media-v2-cgc9x2o44-tony-breus-projects.vercel.app/drone-service` для сравнительного тестирования.

## 2026-09-05 — Synchronization of Audit & Roaster Skills v3.0 & Human-in-the-Loop Gateway
- docs(skills): синхронизированы `site-docs/skills/PAGE_AUDITOR_30_FACTOR.md` (30-факторная система аудита Next.js) и `site-docs/skills/WEBSITE_CONVERSION_ROASTER.md` (методология Двойного фильтра 50 vs 25 лет).
- feat(cluster-3-ssr): внедрена обязательная валидация контента шторок и аккордеонов в исходном HTML (запрет клиентского монтирования `{isOpen && <Content />}`, обязательное наличие в DOM для SearchGPT/Googlebot/Perplexity с проверкой `curl | grep`).
- feat(testing-protocol): утвержден протокол сравнительного тестирования через Vercel Preview Deployments (замена localhost; обязательная выдача 2 ссылок: «Было» прод/превью vs «Стало» ветка v3.0 для полевого тестирования на мобильных Safari/Chrome на iOS и Android).
- docs(rules): создан мастер-свод регламентов `PROJECT_RULES.md`.
- policy(editorial): внедрен обязательный фильтр «Лексическая однозначность» для предотвращения двусмысленных абстракций и ложных ожиданий.
- policy(git-deploy): зафиксирован обязательный шлюз Human-in-the-Loop Gateway — строгий запрет на git commit и vercel deploy правок в копирайтинге, ценах GEL, офферах и FAQ без предварительного согласования сравнительной таблицы (Было / Стало / Обоснование) с Антоном.

## 2026-09-01 — Strategic Master Onboarding & Dental Clinic Sprint
- docs(strategy): создан `site-docs/ANTIGRAVITY_SYSTEM_ROADMAP.md` (Архитектурный манифест).
- docs(research): создан `site-docs/research/dental-clinic-best-practices.md` (Анализ стоматологий).
- feat(clinics): добавлены компоненты `FearRemoval.tsx` и `PricingGEL.tsx`.

## 2026-09-01 — Real-Time B2B Scanner Wedge Product (API + Data Scraper) implementation
- feat(analyze-api): создан серверный эндпоинт `app/api/analyze/route.ts` для скрапинга данных сайта по URL (тайтл, дескрипшн, подсчёт img/video, эвристика скорости загрузки).
- refactor(interactive-scanner): `InteractiveScanner.tsx` переведён с мок-квиза на работу с реальными данными из `/api/analyze`.
- feat(custom-niche): добавлена опция «Другое» со свободным вводом названия ниши.
- refactor(scanner-ux): добавлен шаг "Сбор метаданных..." с анимацией для наглядной демонстрации работы скрипта клиенту. На втором шаге выводятся реальные результаты парсинга.
- chore(build): `tsc --noEmit` -> ✅ (0 ошибок типов).
- chore(deploy): деплой на Vercel Production.

## 2026-09-01 — Interactive B2B Scanner Wedge Product implementation (/audit & /gazeta banner)
- feat(interactive-scanner): создан интерактивный 3-шаговый виджет `InteractiveScanner.tsx` для быстрого аудита B2B-бизнеса.
- feat(audit-page): добавлена целевая landing-страница `/audit` для прямой рекламы и рассылок.
- feat(scanner-banner): добавлен компактный баннер `ScannerBanner.tsx` на главную страницу `/gazeta` перед контактной формой (в `GazetaLandingPage.tsx` и `NichesStack.tsx`).
- chore(build): `tsc --noEmit` -> ✅ (0 ошибок типов).
- chore(deploy): деплой на Vercel Production (https://breus-media-v2.vercel.app и https://breus-media-v2.vercel.app/audit).

## 2026-09-01 — Created interactive B2B widgets demo page (/interactive-demo) for Real Estate, Hotels & Restaurants
- feat(interactive-demo): создана отдельная демо-страница `/interactive-demo` для демонстрации B2B SaaS-инструментов, виджетов и калькуляторов.
- feat(roi-calculator): добавлен `RoiCalculator.tsx` для оценки инвестиционной привлекательности объектов недвижимости.
- feat(event-budget): добавлен `EventBudgetCalculator.tsx` для расчета стоимости банкетов/мероприятий с апселлом доп. услуг.
- feat(restaurant-status): добавлен `RestaurantStatus.tsx` с live-статусом столиков и динамическим меню.
- feat(lead-quiz): добавлен `LeadQuiz.tsx` для геймифицированного сбора лидов (Zero-Party Data).
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ (0 ошибок).
- chore(deploy): деплой на Vercel Production (https://breus-media-v2.vercel.app).


## 2026-09-01 — Restored clean photo-dominant 6x6 grid, added horizontal tab swipe and connected 2-step MultiStepServiceDrawer
- refactor(cards-ui): возвращен чистый кинематографичный дизайн карточек 6x6 (полноразмерное фото, тёмный градиент снизу `bg-gradient-to-t from-black/95 via-black/35 to-transparent`, контрастное белое название в левом нижнем углу `font-bold text-sm sm:text-base md:text-lg`, без рамок, ценников и кнопок).
- feat(horizontal-tab-swipe): реализован горизонтальный свайп пальцем влево-вправо (`onTouchStart`/`onTouchEnd`) для переключения табов «Услуги ↔ Индустрии» с плавной анимацией скольжения `framer-motion`.
- feat(multi-step-drawer): разработан и подключен компонент `MultiStepServiceDrawer.tsx` (Слайд 1: экспресс-обзор, преимущества, цена, WhatsApp, кнопка «Все форматы ➔» | Слайд 2: каталог готовых форматов со ссылками на целевые L3-страницы «Открыть ↗» и «Смета»).
- refactor(b2b-wording): обновлены заголовки категорий («Недвижимость и девелопмент» / «Real Estate & Development», «Рестораны и бары», «Автобизнес и дилеры»).
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ (0 ошибок, 108/108 страниц).
- chore(deploy): деплой на Vercel Preview (https://breus-media-v2-2694eyu9m-tony-breus-projects.vercel.app).

## 2026-09-01 — Integrated 6x6 symmetric matrix (added AEO Websites & Google Maps SEO), eliminated gesture conflict, and connected QuickServiceDrawer for two-step exploration
- feat(6x6-matrix): реализована симметричная матрица 6 Услуг × 6 Индустрий (сетка 2×3 на мобильных, 3×2 на десктопе):
  * Услуги: Аэросъёмка (от 250 ₾), 360° туры (от 300 ₾), Reels & Видео (от 250 ₾), AI-визуализация (от 180 ₾), AEO/SEO-Сайты (от 1 200 ₾), Google Maps & SEO (от 350 ₾).
  * Индустрии: Недвижимость (от 250 ₾), Отели и курорты (от 350 ₾), Рестораны и еда (от 250 ₾), Туризм и гиды (от 300 ₾), Автобизнес (от 250 ₾), Клиники и бьюти (от 250 ₾).
- fix(gesture-conflict): убран перехват горизонтального свайпа — переключатель табов переведен на стильный центрированный Glass Pill с чистыми кнопками onClick.
- feat(two-step-exploration): подключена интерактивная выезжающая шторка `QuickServiceDrawer.tsx` для двухэтапного изучения карточки перед переходом (с категорией, составом услуги, стартовой ценой, бейджем «Ответ за 5 минут», WhatsApp и ссылкой на полную услугу).
- refactor(redpolicy-b2b): зачищены двусмысленные фразы («продажа квартир» заменена на медиа-упаковку для девелоперов и агентств).
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ (0 ошибок, 108/108 страниц).
- chore(deploy): деплой на Vercel Preview (https://breus-media-v2-cc7gfxb0s-tony-breus-projects.vercel.app).

## 2026-09-01 — Consolidated Hotels & Tourism drone cards, eliminated duplicate slug, calibrated #pricing height and removed DroneStickyCta collision on /drone-hotels-tourism
- refactor(drone-services-data): обновлена карточка `oteli-kurorty` («Отели, курорты и туризм», «ОТЕЛИ · ТУРОПЕРАТОРЫ · ГИДЫ · ЛОКАЦИИ», «4K · АТМОСФЕРА · ПРОМО»), полностью удален дубль со `slug: 'turizm'`.
- fix(floating-cta-collision): удалены устаревшие компоненты `DroneStickyCta` и `MobileBottomBar` со страниц `/drone-hotels-tourism` (RU & EN), предотвращая конфликт с глобальным `FloatingWhatsAppButton`.
- refactor(pricing-calibration): секция `#pricing` переведена на `scroll-mt-16 md:scroll-mt-20 pt-5 pb-20 border-b border-[#2a2a2a] bg-[#080808]`, уплотнено описание под заголовком, карточки тарифов переведены на `p-4.5 md:p-5` с текстом пунктов `text-xs md:text-[13px]`, гарантируя 100% попадание тарифной сетки в один экран ноутбука.
- refactor(related-services): изолирован блок сопутствующих услуг ровно на 2 целевые страницы: `360-tour-hotels` и `reels-hotel`.
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ (0 ошибок, 108/108 страниц).
- chore(deploy): деплой на Vercel Preview (https://breus-media-v2-2gt2f6xyp-tony-breus-projects.vercel.app).

## 2026-09-01 — Integrated QuickServiceDrawer (Pattern 1 Bottom Sheet) for uncompleted L3 services with speed-to-lead WhatsApp CTA
- feat(quick-service-drawer): разработан клиентский компонент `QuickServiceDrawer.tsx` (Bottom Sheet на `framer-motion` со свайпом вниз, затемнением `backdrop-blur`, индикатором перетаскивания, описанием, составом услуги, стартовой ценой в ₾, бейджем «Ответ за 5 минут» и кнопками WhatsApp + Заявка).
- feat(quick-services-data): создана база данных `constants/quickServicesData.ts` для экспресс-карточек всех услуг без страниц 3-го уровня (RU & EN).
- feat(chooser-integration): выполнена сквозная интеграция шторки в `GazetaMobileStepChooser.tsx`, `ChooserLayoutCinema.tsx`, `ChooserLayoutBento.tsx`, `ChooserLayoutDrawer.tsx` (готовые L3 открываются напрямую, остальные форматы открывают информационную экспресс-шторку).
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ (0 ошибок, 108/108 страниц).
- chore(deploy): деплой на Vercel Preview (https://breus-media-v2-bztrhzeu6-tony-breus-projects.vercel.app).

## 2026-08-30 — Created 3 standalone UX preview routes for Chooser layout comparison: /gazeta-preview-1 (Cinema), /gazeta-preview-2 (Bento), /gazeta-preview-3 (Drawer)
- feat(preview-routes): созданы 3 изолированные превью-страницы со сквозным меню переключения:
  * `/gazeta-preview-1`: `ChooserLayoutCinema.tsx` — кинематографичный слайдер Snap Carousel с подложкой sub-услуг 2×2.
  * `/gazeta-preview-2`: `ChooserLayoutBento.tsx` — интерактивный терминал с чипсами и пульсирующими индикаторами готовности L3.
  * `/gazeta-preview-3`: `ChooserLayoutDrawer.tsx` — шторка-каталог в стиле App Store / Airbnb со свайп-рейлом и детальными строками.
- feat(l3-priority): во всех трёх макетах первыми выводятся готовые L3-услуги с золотыми кнопками прямого перехода.
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ (0 ошибок, 108/108 страниц).
- chore(deploy): деплой на Vercel Preview (https://breus-media-v2-6attbdssi-tony-breus-projects.vercel.app).

## 2026-08-30 — Compact Bento Layout Optimization for Real Estate ROI Calculator
- refactor(roi-calculator-compact): оптимизированы габариты и плотность отображения `RealEstateRoiCalculator.tsx`:
  * Вертикальные отступы секции снижены до `py-6 md:py-10`, максимальная ширина контейнера уменьшена до `max-w-4xl`.
  * Шапка оптимизирована в горизонтальный ряд с краткими пояснениями (`text-xl md:text-3xl`).
  * Ползунки переведены на компактные паддинги (`px-3.5 py-2.5`) с тонкой шкалой (`h-1.5`) и аккуратными бейджами значений.
  * Плитки вычислений скомпонованы в 2-колоночную компактную сетку (сэкономленные показы + часы), выделенная карточка экономического эффекта оптимизирована по высоте.
  * Кнопка WhatsApp и нижний микро-баннер допродажи интерактивных инструментов приведены к аккуратному slim-формату.
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ (0 ошибок, 105/105 страниц).
- chore(deploy): деплой на Vercel Preview (https://breus-media-v2-emwz9t4se-tony-breus-projects.vercel.app).

## 2026-08-29 — Interactive Real Estate ROI Calculator & B2B Legal Trust Strip
- feat(real-estate-roi-calculator): разработан компонент `RealEstateRoiCalculator.tsx` (RU/EN) с Bento Grid в темной теме `#0A0A0B`, золотыми акцентами `#FFD23F`, ползунками объектов, средней цены и показов на сделку, динамическим расчётом окупаемости (~35% экономии выездов, ~2.5 ч на показ, +450 ₾ за объект), WhatsApp-кнопкой и баннером разработки калькуляторов от 350 ₾.
- feat(page-integration): калькулятор окупаемости встроен на страницах `app/drone-services/drone-real-estate/page.tsx` и `en/page.tsx` перед блоком `#pricing`.
- feat(b2b-legal-trust): в футере `DroneFooterStitch` и `DroneFooterStitchEn` добавлена микро-строка юридического доверия («Официальный договор • Закрывающие акты • Безналичный расчёт для юрлиц (Invoice TBC / BoG)»).
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ (0 ошибок, 105/105 страниц).
- chore(deploy): деплой на Vercel Preview (https://breus-media-v2-58e9c0ckk-tony-breus-projects.vercel.app).

## 2026-08-29 — Footer Standard, Global Floating WhatsApp & CTA Buttons Standardization
- feat(footer-unification): `DroneFooterStitchEn` приведен к единому стандарту с `DroneFooterStitch` (поддержка `lang="en"`, 2-строчная вёрстка с золотыми разделителями, контакты с пульсирующей зеленой точкой, номер `+995 501 103 183`, соцсети); обеспечено отображение футера на всех страницах проекта.
- feat(global-floating-whatsapp): `FloatingWhatsAppButton` переведён в глобальный `app/layout.tsx` с реактивным автоопределением языка (RU/EN) через `usePathname()`; удалены устаревшие локальные плашки `fixed bottom-0` и дублирующие рендеры.
- feat(cta-buttons-standard):
  * В Hero: основная кнопка — «Обсудить съёмку» / «Discuss Project», вторичная — «Посмотреть тарифы →» / «View Pricing & Tiers →».
  * В тарифных карточках: кнопка выбора — «Обсудить этот формат →» / «Discuss This Tier →» (скролл к `#contact` с автоподстановкой выбранной услуги).
  * В формах `DroneContactStitch` / `RealEstateContactStitch`: кнопка отправки — «Отправить задачу на расчёт» / «Submit Project for Estimate».
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ (0 ошибок, 105/105 страниц).
- chore(deploy): деплой на Vercel Preview (https://breus-media-v2-ilb8zqwlf-tony-breus-projects.vercel.app).

## 2026-08-29 — B2B Redpolicy: Prices, Offers & Zero Fluff Terminology Polish
- fix(terminology-zero-fluff): заменены все вхождения «сырые файлы / сырые исходники / RAW» на деловые термины: «оригинальные 4K видеоматериалы», «оригинальный массив съёмки (4K D-Log M)», «оригинальные DNG-исходники» во всех сервисных страницах (`drone-sport`, `drone-facade`, `drone-warehouses`, `drone-solar`, `drone-wine`, `drone-brand-video`, `drone-auto`, `drone-land-sale`, `drone-fpv-cinema`, `promo-business`, `promo-restaurant`).
- feat(fixed-pricing-gel): зафиксированы стартовые цены в GEL (₾) во всех карточках направлений (включая рестораны в `constants/l2DirectionConfigs.ts`: Menu Pack от 350 ₾, Reels & Social Pack от 450 ₾, Restaurant Space Pack от 550 ₾, Monthly Content Pack от 950 ₾; в тарифах `reels-realtor`: от 200 ₾ за ролик, монтаж от 80 ₾).
- fix(zero-fluff-specs): исключены слова-паразиты («уникальный», «профессиональный подход») в пользу конкретных технических характеристик: съёмка 4K HDR (3840×2160), оборудование DJI Air 3S / Avata 2 / Insta360 X5, беспроводные микрофоны DJI Mic 2, передача материалов за 24–48 часов.
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ (0 ошибок, 105/105 страниц).
- chore(deploy): деплой на Vercel Preview (https://breus-media-v2-fl8agder3-tony-breus-projects.vercel.app).

## 2026-08-29 — Mobile Hero Polish, Scroll Chevron & Typography Hierarchy
- feat(hero-cta): кнопки на первом экране и в мид-CTA обновлены на «ПОСМОТРЕТЬ ТАРИФЫ →» (RU) / «VIEW PRICING & TIERS →» (EN) с плавным скроллом к блоку `#pricing` на `app/drone-services/drone-real-estate/page.tsx` и `en/page.tsx`.
- feat(ticker-font-size): размер шрифта бегущей строки увеличен на 40-50% (`text-sm font-medium tracking-wider` вместо мелкого `text-xs`) в `SmartHeader.tsx`.
- feat(scroll-chevron): убрано абсолютное перекрытие текста стрелкой внутри карточки на мобильных устройствах; интерактивная стрелка-шеврон `ChevronDown` с деликатным bounce вынесена под карточку «Коротко» (RU & EN) с плавным скроллом к секции `#target-audience` («Для кого эта съёмка»).
- feat(typography-hierarchy):
  * Блок доказательств (Proof/Stats): сохранены золотистые цифры `#FFD23F`, подзаголовки переведены из CAPS в нормальный регистр `text-base font-semibold text-white`, описания приведены к `text-zinc-400 text-sm leading-relaxed`, карточки уплотнены (`p-4.5 sm:p-5`).
  * Блок «Для кого эта съёмка»: добавлен анкор `id="target-audience"`, усилен контраст между заголовками (`text-white font-bold text-lg`) и описаниями (`text-zinc-400 text-sm leading-relaxed`), внутренние паддинги уплотнены (`p-4.5 sm:p-5`).
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ (0 ошибок, 105/105 страниц).
- chore(deploy): деплой на Vercel Preview.

## 2026-08-29 — Mobile UX, WhatsApp 995501103183, Safe Area / 100dvh & Catalog Swipe/Interactivity
- feat(whatsapp-number): номер WhatsApp обновлен на реальный `995501103183` (`+995 501 103 183`, `https://wa.me/995501103183`) во всех 110 файлах проекта (кнопки, плавающий виджет, футеры, хедеры, SEO JSON-LD).
- feat(hero-safe-area): экраны Hero в `HeroSection.tsx` и `app/drone-services/drone-real-estate/page.tsx` (RU & EN) переведены на `100dvh` с нижними безопасными отступами `pb-[env(safe-area-inset-bottom,24px)]` для гарантированной видимости обеих кнопок на iPhone 14 Pro над панелью браузера.
- feat(mobile-density): на странице `drone-services/drone-real-estate` (RU & EN) вертикальные отступы секций оптимизированы с py-20/24 до `py-8 md:py-16`, карточки сделаны более плотными (`p-4 md:p-6`).
- feat(catalog-interactivity): все 6 подкарточек аэросъемки (FPV, Земельные участки, Инспекция фасадов, Мониторинг стройки, Регулярные аэроотчёты, Мероприятия) интерактивны: для готовых L3 ведут на страницы, для остальных вызывают плавный скролл к `#contact` с автоподстановкой названия в форму `DroneContactStitch`.
- feat(mobile-touch-swipe): в `GazetaMobileStepChooser.tsx` добавлен touch swipe обработчик для переключения вкладок «Услуги» ↔ «Индустрии» жестом пальца.
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ (0 ошибок, 105/105 страниц).
- chore(deploy): деплой на Vercel Preview (https://breus-media-v2-eflqlbs22-tony-breus-projects.vercel.app).

## 2026-08-29 — UI/UX Final Polish: Fixed Bottom Bar Removal, SmartHeader Clock Badge & Breadcrumb Hubs Sync
- fix(ui-cleanup): полностью отключена старая нижняя фиксированная планка (`MobileBottomBar` / `DroneStickyCta`) на всех L2 и L3 страницах. Единственным плавающим контактным элементом в правом нижнем углу остался `FloatingWhatsAppButton`.
- fix(header-clock-badge): в `SmartHeader` в бейдже часов убрана текстовая надпись «ТБИЛИСИ •», оставлен только зеленый пульсирующий индикатор и тикающее время Asia/Tbilisi (`● 01:54:00`).
- fix(breadcrumb-hubs-sync): синхронизированы хлебные крошки (`BreadcrumbList` в JSON-LD Schema.org) на всех 6 ключевых L3 страницах (RU & EN) со ссылками на соответствующие родительские индустриальные хабы (`/real-estate-service`, `/tourism-service`, `/restaurants-service`).
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ (0 ошибок, 105/105 страниц).
- chore(deploy): деплой на Vercel Preview (https://breus-media-v2-dlegils5q-tony-breus-projects.vercel.app).

## 2026-08-29 — Batch 2: Full Isolation of Unfinished L3 Pages & Transition Audit
- feat(l3-isolation): проведена изоляция всех незавершенных L3-черновиков: блоки «Смежные форматы» и «Related Services» на L2 и L3 ведут исключительно на готовые L3-продукты (`/360-tour-real-estate`, `/reels-promo/reels-realtor`, `/drone-services/drone-real-estate` в RU & EN) или L2-хабы.
- feat(l2-catalog-ctas): в каталогах L2 кнопка «Открыть услугу» (`primaryHref`) оставлена только для завершенных L3-страниц; для остальных услуг кнопка «Обсудить задачу» / «Discuss Project» выполняет плавный скролл к `#contact` с автоподстановкой названия услуги в форму `DroneContactStitch`.
- feat(anchor-scroll-validation): подтверждена работа `selectAndScrollToContact` без перезагрузок и риска 404.
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ (0 ошибок, 105/105 страниц).
- chore(deploy): деплой на Vercel Preview.

## 2026-08-28 — Batches 3 & 4: Zero Fluff Editorial, Fixed GEL Pricing, Unified Footer & WhatsApp
- feat(zero-fluff-editorial): проведена зачистка терминов исходников («оригинальные 4K видеоматериалы», «исходный массив съёмки» / «Original 4K Master Footage»), удалены стоп-слова («уникальный», «лучший», «профессиональный», «venue» заменены на факты и типы локаций).
- feat(gel-pricing-fixed): зафиксированы прозрачные пороги входа в GEL (₾) по всем направлениям (Дроны от 250 ₾, 360° туры от 350 ₾, Reels от 350 ₾, AI от 500 ₾).
- feat(unified-footer-whatsapp): подтверждено сквозное подключение `DroneFooterStitch` / `DroneFooterStitchEn` и `FloatingWhatsAppButton` на всех L2 и L3 шаблонах.
- feat(cta-unification): унифицированы кнопки действий на Hero («Обсудить съёмку» / «Book a Shoot», «Посмотреть пакеты» / «View Packages») и в тарифах («Обсудить этот пакет →» / «Select Package →»).
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ (0 ошибок, 105/105 страниц).
- chore(deploy): деплой на Vercel Preview.

## 2026-08-28 — Batch 1 (L3 EN Mirrors) & Batch 2 (Raw L3 Isolation & Link Audit)
- feat(l3-mirrors): подтверждена работа и взаимная связка `languageLinks` для канонических страниц `/360-tour-real-estate` ↔ `/360-tour-real-estate/en` и `/reels-promo/reels-realtor` ↔ `/reels-promo/reels-realtor/en`.
- feat(smart-header-isolation): проверена изоляция переключателя языков в `SmartHeader` (приоритет explicit `languageLinks` над эвристиками).
- feat(l2-cards-isolation): подтверждено, что `primaryHref` («Открыть услугу») в L2-каталогах назначен строго на 6 завершенных L3-страниц (RU & EN). Все остальные форматы ведут на `#contact` с передачей услуги в форму `DroneContactStitch`.
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ (0 ошибок, 105/105 страниц).
- chore(deploy): деплой на Vercel Preview.

## 2026-08-28 — L2 EN Mirrors Batch: Tourism, Clinics, Auto Business Synchronized & Deployed
- feat(tourism-clinics-auto-l2-en): верифицированы и синхронизированы три англоязычных L2-направления (`/tourism-service/en`, `/clinics-service/en`, `/auto-service/en`) и их RU-зеркала.
- feat(smart-header-links): подтверждена работа двустороннего переключателя `languageLinks` во всех трех направлениях.
- feat(zero-fluff-and-geo): внедрена стандартизированная формулировка географии («Based in Tbilisi, with regular shoots in Batumi and across Georgia»), выверены термины исходников («original 4K master footage») и стартовые цены в GEL (₾).
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ (0 ошибок, 105/105 страниц).
- chore(deploy): деплой на Vercel Preview.

## 2026-08-28 — Steps 1.4 & 1.5: L3 360° Real Estate & Reels for Realtors RU↔EN Mirrors
- feat(360-tour-real-estate-en): верифицирована страница `app/360-tour-real-estate/en/page.tsx`, настроена двусторонняя связка `languageLinks: { ru: '/360-tour-real-estate', en: '/360-tour-real-estate/en' }`, приведены к стандарту CTA («Book a Shoot» / «View Packages», `PackageCta`), проверены микроразметки Schema.org (`Service`, `FAQPage`, `BreadcrumbList`).
- feat(reels-realtor-en): верифицирована страница `app/reels-promo/reels-realtor/en/page.tsx`, настроена двусторонняя связка `languageLinks: { ru: '/reels-promo/reels-realtor', en: '/reels-promo/reels-realtor/en' }`, CTA кнопки приведены к стандарту («Book a Shoot» / «View Packages», тарифы `PackageCta` «Select package →»).
- feat(deliverables-pricing-parity): проверена терминология исходников (исходный массив съёмки / original master footage) и фиксация цен в GEL (₾).
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ (0 ошибок, 105/105 страниц).
- chore(deploy): деплой на Vercel Preview.

## 2026-08-28 — Step 1.3: L2 Auto Business (/auto-service/en) Synchronization & Two-Way RU↔EN Switcher
- feat(auto-l2-en): создана и проверена англоязычная страница `app/auto-service/en/page.tsx` с метаданными по стандарту ("Auto Business, Dealerships & Detailing Visual Production in Georgia | Breus Media"), OpenGraph/Twitter и каноническими связками alternates.
- feat(smart-header-parity): настроена и верифицирована двусторонняя связка переключателя языков `languageLinks: { ru: '/auto-service', en: '/auto-service/en' }` на RU и EN версиях страницы.
- feat(pricing-cta-parity): верифицированы прозрачные цены в GEL (₾) от 400 ₾ и стандартные CTA («Book a Shoot», «View Packages», «Select package →», ссылки на `#contact`) в `autoServiceEnConfig`.
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ (0 ошибок, 105/105 страниц).
- chore(deploy): деплой на Vercel Preview.

## 2026-08-28 — Step 1.2: L2 Clinics (/clinics-service/en) Synchronization & Two-Way RU↔EN Switcher
- feat(clinics-l2-en): создана и проверена англоязычная страница `app/clinics-service/en/page.tsx` с метаданными по стандарту ("Medical Clinics & Dentistry Visual Production in Georgia | Breus Media"), OpenGraph/Twitter и каноническими связками alternates.
- feat(smart-header-parity): настроена и верифицирована двусторонняя связка переключателя языков `languageLinks: { ru: '/clinics-service', en: '/clinics-service/en' }` на RU и EN версиях страницы.
- feat(pricing-cta-parity): верифицированы прозрачные цены в GEL (₾) от 350 ₾ и стандартные CTA («Book a Shoot», «View Packages», «Select package →», ссылки на `#contact`) в `clinicsServiceEnConfig`.
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ (0 ошибок, 105/105 страниц).
- chore(deploy): деплой на Vercel Preview.

## 2026-08-28 — Step 1.1: L2 Tourism (/tourism-service/en) Synchronization & Two-Way RU↔EN Switcher
- feat(tourism-l2-en): создана и проверена англоязычная страница `app/tourism-service/en/page.tsx` с метаданными по стандарту ("Tourism & Glamping Visual Production in Georgia | Breus Media"), OpenGraph/Twitter и каноническими связками alternates.
- feat(smart-header-parity): настроена и верифицирована двусторонняя связка переключателя языков `languageLinks: { ru: '/tourism-service', en: '/tourism-service/en' }` на RU и EN версиях страницы.
- feat(pricing-cta-parity): верифицированы прозрачные цены в GEL (₾) от 300 ₾ и стандартные CTA («Book a Shoot», «View Packages», «Select package →», ссылки на `#contact`) в `tourismServiceEnConfig`.
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ (0 ошибок, 105/105 страниц).
- chore(deploy): деплой на Vercel Preview.

## 2026-08-28 — Batch 4: Unified Footer Standard, Floating WhatsApp & CTA Button Standardization
- feat(footer-unification): сквозная унификация футеров с подключением контрастного `DroneFooterStitch` (RU) и `DroneFooterStitchEn` (EN) на всех страницах каталогов L2 и L3. Заменены устаревшие инлайн-футеры (`app/real-estate-2/page.tsx`).
- feat(footer-en-enhancements): в `components/drone/DroneFooterStitchEn.tsx` обновлены зеркальные ссылки меню на `/en` маршруты, сделаны кликабельными контактные данные (`tel:+995599068599` и `mailto:hello@breus.media`), актуализирован копирайт 2026 года.
- feat(floating-whatsapp): верифицирована работа плавающей капсулы `FloatingWhatsAppButton` (номер `+995 599 068 599`, двуязычный предзаполненный текст, плавное появление после скролла через Framer Motion, исключены дублирующие фиксированные плашки).
- feat(cta-standardization): унифицированы тексты кнопок на всех L2 и L3 страницах:
  * Первый экран (Hero): «Обсудить съёмку» (первичная) / «Посмотреть пакеты» (вторичная, якорь `#pricing` / `#services`). Для EN: «Book a Shoot» / «View Packages».
  * Карточки тарифов: «Обсудить этот пакет →» (RU) / «Select Package →» (EN).
  * Контактные секции и плавающие мобильные бары: «Обсудить съёмку» / «Book a Shoot».
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ (0 ошибок, 105/105 страниц).
- chore(deploy): деплой на Vercel Preview.

## 2026-08-28 — Batch 3: Zero Fluff Editorial Policy, Deliverables Terminology, Fixed GEL Pricing & Anglicism Cleanup
- feat(deliverables-terminology): исключены просторечные выражения («сырые файлы», «сырой материал», «raw files», «raw footage») и заменены на профессиональные стандарты («Оригинальные 4K видеоматериалы», «Исходный массив съёмки», «Full Source Files / Original 4K Footage», «DNG + JPEG экспорт»).
- feat(transparent-gel-pricing): зафиксированы прозрачные базовые тарифы в GEL (₾) по всем конфигурациям каталогов промо-видео, AI-копирайтинга и Reels взамен размытых заглушек («по задаче» / «custom quote»).
- feat(zero-fluff-specs): субъективные эпитеты заменены на точные спецификации оборудования и параметров съёмки (DJI Air 3S, DJI Avata 2, Insta360 X5, 4K HDR, трёхосевая стабилизация, радиомикрофоны DJI Mic 2).
- fix(anglicism-cleanup): в русскоязычных страницах (`app/drone-weddings-events/page.tsx`) зачищен англицизм `venue / веню` с адаптацией под термины `площадка`, `локация`, `заведение` или `пространство`.
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ (0 ошибок, 105/105 страниц).
- chore(deploy): деплой на Vercel Preview.

## 2026-08-28 — Batch 2: L3 Draft Isolation, Canonical Routing Whitelist & Cross-Link Cleanup
- feat(l2-service-cards-isolation): в карточках услуг по всем 10 L2-хабам (`tourism`, `clinics`, `auto`, `hotels`, `real-estate`, `restaurants`, `360-tours`, `reels`, `ai-visualization`, `drone`) кнопка «Открыть услугу» / «Explore Service» жестко зафиксирована ТОЛЬКО для 6 канонических страниц:
  1) `/drone-services/drone-real-estate` (и `/drone-services/drone-real-estate/en`)
  2) `/drone-hotels-tourism` (и `/drone-hotels-tourism/en`)
  3) `/drone-services/drone-restaurants` (и `/drone-services/drone-restaurants/en`)
  4) `/360-tour-real-estate` (и `/360-tour-real-estate/en`)
  5) `/360-tour-hotels` (и `/360-tour-hotels/en`)
  6) `/reels-promo/reels-realtor` (и `/reels-promo/reels-realtor/en`)
- feat(l2-contact-cta-standard): для всех остальных услуг в каталогах L2 кнопка действия переведена на «Обсудить задачу» (RU) / «Discuss Project» (EN) со скроллом к `#contact` и автоподстановкой названия услуги через `selectAndScrollToContact`.
- fix(related-links-parity): в `app/drone-hotels-tourism/en/page.tsx` и `drone-hotel-page-en.tsx` ссылка на виртуальный тур для отелей обновлена на `/360-tour-hotels/en`.
- fix(drone-stitch-cleanup): в `components/drone/DroneServicesStitch.tsx` убран оверрайд на черновой маршрут `/drone-object-inspection`.
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ (0 ошибок, 105/105 страниц).
- chore(deploy): деплой на Vercel Preview.

## 2026-08-28 — Batch 1: Full RU ↔ EN Language Mirrors, SmartHeader 1-Click Seamless Switching & Canonical LanguageLinks
- feat(l3-hotels-en-mirror): создана англоязычная версия `app/360-tour-hotels/en/page.tsx` (360° VR виртуальные туры для отелей) с полной локализацией, тарифами в GEL (Start 200 ₾, Standard 450 ₾, Full Property 900 ₾), кнопками `PackageCta`, `DroneFooterStitchEn`, `FloatingWhatsAppButton lang="en"`, Schema JSON-LD (Service, LocalBusiness, FAQPage, BreadcrumbList) и связкой `languageLinks`.
- feat(smartheader-seamless-switch): модернизирована логика `components/gazeta/SmartHeader.tsx`:
  - внедрено автовычисление целевых зеркал `computedRuHref` и `computedEnHref` на базе текущего `pathname` (если пропс не передан явно, шапка автоматически переключает между `/[route]` и `/[route]/en`);
  - в выпадающем меню активный язык подсвечивается (`✓` и золотая индикация), а клик по альтернативному языку производит точный 1-клик переход на зеркало без сброса на корень `/`;
  - в мобильном меню (`drawer`) выведены кнопки-таблетки `RU` и `EN` с активным состоянием и бесшовной навигацией между зеркалами.
- fix(l2-l3-languagelinks-audit): верифицированы двусторонние `languageLinks` и `hreflang` (ru, en, x-default) для всех 10 L2-хабов (`tourism-service`, `clinics-service`, `auto-service`, `hotels-service`, `real-estate-service`, `restaurants-service`, `360-tours-service`, `reels-service`, `ai-visualization-service`, `drone-service`) и всех 6 канонических L3-страниц.
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ (0 ошибок, 105/105 страниц).
- chore(deploy): деплой на Vercel Preview.

## 2026-08-28 — Schema JSON-LD (GEO / AEO 2026), Global SEO Metadata, Unified Phone & #Contact Funnel Verification
- feat(schema-json-ld): создан универсальный компонент `components/seo/JsonLd.tsx` и генераторы микроразметки Schema.org: `LocalBusiness` / `ProfessionalService`, `Service`, `Offer` / `AggregateOffer` (прозрачные цены в GEL), `FAQPage` и `BreadcrumbList`.
- feat(geo-aeo-localbusiness): подключен Schema `LocalBusiness` (Тбилиси, Батуми, Грузия, координаты 41.7151, 44.8271, тел: `+995 599 068 599`, бренд Breus Media, соцсети, часы работы 09:00-21:00) на `/gazeta`, `/gazeta/en`, L2-хабах и 6 канонических L3-страницах.
- feat(seo-metadata-hreflang): внедрены теги `rel="canonical"`, двусторонние `hreflang` (`ru`, `en`, `'x-default'`), OpenGraph (1200x630) и Twitter Cards по всем L2 и L3 маршрутам через `lib/seo/directionSeo.ts` и шаблоны страниц.
- fix(phone-whatsapp-unification): выполнена сквозная зачистка и унификация номеров телефонов и ссылок WhatsApp (`+995 599 068 599` / `wa.me/995599068599`) по всем 178 файлам проекта.
- fix(contact-form-funnel): проверены и доработаны формы `#contact` (`components/drone/DroneContactStitch.tsx`, `components/gazeta/FinalFormSection.tsx`, `components/Contact.tsx`): считывание `sessionStorage` (`breus_contact_prefill_service`), реакция на событие `breus-select-service`, обязательная валидация полей ввода и вывод подтверждения отправки.
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ (0 ошибок, 104/104 страниц).
- chore(deploy): деплой на Vercel Preview.

## 2026-08-28 — Batch 3 & 4: Zero Fluff Editorial Policy, GEL Transparent Pricing, DroneFooterStitch & WhatsApp/CTA Standardization
- feat(zero-fluff-editorial): зачищены стоп-слова и жаргонизмы («сырые файлы / сырой материал / raw files / raw footage») во всех конфигурациях тарифов, deliverables и страницах; заменены на профессиональные термины («Оригинальные 4K видеоматериалы», «Исходный массив съёмки», «Master video files», «Original 4K video files / uncompressed capture assets»).
- feat(zero-fluff-buzzwords): удалены субъективные клише («уникальный», «лучший», некорректное использование «venue») и заменены на измеримые факты, оборудование (DJI Air 3S, Avata 2, Insta360 X5, 4K HDR) и точные локации (Тбилиси, Батуми, Кахетия).
- feat(transparent-gel-pricing): зафиксированы прозрачные стартовые цены в GEL (₾) по всем направлениям (аэросъёмка от 250 ₾, 360° туры от 350 ₾, Reels от 250 ₾, комплексные пакеты от 500 ₾/850 ₾), исключены размытые формулировки «по задаче» / «custom quote» в базовых каталогах (`constants/gazetaRoutes.ts`, `constants/l2DirectionConfigs.ts`, `constants/l2DirectionConfigs.en.ts`).
- feat(floating-whatsapp-standard): стандартизирован сквозной круглый компонент `FloatingWhatsAppButton.tsx` (строгий размер 52x52px `w-[52px] h-[52px] rounded-full`, z-index 999, номер `+995 599 068 599`, автоподстановка канонического текста RU/EN, `href={resolvedHref}`) и подключен на всех страницах L1, L2 и L3.
- feat(footer-parity): верифицирован и унифицирован контрастный футер `DroneFooterStitch` с правильными английскими ссылками на зеркала `/drone-service/en`, `/360-tours-service/en`, `/reels-service/en`, `/ai-visualization-service/en`.
- feat(cta-prefill-unification): стандартизированы CTA Hero-экранов («Обсудить съёмку» / «Посмотреть пакеты», EN: «Discuss project» / «View packages») и тарифных карточек («Обсудить этот пакет →», EN: «Select package →») во всех L2-конфигах, компонентах и L3-шаблонах (`reels-realtor`, `drone-restaurants`, `drone-real-estate`, `360-tour-real-estate`, `360-tour-hotels`, `drone-hotels-tourism`) с автоматическим предзаполнением пакета в контактную форму через событие `breus-select-service` и `sessionStorage`.
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ (0 ошибок, 104/104 страниц скомпилированы успешно).
- chore(deploy): деплой на Vercel Preview.
- feat(l3-canonical-routing): строгая фиксация активной кнопки прямого перехода («Открыть услугу» / «Explore Service») ТОЛЬКО для 6 готовых эталонных L3 страниц:
  1) `/drone-services/drone-real-estate` (RU & EN: `/drone-services/drone-real-estate/en`)
  2) `/drone-hotels-tourism` (RU & EN: `/drone-hotels-tourism/en`)
  3) `/drone-services/drone-restaurants` (RU & EN: `/drone-services/drone-restaurants/en`)
  4) `/360-tour-real-estate` (RU & EN: `/360-tour-real-estate/en`)
  5) `/360-tour-hotels` (RU)
  6) `/reels-promo/reels-realtor` (RU & EN: `/reels-promo/reels-realtor/en`)
- feat(l3-discuss-cta): для всех остальных услуг в каталогах L2 (Стройка, Детейлинг, AI Staging, AI Descriptions, AI Packaging, Клиники и др.) установлена кнопка «Обсудить задачу» (RU) / «Discuss Project» (EN) со скроллом на `#contact` и передачей названия услуги в форму через событие `breus-select-service` и `sessionStorage`.
- fix(related-services-cleanup): блоки «Другие форматы / Related Services» во всех L2 и L3 шаблонах полностью очищены от ссылок на старые черновые маршруты и переведены исключительно на canonical L3 или родительские хабы.
- fix(navigation-audit): в `components/gazeta/NichesStack.tsx` и `components/gazeta/GazetaMobileStepChooser.tsx` обновлены карты маршрутов для англоязычных хабов (`/auto-service/en`, `/clinics-service/en`, `/tourism-service/en`) и подключены строго проверенные EN-конфигурации.
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ (0 ошибок, 104/104 страниц скомпилированы успешно).
- chore(deploy): деплой на Vercel Preview.
- feat(smart-header-language-toggle): в `components/gazeta/SmartHeader.tsx` обновлена логика отображения языкового переключателя: при наличии `alternateLanguageHref` кнопка показывает целевой язык (`alternateLanguage`) и производит мгновенный бесшовный переход между зеркалами без переброса на главную; добавлен переключатель RU/EN в мобильное меню-шторку.
- feat(l2-en-configs): в `constants/l2DirectionConfigs.en.ts` добавлены и экспортированы полноценные англоязычные конфигурации `tourismServiceEnConfig`, `clinicsServiceEnConfig`, `autoServiceEnConfig` и обновлен словарь `l2DirectionConfigsEn`.
- feat(l2-en-mirrors): созданы и верифицированы англоязычные зеркала L2-хабов:
  - `app/tourism-service/en/page.tsx` (Туризм и маршруты: Hero, Pain/Solutions, 5 пакетов прайсинга от 300 ₾ до 550 ₾ в GEL, Process, FAQ, Schema JSON-LD, двусторонние `languageLinks` с `/tourism-service`);
  - `app/clinics-service/en/page.tsx` (Клиники и медицина: Hero, 6 направлений услуг, прайсинг от 350 ₾ в GEL, кнопки «Discuss project» к `#contact`, Schema JSON-LD, двусторонние `languageLinks` с `/clinics-service`);
  - `app/auto-service/en/page.tsx` (Автобизнес и детейлинг: Hero, 6 услуг, пакеты прайсинга в GEL, CTA «Discuss project», Schema JSON-LD, двусторонние `languageLinks` с `/auto-service`).
- feat(l3-en-mirrors): созданы и верифицированы англоязычные зеркала ключевых L3-страниц:
  - `app/360-tour-real-estate/en/page.tsx` (360° туры для недвижимости: английские пакеты Start 200 ₾, Standard 450 ₾, Commercial from 700 ₾, чистые related services на `/drone-services/drone-real-estate/en` и `/reels-promo/reels-realtor/en`, `DroneFooterStitchEn`, `FloatingWhatsAppButton lang="en"`, двусторонние `languageLinks` с `/360-tour-real-estate`);
  - `app/reels-promo/reels-realtor/en/page.tsx` (Reels для риелторов: Hero, рубрики, пакеты от 650 ₾ до 2000 ₾, процесс, FAQ, мифы, глоссарий, чистые related services, `DroneFooterStitchEn`, `FloatingWhatsAppButton lang="en"`, двусторонние `languageLinks` с `/reels-promo/reels-realtor`).
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ (0 ошибок, 104/104 страниц скомпилированы успешно).
- chore(deploy): деплой на Vercel Preview.

## 2026-08-28 — Complete L3 isolation, CTA audit, and unified conversion layer (FloatingWhatsApp + DroneFooterStitch)
- feat(l3-isolation): изолированы все черновые L3-страницы; кнопки «Открыть услугу» и прямые ссылки сохранены ТОЛЬКО для 4 готовых L3 (`/360-tour-real-estate`, `/reels-promo/reels-realtor`, `/drone-construction-monitoring`, `/drone-services/drone-real-estate` / `/drone-real-estate`). Для всех остальных услуг действие переведено на `#contact` с автоподстановкой услуги.
- feat(conversion-layer): подключен сквозной компонент `FloatingWhatsAppButton` (с поддержкой предзаполненного текста и локализации) во всех L2 и L3 шаблонах, а также проверен и унифицирован контрастный `DroneFooterStitch` / `DroneFooterStitchEn`.
- fix(related-links-cleanup): полностью очищены блоки «Сопутствующие услуги / Related Services» от ссылок на старые черновые маршруты во всех L2 хабах (RU и EN) и L3 страницах.
- fix(hero-cta-standard): стандартизированы CTA-кнопки первого экрана: Primary — «Обсудить проект» / «Обсудить съёмку» (`#contact`), Secondary — «Смотреть услуги» (`#services`) / «Тарифы» (`#pricing`).
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ (0 ошибок, 99/99 страниц).
- chore(deploy): деплой на Vercel Preview.

## 2026-08-28 — Real estate pricing section compact vertical calibration, languageLinks wiring, and DroneFooterStitch high-contrast gold typography polish
- fix(drone-pricing-polish): в `app/drone-services/drone-real-estate/page.tsx` и `en/page.tsx` установлены лаконичный заголовок `<h2 className="text-2xl font-bold text-white md:text-3xl lg:text-4xl">`, 2-строчное описание цен и 3-колоночная сетка аддонов `md:grid-cols-3` с компактными карточками `p-3.5 text-xs md:text-sm`.
- fix(drone-footer-stitch-polish): в `components/drone/DroneFooterStitch.tsx` применен премиальный темный фон `bg-[#050505] py-4 md:py-5`, золотой бейдж `МЕНЮ`/`MENU` (`#FFD23F`), разделители `•`, темная стеклянная капсула контактов с кликабельным номером `+995 501 103 183`, логотип `BREUS MEDIA •` и читаемый текст миссии (`text-white/70 text-xs md:text-[13px]`).
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ (0 ошибок, 99/99 страниц).
- chore(deploy): деплой на Vercel Preview.

## 2026-08-27 — Real estate drone page RU/EN full structural parity, At a Glance aside restored, stats section re-integrated, pricing vertical calibration and high-contrast DroneFooterStitch
- feat(drone-real-estate-structural-parity): в `app/drone-services/drone-real-estate/en/page.tsx` восстановлено 100% структурное соответствие с RU-страницей: в правый `aside` Hero возвращен блок `At a Glance` (плашка `From 250 ₾`, `2–4 hrs Filming`, `From 24 hrs Delivery`, 3 буллета), `audienceCards` выведены 3-колоночным блоком сразу под Hero, реинтегрирована секция статистики `Why Video Sells Real Estate` (`31% Faster`, `2x More Interest`, `+300% Dwell Time`, `−40% Bounce Rate`), сохранен международный контекст проблем (EU, UAE, Israel, US), в смежных услугах оставлены ровно 2 карточки (`/360-tour-real-estate` и `/reels-promo/reels-realtor`).
- fix(drone-pricing-compact-calibration): в `app/drone-services/drone-real-estate/page.tsx` и `en/page.tsx` применены компактные отступы `scroll-mt-16 pt-5 pb-20 md:scroll-mt-20 md:pt-6` для идеальной видимости карточек и кнопок прайсинга на 100% высоты экрана.
- feat(drone-footer-high-contrast): в `components/drone/DroneFooterStitch.tsx` обновлена премиум-типографика: логотип `BREUS MEDIA •` с золотой точкой, бейдж `МЕНЮ`/`MENU` (`#FFD23F`), активные меню-ссылки с разделителями `•` и темная стеклянная капсула контактов.
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ (0 ошибок, 99/99 страниц).
- chore(deploy): деплой на Vercel Preview.

## 2026-08-28 — Batch 1: Real estate pricing section compact calibration, DroneFooterStitch gold contrast typography, and /drone-services/drone-real-estate/en route rollout
- fix(drone-real-estate-pricing-compact): в `app/drone-services/drone-real-estate/page.tsx` секция `#pricing` переведена на компактный адаптивный лейаут (`scroll-mt-16 border-b border-[#2a2a2a] bg-[#080808] pt-5 pb-20 md:scroll-mt-20 md:pt-6`), все 4 карточки цен помещаются на экране без лишней прокрутки.
- feat(drone-real-estate-en): создан полноценный английский роут `app/drone-services/drone-real-estate/en/page.tsx` с переведенным H1, метаданными, пакетами ("Exterior Flight", "Interior FPV Pass", "Full Combined Shoot", "Full Package with Edited Video"), микроразметкой и переключателем языков.
- feat(drone-footer-stitch-contrast): в `components/drone/DroneFooterStitch.tsx` внедрен контрастный футер с золотым бейджем `МЕНЮ`/`MENU` (`text-[#FFD23F] font-bold text-xs uppercase tracking-[0.2em]`), всеми 4 активными кликабельными ссылками с золотыми точками `•`, темной стеклянной капсулой контактов с зеленой пульсирующей точкой и кликабельным номером `+995 501 103 183`, логотипом `BREUS MEDIA.` и стеклянными кнопками соцсетей (32×32px).
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ (0 ошибок, 99/99 страниц).
- chore(deploy): деплой на Vercel Preview.

## 2026-08-26 — Hero yTranslate 46vh adjustment, isolated real-estate related services, aligned +150 GEL horizontal add-on, footer RU localization, and FloatingWhatsApp standard
- fix(hero-ytranslate): в `components/gazeta/HeroSection.tsx` начальный оффсет `yTranslate` скорректирован с `60vh` на `46vh` (`["46vh", "-60vh", "-60vh"]`), за счет чего надпись BREUS MEDIA гармонично садится в свободное пространство между верхним описанием и нижней кнопкой WhatsApp.
- fix(drone-real-estate-related): в `app/drone-services/drone-real-estate/page.tsx` массив смежных услуг изолирован до 2 целевых карточек: 360° виртуальный тур (`/360-tour-real-estate`) и Reels для риелтора (`/reels-promo/reels-realtor`).
- fix(drone-pricing-scroll-and-addon): в `app/drone-services/drone-real-estate/page.tsx` уменьшен верхний зазор секции цен (`scroll-mt-28 md:scroll-mt-32 pt-12 md:pt-16 pb-24`), цена горизонтального видео-обзора (16:9, до 60 сек) установлена на +150 ₾.
- feat(floating-whatsapp): в `app/drone-services/drone-real-estate/page.tsx` устаревший `DroneStickyCta` заменен на стандартную плавающую кнопку `FloatingWhatsAppButton`.
- fix(drone-footer-ru-geo): в `components/drone/DroneFooterStitch.tsx` локализована строка контактов в футере: «Тбилиси, Грузия» для RU-версии и «Tbilisi, Georgia» для EN-версии.
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ (0 ошибок, 98/98 страниц).
- chore(deploy): деплой на Vercel Preview.

## 2026-08-26 — Refined hero layout, localized clock widget, updated drone real estate deliverables without raw wording
- fix(clock-widget-pill): в `components/gazeta/TimeWidget.tsx` и `components/gazeta/SmartHeader.tsx` часы оформлены в эстетичную капсулу из темного стекла (`border border-white/10 bg-black/40 px-3.5 py-1 rounded-full backdrop-blur-md shadow-sm`), добавлен золотистый акцент (`text-[#D4AF37]`) с локализованным названием города («ТБИЛИСИ» в RU / «TBILISI» в EN), пульсирующий индикатор и моноширинный шрифт времени.
- fix(hero-layout-balance): в `components/gazeta/HeroSection.tsx` центральный заголовок подтянут выше к шапке (`pt-20 md:pt-24`) для сбалансированного отображения кинетического текста BREUS MEDIA в центральной зоне; кнопка «ВЫБЕРИТЕ НАПРАВЛЕНИЕ» и стрелка `↓` оптимизированы для плавного скролла к секции ниш (`#niches`, `#niches-nav`).
- fix(drone-real-estate-pricing): в `app/drone-services/drone-real-estate/page.tsx` формулировки пакетов очищены от упоминания «сырых» файлов и переведены на профессиональный язык («Все оригинальные 4K видеофайлы...», «Полный комплект FPV-видеоматериалов...», «Полный массив 4K видеоматериалов...», «Полный комплект оригиналов 4K...», обновлены аддоны Reels 60 сек, видео-обзор 16:9 до 2 мин, 360° панорама).
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ (0 ошибок, 98/98 страниц).
- chore(deploy): деплой на Vercel Preview.

## 2026-08-26 — Master site optimization: Hero kinetic typography fix, 6 active L3 buttons synchronization, legacy links cleanup and service pre-fill in contact form
- fix(hero-kinetic-height): в `components/gazeta/HeroSection.tsx` начальный оффсет `yTranslate` скорректирован с `78vh` на `60vh` (`["60vh", "-60vh", "-60vh"]`), исключая обрезание надписи BREUS MEDIA по нижней границе экрана.
- fix(l3-buttons-sync): кнопки «Открыть услугу» строго ограничены 6 готовыми страницами L3 (`/drone-services/drone-real-estate`, `/drone-hotels-tourism`, `/drone-services/drone-restaurants`, `/360-tour-real-estate`, `/360-tour-hotels`, `/reels-promo/reels-realtor`). Для всех остальных карточек активирована кнопка «Обсудить задачу» со скроллом на `#contact`.
- fix(360-tour-real-estate-links): на странице `app/360-tour-real-estate/page.tsx` удалены неактивные блоки «Видеотур по квартире» и «Мониторинг стройки».
- feat(contact-form-prefill): в `components/drone/DroneContactStitch.tsx` и `components/gazeta/NichesStack.tsx` внедрена передача названия выбранной услуги при клике на любую кнопку «Обсудить задачу» с автоподстановкой текста сообщения и выбором тега.
- fix(auto-and-geo-copy): в `/auto-service` заменены бейджи на русские (`Дрон · от 400 ₾`, `Обзор модели`, `СОЦСЕТИ · РЕКЛАМА · REELS`), во всех ключевых шапках утверждена формулировка «Базирование в Тбилиси, выезды по Батуми и всей Грузии».
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ (0 ошибок, 98/98 страниц).
- chore(deploy): деплой на Vercel Preview -> ✅ `READY` (`https://breus-media-v2-ojz1mbbnr-tony-breus-projects.vercel.app/gazeta`).

## 2026-08-25 — Gazeta SmartHeader flexbox layout & Hero kinetic typography watermark
- fix(header-nav-flex): в `components/gazeta/SmartHeader.tsx` удалено абсолютное центрирование `absolute left-1/2 -translate-x-1/2` у `<nav>`, строка шапки преобразована в гибкий flex-ряд (`w-full px-4 md:px-8 xl:px-12 flex justify-between items-center gap-4`) с центрированным `<nav className="flex-1 min-w-0 justify-center gap-3 lg:gap-4 xl:gap-7">` и `flex-shrink-0` для боковых блоков.
- fix(header-typography): оптимизированы размеры шрифтов ссылок `text-[11px] xl:text-xs font-bold uppercase tracking-wider text-white whitespace-nowrap`, исключающие наложение «AI Решения» на правые кнопки.
- fix(hero-kinetic-watermark): в `components/gazeta/HeroSection.tsx` для "Breus Media" задана прозрачность 0.25 на старте с плавным нарастанием до 1 при скролле, оффсет смещен на `78vh`.
- fix(hero-cta-capsule): нижний блок (WhatsApp CTA + "ВЫБЕРИТЕ НАПРАВЛЕНИЕ" + стрелка) обернут в капсулу `bg-black/40 px-5 py-3 backdrop-blur-md border border-white/10 shadow-lg`.
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ (0 ошибок, 98/98 страниц).
- chore(deploy): деплой на Vercel Preview -> ✅ `READY` (`https://breus-media-v2-crgbasctk-tony-breus-projects.vercel.app/gazeta`).

## 2026-08-25 — Gazeta Hero & NichesStack responsiveness & padding optimization
- fix(gazeta-hero): в `components/gazeta/HeroSection.tsx` заменено жесткое абсолютное позиционирование на единый адаптивный Flexbox-поток (`h-full w-full max-w-[880px] flex-col justify-between items-center pt-24 pb-8 text-center`).
- fix(gazeta-hero-clamp): добавлены адаптивные размеры шрифтов через `clamp()`, исключающие перекрытие текстов и CTA-кнопок на невысоких экранах (<800px) и ноутбуках.
- fix(niches-stack-padding): в `components/gazeta/NichesStack.tsx` снижены внутренние вертикальные паддинги карточек до `p-4 pt-16 md:p-6 lg:p-7` и `p-5 md:p-7` для предотвращения выталкивания контента за пределы экрана.
- fix(niches-services-cards): уменьшены внутренние отступы карточек услуг (`p-2.5 sm:p-3.5`), добавлен `line-clamp-2` для длинных описаний, добавлен безопасный нижний отступ `pb-1` для кнопок «Обсудить задачу» и ссылок на услуги.
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ (0 ошибок, 98/98 страниц).
- chore(deploy): деплой на Vercel Preview -> ✅ `READY` (`https://breus-media-v2-n5nib3yn2-tony-breus-projects.vercel.app/gazeta`).

## 2026-08-25 — Gazeta RU & EN Hero CTA, About GEO Answer Capsule & Floating WhatsApp Button
- feat(hero-cta): в `components/gazeta/HeroSection.tsx` добавлен прямой CTA в WhatsApp (RU / EN) со стилизацией `border-[#D4AF37]/60 bg-[#D4AF37]/15` рядом с кнопкой скролла.
- feat(about-geo): в `components/gazeta/AboutSection.tsx` и `components/gazeta/NichesStack.tsx` обновлены абзацы с гео-привязкой к Тбилиси и Грузии (для Google AI Overviews) на русском и английском языках.
- feat(fab-whatsapp): создан `components/gazeta/FloatingWhatsAppButton.tsx` (52×52px, `#25D366`, пульсирующая тень) и интегрирован в `GazetaLandingPage.tsx`.
- feat(seo-schema): в `app/gazeta/page.tsx` и `app/gazeta/en/page.tsx` внедрена микроразметка `LocalBusiness` и `Service` с каталогом предложений и ценами в `GEL`.
- fix(staging-robots): в `app/layout.tsx` добавлен метатег `robots: { index: false, follow: false }` для исключения индексации предпросмотра.
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ (0 ошибок, 98/98 страниц).
- chore(deploy): деплой на Vercel Preview -> ✅ `READY`.

## 2026-05-27 — Auto L2 hero marquee cleanup
- fix(auto-l2): на `/auto-service` удалена дополнительная внутренняя hero-marquee строка с пунктами `Автосалоны / дилерские центры / автоплощадки / детейлинг`.
- scope: правка сделана через `autoService.data.sectionOrder` в `constants/l2DirectionConfigs.ts`; верхний общий navigation/header ticker не затронут.
- preserve: состояние соседних L2 проверено: `/restaurants-service` остаётся без внутренней marquee, `/tourism-service` сохранён с прежней marquee.
- chore(checks): `npx tsc --noEmit` -> ✅
- chore(checks): focused ESLint по auto/l2 files -> ✅
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅
- chore(browser): `http://localhost:3200/auto-service` проверен в in-app browser; выделенная строка отсутствует, блок услуг доступен.

## 2026-05-27 — Restaurants L2 pricing cards wording cleanup
- fix(restaurants-pricing): из pricing-карточек `/restaurants-service` убрана фраза `по задаче`.
- fix(l2-pricing-render): пустое `plan.price` больше не рисует пустую ценовую строку в карточке.
- copy(restaurants-pricing): в `Monthly Content Pack` пункт `тексты по задаче` заменён на `тексты под выбранный формат`.
- chore(checks): `npx tsc --noEmit` -> ✅
- chore(checks): focused ESLint по restaurants/pricing files -> ✅ with existing `<img>` warnings only
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅
- chore(browser): pricing-секция `/restaurants-service#pricing` проверена; `по задаче` в карточках отсутствует.

## 2026-05-27 — Restaurants L2 language switcher link
- fix(restaurants-i18n): на `/restaurants-service` переданы `languageLinks`, чтобы `EN` вел на `/restaurants-service/en`.
- fix(header-i18n): при наличии парной языковой ссылки верхний language pill теперь показывает другой доступный язык и является прямой ссылкой, а не только кнопкой раскрытия меню.
- preserve(header): для страниц без `languageLinks` старое поведение кнопки-переключателя сохранено.
- chore(checks): `npx tsc --noEmit` -> ✅
- chore(checks): focused ESLint по restaurants/header files -> ✅
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅
- chore(browser): DOM на `/restaurants-service` содержит верхнюю ссылку `EN` с `href="/restaurants-service/en"`; прямой route `/restaurants-service/en` открывается.

## 2026-05-27 — L2 restaurants hero marquee cleanup
- fix(restaurants-l2): на `/restaurants-service` удалена дополнительная внутренняя hero-marquee строка с пунктами `Рестораны / кафе / Wolt / Google Maps / Instagram`.
- scope: правка сделана через `sectionOrder` в `constants/l2DirectionConfigs.ts`; верхний общий navigation/header ticker не затронут.
- preserve: аналогичная marquee-секция у других L2 сохранена, случайное попадание в `hotels-service` проверено и откорректировано.
- chore(checks): `npx tsc --noEmit` -> ✅
- chore(checks): focused ESLint по restaurants files -> ✅
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅
- chore(browser): `http://localhost:3200/restaurants-service` проверен в in-app browser; после hero нет выделенной строки, блок `Форматы контента для ресторанов` доступен, верхняя навигация осталась.

## 2026-05-16 — L2 English translation: /restaurants-service/en
- feat(restaurants-en): добавлен route `/restaurants-service/en` с английской marketing-copy версией L2 restaurants
- feat(l2-en-config): в `constants/l2DirectionConfigs.en.ts` добавлен `restaurantsServiceEnConfig`
- seo(restaurants-en): добавлены EN metadata, canonical, hreflang RU/EN, `Service`, `FAQPage`, `BreadcrumbList`
- seo(restaurants-ru): `/restaurants-service` получил alternate link на `/restaurants-service/en`
- seo(restaurants-schema): EN `Service` JSON-LD содержит 8 `hasOfferCatalog` items и 4 pricing `offers`
- preserve(links): EN related links ведут только на существующие routes, без 404 на будущие EN-страницы
- docs(l2-en): обновлён `site-docs/l2-english-translation-log.md`
- chore(checks): `npx tsc --noEmit` -> ✅
- chore(checks): focused ESLint по restaurants EN files -> ✅
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅
- chore(browser): `/restaurants-service/en` проверен на desktop/mobile 390, без кириллицы, без horizontal overflow, internal links -> `200`

## 2026-05-16 — L2 English translation: /ai-visualization-service/en
- feat(ai-en): добавлен route `/ai-visualization-service/en` с английской marketing-copy версией L2 AI visualization
- feat(l2-en-config): в `constants/l2DirectionConfigs.en.ts` добавлен `aiVisualizationServiceEnConfig`
- seo(ai-en): добавлены EN metadata, canonical, hreflang RU/EN, `Service`, `FAQPage`, `BreadcrumbList`
- seo(ai-ru): `/ai-visualization-service` получил alternate link на `/ai-visualization-service/en`
- seo(ai-schema): EN `Service` JSON-LD содержит 8 `hasOfferCatalog` items и 4 pricing `offers`
- preserve(links): EN related links ведут только на существующие routes, без 404 на будущие EN-страницы
- docs(l2-en): обновлён `site-docs/l2-english-translation-log.md`
- chore(checks): `npx tsc --noEmit` -> ✅
- chore(checks): focused ESLint по AI EN files -> ✅
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅
- chore(browser): `/ai-visualization-service/en` проверен на desktop/mobile 390, без кириллицы, без horizontal overflow, internal links -> `200`

## 2026-05-16 — L2 English translation: /reels-service/en
- feat(reels-en): добавлен route `/reels-service/en` с английской marketing-copy версией L2 Reels
- feat(l2-en-config): в `constants/l2DirectionConfigs.en.ts` добавлен `reelsServiceEnConfig`
- preserve(reels-layout): EN route сохраняет механику `cards=soft/aggressive` из русской `/reels-service`
- seo(reels-en): добавлены EN metadata, canonical, hreflang RU/EN, `Service`, `FAQPage`, `BreadcrumbList`
- seo(reels-ru): `/reels-service` получил alternate link на `/reels-service/en`
- seo(reels-schema): EN `Service` JSON-LD содержит 8 `hasOfferCatalog` items и 3 pricing `offers`
- preserve(links): EN related links ведут только на существующие routes, без 404 на будущие EN-страницы
- docs(l2-en): обновлён `site-docs/l2-english-translation-log.md`
- chore(checks): `npx tsc --noEmit` -> ✅
- chore(checks): focused ESLint по Reels EN files -> ✅
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅
- chore(browser): `/reels-service/en` проверен на desktop/mobile 390, без кириллицы, без horizontal overflow, internal links -> `200`

## 2026-05-16 — L2 English translation: /360-tours-service/en
- feat(360-en): добавлен route `/360-tours-service/en` с английской marketing-copy версией L2 360 tours
- feat(l2-en-config): в `constants/l2DirectionConfigs.en.ts` добавлен `tours360ServiceEnConfig`
- seo(360-en): добавлены EN metadata, canonical, hreflang RU/EN, `Service`, `FAQPage`, `BreadcrumbList`
- seo(360-ru): `/360-tours-service` получил alternate link на `/360-tours-service/en`
- seo(360-schema): EN `Service` JSON-LD содержит 6 `hasOfferCatalog` items и 3 pricing `offers`
- preserve(links): EN related links ведут только на существующие routes, без 404 на будущие EN-страницы
- docs(l2-en): обновлён `site-docs/l2-english-translation-log.md`
- chore(checks): `npx tsc --noEmit` -> ✅
- chore(checks): focused ESLint по 360 tours EN files -> ✅
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅
- chore(browser): `/360-tours-service/en` проверен на desktop/mobile 390, без кириллицы, без horizontal overflow, internal links -> `200`

## 2026-05-16 — L2 English translation: /real-estate-service/en
- feat(real-estate-en): добавлен route `/real-estate-service/en` с английской marketing-copy версией L2 real estate
- feat(l2-en-config): в `constants/l2DirectionConfigs.en.ts` добавлен `realEstateServiceEnConfig`
- seo(real-estate-en): добавлены EN metadata, canonical, hreflang RU/EN, `Service`, `FAQPage`, `BreadcrumbList`
- seo(real-estate-ru): `/real-estate-service` получил alternate link на `/real-estate-service/en`
- preserve(links): EN related links ведут только на существующие routes, без 404 на будущие EN-страницы
- docs(l2-en): обновлён `site-docs/l2-english-translation-log.md`
- chore(checks): `npx tsc --noEmit` -> ✅
- chore(checks): focused ESLint по real estate EN files -> ✅
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅
- chore(browser): `/real-estate-service/en` проверен на desktop/mobile 390, без кириллицы, без horizontal overflow, internal links -> `200`

## 2026-05-16 — L2 English translation pilot: /hotels-service/en
- feat(hotels-en): добавлен route `/hotels-service/en` с английской marketing-copy версией L2 hotels
- feat(l2-en-config): создан `constants/l2DirectionConfigs.en.ts`, первый EN-конфиг `hotelsServiceEnConfig`
- feat(l2-renderer-i18n): `L2DirectionRenderer` получил `initialLang` и `languageLinks`, умеет подключать английский footer и передавать `lang="en"` в contact
- feat(l2-mobile-i18n): mobile services list получил EN labels вместо русских `Направления` / `смотреть карточки`
- fix(en-footer): `DroneFooterStitchEn` временно ведёт на существующие routes вместо будущих `/en` routes, чтобы не создавать 404
- seo(hotels-en): добавлены EN metadata, canonical, hreflang RU/EN, `Service`, `FAQPage`, `BreadcrumbList`
- seo(hotels-ru): `/hotels-service` получил alternate link на `/hotels-service/en`
- docs(l2-en): создан `site-docs/l2-english-translation-log.md`
- chore(checks): `npx tsc --noEmit` -> ✅
- chore(checks): focused ESLint по затронутым файлам -> ✅ with existing `next/no-img-element` warnings only
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅
- chore(browser): `/hotels-service/en` проверен на desktop/mobile 390, без кириллицы, без horizontal overflow, internal links -> `200`

## 2026-05-16 — /drone-service/en single ticker parity
- fix(drone-en-ticker): `/drone-service/en` теперь использует `singleTickerMode`, как русская эталонная `/drone-service`
- fix(drone-en-ticker): EN ticker применяет общий exclude-list для `Promo Video`, чтобы не показывать промо-направление в строке
- preserve(scope): контент, секции, pricing и schema английской страницы не менялись
- chore(checks): `npx tsc --noEmit` -> ✅
- chore(checks): `npx eslint app/drone-service/page.en.tsx` -> ✅ with existing warnings only
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅
- chore(browser): `http://localhost:3200/drone-service/en` проверен в браузере, ticker стал одной строкой

## 2026-05-16 — L2 pricing CTA standardization
- copy(l2-pricing): pricing card CTA активных L2 приведены к эталону `/drone-service`: `Обсудить этот пакет →`
- scope(l2-pricing): обновлены `/real-estate-service`, `/hotels-service`, `/restaurants-service`, `/tourism-service`, `/clinics-service`, `/auto-service`, `/ai-visualization-service`, `/reels-service`, `/360-tours-service`
- preserve(l2-cta): hero/sticky/mobile CTA не менялись и остаются page-specific
- note(scope): `/drone-service`, `/promo-video-service` и `/business-service` не редактировались
- docs(l2): обновлены `site-docs/l2-final-consistency-report.md`, `site-docs/l2-seo-cro-audit.md`, `site-docs/l2-parity-implementation-log.md`
- chore(checks): `npx tsc --noEmit` -> ✅
- chore(checks): `npx eslint constants/l2DirectionConfigs.ts` -> ✅
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅
- chore(browser): DOM spot-check подтвердил новый CTA на `/auto-service`, `/hotels-service`, `/reels-service`

## 2026-05-16 — L2 related links enrichment: auto + 360 tours
- feat(auto-related): `/auto-service` related links пересобраны в 8 профильных service routes: drone, drone-auto, reels, reels-auto, 360 tours, 360 auto, AI service, AI auto
- fix(auto-related): убраны слабые переходы из related links `/auto-service` на `#contact` и Gazeta-направление
- feat(360-related): `/360-tours-service` расширен до 8 related links, добавлены `/360-tour-auto` и `/360-tour-business`
- cleanup(l2-config): в `constants/l2DirectionConfigs.ts` оставлен только реально используемый destructuring `droneService`
- docs(l2-final): `site-docs/l2-final-consistency-report.md` обновлён, `/auto-service` и `/360-tours-service` теперь `8/8 valid`
- docs(l2-log): `site-docs/l2-parity-implementation-log.md` обновлён, добавлена Phase 10 related links enrichment
- chore(checks): `npx tsc --noEmit` -> ✅
- chore(checks): `npx eslint constants/l2DirectionConfigs.ts` -> ✅
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅
- chore(browser): route check на `localhost:3200` подтвердил `200` для всех добавленных и затронутых related links

## 2026-05-16 — ticker hover preview stuck overlay fix
- fix(ticker-preview): `SmartHeader` теперь сбрасывает hover-preview при смене маршрута и при клике по ссылке в бегущей строке
- fix(ticker-preview): `MarqueeSection` получила закрытие cinematic preview по клику на затемнение и защиту от мгновенного повторного открытия под курсором
- fix(store): `useHeroStore` получил `dismissHoverPreview` с коротким suppression-window, чтобы overlay не залипал после клика/перехода
- chore(browser): проверен сценарий `http://localhost:3200/drone-service` -> click `AI Content` -> `/ai-visualization-service`, зависший `AI CONTENT` overlay отсутствует
- chore(browser): проверено ручное закрытие preview кликом по затемнению
- chore(checks): `npx tsc --noEmit` -> ✅
- chore(checks): `npx eslint store/useHeroStore.ts components/gazeta/SmartHeader.tsx components/gazeta/MarqueeSection.tsx` -> ✅
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅
- note(scope): контент и структура L2-страниц не менялись

## 2026-05-16 — /360-tours-service schema unification
- feat(360-schema): `app/360-tours-service/page.tsx` получил `Service.hasOfferCatalog` по 6 направлениям из видимого блока услуг
- preserve(360-schema): существующие 3 pricing `offers` сохранены в той же `Service` JSON-LD
- docs(l2): обновлены `site-docs/l2-seo-cro-audit.md`, `site-docs/l2-final-consistency-report.md` и `site-docs/l2-parity-implementation-log.md`
- docs(history): обновлены `CHANGELOG_ARCHIVE.md` и `CONTEXT_NEXT_CHAT.md`
- chore(checks): `npx tsc --noEmit` -> ✅
- chore(checks): `npx eslint app/360-tours-service/page.tsx` -> ✅
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅
- chore(schema): runtime check подтвердил `hasOfferCatalog = true`, catalog items `6`, pricing offers `3`
- note(scope): визуальная структура, `/drone-service` и `/promo-video-service` не менялись

## 2026-05-16 — /ai-visualization-service CTA polish
- copy(ai-cta): основной CTA `/ai-visualization-service` заменён с `Обсудить задачу` на `Обсудить AI-визуализацию`
- copy(ai-cta): CTA в hero cards и service cards AI-блока заменены на `Обсудить AI-формат`
- copy(ai-mid-cta): mid CTA button заменён на `Подобрать AI-формат`
- docs(l2-seo-cro): `site-docs/l2-seo-cro-audit.md` обновлён, `/ai-visualization-service` теперь имеет CTA/CRO статус `Усилен`
- docs(l2-log): `site-docs/l2-parity-implementation-log.md` обновлён, добавлена Phase 6 AI CTA polish
- chore(checks): `npx tsc --noEmit` -> ✅
- chore(checks): `npx eslint constants/l2DirectionConfigs.ts` -> ✅ with warnings only
- note(scope): структура страницы, schema и `/promo-video-service` не менялись

## 2026-05-16 — L2 consistency pass: related links, AI CTA, contact preselect
- docs(l2-final): создан `site-docs/l2-final-consistency-report.md` с матрицей соответствия 9 активных L2
- fix(contact-preselect): `DroneContactStitch` теперь резолвит `preselectedServices` по системному id и по точному видимому названию chip
- feat(contact-preselect): добавлены/уточнены category chips и preselect для restaurants, tourism, clinics, auto, AI visualization и 360 tours
- chore(related-links): проверены related links всех активных L2, missing routes `0`
- chore(visual): `/ai-visualization-service` проверен на mobile widths `360 / 375 / 390`; длинный CTA без horizontal overflow
- chore(browser): production check подтвердил активный preselected chip на всех 9 активных L2
- chore(checks): `npx tsc --noEmit` -> ✅
- chore(checks): `npx eslint components/drone/DroneContactStitch.tsx constants/l2DirectionConfigs.ts` -> ✅ with warnings only
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅
- note(scope): `/drone-service` и `/promo-video-service` не редактировались в этом проходе

## 2026-05-15 — L2 SEO/schema + CTA/CRO audit
- docs(l2-seo-cro): создан `site-docs/l2-seo-cro-audit.md` с матрицей SEO/schema и CTA/CRO по активным L2
- feat(drone-faq-schema): `/drone-service` получил `FAQPage` JSON-LD из видимого FAQ
- refactor(drone-faq): FAQ-данные вынесены в `components/drone/droneFaqData.ts`, чтобы page schema и `DroneFAQExpanded` использовали один источник
- feat(drone-related): related links `/drone-service` расширены на рабочие L2 — real estate, hotels, restaurants, tourism, clinics, auto
- feat(reels-schema): `/reels-service` Service schema получила `hasOfferCatalog` по services и pricing `offers`
- fix(l2-twitter): добавлены явные `twitter.title` / `twitter.description` для real estate, hotels, restaurants, tourism, clinics и AI visualization L2
- feat(l2-cta): `L2DirectionRenderer` теперь подставляет в sticky CTA и mobile bottom bar `heroPrimaryCtaLabel`, поэтому L2 получают page-specific labels вместо общего `Обсудить задачу`
- docs(l2-log): `site-docs/l2-parity-implementation-log.md` обновлён, Phase 4 SEO/CRO baseline и Phase 5 отмечены как completed
- chore(checks): `npx tsc --noEmit` -> ✅
- chore(checks): focused eslint по затронутым L2/SEO/CTA файлам -> ✅ with warnings only
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅
- chore(browser): Playwright production check на `127.0.0.1:3210` подтвердил schema types и page-specific CTA labels
- note(scope): `/promo-video-service` не редактировался

## 2026-05-15 — Codex L2 parity audit + общий слой L2 + пилот /auto-service
- docs(l2-audit): создан подробный аудит `site-docs/l2-drone-service-parity-audit.md`, где `/drone-service` зафиксирован как эталон структуры L2-страниц
- docs(l2-log): создан living log `site-docs/l2-parity-implementation-log.md` для поэтапного внедрения правок и фиксации статуса по каждой L2-странице
- note(scope): `/promo-video-service` явно исключён из текущего цикла правок; страница не используется как рабочая L2 и не должна получать parity layer до отдельного разрешения
- feat(l2-types): `components/l2-direction/types.ts` расширен optional-блоком `conditionsNote` и новым ключом секции `conditionsNote`
- feat(l2-sections): в `components/l2-direction/L2DirectionSections.tsx` добавлены универсальные L2-блоки `L2DirectionMobileServicesList` и `L2DirectionConditionsNote`
- feat(l2-contact): обычная L2 contact-форма получила `id="contact-form"`, чтобы mobile bottom bar мог корректно скрываться возле формы
- feat(l2-renderer): `components/l2-direction/L2DirectionRenderer.tsx` подключает mobile services list, sticky CTA, mobile bottom bar и `conditionsNote` только для разрешённых L2-страниц
- feat(l2-parity-optout): `promo-video-service` не включён в `L2_PARITY_LAYER_SCHEMA_KEYS`, поэтому общий parity layer не меняет `/promo-video-service`
- feat(auto-service): `/auto-service` переведён из короткого L2-хаба в более полную структуру по образцу `/drone-service`
- feat(auto-config): в `constants/l2DirectionConfigs.ts` для `autoService` добавлены hero lead paragraphs, 6 hero cards, расширенный `sectionOrder`, custom marquee, `midCta`, `whatIsTour`, `painSolutions`, `earnLose`, `deliverables`, `whyUs`, `pricingAddOns`, `conditionsNote`, расширенный FAQ и `useDroneContact: true`
- feat(auto-pricing): pricing `/auto-service` расширен с 3 до 4 пакетов — `Старт`, `Видео + Reels`, `Model showcase`, `Полная упаковка`
- feat(auto-schema): `app/auto-service/page.tsx` получил route-level metadata и JSON-LD `Service`, `FAQPage`, `BreadcrumbList`; generic renderer schema отключён через `includeBaseJsonLd={false}`
- feat(auto-related): related links `/auto-service` расширены до 8 направлений и ведут на существующие L2/L3 routes
- chore(checks): `npx tsc --noEmit` -> ✅
- chore(checks): focused eslint по изменённым L2/auto файлам -> ✅ with warnings only (`next/no-img-element` и старые unused constants)
- chore(local): `curl -I http://localhost:3200/auto-service` -> `200 OK`
- chore(visual): browser check `/auto-service` подтвердил отсутствие console warnings/errors и наличие расширенной секционной цепочки
- chore(regression): `/promo-video-service` проверен как исключение — страница не получила mobile services list / sticky CTA / mobile bottom bar
- note(lint): полный `npm run lint` всё ещё падает на unrelated/generated `.claude/worktrees/.next` и старые issues; не связано с L2 parity правками
- note(next): следующий этап — Phase 3: точечно пройти `/real-estate-service`, `/hotels-service`, `/restaurants-service`, `/tourism-service`, `/clinics-service`, `/ai-visualization-service`, `/reels-service`, `/360-tours-service` и добрать недостающие parity-блоки

## 2026-05-15 — Phase 3 L2 parity: сильные L2 выровнены под /drone-service
- feat(l2-phase3): в `constants/l2DirectionConfigs.ts` добавлены `conditionsNote` для `/real-estate-service`, `/hotels-service`, `/restaurants-service`, `/tourism-service`, `/clinics-service`, `/ai-visualization-service`, `/reels-service`, `/360-tours-service`
- feat(l2-trust): заполнены пустые `trustBadges` для hotels, tourism, clinics, real estate, AI visualization, Reels и 360 tours
- feat(l2-addons): добавлены `pricingAddOns` для hotels, restaurants, tourism и real estate
- feat(l2-order): существующие `pricingAddOns` включены в `sectionOrder` для clinics и AI visualization
- feat(l2-order): порядок секций `/reels-service` и `/360-tours-service` выровнен ближе к эталонной цепочке — content blocks → whyUs → pricing → add-ons → process → conditionsNote → FAQ
- docs(l2-log): `site-docs/l2-parity-implementation-log.md` обновлён, Phase 3 переведена в `completed`
- chore(checks): `npx tsc --noEmit` -> ✅
- chore(checks): focused eslint по L2 config/renderer/sections/types -> ✅ with warnings only
- chore(local): `http://localhost:3200` поднят через `npm run dev`
- chore(routes): HEAD checks вернули `200` для всех 8 Phase 3 L2 и `/promo-video-service`
- chore(browser): Playwright desktop DOM sweep подтвердил наличие нового `conditionsNote` на всех 8 L2, console errors `0`
- chore(browser): Playwright mobile DOM sweep на `390x844` подтвердил наличие нового `conditionsNote` на всех 8 L2, console errors `0`
- note(scope): `/promo-video-service` не редактировался и остаётся исключением
- note(next): следующий этап — Phase 4: улучшение самого эталона `/drone-service` (FAQ schema, related links, возможное расширение FAQ)

## 2026-05-15 — L2 visual polish: mobile hero density, CTA visibility, Reels pricing note
- fix(l2-mobile-hero): в `components/l2-direction/L2DirectionSections.tsx` карточный L2 hero на mobile показывает только первый `heroLeadParagraph`; дополнительные lead-параграфы возвращаются с `md` и выше
- fix(l2-mobile-cta): правка уменьшает плотность длинных mobile hero и предотвращает ситуацию, когда CTA почти уходит под fixed mobile bottom bar на `360px`
- copy(reels-pricing-note): в `constants/l2DirectionConfigs.ts` блок `/reels-service` `pricingAddOns` переименован с `Что бизнес выигрывает` на `Что влияет на формат и стоимость Reels`
- copy(reels-pricing-note): пункты Reels add-ons переписаны под факторы стоимости и формата: количество роликов, локации, участники, субтитры, публикация, дополнительные форматы
- chore(checks): `npx tsc --noEmit` -> ✅
- chore(checks): focused eslint по L2 config/sections/renderer/types -> ✅ with warnings only
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅
- chore(visual): production visual check на `PORT=3210` с `NEXT_PUBLIC_DEBUG_MODE=false`, без debug overlay
- chore(visual): mobile `360px` просмотрены hero-экраны активных L2: real estate, hotels, restaurants, tourism, clinics, auto, AI, Reels, 360 tours
- chore(visual): mobile `375px` и `390px` smoke-check на чувствительных длинных hero; console errors `0`
- note(scope): `/promo-video-service` не редактировался

## 2026-05-06 — Gazeta + L2 pages: all-services CTA, unified ticker, hero spacing, typewriter headings
- feat(gazeta-niches): в `components/gazeta/NichesStack.tsx` кнопка `Все услуги ...` распространена с эталонной секции `02 Аэросъёмка` на все секции `05-12`, если для ниши есть route второго уровня
- feat(gazeta-it): секция `12 IT` больше не исключается из `buildAllServicesCard`, поэтому может вести на `/gazeta/it`
- feat(ticker-shared): в `constants/gazetaRoutes.ts` вынесен общий `gazetaDroneServiceTickerExcludeTexts` для исключения `Промо видео` / `Promo Video`
- feat(drone-service-ticker): `/drone-service` подключил общий список ticker exclusions и сохраняет single ticker как эталон для L2
- feat(l2-ticker): `components/l2-direction/L2DirectionRenderer.tsx` включает drone-service ticker pattern для `/ai-visualization-service`, `/real-estate-service`, `/hotels-service`, `/restaurants-service`, `/auto-service`, `/tourism-service`, `/clinics-service`
- feat(gazeta-it-ticker): `app/gazeta/[slug]/page.tsx` применяет такой же single ticker для `/gazeta/it`
- fix(l2-hero-overlap): `components/l2-direction/L2DirectionSections.tsx` получил обновлённые top paddings/min-heights для карточного hero, чтобы H1 не конфликтовал со sticky ticker/header
- fix(l2-hero-layout): карточный hero выровнен от верхней зоны, двухколоночная раскладка включается только на `xl`, а длинные desktop H1 получили более спокойный размер
- fix(ai-hero-title): `constants/l2DirectionConfigs.ts` разбивает AI hero title через `heroDisplayTitle` / `heroDesktopDisplayTitle`, чтобы заголовок не вытягивался и не перекрывал ticker
- feat(l2-typewriter): в `L2DirectionHero` добавлена печатающая анимация H1 по образцу `/drone-service`, включая pause на переносах строк и gold cursor на последней набираемой строке
- chore(build): `npm run build` после code changes -> ✅
- chore(visual): browser checks подтвердили одинаковый ticker на `/drone-service`, `/ai-visualization-service`, `/real-estate-service`, `/hotels-service`, `/restaurants-service`, `/auto-service`, `/tourism-service`, `/clinics-service`, `/gazeta/it`
- chore(visual): screenshots L2-страниц подтвердили, что hero heading больше не перекрывается бегущей строкой
- note(runtime): если `localhost:3200` запущен через `next start`, после typewriter-правки нужен restart production server, иначе браузер может показывать старую сборку
- note(scope): worktree до задачи уже был dirty; unrelated изменения не откатывались

## 2026-05-05 — /clinics-service: L2 industry hub для клиник через общий L2 renderer
- feat(clinics-service): обновлён `app/clinics-service/page.tsx` — metadata приведены к финальному RU_GE-брифу (`title`, `description`, `canonical`, `openGraph`, `twitter`)
- feat(clinics-service): добавлены route-level JSON-LD `Service`, `FAQPage`, `BreadcrumbList`; `FAQPage` собирается только из видимого FAQ на странице
- feat(clinics-service): generic JSON-LD из `L2DirectionRenderer` отключён через `includeBaseJsonLd={false}`, чтобы не дублировать schema
- feat(clinics-config): блок `clinicsService` в `constants/l2DirectionConfigs.ts` переписан под L2 industry hub intent для клиник, стоматологий, медицинских центров, beauty, wellness, косметологии и частных специалистов
- feat(clinics-order): зафиксирован порядок секций после hero — `marquee -> services -> socialProof -> midCta -> whatIsTour -> painSolutions -> earnLose -> deliverables -> whyUs -> pricing -> pricingAddOns -> process -> faq -> relatedLinks -> contact`
- feat(clinics-hero): H1 `Контент для клиник и медицинских центров в Тбилиси`; добавлены 6 rotating hero cards — видео клиники, Reels для врача, 360° тур клиники, фото пространства, контент для услуг, AI-описания и FAQ
- feat(clinics-ticker): добавлен custom ticker для medical hub: клиники, стоматологии, медицинские центры, beauty, wellness, косметология, Reels, 360° туры, фото кабинетов, видео врача, Google Maps, сайт клиники, Instagram, TikTok, FAQ, AI-описания, RU, EN, KA, Тбилиси, Грузия
- feat(clinics-services): services grid переписан на 8 форматов — видео клиники, Reels для врача и клиники, 360° тур клиники, фото пространства и команды, контент для услуг и процедур, AI-описания и FAQ, контент для Google Maps, Monthly Clinic Content Pack
- feat(clinics-stats): `Клиники в цифрах` собран через `StatsEvidenceStrip` в dark/gold паттерне `DroneStatsStrip`; stats не добавлены в schema
- feat(clinics-safe-evidence): verified sourceUrl для clinics stats не найден; использован safe fallback без ссылок (`До визита`, `1 ссылка`, `RU / EN / KA`, `4 канала`) с visible disclaimer
- feat(clinics-copy): добавлены mid CTA, блок `Не просто съёмка кабинетов, а понятная упаковка первого визита`, 6 painSolutions, `earnLose`, compact deliverables, why-us cards
- feat(clinics-pricing): pricing переведён на cautious packages без жёстких цен — `Clinic Starter Pack`, `Doctor & Reels Pack`, `Clinic Space Pack`, `Monthly Clinic Content Pack`, все `по задаче`
- feat(clinics-pricing-note): добавлен `pricingAddOns` с факторами цены: кабинеты, врачи, услуги, форматы, языки, локации, 360° тур и объём подготовки
- feat(clinics-process): process обновлён на 5 шагов — бриф, выбор формата, подготовка клиники, съёмка / производство, упаковка и передача
- feat(clinics-faq): добавлен один основной FAQ на 14 вопросов; Short Q&A не добавлялся
- feat(clinics-contact): contact переведён на `DroneContactStitch` через `useDroneContact: true`, heading `Нужен контент для клиники?`, `preselectedServices: ['clinics']`
- feat(clinics-related): related links валидированы по реальным routes: `/drone-service`, `/360-tours-service`, `/reels-service`, `/ai-visualization-service`, `/hotels-service`, `/restaurants-service`, `/tourism-service`, `/real-estate-service`, `/360-tour-clinics`
- chore(route-safety): old clinic L3 links `/promo-video/promo-clinic` и `/reels-promo/reels-clinic` не используются в `/clinics-service`
- chore(copy-constraints): rendered `/clinics-service` без `Батуми`, `breusmedia.com`, fake `sourceUrl`, жёстких цен, сроков, медицинских обещаний и гарантий записей / заявок / результата для конкретной клиники
- chore(checks): `npx tsc --noEmit` -> ✅
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅
- chore(visual): `/clinics-service` проверен через Playwright на desktop и mobile widths `360 / 375 / 390`; временные screenshots после проверки удалены
- chore(schema-check): runtime check подтвердил `h1 = 1`, JSON-LD types `Organization / Service / FAQPage / BreadcrumbList`, `FAQPage = 14`, `Service.provider = https://breus.media/#organization`, ключевые anchors и related routes присутствуют
- note(scope): перед задачей worktree уже был dirty; в этом проходе целевые code edits были только в `app/clinics-service/page.tsx` и clinics-блоке `constants/l2DirectionConfigs.ts`
- note(source): использован `/Users/lika/Downloads/_clinics-service.md` как source export, но финальный пользовательский бриф имел приоритет по metadata, copy, routes, pricing и порядку секций

## 2026-05-05 — /hotels-service: L2 industry hub для отелей через общий L2 renderer
- feat(hotels-service): обновлён `app/hotels-service/page.tsx` — metadata приведены к финальному RU_GE-брифу (`title`, `description`, `canonical`, `openGraph`, `twitter`)
- feat(hotels-service): добавлены route-level JSON-LD `Service`, `FAQPage`, `BreadcrumbList`; `FAQPage` собирается только из видимого FAQ на странице
- feat(hotels-service): generic JSON-LD из `L2DirectionRenderer` отключён через `includeBaseJsonLd={false}`, чтобы не дублировать schema
- feat(hotels-config): блок `hotelsService` в `constants/l2DirectionConfigs.ts` переписан под L2 industry hub intent для отелей, апартаментов, курортных объектов, глэмпингов, гостевых домов и hospitality-бизнеса
- feat(hotels-order): зафиксирован порядок секций после hero — `marquee -> services -> socialProof -> midCta -> whatIsTour -> painSolutions -> earnLose -> deliverables -> whyUs -> pricing -> process -> faq -> relatedLinks -> contact`
- feat(hotels-hero): H1 `Контент для отелей в Тбилиси и Грузии`; добавлены 6 rotating hero cards — видеотур, аэросъёмка, 360° тур, Reels, AI-описания, сезонный контент
- feat(hotels-ticker): добавлен custom ticker для hospitality hub: отели, апартаменты, гостевые дома, видеотуры, аэросъёмка, 360° туры, Reels, AI-описания, Booking, Airbnb, сайт отеля, завтраки, номера, виды, территория, Тбилиси, Грузия
- feat(hotels-services): services grid переписан на 8 форматов — видеотур, аэросъёмка территории, 360° тур, Reels и Shorts, фото/listing pack, AI-описания и локализация, сезонный content pack, контент для ресторана при отеле
- feat(hotels-stats): `Отели в цифрах` собран через `StatsEvidenceStrip` в dark/gold паттерне `DroneStatsStrip`; stats не добавлены в schema
- feat(hotels-stats-sources): использованы source-backed contextual stats из TripAdvisor, Wyzowl Video Marketing Statistics 2026, Expedia Group Traveler Value Index 2025, CSA Research / Can't Read, Won't Buy
- feat(hotels-copy): добавлены mid CTA, блок `Не просто съёмка номеров, а упаковка гостевого опыта`, 6 painSolutions, `earnLose`, compact deliverables, why-us cards
- feat(hotels-pricing): pricing переведён на cautious packages без жёстких цен — `Hotel Listing Pack`, `Hotel Video Pack`, `Hotel 360 & Drone Pack`, `Hospitality Content Pack`, все `по задаче`
- feat(hotels-process): process обновлён на 5 шагов — бриф, выбор формата, подготовка объекта, съёмка / производство, упаковка и передача
- feat(hotels-faq): добавлен один основной FAQ на 14 вопросов; Short Q&A не добавлялся
- feat(hotels-contact): contact переведён на `DroneContactStitch` через `useDroneContact: true`, heading `Нужен контент для отеля?`, `preselectedServices: ['hotels']`
- feat(hotels-related): related links валидированы по реальным routes: `/drone-service`, `/360-tours-service`, `/reels-service`, `/ai-visualization-service`, `/restaurants-service`, `/tourism-service`, `/real-estate-service`, `/drone-hotels-tourism`, `/360-tour-hotels`
- chore(copy-constraints): в rendered `/hotels-service` нет `breusmedia.com`, гарантий бронирований, роста заявок, продаж, цены или скорости бронирования; город Батуми не используется в активной странице
- chore(checks): `npx tsc --noEmit` -> ✅
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅
- chore(visual): `/hotels-service` проверен через Playwright на desktop и mobile widths `360 / 375 / 390`; screenshots сохранены в `output/playwright/hotels-service/`
- chore(schema-check): runtime check подтвердил `h1 = 1`, JSON-LD types `Organization / Service / FAQPage / BreadcrumbList`, ключевые секции присутствуют, forbidden rendered phrases отсутствуют
- note(scope): перед задачей worktree уже был dirty; в этом проходе целевые code edits были только в `app/hotels-service/page.tsx` и hotels-блоке `constants/l2DirectionConfigs.ts`
- note(sources): `hotels-service.html` локально не найден; использован `/Users/lika/Downloads/hotels-service.md` вместе с пользовательским брифом

## 2026-05-05 — /real-estate-service: L2 industry hub для недвижимости через общий L2 renderer
- feat(real-estate-service): обновлён `app/real-estate-service/page.tsx` — страница переведена на `L2DirectionRenderer`, metadata приведены к финальному RU_GE-брифу
- feat(real-estate-service): добавлены route-level JSON-LD `Service`, `FAQPage`, `BreadcrumbList`; generic JSON-LD отключён через `includeBaseJsonLd={false}`
- feat(real-estate-config): добавлен `realEstateService` config в `constants/l2DirectionConfigs.ts` как industry hub для недвижимости, а не single-service page
- feat(real-estate-order): зафиксирован порядок секций — `marquee -> services -> socialProof -> midCta -> whatIsTour -> painSolutions -> earnLose -> deliverables -> whyUs -> pricing -> process -> faq -> relatedLinks -> contact`
- feat(real-estate-hero): H1 `Визуальный контент для недвижимости в Тбилиси и Грузии`; добавлены hero cards для аэросъёмки, 360° тура, Reels, AI staging, промо ЖК и мониторинга стройки
- feat(real-estate-ticker): добавлен custom ticker с real-estate форматами, агрегаторами `MyHome.ge` / `SS.ge`, инвесторами, арендой, пресейлом, Тбилиси и Грузией
- feat(real-estate-services): services grid собран на 8 форматов — аэросъёмка, 360° тур, Reels, AI staging, Listing Pack, промо ЖК, видеотур, мониторинг стройки
- feat(real-estate-routes): использованы только существующие routes; monitoring ведёт на `/drone-construction-monitoring`, потому что `/drone-services/drone-construction-monitoring` отсутствует
- feat(real-estate-stats): `Недвижимость в цифрах` собрана в dark/gold паттерне `DroneStatsStrip`; stats не добавлены в schema
- feat(real-estate-stats-sources): stats используют источники NAR REALTOR Technology Survey 2025, NAR Drones and Real Estate, NAR 2025 Profile of Home Staging, CSA Research / Can't Read, Won't Buy
- feat(real-estate-copy): добавлены mid CTA, блок про визуальную упаковку объекта под канал/аудиторию, 8 painSolutions, `earnLose`, compact deliverables, why-us cards
- feat(real-estate-pricing): pricing переведён на 4 cautious packages с `price: 'по задаче'` — `Listing Pack`, `Remote Buyer Pack`, `Developer Pack`, `Monitoring Pack`; draft GEL ranges не опубликованы
- feat(l2-pricing): `L2DirectionPricing` расширен условно — только `plans.length >= 4` получает `xl:grid-cols-4`; страницы с 3 пакетами сохраняют прежний grid
- feat(l2-hero): добавлены optional `heroDesktopDisplayTitle` и `heroLongHubLayout`; флаг включён только для `realEstateService`, чтобы исправить mobile overflow / desktop ticker overlap без изменения соседних L2
- feat(real-estate-faq): добавлен один основной FAQ на 14 вопросов; `FAQPage` schema строится только из этого FAQ
- feat(real-estate-contact): contact переведён на `DroneContactStitch` через `useDroneContact: true`, heading `Нужна упаковка объекта недвижимости?`, `preselectedServices: ['real-estate']`
- feat(real-estate-related): related links оставлены только на существующие L2 routes: `/drone-service`, `/360-tours-service`, `/reels-service`, `/ai-visualization-service`, `/hotels-service`, `/restaurants-service`, `/tourism-service`
- chore(copy-constraints): real-estate copy без Батуми, `breusmedia.com`, гарантий продажи / роста / скорости сделки и обещаний топа MyHome.ge / SS.ge
- chore(checks): `npx tsc --noEmit` -> ✅
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅
- chore(visual): `/real-estate-service` проверен через local production screenshots на desktop и mobile widths `360 / 375 / 390`; найден и исправлен hero overflow
- chore(regression): после изоляции shared layout-фикса сделан контрольный screenshot `/reels-service`; shared hero changes gated через `heroLongHubLayout`
- note(scope): worktree до задачи уже был dirty; protected page files `/drone-service`, `/360-tours-service`, `/reels-service`, `/ai-visualization-service` не редактировались в рамках real-estate задачи

## 2026-05-05 — /tourism-service: L2 industry hub для туризма через общий L2 renderer
- feat(tourism-service): обновлён `app/tourism-service/page.tsx` — metadata приведены к финальному RU_GE-брифу (`title`, `description`, `canonical`, `openGraph`, `twitter`)
- feat(tourism-service): добавлены route-level JSON-LD `Service`, `FAQPage`, `BreadcrumbList`; `FAQPage` собирается только из видимого FAQ на странице
- feat(tourism-service): generic JSON-LD из `L2DirectionRenderer` отключён через `includeBaseJsonLd={false}`, чтобы не дублировать schema
- feat(tourism-config): блок `tourismService` в `constants/l2DirectionConfigs.ts` переписан под L2 industry hub intent для туров, маршрутов, экскурсий, локаций, глэмпингов, туристических баз, активностей и travel-проектов в Грузии
- feat(tourism-order): зафиксирован порядок секций после hero — `marquee -> services -> socialProof -> midCta -> whatIsTour -> painSolutions -> earnLose -> deliverables -> whyUs -> pricing -> process -> faq -> relatedLinks -> contact`
- feat(tourism-hero): H1 `Контент для туризма и маршрутов в Грузии`; добавлены 6 rotating hero cards — видео тура/маршрута, аэросъёмка локации, Reels, контент для глэмпинга, AI-упаковка, 360° туры локаций
- feat(tourism-ticker): добавлен custom ticker для tourism hub: туризм, маршруты, экскурсии, локации, глэмпинги, туры, аэросъёмка, Reels, 360° туры, AI-упаковка, Viator, GetYourGuide, Instagram, сайт, гиды, горы, винные туры, активный отдых, Грузия
- feat(tourism-services): services grid переписан на 8 форматов — видео тура/маршрута, аэросъёмка локации, Reels и Shorts, контент для глэмпинга/базы, промо для экскурсии, AI-упаковка туристических предложений, 360° туры для локаций, season content pack
- feat(tourism-stats): `Туризм в цифрах` собран через `StatsEvidenceStrip` в dark/gold паттерне `DroneStatsStrip`; stats не добавлены в schema
- feat(tourism-safe-evidence): source-backed stats из source file не перенесены как числовые факты; использован safe non-linked evidence из брифа (`До брони`, `1 маршрут`, `RU / EN / KA`, `4 канала`) без `sourceUrl`
- feat(tourism-copy): добавлены mid CTA, блок `Не просто съёмка красивых видов, а упаковка маршрута`, 6 painSolutions, `earnLose`, compact deliverables, why-us cards
- feat(tourism-pricing): pricing переведён на cautious packages без жёстких цен — `Tour Promo Pack`, `Route Content Pack`, `Location & Drone Pack`, `Season Content Pack`, все `по задаче`
- feat(tourism-process): process обновлён на 5 шагов — бриф, выбор формата, план маршрута, съёмка / производство, упаковка и передача
- feat(tourism-faq): добавлен один основной FAQ на 14 вопросов; Short Q&A не добавлялся
- feat(tourism-contact): contact переведён на `DroneContactStitch` через `useDroneContact: true`, heading `Нужен контент для туристического проекта?`, `preselectedServices: ['tourism']`
- feat(tourism-related): related links валидированы по реальным routes: `/drone-service`, `/360-tours-service`, `/reels-service`, `/ai-visualization-service`, `/hotels-service`, `/restaurants-service`, `/real-estate-service`, `/drone-hotels-tourism`
- chore(route-safety): old tourism L3 links `/reels-promo/reels-tourism`, `/360-tour-tourism`, `/ai-content/tourism-ai-packaging`, `/promo-video/promo-tourism-route` не используются в `/tourism-service`
- chore(copy-constraints): в tourism config нет `Батуми`, `breusmedia.com`, fake `sourceUrl`, жёстких цен, сроков, гарантий бронирований, заявок или продаж для конкретного маршрута
- chore(checks): `npx tsc --noEmit` -> ✅
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅
- chore(local-prod): `PORT=3011 npm run start` -> ✅; related/service routes вернули `200`
- chore(visual): `/tourism-service` проверен через Playwright на desktop и mobile widths `360 / 375 / 390`; screenshots сохранены в `output/playwright/tourism-service-*-full.png`
- note(scope): перед задачей worktree уже был dirty, включая protected pages; в этом проходе целевые code edits были только в `app/tourism-service/page.tsx` и tourism-блоке `constants/l2DirectionConfigs.ts`

## 2026-05-05 — /restaurants-service: L2 industry hub для ресторанов через общий L2 renderer
- feat(restaurants-service): обновлён `app/restaurants-service/page.tsx` — metadata приведены к финальному RU_GE-брифу (`title`, `description`, `canonical`, `openGraph`, `twitter`)
- feat(restaurants-service): добавлены route-level JSON-LD `Service`, `FAQPage`, `BreadcrumbList`; `FAQPage` собирается только из видимого FAQ на странице
- feat(restaurants-service): generic JSON-LD из `L2DirectionRenderer` отключён через `includeBaseJsonLd={false}`, чтобы не дублировать schema
- feat(restaurants-config): блок `restaurantsService` в `constants/l2DirectionConfigs.ts` переписан под L2 industry hub intent для ресторанов, кафе, баров, гастропроектов, delivery и ресторанов при отелях
- feat(restaurants-order): зафиксирован порядок секций после hero — `marquee -> services -> socialProof -> midCta -> whatIsTour -> painSolutions -> earnLose -> deliverables -> whyUs -> pricing -> process -> faq -> relatedLinks -> contact`
- feat(restaurants-hero): H1 `Контент для ресторанов и кафе в Тбилиси`; добавлены 6 rotating hero cards — блюда/меню, Reels, интерьер, 360° тур, аэросъёмка, AI-карточки/delivery
- feat(restaurants-ticker): добавлен custom ticker для restaurant hub: рестораны, кафе, бары, гастропроекты, съёмка блюд, меню, Reels, 360° туры, аэросъёмка, AI-карточки, Wolt, delivery, Google Maps, Instagram, терраса, завтраки, ужины, Тбилиси, Грузия
- feat(restaurants-services): services grid переписан на 8 форматов — съёмка блюд/меню, Reels и Shorts, интерьер, 360° тур, аэросъёмка, AI-карточки меню и delivery, Google Maps content, monthly content pack
- feat(restaurants-stats): `Рестораны в цифрах` собран через `StatsEvidenceStrip` в dark/gold паттерне `DroneStatsStrip`; stats не добавлены в schema
- feat(restaurants-stats-sources): использованы source-backed contextual stats из restaurant source registry: DoorDash menu photography, TouchBistro 2024 Diner Trends, CSA Research / Can't Read, Won't Buy, Wyzowl Video Marketing Statistics 2026
- feat(restaurants-copy): добавлены mid CTA, блок `Не просто съёмка еды, а визуальная упаковка ресторана`, 6 painSolutions, `earnLose`, compact deliverables, why-us cards
- feat(restaurants-pricing): pricing переведён на cautious packages без жёстких цен — `Menu Pack`, `Reels & Social Pack`, `Restaurant Space Pack`, `Monthly Content Pack`, все `по задаче`
- feat(restaurants-process): process обновлён на 5 шагов — бриф, выбор формата, подготовка съёмки, съёмка / производство, упаковка и передача
- feat(restaurants-faq): добавлен один основной FAQ на 14 вопросов; Short Q&A не добавлялся
- feat(restaurants-contact): contact переведён на `DroneContactStitch` через `useDroneContact: true`, heading `Нужен контент для ресторана?`, `preselectedServices: ['restaurants']`
- feat(restaurants-related): related links валидированы по реальным routes: `/drone-service`, `/360-tours-service`, `/reels-service`, `/ai-visualization-service`, `/hotels-service`, `/tourism-service`, `/real-estate-service`, `/360-tour-restaurants`, `/drone-services/drone-restaurants`
- chore(route-safety): несуществующий route `/drone-restaurants` не используется; для restaurant drone L3 используется существующий `/drone-services/drone-restaurants`
- chore(copy-constraints): в rendered `/restaurants-service` нет `Батуми`, `breusmedia.com`, `увеличивает заказы`, `средний чек`; нет гарантий бронирований, заявок или продаж для конкретного ресторана
- chore(checks): `npx tsc --noEmit` -> ✅
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅
- chore(local-prod): `NEXT_PUBLIC_DEBUG_MODE=false PORT=3222 npm run start` -> ✅; все related routes вернули `200`
- chore(visual): `/restaurants-service` проверен через Playwright на desktop и mobile widths `360 / 375 / 390`; screenshots сохранены в `output/playwright/restaurants-service-*-full.png`
- chore(schema-check): runtime check подтвердил `h1 = 1`, JSON-LD types `Organization / Service / FAQPage / BreadcrumbList`, FAQ schema questions `14`, Service schema без stats/evidence, exact `/drone-restaurants` href отсутствует
- note(scope): перед задачей worktree уже был dirty, включая protected pages; в этом проходе целевые code edits были только в `app/restaurants-service/page.tsx` и `constants/l2DirectionConfigs.ts`

## 2026-05-04 — /ai-visualization-service: L2-хаб AI-визуализации через общий L2 renderer
- feat(ai-visualization-service): обновлён `app/ai-visualization-service/page.tsx` — metadata приведены к финальному RU_GE-брифу (`title`, `description`, `canonical`, `openGraph`, `twitter`)
- feat(ai-visualization-service): добавлены route-level JSON-LD `Service`, `FAQPage`, `BreadcrumbList`; `FAQPage` собирается только из видимого FAQ на странице
- feat(ai-visualization-service): generic JSON-LD из `L2DirectionRenderer` отключён через `includeBaseJsonLd={false}`, чтобы не дублировать schema
- feat(ai-config): блок `aiVisualizationService` в `constants/l2DirectionConfigs.ts` переписан под L2 service hub intent — hero, rotating cards, custom ticker, services grid, stats/evidence, mid CTA, whatIsTour, painSolutions, earnLose, deliverables, whyUs, pricing, process, FAQ, related, contact
- feat(ai-order): зафиксирован порядок секций после hero — `marquee -> services -> socialProof -> midCta -> whatIsTour -> painSolutions -> earnLose -> deliverables -> whyUs -> pricing -> process -> faq -> relatedLinks -> contact`
- feat(l2/types): `components/l2-direction/types.ts` расширен optional-полями `marquee`, `marqueeItems`, `earnLose`, `whyUs.subtitle`, `painSolutions.subtitle`
- feat(l2/renderer): `components/l2-direction/L2DirectionRenderer.tsx` научился условно рендерить `marquee` и `earnLose` без изменения страниц, где этих config-блоков нет
- feat(l2/sections): `components/l2-direction/L2DirectionSections.tsx` получил `L2DirectionMarquee`, `L2DirectionEarnLose`, subtitle в `painSolutions` / `whyUs`, и расширенный mapping stats label + description
- feat(marquee): `components/gazeta/MarqueeSection.tsx` получил optional `items`; default ticker сохранён для существующих вызовов, AI L2 передаёт свой ticker
- feat(stats): `components/shared/StatsEvidenceStrip.tsx` поддерживает отдельные `label` и `description`, сохраняя dark/gold evidence-strip паттерн `DroneStatsStrip`
- feat(ai-stats): `/ai-visualization-service` использует только source-backed claims: `49%` и `83%` из NAR 2025, `76%` и `40%` из CSA Research / Can't Read, Won't Buy; stats не добавлены в schema
- feat(ai-pricing): pricing зафиксирован как ориентиры `AI Старт от 300 ₾`, `AI Стандарт от 600 ₾`, `AI Кампейн от 1500 ₾`, `AI Localization & Copy по задаче`; фиксированные сроки не указаны
- feat(ai-faq): добавлен один основной FAQ на 14 вопросов; Short Q&A не добавлялся
- feat(ai-contact): contact переведён на `DroneContactStitch` через `useDroneContact: true`, heading `Нужна AI-визуализация для бизнеса?`, `preselectedServices: ['ai-content']`
- feat(ai-related): related links валидированы по реальным routes и оставлены только на существующие страницы: `/drone-service`, `/360-tours-service`, `/reels-service`, `/real-estate-service`, `/hotels-service`, `/restaurants-service`, `/tourism-service`
- chore(copy-constraints): в новой AI-page copy нет `Батуми`, `breusmedia.com`, конкретных нейросетей/стека, prompt-терминов, гарантий роста, неподтверждённых процентов и фиксированных сроков
- chore(codex): `CODEX.md` учтён после реализации; локальная финальная проверка переключена с `next dev` на production build/start
- chore(checks): `npx tsc --noEmit` -> ✅
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅
- chore(local-prod): `NEXT_PUBLIC_DEBUG_MODE=false PORT=3200 npm run start` -> ✅; `http://localhost:3200/ai-visualization-service` -> `200 OK`
- chore(visual): `/ai-visualization-service` проверен через Playwright на desktop и mobile widths `360 / 375 / 390`
- chore(schema-check): runtime check подтвердил `h1 = 1`, JSON-LD types `Organization / Service / FAQPage / BreadcrumbList`, FAQ schema questions `14`, stats source links present, forbidden body text matches `0`
- note(scope): `/drone-service`, `/360-tours-service`, `/reels-service` не редактировались в этом проходе; изменения shared L2-инфраструктуры сделаны optional и условными

## 2026-05-03 — /360-tours-service: унификация блока `360° туры в цифрах` с `DroneStatsStrip`
- feat(shared-stats): создан `components/shared/StatsEvidenceStrip.tsx` как единый dark/gold evidence-strip для L2 stats-блоков
- refactor(drone-stats): `components/drone/DroneStatsStrip.tsx` переведён на shared-компонент без изменения утверждённого визуального паттерна `/drone-service`
- feat(l2/social-proof): `components/l2-direction/L2DirectionSections.tsx` обновлён так, чтобы `statsCards` в `L2DirectionSocialProof` рендерились как evidence-strip, а не как обычные карточки
- feat(360-config): `constants/l2DirectionConfigs.ts` обновлён для `/360-tours-service` safe-values-блоком `До визита / 1 ссылка / На сайте / С телефона`
- feat(source-handling): shared-strip поддерживает `sourceUrl` как ссылку и `sourceLabel` как текстовый fallback
- chore(checks): `./node_modules/.bin/tsc --noEmit` -> ✅
- chore(build): `npm run build` -> ✅
- chore(visual): `/360-tours-service` проверен на desktop `1440` и mobile widths `360 / 375 / 390`
- note(scope): `/drone-service` специально не редизайнился; изменён только способ переиспользования его stats-паттерна для L2 `360`

## 2026-04-30 — /360-tours-service: L2-страница 360° туров через общий L2 renderer
- feat(360-tours-service): обновлён `app/360-tours-service/page.tsx` — metadata приведены к финальному RU-брифу (`title`, `description`, `canonical`, `openGraph`, `twitter`)
- feat(360-tours-service): добавлены route-level JSON-LD блоки `Service`, `FAQPage`, `BreadcrumbList`; `FAQPage` собирается только из видимого основного FAQ
- feat(360-tours-service): для страницы отключён generic JSON-LD из `L2DirectionRenderer` через `includeBaseJsonLd={false}`, чтобы не дублировать `Service` и `BreadcrumbList`
- feat(l2/types): `components/l2-direction/types.ts` расширен optional-полями для новых универсальных блоков — `whatIsTour`, `signalStrip`, `painSolutions`, `midCta`, `deliverables`, `pricingAddOns`, `whyUs`, `shortQa`, hero CTA/lead fields, `servicesSubtitle`, `processHeading`, pricing metadata
- feat(l2/renderer): `components/l2-direction/L2DirectionRenderer.tsx` переведён на условный рендер новых секций; старое поведение сохранено для страниц без новых config-блоков
- feat(l2/sections): `components/l2-direction/L2DirectionSections.tsx` расширен универсальными optional-секциями без page-specific компонентов
- feat(l2/hero): Hero теперь поддерживает optional lead paragraphs и custom CTA labels/hrefs, при этом старые страницы продолжают работать без новых пропсов
- feat(l2/services): services-секция поддерживает optional subtitle; сохранены существующие `soft/aggressive` layout modes
- feat(l2/pricing): pricing-секция поддерживает optional `subtitle`, `audience`, `buttonHref`, `popular`; process-секция поддерживает optional heading и `id="process"`
- feat(360-config): блок `tours360Service` в `constants/l2DirectionConfigs.ts` полностью переписан под финальный L2-бриф
- feat(360-config): контент страницы теперь включает hero, `Что такое 360° тур`, signal strip, 6 niche cards, 6 pain/solution cards, mid CTA, deliverables, pricing `от 200 / 450 / 900 ₾`, pricing add-ons, process, why-us, short Q&A, FAQ, related links, contact
- feat(related-links): related links валидированы по реальным routes и оставлены только на существующие страницы: `/360-tour-real-estate`, `/360-tour-hotels`, `/360-tour-restaurants`, `/360-tour-clinics`, `/drone-service`, `/reels-service`
- chore(constraints): в новой странице соблюдены ограничения по copy — без `Батуми`, `breusmedia.com`, `Matterport`, `Kuula`, `Pano2VR`, `CloudPano`, `Street View`, `Google Maps panorama`, процентов и фиксированных сроков
- fix(tsconfig): `tsconfig.json` исключает `output/` из compilation, чтобы generated Playwright spec не ломал `tsc --noEmit`
- chore(checks): `./node_modules/.bin/tsc --noEmit` -> ✅
- chore(build): `npm run build` -> ✅
- chore(visual): production-build проверка `/360-tours-service` выполнена на desktop и mobile widths `390 / 375 / 360`; console errors -> `0`; observed warnings -> preload-only
- note(risk-surface): shared-изменения потенциально затрагивают L2-маршруты `/reels-service`, `/promo-video-service`, `/ai-visualization-service`, `/real-estate-service`, `/hotels-service`, `/restaurants-service`, `/tourism-service`, `/clinics-service`, `/auto-service`, `/business-service`

## 2026-04-21 — /gazeta: iterative IAB fixes (hero stack, ordering, image overrides)
- feat(gazeta/hero): первый экран `/gazeta` приведён к варианту 5 (единый текстовый стек, отдельная geo-строка, сохранён единый акцент на AI).
- style(gazeta/hero): geo-label `В ТБИЛИСИ` переведён в компактный прямоугольный secondary accent с тонкой жёлтой рамкой/текстом (без тёмной pill-подложки).
- style(gazeta/hero): выполнены микро-коррекции масштаба и ритма по комментариям — geo-label увеличен поэтапно (+30%, затем +20%), subheadline/supporting увеличены на ~10%, боковые отступы выровнены симметрично.
- style(gazeta/aerosemka): в блоке `02` зафиксирован трёхуровневый текстовый стек; H1 уменьшен на 25%, затем верхний текстовый блок ещё на 15% по IAB-итерациям.
- feat(gazeta/order): в `components/gazeta/NichesStack.tsx` добавлены приоритетные перестановки карточек:
  - niche `10`: `tur-360-turizma` принудительно на позицию №2;
  - niche `11`: `tur-360-klinik` принудительно на позицию №1.
- feat(gazeta/images): закреплены slug-based image overrides в `toStackServiceFromL2` / `toStackServiceFromRealEstate`:
  - `reels-rieltor` -> `/media/gazeta/reels-realtor-1.png` (как карточка `8457`);
  - `promo-ekskursii-aktivnosti` -> `/media/gazeta/tourism-1.png`;
  - `videotur-otelya` -> `/media/gazeta/360-real-estate-2.png`;
  - `ai-upakovka-predlozheniy-tourism` и `ai-upakovka-predlozheniy` -> `/media/gazeta/tourism-2.png`;
  - `tury-360-turizm` и `tur-360-turizma` -> `/media/gazeta/360-tour-2.png`;
  - `aerosemka-lokacii` -> `/media/gazeta/360-tour-1.png`;
  - `prodazha-kvartir` -> `/media/gazeta/360-real-estate-1.png`.
- feat(assets): добавлены/обновлены файлы в `public/media/gazeta/`: `reels-realtor-1.png`, `tourism-1.png`, `tourism-2.png`, `360-tour-1.png`, `360-tour-2.png`, `360-real-estate-1.png`, `360-real-estate-2.png`.
- chore(verification): локальная проверка `http://localhost:3200/gazeta` -> `HTTP/1.1 200 OK`.

## 2026-04-19 — /reels-real-estate: новая L3-страница RU, первая страница ветки Reels
- feat(reels-real-estate): созданы `app/reels-real-estate/page.tsx` и `app/reels-real-estate/layout.tsx` для нового маршрута `/reels-real-estate`
- feat(reels-real-estate): layout задаёт metadata по ТЗ — title, description, canonical `https://breus.media/reels-real-estate`, openGraph, twitter
- feat(reels-real-estate): Hero c одним H1, italic SEO-подзаголовком, 3 лид-абзацами и CTA `Обсудить контент` / `Посмотреть пакеты`
- feat(reels-real-estate): добавлены 14 секций — Stats, Reels vs Фото vs Тур, Problem Cards, Deliverables, Форматы, Process, Pricing, Niche Cards, Why Us, Short Q&A, FAQ, Related Services, Contact
- feat(reels-real-estate): Stats собраны из 4 карточек с внешними ссылками на `domain.com.au/group`, `nar.realtor/research-and-statistics`, `wordstream.com/blog`, `tiktok.com/business`; ссылки открываются в новой вкладке c `rel="noopener noreferrer"`
- feat(reels-real-estate): pricing зафиксирован строго как `от 250 ₾ / от 650 ₾ / от 1500 ₾`; Pro-пакет отмечен как popular; addons — `+100 / +80 / +150 / от 200 ₾`
- feat(reels-real-estate): `shortQa` реализован отдельной открытой секцией с карточками, где вопрос рендерится в `h3`, а ответ в `p`, без FAQ-аккордеона
- feat(reels-real-estate): route-level JSON-LD — `Service` (AggregateOffer 250–1500 GEL), `FAQPage` (все 9 вопросов), `BreadcrumbList`, `LocalBusiness` c телефоном `+995574619393`
- feat(reels-real-estate): переиспользованы только разрешённые компоненты — `SmartHeader`, `DebugWrapper`, `DroneContactStitch`, `DroneFooterStitch`, `FaqSection`, `DronePageProgress`, `DroneStickyCta`, `PackageCta`, `MobileBottomBar`, `ScrollArrow`
- feat(reels-real-estate): contact-блок настроен через `DroneContactStitch` с кастомными heading/description и `preselectedServices={['reels', 'real-estate']}`
- chore(copy): конфликтный заголовок массива `Динамичный тизер...` переименован в `Короткий тизер...`, чтобы пройти STOP-LIST без изменения смысла блока
- chore(route-links): related services сохранены по ТЗ, включая `/360-tour-real-estate`, `/drone-services/drone-real-estate`, `/promo-video/promo-real-estate`, `/drone-services/drone-construction`

## 2026-04-19 — /360-tour-real-estate: полная перезапись L3-страницы RU для 360° тура недвижимости
- feat(360-tour-real-estate): полностью перезаписан `app/360-tour-real-estate/page.tsx` по паттерну `app/360-tour-hotels/page.tsx`; legacy-импорты `components/360-tour-real-estate/*` удалены из маршрута
- feat(360-tour-real-estate): создан `app/360-tour-real-estate/layout.tsx` с metadata по ТЗ — title, description, canonical, openGraph, twitter
- feat(360-tour-real-estate): Hero с H1 `360° тур для недвижимости — покупатель изучает квартиру до визита`, italic SEO-подзаголовком, 3 лид-абзацами и CTA `#contact` / `#pricing`
- feat(360-tour-real-estate): добавлены 14 секций — Stats, Фото vs тур, Problem Cards, Deliverables, Zones, Process, Pricing, Niche Cards, Why Us, Short Q&A, FAQ, Related Services, Contact
- feat(360-tour-real-estate): Stats собраны из 4 карточек с внешними ссылками на `realtor.com/research`, `zillow.com/research`, `nar.realtor/research-and-statistics`, `cloudpano.com`
- feat(360-tour-real-estate): pricing зафиксирован строго как `от 200 ₾ / от 450 ₾ / от 900 ₾`; addons — `от 150 ₾ / +80 ₾ / +100 ₾`
- feat(360-tour-real-estate): route-level JSON-LD — `FAQPage`, `Service`, `BreadcrumbList`, `LocalBusiness` (телефон `+995 574 619 393`)
- feat(360-tour-real-estate): переиспользованы `SmartHeader`, `DronePageProgress`, `DroneStickyCta`, `MobileBottomBar`, `PackageCta`, `FaqSection`, `DroneContactStitch`, `DroneFooterStitch`, `ScrollArrow`, `DebugWrapper`; новых page-specific компонентов не создавалось
- feat(contact): `components/drone/DroneContactStitch.tsx` расширен optional-пропами `heading` и `description` без ломки существующих вызовов
- chore(quality): STOP-LIST grep -> 0 совпадений; `Батуми|Batumi` -> 0 совпадений в новых файлах
- chore(build): `NEXT_PUBLIC_DEBUG_MODE=false npm run build` -> ✅ успешно, маршрут `/360-tour-real-estate` собран
- review(copywriting): Hero/CTA/pricing notes оставлены плотными, без штампов и без запрещённых слов
- review(geo): есть прямые ответы, citeable facts, видимые внешние источники и `FAQPage` schema
- review(on-page-seo): подтверждены canonical, H-иерархия, internal links и route-level metadata


## 2026-04-19 — /drone-services/drone-real-estate: новая L3-страница RU (аэросъёмка недвижимости и ЖК)
- feat(drone-real-estate): создан `app/drone-services/drone-real-estate/page.tsx` (989 строк) + `layout.tsx` (22 строки) по эталону `drone-restaurants`
- feat(drone-real-estate): Hero (H1 + italic подзаголовок + 2-предложения лид + две CTA `#contact`/`#pricing`)
- feat(drone-real-estate): «Для кого» (3 карточки: риелторы, застройщики, собственники/инвесторы)
- feat(drone-real-estate): statsCards (4 шт.) с внешними ссылками target=_blank rel=noopener: Redfin/Matterport, Google Street View, Matterport Industry Report, ScienceDirect
- feat(drone-real-estate): problemCards (4), Deliverables (3 группы), nicheCards (5), processSteps (5), whyUsCards (6)
- feat(drone-real-estate): pricing 250/350/500/от 900 ₾ + addons (+150/+150/+80 ₾)
- feat(drone-real-estate): shortQa (4), faqItems (7), relatedServices (4)
- feat(drone-real-estate): Schema.org — Service (priceRange "250 ₾ – 900 ₾", GEL) + FAQPage + BreadcrumbList + LocalBusiness (+995 574 619 393)
- feat(drone-real-estate): metadata в layout.tsx — title/description/canonical/openGraph ru_RU
- chore: переиспользованы готовые компоненты (DroneStickyCta, MobileBottomBar, FormatExamplesSlideshow, FaqSection, ProcessNote, DroneContactStitch, DroneFooterStitch, SmartHeader); новых компонентов не создавалось
- chore: STOP-LIST grep — 0 совпадений; Батуми не упомянут; только DJI Air 3S / Avata 2 в тексте; «лучший маршрут» → «оптимальный маршрут»
- chore: build → ✅ 89 страниц, 0 ошибок TypeScript
- note: изображения временно из `services-images/drone-restaurants/final/` (1–4.png) — заменить на `drone-real-estate/final/` когда будут готовы

---

## 2026-04-19 — /360-tour-hotels полная перезапись, эталон кластера 360° туров
- feat(360-tour-hotels): перезаписан `app/360-tour-hotels/page.tsx` (919 строк) — монолитная архитектура по образцу drone-hotels-tourism
- feat(360-tour-hotels): Hero с H1, italic SEO-подзаголовком, 3 лид-абзацами, двумя CTA
- feat(360-tour-hotels): Stats Strip — 4 карточки (до +67% бронирований / в 5–10 раз время на сайте / 52% возвращаются / ×2 Google Maps); sourceUrl='#' — ссылки будут уточнены
- feat(360-tour-hotels): блок сравнения фото / видео / 360° тур (таблица 5 строк)
- feat(360-tour-hotels): Problem Cards (6 шт.) — возражения отельеров
- feat(360-tour-hotels): Deliverables — ссылка + iframe + Booking + Google Maps + hotspot
- feat(360-tour-hotels): блок «Два взгляда» — перелинковка с аэросъёмкой без CTA
- feat(360-tour-hotels): Zone Cards (6 шт., id=zones) — номера, люкс, лобби, СПА, MICE, ресторан
- feat(360-tour-hotels): Process (4 шага, id=process)
- feat(360-tour-hotels): Pricing (3 пакета: от 200 / от 450 / от 900 ₾, id=pricing) + 3 addon
- feat(360-tour-hotels): Niche Cards (5 шт.) — типы объектов
- feat(360-tour-hotels): FAQ (10 вопросов, id=faq)
- feat(360-tour-hotels): Related Services (4 карточки) — аэросъёмка / reels / промовидео / 360-рестораны
- feat(360-tour-hotels): DroneContactStitch (id=contact, preselectedServices=['360'])
- feat(360-tour-hotels): Schema.org — Service + LocalBusiness + BreadcrumbList + FaqSchema
- feat(360-tour-hotels): Metadata полные (title/description/og/twitter/alternates/canonical)
- feat(360-tour-hotels): SmartHeader — languageLinks RU/EN, sectionLinks 5 якорей
- refactor(360-tour-hotels): удалены все старые Tour*-импорты
- chore: build → ✅ 88 страниц, 0 ошибок TypeScript
- note: цены (200/450/900 ₾) и sourceUrl='#' — плейсхолдеры, уточнит Антон

---

## 2026-04-19 (drone-restaurants EN sync + route fix + ticker cleanup)
- `app/drone-services/drone-restaurants/page.en.tsx`:
  - `SmartHeader` приведён к эталону hotel EN:
    - `singleTickerMode={true}`
    - `tickerAfterFirstScroll={false}`
    - `showMobilePrimaryCta={false}`
    - `showDesktopPrimaryCta={false}`
    - `mobileQuickLink={{ label: 'PRICING', href: '#pricing' }}`
    - `mobileMinimalCenterTime={true}`
    - `showDesktopNavTime={true}`
    - `stickyTickerUnderHeader={true}`
    - `ctaLabel="Discuss the brief"`
  - Контактная секция переведена на единый компонент:
    - `DroneRestaurantsContactForm` удалён
    - добавлен `DroneContactStitch preselectedServices={['restaurants']} lang="en"`
  - Footer переведён на EN-стандарт через `DroneFooterStitch lang="en"` (без ручных override-пропсов).
  - Sticky CTA и MobileBottomBar: `Discuss Project` → `Discuss the brief`.

- `app/drone-services/drone-restaurants/en/page.tsx`:
  - Восстановлен файл роута (`re-export` на `../page.en`) для исправления `404` на `/drone-services/drone-restaurants/en`.

- `components/gazeta/SmartHeader.tsx`:
  - Добавлен новый проп `tickerExcludeTexts?: string[]` для точечного исключения элементов бегущей строки.
  - Тикер-фильтрация применена к single/double ticker режимам.

- `app/drone-services/drone-restaurants/page.en.tsx`:
  - Для EN-страницы ресторанов добавлен `tickerExcludeTexts={['Promo Video']}`.
  - Итог: пункт `Promo Video` убран из верхней бегущей строки только на этом маршруте.

- Verification:
  - Dev server на `:3200` поднят.
  - По live-логам: `GET /drone-services/drone-restaurants/en 200` (после восстановления `en/page.tsx`).
  - Mobile header tuning:
    - `components/common/AnimatedFlag.tsx`: флаг поддерживает корректное масштабирование через `w-full` внутри контейнера.
    - `components/gazeta/SmartHeader.tsx`:
      - уменьшен флаг в mobile-minimal time-блоке (`w-[44px]`);
      - уменьшен и приближен индикатор-точка к флагу (`mx-1.5 h-2 w-2`);
      - блок времени сдвинут левее (`left-[44%]`) в обоих мобильных состояниях шапки;
      - в mini-режиме часы рендерятся без секунд.
    - `components/gazeta/TimeWidget.tsx`:
      - добавлены пропы `showSeconds` и `compact`;
      - mini-режим показывает `HH:MM` и более компактный трекинг/размер, чтобы исключить наезд на языковой переключатель.

## 2026-04-18 (drone-restaurants RU parity sync with drone-hotels эталон)
- `app/drone-services/drone-restaurants/page.tsx`:
  - Секция «Примеры по форматам»: h2 выровнен до `text-3xl md:text-4xl`; `<img>` заменён на Next `<Image fill sizes>` — импорт `next/image` добавлен.
  - Добавлена новая секция «Как выбрать пакет» (помощник выбора пакета) после таблицы «Сравнение пакетов» и перед FAQ: 4 строки с целевыми пакетами 250 / 350 / 500 / от 900 ₾ и фоллбэк-подсказкой.
  - Заголовок «Сравнение пакетов» приведён к общему размеру `text-3xl md:text-4xl`.
  - Schema-усиление: `localBusinessSchema` получил `@id: https://breus.media/#organization`; `serviceSchema.provider` сведён к `{ '@id': ... }` (ссылка на LocalBusiness); `areaServed` расширен до плоского массива `['Tbilisi','Kakheti','Telavi','Sighnaghi','Mtskheta','Kutaisi','Georgia']`; добавлен `category: 'Aerial Videography for Hospitality'`.
- Build: `npm run build` — ✅ clean (88 pages).
- Verification: GET /drone-services/drone-restaurants → 200, наличие «Примеры по форматам», «Как выбрать пакет» и нового размера h2 для «Сравнение пакетов» подтверждено в HTML.

## 2026-04-18 (drone-hotels-tourism/en: English version of the page)
- Создан `app/drone-hotels-tourism/en/page.tsx` — полноценный EN-перевод RU-источника.
- Мирроринг структуры: те же импорты, Tailwind-классы, DebugWrapper id, компоненты (SmartHeader, DroneStickyCta, PackageCta, HeroBackgroundMountains, MobileBottomBar, FormatExamplesSlideshow, ScrollArrow, DronePageProgress, ProcessNote, FaqSection, DroneContactStitch, DroneFooterStitch).
- Добавлен `<LangSetter lang="en" />` (импорт из `@/components/common/LangSetter`).
- SmartHeader languageLinks: RU → `/drone-hotels-tourism`, EN → `/drone-hotels-tourism/en`.
- Metadata (EN): title "Drone Videography for Hotels in Georgia | FPV Hotel Tours Tbilisi | Breus Media", canonical `/drone-hotels-tourism/en`, openGraph locale en_US, alternates.languages настроены.
- JSON-LD: faqSchema / serviceSchema / localBusinessSchema / breadcrumbSchema переведены; service URL и breadcrumb items указывают на `/en`; `inLanguage: 'en'` в serviceSchema. Stat numbers / source URLs / source names в statsCards сохранены без изменений.
- Copywriting: B2B, concise tone; не используются "professional", "high-quality", "best", "unique", "premium", "raw footage", "venue", "aerial layer", "content" в смысле deliverables. "Google Maps listing / profile" вместо "Google Business Profile". Batumi не упоминается (только Tbilisi, Kakheti, Kazbegi, Gudauri, Bakuriani).
- Pricing: сохранены 250 / 350 / 500 / from 900 ₾; добавлен USD-эквивалент в скобках в pricing-карточках (~$90 / ~$130 / ~$185 / ~$335). Сравнительная таблица и add-ons — только ₾.
- PackageCta: `label="Discuss this package →"`, `packageName` на английском; sessionStorage-логика сохранена.

## 2026-04-18 (visual polish pass 2: drone-hotels-tourism remaining audit fixes)
- «Что снимаем» ul: grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 + text-center + mx-auto max-w-4xl, убран col-span-2.
- Hero h1: max-w-5xl → max-w-4xl.
- Process card h3: text-lg → text-xl.
- Локации «Где мы снимаем» h3 уже text-lg — без изменений.
- HeroBackgroundMountains: overlay-значений ≥0.85 не найдено — оставлено как есть.
- FAQ (внешний компонент) и sticky bar pb-20 (уже стоит) не требуют правок.
- Build: npm run build — ✅ clean.

## 2026-04-18 (visual polish: drone-hotels-tourism typography & spacing audit fixes)
- H2 унифицированы до text-3xl md:text-4xl (Примеры по форматам, Сравнение пакетов).
- H3 в "Что обычно говорят перед съёмкой" подняты до text-lg md:text-xl.
- Deliverables: радиусы внешних карточек 16px, внутренних 12px; H3 text-lg во всех трёх карточках.
- Лид-абзац "Что снимаем" выделен text-lg text-white/85.
- Hero pb-24 md:pb-28 → pb-16 md:pb-20; секция "Как это выглядит" py-16 → py-12.
- Stats: source link opacity 50→60, disclaimer 45→55.
- Pricing grid: добавлен grid-cols-1 md:grid-cols-2 fallback к xl:grid-cols-4.
- CTA кнопки Mid-CTA py-3 → py-3.5, кнопка внутри Pricing карточки py-2.5 → py-3.
- Geography (Где мы снимаем) py-24 → py-16 для разрыва ритма трёх тяжёлых секций в конце.
- Build: npm run build — ✅ clean.

## 2026-04-18 (feat/fix/refine: root SEO defaults + Organization JSON-LD + EN LangSetter pattern)

### Session Summary
- Внесены структурные SEO/GEO правки в root layout без визуальных изменений страниц.
- Добавлен временный EN-паттерн через client-side `LangSetter` для корректировки `document.documentElement.lang` после гидратации.

### Изменения
- `app/layout.tsx`
  - добавлен `metadataBase: new URL('https://breus.media')`;
  - root `description` обновлён на нейтральный брендовый fallback;
  - добавлены root defaults:
    - `openGraph.type = website`
    - `openGraph.siteName = Breus Media`
    - `openGraph.locale = ru_GE`
    - `openGraph.url = https://breus.media`
    - `twitter.card = summary_large_image`
    - `twitter.site = @breusmedia`
  - в `<body>` перед children добавлен минимальный Organization JSON-LD:
    - `@id = https://breus.media/#organization`
    - `name = Breus Media`
    - `url = https://breus.media`
  - поле `logo` в root schema не добавлялось (в `public/` нет явного публичного logo-файла для schema).

- `components/common/LangSetter.tsx`
  - создан client component:
    - на `useEffect` выставляет `document.documentElement.lang = lang`.

- EN pages
  - `app/drone-service/page.en.tsx`: добавлены import + `<LangSetter lang="en" />`.
  - `app/drone-services/drone-restaurants/page.en.tsx`: добавлены import + `<LangSetter lang="en" />`.
  - `app/drone-service/en/page.tsx` и `app/drone-services/drone-restaurants/en/page.tsx` не менялись (re-export).
  - `app/drone-hotels-tourism/en/page.tsx` отсутствует — пропущен без создания.

- Документация
  - `CONTEXT_NEXT_CHAT.md`: добавлена верхняя запись по SEO/LangSetter фиксам.
  - `CHANGELOG_ARCHIVE.md`: добавлена эта архивная запись.

### Verification
- `npm run build` — ✅ успешно.
- Build log: присутствует warning `Using edge runtime on a page currently disables static generation for that page` (предсуществующий, не связан с текущими правками).
- `.next/server/app` содержит артефакты OG-маршрута для `drone-hotels-tourism/opengraph-image`.
- Server HTML проверки (`next start` + curl):
  - root: `og:url=https://breus.media`, `og:site_name=Breus Media`, `og:locale=ru_GE`, root Organization JSON-LD присутствует с `@id=https://breus.media/#organization`;
  - `/drone-hotels-tourism`: `<html lang="ru">`, canonical `https://breus.media/drone-hotels-tourism`, корректный `og:url`, root Organization JSON-LD присутствует;
  - `/drone-service/en`: серверно `<html lang="ru">` (ожидаемо), canonical/og:url корректны для EN URL.


## 2026-04-17 (fix: drone-hotels-tourism verified stats + remove Batumi from schema)

### Session Summary
- Перед деплоем обновлены статистические карточки на проверенные источники и удалён Batumi из `serviceSchema`.

### Изменения
- `app/drone-hotels-tourism/page.tsx`
  - `serviceSchema.areaServed`:
    - было: строка с `... Батуми ...`
    - стало: `['Tbilisi', 'Kakheti', 'Kazbegi', 'Gudauri', 'Bakuriani', 'Georgia']`
  - `statsCards` заменён полностью:
    - `65%` — `Google / Ipsos, Traveler's Road to Decision`
      - `https://www.thinkwithgoogle.com/marketing-strategies/video/travel-content-takes-off-on-youtube/`
    - `×2.7` — `Google Business Profile, official data`
      - `https://support.google.com/business/answer/6124108`
    - `2 из 3` — `Think with Google / YouTube research`
      - `https://www.thinkwithgoogle.com/consumer-insights/consumer-trends/travel-video-content/`
    - `1.5–5%` — `Hotel Benchmark / RMS Cloud industry data`
      - `https://www.rmscloud.com/blog/improve-your-hotel-booking-conversion-rate`

### Verification
- `npm run build` — ✅ успешно, без ошибок.
- `rg "Batumi|Батуми" app/drone-hotels-tourism/page.tsx` — 0 вхождений.
- JSON-LD скрипт страницы не содержит Batumi.

## 2026-04-17 (enhance: drone-hotels-tourism stats, geography, form preselect, Batumi cleanup)

### Session Summary
- Выполнена дополнительная полировка `/drone-hotels-tourism`: добавлены блоки для GEO-цитирования, региональная секция и предвыбор услуги в форме.
- Тексты страницы очищены от упоминаний Батуми в контентных блоках.

### Изменения
- `app/drone-hotels-tourism/page.tsx`
  - `problemCards`:
    - добавлена 6-я карточка:
      - `«Думаю об этом уже полгода, но всё никак не соберусь»`
  - Добавлен тип `StatCard` и массив `statsCards` (4 карточки со stat/label/description/source/sourceUrl).
  - Добавлена секция `Что говорят цифры`:
    - `DebugWrapper id={385115}`.
    - Позиция: сразу после `How It Looks Section` и до `Problems Section`.
  - Обновлены `nicheCards`:
    - `Курортный отель (Батуми / Чёрное море)` → `Винный отель в Кахетии` (+ новые `pain/solution`).
    - `Горный / эко-отель (Казбеги, Местиа, Кахетия)` → `Горный отель (Казбеги, Гудаури, Бакуриани)`.
  - Секция `Почему Грузия — особый визуальный продукт`:
    - абзац про Батуми заменён на:
      - `Гудаури и Бакуриани — горнолыжные склоны зимой, альпийские луга летом...`
  - `faqItems`:
    - ответ `Работаете ли вы за пределами Тбилиси?` обновлён:
      - `Кахетия, Казбеги, Гудаури и Бакуриани...`
  - `whyUsCards`:
    - в карточке `Вид из окна — главный кадр` убрано упоминание Батуми.
  - Добавлена секция `Где мы снимаем в Грузии`:
    - `DebugWrapper id={385365}`.
    - Позиция: после `Related Services Section` и до `PRE-CONTACT CTA`.
    - 6 карточек регионов: Тбилиси, Кахетия, Казбеги/Степанцминда, Гудаури, Бакуриани, апарт-отели по Грузии.
  - Контактная секция:
    - `<DroneContactStitch preselectedServices={['drone']} />` для предвыбора аэросъёмки.

- `components/drone/DroneContactStitch.tsx`
  - Добавлен опциональный проп:
    - `preselectedServices?: string[]`.
  - Введена модель услуг с `id` и `label`:
    - например `id: 'drone'`, `label: 'Аэросъёмка'`.
  - Инициализация `services` теперь учитывает `preselectedServices` (матч по `id` или `label`).
  - Логика рендера чипов переведена на `serviceOptions` с `id`.
  - Для страниц без пропа поведение формы остаётся прежним.

### Verification
- `npm run build` — ✅ успешно, без ошибок.
- `problemCards` содержит 6 элементов.
- Проверка по `rg`:
  - контентные упоминания Батуми удалены;
  - единственное вхождение `Батуми` осталось в `serviceSchema.areaServed`, т.к. schema-объекты по требованиям не менялись.

## 2026-04-17 (polish: drone-hotels-tourism final cleanup, FAQ dedupe, mid-CTA)

### Session Summary
- Выполнена финальная полировка страницы `/drone-hotels-tourism` как эталона для L3-дрон-страниц.
- Удалены дубль-блоки FAQ, вычищены стоп-слова в Hero, добавлен mid-CTA после блока ниш.
- Прокинуты `languageLinks` в `SmartHeader` и `heroId` в вызов `DroneStickyCta` на уровне страницы.

### Изменения
- `app/drone-hotels-tourism/page.tsx`
  - Hero:
    - переписаны 2 финальных абзаца;
    - в Hero заменено упоминание `Google Business Profile` на `карточку в Google Maps`.
  - `problemCards`:
    - удалена карточка `«Ищем оператора с понятной сметой и общением на английском»`;
    - итог: 5 карточек вместо 6.
  - `deliverablesDefault`:
    - удалён пункт `Разрешение на полёт (GCAA) — оформляем сами`;
    - добавлены/обновлены пункты:
      - `Видеофайлы в 4K — готовы к использованию`
      - `Передача через Google Drive или WeTransfer`
      - `Выезд по Тбилиси включён`
      - `Один раунд правок по видео в пакетах с монтажом`
  - `whyUsCards`:
    - заголовок карточки обновлён на `Быстрый контакт, без лишних слоёв` (без `(универсальный)`).
  - `faqItems`:
    - удалён дубль-вопрос `Вы работаете с иностранными отелями и сетями?`;
    - добавлены 3 новых вопроса:
      - `Как дрон помогает выделиться на Booking и похожих площадках?`
      - `Что снимать, если отель ещё строится или открывается?`
      - `Можно ли снять экстерьер зимой и интерьер отдельно летом?`
    - `faqSchema` остался синхронным через `faqItems.map(...)`.
  - Удалены неиспользуемые блоки:
    - `seoAnswers` + секция `Extended FAQ Section` (`DebugWrapper id={385350}`)
    - `shortQA` + секция `Short Answers Section` (`DebugWrapper id={385355}`)
  - Добавлена новая mid-CTA секция сразу после `Niches Section` и до `Georgia & Safety Section`.
  - `SmartHeader`:
    - добавлен `languageLinks`:
      - `RU: /drone-hotels-tourism`
      - `EN: /drone-hotels-tourism/en`
  - `DroneStickyCta`:
    - передан `heroId` из страницы (`drone-hotels-tourism-hero`) без правок компонента.

### Verification
- `npm run build` — ✅ успешно, без ошибок.
- Чек по ключевым требованиям выполнен через собранный output (`.next/server/app/drone-hotels-tourism.html`) и проверку исходника:
  - Hero обновлён, целевые формулировки применены.
  - В `problemCards` осталось 5 карточек.
  - В `deliverablesDefault` отсутствует строка про GCAA.
  - Добавлен mid-CTA после `Niches Section`.
  - Удалены секции `Подробные ответы на частые вопросы` и `Коротко о главном`.
  - В FAQ присутствуют 3 новых вопроса.

## 2026-04-17 (drone-restaurants + drone-hotels-tourism: content sync, FAQ and why-us rewrite)

### Session Summary
- Выполнена контентная унификация страниц `/drone-services/drone-restaurants` и `/drone-hotels-tourism`.
- На ресторанах мобильный вид блока «Сравнение пакетов» приведён к той же модели, что на отелях (единая таблица со скроллом).
- Обновлены блоки «Как выбрать пакет», FAQ и «Как мы подходим к съёмке» в обеих страницах.
- Удалён нерелевантный FAQ-блок про `Film in Georgia rebate` на странице отелей.

### Изменения
- `app/drone-services/drone-restaurants/page.tsx`
  - Удалён отдельный mobile-карточный рендер сравнения пакетов (`md:hidden`), оставлена единая таблица с `overflow-x-auto`.
  - Обновлён блок `Как выбрать пакет` (формулировки 4 сценариев + финальная строка).
  - FAQ:
    - добавлены верхние вопросы:
      - `Что именно вы снимаете для ресторанов?`
      - `Можно ли снять дрон, интерьер и короткие вертикальные ролики в одном проекте?`
      - `Подходят ли материалы для сайта, Instagram, Reels, рекламы и Google Business Profile?`
    - добавлен вопрос `Есть ли договор?` с новым ответом;
    - удалены вопросы:
      - `Где ещё можно использовать то, что мы снимем?`
      - `Что именно даёт дрон-съёмка ресторану?`
    - обновлены ответы по срокам съёмки/выдачи и географии выезда.
  - Полностью обновлён массив `whyUsCards`:
    - новая формулировка заголовков/описаний;
    - добавлена карточка `Снимаем в рабочие часы ресторана`.
- `app/drone-hotels-tourism/page.tsx`
  - В таблице сравнения пакетов обновлены строки:
    - `Фото` (`10+ / — / 10+ / 20+`)
    - `Видео для Google Maps`
    - `Время на объекте` (`~1,5 ч / ~1,5 ч / ~2,5 ч / по задаче`)
  - Обновлён блок `Как выбрать пакет` (включая формулировку про Google Maps и площадки размещения).
  - FAQ:
    - удалён блок `Как получить Film in Georgia rebate?`;
    - `Вы работаете с иностранными отельными сетями?` → `Вы работаете с иностранными отелями и сетями?` + новый ответ;
    - обновлён ответ для `Есть ли договор?`.
  - Обновлён FAQ-ответ про форматы съёмки: убраны брендовые упоминания дронов (`Air 3S`, `Avata 2`).
  - Обновлён ценовой FAQ-абзац на новую версию (цены/4K/аддоны).
  - Полностью обновлён массив `whyUsCards` под новую отельную версию:
    - акцент на бронирование, Booking/Google Maps, вид из окна и долгосрочную актуальность контента.

## 2026-04-17 (SmartHeader: ticker mobile + ctaLabel; drone-restaurants + drone-hotels-tourism UX)

### Session Summary
- Бегущая строка (`singleTickerMode`) вынесена на мобиль на всех страницах где включена.
- Добавлен проп `ctaLabel` в SmartHeader для кастомизации CTA-кнопки без изменения глобальных копий.
- Из мобильного бургер-меню убраны пункты «Промо Видео» и «Мероприятия».
- MobileBottomBar (drone-restaurants) переписан: SVG-иконки WhatsApp/Telegram в фирменных цветах, IntersectionObserver скрытие у формы.
- Все кнопки «Обсудить проект» и «Обсудить съёмку» заменены на «Обсудить задачу» на страницах ресторана и отеля.
- Обновлено содержимое всех 4 ценовых пакетов и секции аддонов на `/drone-hotels-tourism`.

### Изменения
- `components/gazeta/SmartHeader.tsx`
  - Добавлен проп `ctaLabel?: string` — переопределяет текст CTA в хедере и мобильном меню
  - `singleTickerMode`: обёртка изменена с `hidden md:block` → `block` (тикер виден на мобиле)
  - Мобильный бургер-меню: `serviceNavItems.filter(...)` убирает «Промо Видео» и «Мероприятия»
- `components/drone-restaurants/MobileBottomBar.tsx`
  - Перенесён на `'use client'`; добавлен `IntersectionObserver` для скрытия у формы
  - SVG-иконки WhatsApp (`#25D366`) и Telegram (`#229ED9`) вместо текстовых «W»/«T»
  - Дефолт `primaryLabel` → `'Обсудить задачу'`
- `components/drone-restaurants/DroneStickyCta.tsx`
  - Дефолт `label` → `'Обсудить задачу'`
- `components/drone-hotels-tourism/DroneStickyCta.tsx`
  - «Обсудить съёмку» → «Обсудить задачу»
- `app/drone-services/drone-restaurants/page.tsx`
  - SmartHeader: `singleTickerMode={true}`, `ctaLabel="Обсудить задачу"`
  - Все вхождения «Обсудить проект» → «Обсудить задачу» (4 шт.)
  - Шаг 2: «Осмотр места» → «Подготовка» с новым текстом
- `app/drone-hotels-tourism/page.tsx`
  - SmartHeader: `singleTickerMode={true}`, `ctaLabel="Обсудить задачу"`
  - Все «Обсудить съёмку» / «Обсудить проект» → «Обсудить задачу»
  - Секция «Что вы получаете»: добавлен второй абзац про дополнение форматами
  - Секция цен: обновлён вводный текст (убрана «Первые три пакета...»)
  - Пакет 1 «Полёт снаружи»: новый subtitle, items и note
  - Пакет 2 «Пролёт внутри (FPV)»: новый subtitle, items и note
  - Пакет 3 «Полная съёмка»: новый subtitle, items и note
  - Пакет 4 «Съёмка с готовым результатом»: новый subtitle и items, пустой note
  - `addonPricing`: Reels +100 → +150 ₾; убрана строка «10 фото: +60 ₾»
  - Заголовок аддонов: «Можно добавить к любому пакету» → «Дополнительно по задаче» + вводный текст
- Сборка: `npm run build` успешно (0 ошибок, 87 страниц)

## 2026-04-17 (drone-hotels-tourism: problem cards text fixes)

### Session Summary
- Обновлены три текстовых элемента в разделе проблем на странице `/drone-hotels-tourism`.

### Изменения
- `app/drone-hotels-tourism/page.tsx`
  - `problemCards[0].title`: "но конкуренты тоже" → "но у конкурентов тоже" (грамматическое уточнение в карточке про Booking)
  - `problemCards[2].title`: "одна съёмка не закрывает всё" → "одна съёмка закрывает всё" (изменение смысла: подтверждение универсальности одной съёмки)
  - `problemCards[4].text`: добавлено "грузинском," в список языков общения: "русском и английском" → "грузинском, русском и английском"
- Сборка: `npm run build` успешно (0 ошибок, 87 страниц)
- Запуск: `PORT=3200 npm run start` на продакшн-сборке

## 2026-04-16 (gazeta: card copy sync 03/04/05/06 + section nav fix 12/13/14)

### Session Summary
- Доведена синхронизация карточек между `/gazeta` и L2-страницами по кнопке `Все услуги` для секций `03`, `04`, `05`, `06`.
- Исправлен конфликт навигации и скролла на последних шагах стека (`12/13/14`), убран визуальный "фликер" при доскролле к концу.

### Изменения
- `components/gazeta/NichesStack.tsx`
  - Добавлена каноникализация аэросъёмки по `href` (аналогично Reels/AI), чтобы карточки не расходились при разных title.
  - Синхронизированы и обновлены тексты ряда карточек в секциях Gazeta:
    - 360°: отели/автобизнес/рестораны/туризм и локации/клиники
    - клиники: удалена карточка `AI-упаковка контента`
    - туризм: обновлён subheading без «по Грузии»
  - Исправлена механика переходов по секциям:
    - возвращена высота контейнера `totalSteps * 100vh`;
    - `scrollToNicheStep` переведён на скролл от фактической позиции целевого блока.
- `constants/l2DirectionConfigs.ts`
  - Синхронизированы названия/категории/описания карточек под эталон Gazeta для 360/Reels/AI/недвижимости.
  - Удалена `AI-упаковка контента` из секции клиник.
  - `AI-упаковка меню и описаний` переименована в `AI-карточки, меню и delivery-упаковка`.
- `components/real-estate-service/realEstateServicesData.ts`
  - Обновлены карточки недвижимости:
    - `Аэросъёмка недвижимости` (включая image/tag sync с секцией 02)
    - `Видеотур объекта`
    - `Презентационное видео ЖК`
    - `Рекламный ролик для ЖК`
- `components/drone/DroneFooterStitch.tsx`
  - Подправлены отступы для более плотного перехода формы к футеру.
- Сопутствующая унификация названий карточек в related-блоках:
  - `360° туры для отелей`
  - `360° туры для автобизнеса`
  - `360° туры для ресторанов`
  - `360° туры для туризма и локаций`
  - `360° туры для клиник`

### Verification
- Основная визуальная проверка выполнялась на `http://localhost:3200/gazeta`.
- После ключевых правок многократно запускался `npm run build` — ✅ без ошибок.

---
## 2026-04-16 (gazeta: canonical cards sync for 02/03/04 + AI section 05 copy refresh)

### Session Summary
- На `/gazeta` завершена эталонизация карточек для секций `02` (Аэросъёмка), `03` (360°), `04` (Reels) и обновлён массив карточек секции `05` (AI-контент).
- Цель: один источник истины по copy для повторяющихся карточек в разных секциях и устранение расхождений.

### Изменения
- `constants/l2DirectionConfigs.ts`
  - Обновлены финальные тексты карточек для:
    - 360°: недвижимость, отели, рестораны, автобизнес, туризм и локации, клиники, бизнес
    - Reels: недвижимость, отели, рестораны, автобизнес, туризм, клиники, бизнес, риелтор
    - AI: визуализация недвижимости, AI staging, визуализация пространств, продуктовый визуал, автобизнес, меню/delivery, бренды/маркетинг, описания для отеля, упаковка туристических предложений
  - Приведены разделители/пунктуация под единый формат карточек (dot-separator в eyebrow/meta там, где применимо).
- `components/gazeta/NichesStack.tsx`
  - Добавлена каноникализация copy:
    - секция `03` как эталон для дублей 360° в других секциях;
    - секция `04` как эталон для дублей Reels (match по title + fallback по `href` для вариативных title);
    - секция `02` как эталон для дублей аэросъёмки.
  - Для секции 03 донастроен рендер карточек:
    - выравнивание высот карточек;
    - корректный desktop шаг скролла, чтобы справа читались полные 4 карточки без визуального "среза" крайней карточки.

### Verification
- Проверка контента и дублей выполнена на `http://localhost:3200/gazeta`.
- Дополнительно проведены текстовые проверки через `curl` + `rg` по HTML выдаче.

---
## 2026-04-16 (refactor(gazeta): NichesStack cards — real estate 360 tours + subheadings)

### Изменения
- **components/gazeta/NichesStack.tsx**:
  - Обновлена карточка "360° виртуальные туры" в секции 06 (Недвижимость):
    - Добавлен eyebrow: "Риэлтор · Застройщик · Агент"
    - Обновлено описание: "Покажите объект инвестору до выезда. 360° тур заменяет первичный осмотр и приводит на встречу уже заинтересованного покупателя."
    - Добавлены теги (meta): "Показ, Планировка, Конверсия"
  - Удалены геолокации из 3 субзаголовков:
    - Секция 02 (АЭРОСЪЁМКА): `"Комплексные решения аэросъёмки для бизнеса и частных лиц."` (удалено "Тбилиси, Батуми и вся Грузия")
    - Секция 03 (360° туры): `"Интерактивные 360° туры для пространств, объектов и локаций"` (удалено "в Тбилиси и по всей Грузии")
    - Секция 12 (IT): `"Продакшн видео, кейс-стади и AI-визуал для IT-компаний и стартапов"` (удалено "в Грузии")
  - Увеличен размер шрифта АЭРОСЪЁМКА-субзаголовка на 69% от оригинала через inline CSS `font-size: clamp(1.352rem, 5vw, 2.028rem)` (мобиль: 21.63px, макс: 32.45px)

### Build
- `npm run build` — ✅ clean; 87 страниц, 0 ошибок

---
## 2026-04-14 (fix(gazeta): UI polish — header parity, hero text, form, industry cards)
### Session Summary
- Серия точечных правок на `/gazeta` desktop-вьюхе: унификация хедеров, исправление обрезки типографики, упрощение карточек ниш, сжатие формы.

### Изменения

#### `components/gazeta/StudioSectionZero.tsx`
- Хедер «0 СТУДИЯ»: `h-6 text-[9px]` → `md:h-12 md:text-xs md:tracking-widest md:px-6` — высота теперь совпадает с хедерами ниш 00–10 в NichesStack
- Удалены блоки процесса 01–04 (`processSteps` array + render grid) по запросу
- Карточки ниш: удалены `icon` (эмодзи) и `desc` (описание) — рендерится только `title`

#### `components/gazeta/HeroSection.tsx`
- Трекинг кинетического «BREUS MEDIA»: `md:tracking-[0.4em] lg:tracking-[0.5em]` → `md:tracking-[0.18em] lg:tracking-[0.22em]` — устранён горизонтальный клиппинг на 1280px+ экранах
- Удалена `motion.span` со стрелкой `↓` внутри CTA `Выберите своё направление` (дублировала круглый scroll-индикатор)

#### `components/gazeta/NichesStack.tsx`
- Шаг 10 (форма): `md:px-12 md:py-20` → `md:px-8 md:py-4`; карточка `md:p-8` → `md:p-5`; `md:space-y-5` → `md:space-y-2.5`; заголовок `md:text-3xl` → `md:text-xl`; описание `md:text-base` → `md:text-[13px]`

### Build
- `npm run build` — ✅ clean; 87 страниц, 0 ошибок

---
## [16.04.2026] — Bugfix: DebugWrapper layout + NichesStack TypeScript

### Проблемы
- Тёмная полоса ~120px между хедером и hero на /gazeta при сборке с `DEBUG_MODE=true`
- Красные debug-рамки по краям страницы
- 3 TypeScript ошибки в NichesStack.tsx, блокировавшие production-сборку

### Причины и исправления

#### `components/debug/DebugWrapper.tsx`
- В debug-режиме добавлялся `relative group` ко всем элементам. Для `#13 (Kinetic Typography)` с `className="fixed top-[64px]..."` это переопределяло `fixed` → элемент занимал ~165px в потоке документа.
- Исправление: добавлена проверка `hasOverridingPosition` — `relative` не добавляется если className содержит `fixed`, `absolute` или `sticky`.

#### `components/gazeta/NichesStack.tsx`
- TypeScript 5.9.3 narrowed `niche.detailedContent` to `never`/`undefined` в else-ветке ternary `niche.isIntro ? ... : ...` — решено через `as unknown as DetailedContent`.
- Мёртвое сравнение `method === 'Звонок'` при `useState<'Telegram' | 'WhatsApp' | 'Mail'>` — удалена dead branch.
- `FormCard` получал все props кроме `activeStepIndex` (required) — добавлен.
- Добавлена явная аннотация `const niches: NicheItem[]` для корректного инференса.

### Build
- `NEXT_PUBLIC_DEBUG_MODE=false npm run build` — ✅ 0 ошибок

---
## [16.04.2026] — Gazeta Navigation & Carousel Integration

### UI/UX
- **Unified Stack Navigation (01–14)**:
  - Sections `13` (FAQ) and `14` (Contact) are now fully integrated into the sticky-stack system.
  - Removed outdated styling/padding from FAQ and Forms.
- **Carousel Navigation Header**:
  - Implemented `StackSectionHeader` with auto-scroll-to-center logic.
  - Active step tab now smoothly scrolls to the center when the user reaches the corresponding section.
- **Desktop Highlighting**:
  - Fixed a regression where active section highlighting in the navigation bar only worked on mobile. Now it works globally.
- **Styling Alignment**:
  - Synchronized typography, tracking, and height with the primary niche cards.

### Components
- `NichesStack.tsx`:
  - Added `StackSectionHeader`.
  - Refactored `Card`, `FAQCard`, and `FormCard` to use the shared header.
  - Updated `getActiveStepIndex` effect to run on all viewports.


## 2026-04-14 (chore: build verification + page count correction)
### Session Summary
- Проверен билд после накопленных незакоммиченных изменений. Уточнён реальный счётчик страниц: 87 (а не 81 как значилось в предыдущих записях).

### Изменения
#### `CLAUDE.md`
- `81 pages` → `87 pages` в секции `Current build status`
#### `CONTEXT_NEXT_CHAT.md`
- `81 страница` → `87 страниц` в записи о gazeta redesign (14.04.2026)
- Добавлена запись `build verify` с пояснением расхождения счётчика

### Build
- `npm run build` — ✅ clean; 87 страниц, 0 ошибок
- Роуты: 87 статических страниц + 1 dynamic (`/gazeta/[slug]`)
- Все незакоммиченные изменения задокументированы, код собирается без ошибок

---

## 2026-04-14 (feat(gazeta): section 0 switched to full-width screen layout)
### Session Summary
- На `/gazeta` desktop-секция `0 СТУДИЯ` переведена из формата «внутреннего окна» в полноширинный экранный блок, чтобы визуально идти в одном ритме с `00 АЭРОСЪЁМКА` и следующими секциями.

### Изменения

#### `components/gazeta/StudioSectionZero.tsx`
- Внешний wrapper переформатирован с `mx-auto max-w-[1540px] rounded-[16px] border ...` в `w-full border-y ...` — без boxed-эффекта.
- Корневой section оставлен desktop-only (`hidden md:block`), но теперь занимает всю ширину (`w-full`), сохраняя высоту одного экрана.
- Header-строка `0 СТУДИЯ` и контентный grid растянуты по ширине страницы.
- `h-[calc(100vh-160px)]` обновлён на `h-[calc(100vh-140px)]` для более ровного вертикального заполнения экрана.
- CTA `Как мы работаем` исправлен с `#niches-nav` (mobile-only точка) на `#niches`.

### Build
- `npm run build` — ✅ clean

---

## 2026-04-14 (feat(gazeta): NichesStack — единый стиль карточек и кнопка «Все услуги» для всех ниш 00–07)
### Session Summary
Комплексный рефактор `NichesStack`: приведены к единому визуальному стилю все 8 ниш (00–07). Карточки во всех нишах теперь идентичны по структуре: 5 карточек в ряд (xl:grid-cols-5) + широкая кнопка «Все услуги» под гридом. Убраны все специфические пути для ниши 01 (real-estate experiment). Настроен preview-сервер в `.claude/launch.json`.

### Изменения

#### `components/gazeta/NichesStack.tsx`
- **Ниша 00**: карточка "Все услуги" убрана из грида → добавлена как `<Link>` кнопка под 5 картами (`mt-2.5 w-full py-[15px] rounded-xl border-white/15 bg-black/50`)
- **Убран `xl:grid-rows-2`** из aerial grid — резервировал пустую вторую строку 393px при 5 картах в 5 колонках
- **`isRealEstateReferenceCard = false`** — убраны все спецстили нише 01: нестандартные размеры шрифтов (`text-[16.5px]`/`text-[18.5px]`), многострочная категория (`whitespace-pre-line`), ценовой чип, single-CTA эксперимент
- **`singleCtaLabel = null`**, **`isSingleCtaExperimentCard = false`** — все карточки используют стандартные двойные кнопки "ОТКРЫТЬ УСЛУГУ + ОБСУДИТЬ ЗАДАЧУ"
- **`servicesGridClassName`** упрощён до единой строки: `"md:grid-cols-3 xl:grid-cols-5 gap-4 md:gap-5 xl:gap-2.5"` — применяется ко всем нишам 00–07
- **Desktop render**: `limitedServices.map(...)` для всех ниш (5 карточек, без allServicesCard в гриде)
- **Кнопка «Все услуги»** под гридом для всех ниш, нишевые тексты: `"Все услуги аэросъёмки"` / `"Все услуги недвижимости"` / `"Все услуги — Отели"` / `"Все услуги — Рестораны"` / `"Все услуги — Авто"` / `"Все услуги — Туризм"` / `"Все услуги — Клиники"` / `"Все услуги — IT"`
- Мобиль (horizontal rail) — без изменений, allServicesCard остаётся в рейле

#### `.claude/launch.json`
- Обновлён конфиг `"Next.js prod"`: autoPort + `next start` без хардкода порта (для совместимости с preview tools)
- Для запуска на порту 3200: `kill $(lsof -t -i:3200)` → изменить port на 3200 + убрать autoPort

### Build
- `npm run build` — ✅ clean; 0 ошибок; все ниши проверены в preview

---

## 2026-04-14 (feat(gazeta): niche 00 — «Все услуги» стала кнопкой под 5 карточками)
### Session Summary
- В десктоп-виде ниши `00 АЭРОСЪЁМКА` в `NichesStack`: карточка «Все услуги» заменена на одну широкую кнопку `Все услуги аэросъёмки →` под гридом 5 карточек. Убран `xl:grid-rows-2` (резервировал пустую вторую строку 393px). Мобиль без изменений.

### Изменения

#### `components/gazeta/NichesStack.tsx`
- Десктоп-рендер ниши 00: grid использует `limitedServices` (5 карточек) вместо `services` (5+allServicesCard)
- После грида для `isAerialScreen && !useMobileHorizontalServicesRail` добавлена `<Link>` кнопка `Все услуги аэросъёмки →` → `/drone-service`, стиль: `w-full py-[15px] rounded-xl border border-white/15 bg-black/50 backdrop-blur-sm hover:border-[#D4A017]/50 hover:text-[#D4A017]`
- `servicesGridClassName` для aerial: убран `xl:grid-rows-2` (было резервирование пустого второго ряда; с 5 картами в 5 колонках достаточно одной строки)
- Build: `npm run build` — ✅ clean; 0 ошибок

---

## 2026-04-14 (feat(gazeta): redesign hero, marquee, chooser, form, mobile UX + drone-service ticker)
### Session Summary
- Комплексный редизайн страницы `/gazeta`: кинетическая типографика на мобиле, новый copy hero, смарт-хедер без брендинга в начальном состоянии, двухколоночный chooser, форма в стиле DroneContactStitch, мобильный UX без NichesStack, бегущая строка только для десктопа. На `/drone-service` добавлена MarqueeSection.

### Изменения

#### `components/gazeta/MarqueeSection.tsx`
- Переделан с двух отдельных строк на одну универсальную
- Добавлены кликабельные ссылки: НЕДВИЖИМОСТЬ, ОТЕЛИ, Аэросъёмка, 360° Туры, Reels, AI Content
- Увеличены высота (`py-7`) и размер текста (`text-sm md:text-base`)

#### `components/gazeta/HeroSection.tsx`
- Восстановлена кинетика "BREUS MEDIA" на мобиле: убрано `hidden md:flex` → `flex`
- `yTranslate` скорректирован: `["70vh", "-60vh", "-60vh"]`
- Обновлён hero copy: `АГЕНТСТВО ВИЗУАЛЬНОГО ПРОДАКШЕНА И AI-КОНТЕНТА В ТБИЛИСИ` + подзаголовок + описание
- Применена типография из `breus_media_typography_guide.md`: `#F5F4F0`, `#C9A84C`, `#C8C7C2`, `#7A7977`, `clamp()`
- CTA стал анимированным (pulsing opacity + bouncing arrow) + скролл к `#niches-nav` при клике
- Убран блок "Видео, аэросъёмка..."

#### `components/gazeta/SmartHeader.tsx`
- Initial state: левый угол очищен от текстов, только `flex-1`
- Фон при `isLanding`: полностью прозрачный, убрана полоса
- Порог появления логотипа: `vh * 0.8` → `vh * 0.2`
- Логотип входит с анимацией `opacity 0→1, x -10→0`
- Scrolled-состояние: только ссылка `Breus Media`, без eyebrow/subtitle

#### `components/gazeta/GazetaMobileStepChooser.tsx`
- Полностью переписан как двухколоночный навигатор
- `id="niches-nav"`, `bg-zinc-950`
- Левая колонка: ПО НИШЕ — 7 ниш с ссылками
- Правая колонка: ПО ФОРМАТУ — 6 форматов с ссылками, gold header
- Footer: "Другая отрасль или формат — напишите, найдём решение."

#### `components/gazeta/NichesStack.tsx`
- Шаг 10 (форма): перерисован в стиле DroneContactStitch
  - Градиентная карточка, рамка gold, радиальное свечение
  - Heading "ОБСУДИМ ВАШУ ЗАДАЧУ", золотая submit-кнопка
  - Добавлен state `submitted`
- Кнопки "НАЗАД" скрыты на мобиле (все `{isMobileCompactTop && prevStep && ...}` → комментарий)
- Кнопка topBack: `flex` → `hidden md:flex`

#### `app/gazeta/page.tsx`
- NichesStack обёрнут в `hidden md:block`
- Chooser виден на всех устройствах
- Добавлена мобильная форма: `<DroneContactStitch />` `md:hidden` (order 4)
- MarqueeSection возвращена только для десктопа: `hidden md:block` (order 2)
- Удалена дублирующая `hidden md:block` секция с DroneContactStitch desktop
- Мобильный UX: Hero → Chooser → Форма → About → Footer
- Десктоп UX: Hero → Marquee → About → NichesStack → Footer

#### `app/drone-service/page.tsx`
- Добавлен `import { MarqueeSection }`
- Вставлен `<MarqueeSection />` между DroneHeroStitch и DroneServicesMobileList

### Build
- `npm run build` — ✅ clean
- 81 страница, 0 ошибок

### Status
- local ready

---

## 2026-04-13 (refactor(i18n): align /drone-service/en hero with RU component behavior)
### Session Summary
- EN hero на `/drone-service/en` переведён с inline-блока на компонентную реализацию, визуально и поведенчески совпадающую с RU hero.

### Изменения
- Создан новый компонент:
  - `components/drone/DroneHeroStitchEn.tsx`
- `DroneHeroStitchEn` реализован как копия RU `DroneHeroStitch` с тем же layout/анимациями:
  - mobile fullscreen hero + typewriter
  - desktop split layout: animated text слева + интерактивная карточка/мини-карусель справа
- В EN-компоненте локализованы hardcoded тексты:
  - typewriter: `DRONE FILMING / FOR REAL ESTATE / FOR HOTELS / FOR GEORGIA`
  - CTA: `Discuss Project`
  - service CTA: `Open service`
  - sr-only `h1`, alt/aria
  - подписи `18 directions` и `from 250 ₾ · Tbilisi · Batumi · Kutaisi`
  - mobile helper line: `18 directions - find yours · from 250 ₾`
- Для правой desktop-панели EN hero:
  - сохранён источник `droneServiceItems`
  - добавлен локальный slug→EN map для `title/category/description/price`
  - для `restorany` подставлен EN `primaryHref`
- `app/drone-service/page.en.tsx`
  - удалён inline hero `<section id="drone-service-hero">...</section>`
  - добавлен импорт `DroneHeroStitchEn`
  - вставлен компонентный hero:
    - `<div id="drone-service-hero"><DroneHeroStitchEn hero={pageConfig.hero} /></div>`
  - остальные секции EN страницы оставлены без изменений

### Build
- `npm run build` — ✅ clean
- В build output подтверждён роут:
  - `/drone-service/en`

### Status
- local ready

---

## 2026-04-13 (refactor(i18n): switch drone-service EN page from inline sections to EN components)
### Session Summary
- EN страница `/drone-service/en` переведена с inline-секций на отдельные EN-компоненты рядом с RU-версиями. RU-компоненты не меняли свой пользовательский вывод.

### Изменения
- Созданы новые EN-компоненты:
  - `components/drone/DroneStatsStripEn.tsx`
  - `components/drone/DronePricingStitchEn.tsx`
  - `components/drone/DroneProcessStitchEn.tsx`
  - `components/drone/DroneFlightConditionsNoteEn.tsx`
  - `components/drone/DroneFAQExpandedEn.tsx`
  - `components/drone/DroneFooterStitchEn.tsx`
- `components/drone/DroneRelatedLinksCompact.tsx`
  - Добавлен новый проп `title?: string`
  - Сохранён RU default: `Другие услуги Breus Media`
  - Логика и вёрстка карточек не изменены
- `app/drone-service/page.en.tsx`
  - Удалены inline-блоки:
    - stats
    - pricing
    - process
    - flight note
    - faq
    - related links
    - footer
  - Удалены дублирующие inline-данные и функция footer:
    - `stats`
    - `pricingPlans`
    - `addons`
    - `processSteps`
    - `faqItems`
    - `FooterSectionEn`
  - Страница теперь использует:
    - `DroneStatsStripEn`
    - `DronePricingStitchEn`
    - `DroneProcessStitchEn`
    - `DroneFlightConditionsNoteEn`
    - `DroneFAQExpandedEn`
    - `DroneRelatedLinksCompact`
    - `DroneFooterStitchEn`
  - EN related links передаются через:
    - `links={pageConfig.relatedLinks}`
    - `title="Other Breus Media services"`
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по текущему EN component refactor pass.

### Build
- `npm run build` — ✅ clean
- В build output подтверждён новый EN роут:
  - `/drone-service/en`

### Status
- local ready

---

## 2026-04-12 (feat(i18n): add EN version of drone-service page)
### Session Summary
- Для `/drone-service` создана полноценная английская версия `/drone-service/en`: EN metadata, EN JSON-LD, локализованные inline-секции страницы и language switch между RU/EN.

### Изменения
- `app/drone-service/page.en.tsx`
  - Создан основной EN файл страницы с metadata:
    - `title`: `Drone Filming for Business in Tbilisi | Breus Media`
    - `canonical`: `https://breus.media/drone-service/en`
    - `alternates.languages`: `ru` / `en`
    - `openGraph.locale`: `en_GE`
  - Добавлены EN версии:
    - hero
    - services mobile list
    - services grid
    - stats strip
    - mid-page CTA
    - pricing and add-ons
    - process
    - flight zones note
    - FAQ
    - related services
    - footer
  - Для schema.org:
    - `ItemList` переведён на английский
    - `buildDirectionJsonLd(...)` вызван с EN `pageConfig`
    - `OfferCatalog.name` и breadcrumb labels локализованы на английский
- `app/drone-service/en/page.tsx`
  - Добавлен публичный EN роут `/drone-service/en`.
  - Роут реэкспортирует EN страницу и её metadata.
- `app/drone-service/DroneServiceContactSectionEn.tsx`
  - Добавлен локальный client-компонент EN контактной секции:
    - `Telegram / WhatsApp / Call`
    - EN labels/placeholders
    - service chips
    - submit success-state
    - WhatsApp deeplink с EN сообщением
- `components/gazeta/SmartHeader.tsx`
  - Добавлена поддержка lower-case значений в `initialLang` и `languageLinks`:
    - `ru/en/ge` теперь нормализуются в существующие `RU/EN/GE`
  - Для burger-меню локализован auto-added contact link:
    - RU: `Контакты`
    - EN: `Contact`
  - Нижний CTA в mobile menu теперь использует локализованный `copy.ctaDesktop`, а не захардкоженный RU текст.
- `app/drone-service/page.tsx`
  - В `SmartHeader` добавлен language switch:
    - `initialLang="ru"`
    - `languageLinks={{ ru: '/drone-service', en: '/drone-service/en' }}`
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись: `drone-service EN page created: /drone-service/en`.

### Build
- `npm run build` — ✅ clean
- В build output подтверждён новый статический роут:
  - `/drone-service/en`

### Status
- local ready

---

## 2026-04-12 (drone-service SEO fixes: locale ru_GE, id=pricing, aria-hidden marquee, Тбилиси районы в FAQ)
### Session Summary
- На `/drone-service` выполнен SEO/accessibility pass: локаль OpenGraph привязана к Грузии, pricing получил прямой якорь, marquee-дубликаты скрыты от assistive tech, FAQ уточнён по районам Тбилиси, а hero получил скрытый H1.

### Изменения
- `app/drone-service/page.tsx`
  - `openGraph.locale`: `ru_RU` → `ru_GE`.
  - Pricing-секция обёрнута в `<div id="pricing">...</div>`, чтобы навигация по `#pricing` попадала в нужный блок.
  - В `ItemList` schema исправлен URL для `Туризм и локации`:
    - было: `https://breus.media/drone-hotels-tourism`
    - стало: `https://breus.media/drone-services/drone-territory`
- `components/gazeta/SmartHeader.tsx`
  - В `InteractiveTicker` вычисляется `copyIndex` для повторных циклов ticker-элементов.
  - Только первый логический цикл оставлен доступным для assistive tech.
  - Все повторные копии помечены как декоративные:
    - `aria-hidden="true"`
    - для duplicate-link копий также добавлен `tabIndex={-1}`
- `components/drone/DroneFAQExpanded.tsx`
  - Обновлён ответ на вопрос `Работаете ли вы за пределами Тбилиси?`
  - В текст добавлены районы Тбилиси: `Ваке, Сабуртало, Мтацминда, Дидубе, Глдани, Исани, Варкетили`.
  - Уточнено, что отдельно обсуждается стоимость выезда за пределы Тбилиси.
- `components/drone/DroneHeroStitch.tsx`
  - Внутрь hero-секции перед фоновым блоком добавлен скрытый семантический `h1`:
    - `Аэросъёмка дроном для бизнеса в Тбилиси — Breus Media`
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по текущим SEO/accessibility правкам.

### Build
- `npm run build` — ✅ clean

### Status
- local ready

---

## 2026-04-12 (docs-sync(cards): локальная картинка фасадов и финальный порядок 18 карточек)
### Session Summary
- В docs зафиксирован финальный pass по карточкам направлений: карточка `Инспекция фасадов` переведена на локальную картинку, а все 18 направлений расставлены в утверждённом порядке.

### Изменения
- `components/drone/droneServicesData.ts`
  - Для `Инспекция фасадов` источник изображения обновлён:
    - было: внешний `Unsplash` URL
    - стало: `/media/drone-service/drone-facade-2.png`
  - Через `order` зафиксирован финальный порядок карточек:
    - `Недвижимость`
    - `Мониторинг стройки`
    - `Отели & Курорты`
    - `Рестораны`
    - `Регулярные аэроотчёты`
    - `Земельные участки`
    - `Реклама и бренд видео`
    - `Автосалоны и шоурумы`
    - `Инспекция фасадов`
    - `Туризм и локации`
    - `Мероприятия`
    - `Инспекция объектов`
    - `FPV Съёмка`
    - `Съёмка интерьеров и складов`
    - `Инспекция солнечных панелей`
    - `Спорт комплексы`
    - `Мониторинг территорий`
    - `Агро и виноделие`
- `public/media/drone-service/drone-facade-2.png`
  - Добавлен локальный файл картинки для карточки `Инспекция фасадов`.
- `components/drone/DroneHeroStitch.tsx`
  - Зафиксировано текущее состояние после отката эксперимента: нижний hero-блок снова остаётся компактным списком на 4 пункта, а не сеткой из 18 направлений.
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена новая верхняя запись по финальной синхронизации карточек.

### Build
- `npm run build` — ✅ clean

### Status
- local ready

---

## 2026-04-12 (docs-sync(hero+services): незадокументированные правки Hero и карточек направлений)
### Session Summary
- Синхронизированы незадокументированные изменения по `/drone-service`: донастройка hero-типографики/индикаторов и полный pass по карточкам направлений (визуал + copy).

### Изменения
- `components/drone/DroneHeroStitch.tsx`
  - Подключён `Manrope` (`next/font/google`) и применён к desktop-блокам:
    - 4 фразы слева под `АЭРОСЪЁМКА ДЛЯ БИЗНЕСА В ГРУЗИИ`
    - описание активной карточки справа
  - Для этих блоков применены мягкие параметры читаемости (`font-normal`, `16px`, `line-height 1.65`, `text-white/[0.88]`, `antialiased`).
  - Кнопка `Открыть услугу` в правом hero-блоке переведена в outlined-стиль (`border-[#D4A017]`, прозрачный фон, жёлтый текст).
  - Мини-карусель справа обновлена:
    - удалены точки-маркеры
    - активный пункт: жёлтый текст + подложка `bg-[#D4A017]/16`
  - Блок стрелки приведён к текущему виду:
    - `18 направлений` (без `↓` в тексте)
    - `от 250 ₾ · Тбилиси · Батуми · Кутаиси` в жёлтом цвете
    - уменьшен общий размер подписи.
- `components/drone/DroneServicesStitch.tsx`
  - Контейнер секции карточек расширен до `max-w-[1400px]` при сохранении прежних промежутков (`gap-5`).
  - Убран визуальный верхний заголовок секции `Направления съёмки` (карточки начинаются сразу после отступа секции).
  - Типографика всех карточек унифицирована под стиль тестовых первых двух:
    - title: `Manrope 20/700`
    - audience: `Manrope 11/600`, `tracking 0.12em`, `white/45`
    - description: `Manrope 14/400`, `line-height 1.65`, `white/82`, `antialiased`
    - tags: `Manrope 11/700`, `tracking 0.1em`, `#F5C518`
  - Кнопки карточек возвращены к стандартному виду (`text-[10px]`, стандартные заливка/обводка).
- `components/drone/droneServicesData.ts`
  - Обновлены подзаголовки и/или жёлтые теги для карточек:
    - `Недвижимость` (включая обновление description с `94% ... HomeJab`)
    - `FPV Съёмка`
    - `Отели & Курорты`
    - `Рестораны`
    - `Туризм и локации`
    - `Мероприятия`
    - `Инспекция объектов`
    - `Мониторинг территорий`
    - `Съёмка интерьеров и складов`
    - `Спорт комплексы`
    - `Реклама и бренд видео`
    - `Автосалоны и шоурумы`
    - `Агро и виноделие`
    - `Земельные участки`
    - `Инспекция фасадов`
    - `Инспекция солнечных панелей`
    - `Регулярные аэроотчёты`
  - В текущем diff отсутствует карточка `Инспекция крыш` (`id: 16`) — зафиксировано как актуальное состояние массива.
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена синхронизирующая верхняя запись по всему блоку незадокументированных правок.

### Build
- `npm run build` — ✅ clean

### Status
- local ready

---

## 2026-04-12 (fix(hero): убран дубль строки, правая колонка растянута, отступы подправлены)
### Session Summary
- В `DroneHeroStitch` выполнен дополнительный desktop-пасс: убран дубль metadata-строки, правая колонка растянута по высоте, скорректированы нижние отступы hero и подпись под стрелкой.

### Изменения
- `components/drone/DroneHeroStitch.tsx`
  - Удалён дублирующий текст под левой CTA-кнопкой:
    - `18 направлений · от 250 ₾ · Тбилиси · Батуми · Кутаиси`
  - Правая desktop-колонка обновлена:
    - `hidden lg:flex flex-col justify-center gap-4 py-6` → `hidden lg:flex flex-col justify-between py-0 h-full`
    - `motion.div` получил `flex-1` (`className="flex-1 flex flex-col gap-4"`), чтобы карточка заполняла высоту.
  - В hero-контейнере уменьшен нижний отступ:
    - `pb-16` → `pb-8`
  - Под desktop-стрелкой добавлена новая строка:
    - `от 250 ₾ · Тбилиси · Батуми · Кутаиси`
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по текущему hero-fix.

### Build
- `npm run build` — ✅ clean

### Status
- local ready

---

## 2026-04-12 (fix(hero): layout прижат к краям, фразы уменьшены, кнопки перераспределены, карточка увеличена)
### Session Summary
- В `DroneHeroStitch` выполнен desktop-pass: layout прижат к краям, левый текстовый блок стал компактнее, CTA перераспределены, правая карточка усилена по типографике.

### Изменения
- `components/drone/DroneHeroStitch.tsx`
  - Основной desktop-контейнер переведён с центрирования на прижатый layout:
    - `justify-center` → `justify-start`
    - `pt-28 md:pt-32` → `pt-20 md:pt-24`
    - `w-full max-w-4xl text-center` → `w-full text-left`
    - grid: `lg:grid-cols-[3fr_2fr] lg:gap-10` → `lg:grid-cols-[55%_42%] lg:gap-[3%]`
  - Фразы в левой колонке уменьшены:
    - `text-[22px] text-white/62 leading-[1.32]` → `text-[15px] text-white/55 leading-relaxed`
  - Под фразами добавлен левый CTA-блок:
    - кнопка `Обсудить задачу` (`#contact`)
    - строка `18 направлений · от 250 ₾ · Тбилиси · Батуми · Кутаиси`
  - В правой карточке удалена secondary-кнопка `Обсудить задачу`; оставлена одна full-width `Открыть услугу`.
  - В правой карточке увеличены тексты:
    - category `text-[11px]`
    - title `text-3xl`
    - description `text-[15px] text-white/60 leading-relaxed`
  - В desktop-кнопку-стрелку добавлена подпись: `18 направлений ↓`.
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по текущему hero-pass.

### Build
- `npm run build` — ✅ clean

### Status
- local ready

---

## 2026-04-12 (fix(hero+page): убран вводный блок под hero, десктоп карточка ниши восстановлена)
### Session Summary
- На `/drone-service` убран промежуточный desktop-вводный блок под hero, а в `DroneHeroStitch` восстановлена компактная desktop-карточка ниши с CTA.

### Изменения
- `app/drone-service/page.tsx`
  - Полностью удалена секция между комментарием `ВВОДНЫЙ ТЕКСТ + TRUST STRIP` и `DebugWrapper id={10300}`.
- `components/drone/DroneHeroStitch.tsx`
  - Desktop grid обновлён до `lg:grid-cols-[3fr_2fr]`.
  - Левая колонка очищена до базового набора: `price` (`motion.span`), `title` (`motion.h1`), CTA `Обсудить проект`.
  - Размер заголовка приведён к `text-5xl md:text-7xl`.
  - Правая колонка заменена на карточку ниши:
    - `category/title/description`
    - кнопки `Открыть` (`primaryHref`) и `Подобрать` (`#contact`)
    - чипы быстрых направлений (первые 6 элементов).
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по текущим правкам hero+page.

### Build
- `npm run build` — ✅ clean

### Status
- local ready

---

## 2026-04-12 (feat(hero): Split Hero — текст слева, карусель справа)
### Session Summary
- `DroneHeroStitch` переработан в split-hero: слева акцентный текстовый блок и CTA, справа карусель актуальных направлений из `droneServiceItems`.

### Изменения
- `components/drone/DroneHeroStitch.tsx`
  - Удалён legacy-блок `DebugWrapper id={10180}` (модели дронов/компактный навигатор).
  - Desktop структура заменена на split-layout:
    - левая колонка: `h1`, 4 тезиса, CTA `Обсудить проект`, metadata-строка `DJI Air 3S + Avata 2 · 4K · ...`.
    - правая колонка: карусель направления с `category/title/description` и быстрыми кнопками (первые 6 услуг).
  - Hero tagline (`DebugWrapper id={10101}`) переведён на динамический `price` активного направления.
  - Таймер ротации оставлен `5000ms`, переключение привязано к `droneServiceItems.length`.
  - Логика mobile typewriter-блока сохранена.
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по текущему hero-рефактору.

### Build
- `npm run build` — ✅ clean

### Status
- local ready

---

## 2026-04-11 (fix(menu-socials): mobile burger footer icons IG/TG/WA)
### Session Summary
- В `SmartHeader` обновлён нижний social-блок мобильного бургер-меню: текстовые сокращения заменены на иконки, LinkedIn удалён.

### Изменения
- `components/gazeta/SmartHeader.tsx`
  - В mobile footer (`border-t`) заменён social row:
    - было: `IG / TG / LI / WA` текстом,
    - стало: 3 иконки `Instagram / Telegram / WhatsApp`.
  - Удалена кнопка LinkedIn.
  - Добавлен импорт `Instagram` из `lucide-react`.
  - SVG для `Telegram` и `WhatsApp` использованы по аналогии с `components/drone/MobileBottomBar.tsx`.
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по текущей правке mobile social блока.

### Build
- `npm run build` — ✅ clean

### Status
- local ready

---

## 2026-04-11 (fix(desktop-drone-service): header/process/intro + flight SEO block)
### Session Summary
- На `/drone-service` выполнен desktop-focused pass: убран дубль `Услуги` в header links, обновлён process-блок, переписан intro-текст под Hero и добавлен технический SEO-блок в `FlightConditions`.

### Изменения
- `components/gazeta/SmartHeader.tsx`
  - В desktop nav для `sectionLinks` добавлен фильтр `.filter((link) => link.href !== '#services')`.
  - Фильтрация применена только в desktop (`hidden md:flex`), mobile menu оставлено без изменений.
- `components/drone/DroneProcessStitch.tsx`
  - Шаги обновлены:
    - `ЗАДАЧА` → `ЗАПРОС`
    - `ПОДГОТОВКА` → `ПЛАН`
    - `СЪЁМКА` без изменений
    - `ГОТОВО` → `ПЕРЕДАЧА`
  - Для шага 02 описание обновлено на: `Согласуем дату, уточняем зону полёта и условия съёмки.`
  - В desktop-блок добавлен лейбл `От заявки до готовых файлов`.
  - В desktop-карточках описание шага сделано видимым (`text-sm text-gray-500` без `hidden`).
- `app/drone-service/page.tsx`
  - В desktop intro-секции (`hidden md:block`) абзац заменён на список из 4 тезисов (`ul/li`).
  - Metadata-строка `DJI Air 3S + Avata 2 · 4K · ...` оставлена без изменений.
- `components/drone/DroneFlightConditionsNote.tsx`
  - После текста про GCAA добавлен SEO-техблок с оборудованием:
    - DJI Air 3S
    - DJI Avata 2
    - Insta360 X5
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по текущему desktop pass.

### Build
- `npm run build` — ✅ clean

### Status
- local ready

---

## 2026-04-11 (refactor(menu): реструктура mobile burger menu в SmartHeader)
### Session Summary
- В `SmartHeader` переработана структура mobile dropdown: удалён блок индустрий, добавлена верхняя кнопка `/about`, блок разделов переведён на полный список `sectionLinks` с условным автодобавлением `#contact`.

### Изменения
- `components/gazeta/SmartHeader.tsx`
  - Из mobile-части (`space-y-6 px-5 py-5`) удалён блок `Индустрии` (`copy.mobileIndustriesLabel` + `copy.industryNavItems`).
  - Добавлена full-width кнопка:
    - `href="/about"`
    - текст: `copy.aboutLabel` (`О Нас` / `About`)
    - `onClick={() => setIsMobileMenuOpen(false)}`
  - Блок `Услуги` (`copy.mobileServicesLabel`, `copy.serviceNavItems`, `grid-cols-2`) оставлен без изменений.
  - В блоке `Разделы`:
    - удалён фильтр `href !== '#services'`,
    - рендерятся все `sectionLinks`,
    - если `#contact` отсутствует, в конец добавляется `{ label: 'Контакты', href: '#contact' }`.
  - Нижний `border-t` блок (`Обсудить задачу` + соцссылки) не изменялся.
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по текущей реструктуре mobile меню.

### Build
- `npm run build` — ✅ clean

### Status
- local ready

---

## 2026-04-11 (fix(mobile-spacing): сжаты py/mb на мобиле в 4 компонентах drone-service)
### Session Summary
- На `/drone-service` выполнен точечный mobile spacing pass: уменьшены вертикальные отступы и интервалы в 4 секциях без изменения desktop поведения.

### Изменения
- `components/drone/DroneServicesStitch.tsx`
  - `py-24` → `py-8 md:py-24`.
- `components/drone/DronePricingStitch.tsx`
  - `py-24` → `py-10 md:py-24`.
  - Header container `mb-16` → `mb-8 md:mb-16`.
  - Addons container `mt-10` → `mt-6 md:mt-10`.
  - Внутренний addons wrapper: удалён `mt-8`.
- `components/drone/DroneFAQExpanded.tsx`
  - `py-24` → `py-10 md:py-24`.
  - Header block `mb-16` → `mb-8 md:mb-16`.
- `components/drone/DroneStatsStrip.tsx`
  - `py-14` → `py-8 md:py-14`.
  - Header `mb-8` → `mb-5 md:mb-8`.
  - Cards `py-8` → `py-5 md:py-8`.
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по текущему фиксу.

### Build
- `npm run build` — ✅ clean

### Status
- local ready

---

## 2026-04-11 (feat(menu): О нас в меню, соцсети + CTA внизу мобильного меню)
### Session Summary
- В `SmartHeader` расширено mobile-меню: добавлен пункт `О нас/About` в индустрии и нижняя зона с CTA + соцссылками.

### Изменения
- `components/gazeta/SmartHeader.tsx`
  - В `headerCopy.RU.industryNavItems` первым элементом добавлен `{ label: 'О нас', href: '/about' }`.
  - В `headerCopy.EN.industryNavItems` первым элементом добавлен `{ label: 'About', href: '/about' }`.
  - Внизу mobile-меню добавлен блок:
    - CTA `Обсудить задачу` (`href="#contact"`)
    - соцкнопки `IG / TG / LI / WA` с внешними ссылками.
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по текущему фиксу.

### Build
- `npm run build` — ✅ clean

### Status
- local ready

---

## 2026-04-11 (fix(header): строка услуг скрыта на мобиле, заголовок меню исправлен)
### Session Summary
- В `SmartHeader` убрана вторая бегущая строка на мобильных экранах и синхронизирован заголовок мобильного меню в RU/EN.

### Изменения
- `components/gazeta/SmartHeader.tsx`
  - В `shouldShowTickers` разделитель `h-[1px]` и `DebugWrapper id={209}` (`Running Text Line 2`) обёрнуты в `hidden md:block`.
  - `DebugWrapper id={208}` (`Running Text Line 1`) оставлен без изменений.
  - В `headerCopy` обновлён `mobileMenuTitle`:
    - RU: `Навигация Gazeta` → `Breus Media`
    - EN: `Gazeta Navigation` → `Breus Media`
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по текущему фиксу.

### Build
- `npm run build` — ✅ clean

### Status
- local ready

---

## 2026-04-11 (fix(ui): мобильное меню + drone-service cleanup)
### Session Summary
- В историю добавлены последние точечные правки из чата по mobile меню и `/drone-service`, которые ранее не были отражены в docs.

### Изменения
- `components/gazeta/SmartHeader.tsx`
  - В mobile dropdown убраны верхние тексты `Breus Media` и `Навигация Gazeta`.
  - Скрыт элемент `#205` (`Phone Connect`) на mobile.
  - Из блока `Разделы` убран пункт `Услуги` (`#services`).
  - Удалена нижняя CTA-кнопка `Обсудить проект` в мобильном меню.
- `app/drone-service/page.tsx`
  - Удалён breadcrumb `Главная → Аэросъёмка` над hero.
- `components/drone/DroneFooterStitch.tsx`
  - Соцкнопки заменены на иконки Instagram/Telegram/Facebook/LinkedIn.
  - Добавлен LinkedIn (`https://www.linkedin.com/company/breusmedia`).
- `components/drone/DroneContactStitch.tsx`
  - Обновлены тексты поля соцсетей:
    - label: `ВАШИ СОЦСЕТИ ИЛИ САЙТ`
    - placeholder: `@аккаунт, ссылка или название объекта.`
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по этому блоку правок.

### Build
- `npm run build` — ✅ clean

### Status
- local ready

---

## 2026-04-11 (fix(process): тексты шагов обновлены — от заявки до готовых файлов)
### Session Summary
- В `DroneProcessStitch` обновлены тексты шагов процесса и mobile-подзаголовок блока, без изменений структуры и классов.

### Изменения
- `components/drone/DroneProcessStitch.tsx`
  - Массив `steps` полностью заменён:
    - `01 ЗАДАЧА`
    - `02 ПОДГОТОВКА`
    - `03 СЪЁМКА`
    - `04 ГОТОВО`
  - Обновлены описания для всех 4 шагов согласно новому тексту.
  - В mobile-блоке строка `Как мы работаем` заменена на `От заявки до готовых файлов`.
  - Структура JSX и классы оставлены без изменений.
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по текущему фиксу.

### Build
- `npm run build` — ✅ clean

### Status
- local ready

---

## 2026-04-11 (fix(process-mobile): горизонтальный скролл → вертикальный список со стрелками)
### Session Summary
- В `DroneProcessStitch` mobile-представление шагов процесса переделано из горизонтального скролла в вертикальный линейный список со стрелками между шагами.

### Изменения
- `components/drone/DroneProcessStitch.tsx`
  - Полностью заменён `md:hidden` блок.
  - Добавлен заголовок `Как мы работаем`.
  - Каждый шаг теперь рендерится как компактная карточка с номером, заголовком и описанием.
  - Между карточками добавлены вертикальные разделители `↓`.
  - Desktop-ветка (`hidden md:grid`) не изменялась.
  - Отступы секции `py-4 md:py-24` сохранены.
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по текущему фиксу.

### Build
- `npm run build` — ✅ clean

### Status
- local ready

---

## 2026-04-11 (fix(mobile): направления компактнее, процесс без пустого пространства)
### Session Summary
- На `/drone-service` выполнен mobile compact pass: уплотнены блок направлений и горизонтальная полоска шагов процесса.

### Изменения
- `components/drone/DroneServicesMobileList.tsx`
  - Секция: `py-5` → `py-4`.
  - Grid: `gap-2` → `gap-1.5`.
  - Карточка направления: `py-2.5` → `py-1.5`, `text-[13px]` → `text-[12px]`, `rounded-[12px]` → `rounded-[8px]`.
  - Блок со стрелкой: `mt-8` → `mt-4`.
- `components/drone/DroneProcessStitch.tsx`
  - Mobile section spacing: `py-10 md:py-24` → `py-4 md:py-24`.
  - В mobile scroll-контейнер добавлен `py-2` для безопасной зоны debug-бейджей.
  - Карточка шага: `h-10` → `h-9`, `min-w-[72px]` → `min-w-[68px]`.
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по текущему батчу.

### Build
- `npm run build` — ✅ clean

### Status
- local ready

---

## 2026-04-11 (feat(footer+contact): FB соцсеть, меню 5 ссылок, теги на мобиле, success-state формы)
### Session Summary
- На `/drone-service` обновлены footer и contact: добавлен Facebook, расширено меню, возвращены service-tags на mobile и внедрён success-state формы после отправки.

### Изменения
- `components/drone/DroneFooterStitch.tsx`
  - Добавлена соцссылка `FB` (`https://www.facebook.com/breusmedia`) после `TG` в том же визуальном стиле.
  - Footer-меню заменено на 5 ссылок:
    - `/drone-service`
    - `/360-tours-service`
    - `/reels-service`
    - `/ai-visualization-service`
    - `#contact`
- `components/drone/DroneContactStitch.tsx`
  - Добавлен state `submitted` и обработчик submit с `setSubmitted(true)`.
  - Внутри `<form>` добавлен условный рендер success-state (✅ + текст подтверждения).
  - Блок `Интересующие услуги` снова виден на mobile (удалён `hidden md:block`).
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по текущему батчу.

### Build
- `npm run build` — ✅ clean

### Status
- local ready

---

## 2026-04-11 (fix(contact+sticky): кнопка → Отправить заявку, sticky → Обсудить задачу, скрывать sticky при форме)
### Session Summary
- Синхронизированы CTA-тексты формы и sticky-элементов на `/drone-service`.
- Mobile bottom bar теперь скрывается, когда в viewport видна форма `#contact-form`.

### Изменения
- `components/drone/DroneContactStitch.tsx`
  - Submit CTA: `Получить расчёт` → `Отправить заявку`.
  - На `<form>` добавлен `id="contact-form"`.
- `components/drone/MobileBottomBar.tsx`
  - Добавлен client-режим (`'use client'`) и React hooks (`useState`, `useEffect`).
  - Добавлен `IntersectionObserver` на `#contact-form`:
    - при пересечении форма/viewport: панель скрывается,
    - вне пересечения: панель показывается.
  - На корневой `div` добавлен условный `hidden`, при этом исходные классы (`fixed`, `bottom-0`, `z-*`, `lg:hidden` и др.) сохранены без удаления.
  - Default `primaryLabel`: `Обсудить съёмку` → `Обсудить задачу`.
- `app/drone-service/page.tsx`
  - `<DroneStickyCta ... label="Обсудить задачу" />`
  - `<MobileBottomBar primaryLabel="Обсудить задачу" />`
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по текущему фиксу.

### Build
- `npm run build` — ✅ clean

### Status
- local ready

---

## 2026-04-11 (fix(contact): форма обновлена — заголовок, поля, CTA, WhatsApp-ссылка с pretext)
### Session Summary
- Точечно обновлена контактная форма `DroneContactStitch`: переписаны заголовок/подзаголовок, изменены поля способа связи и ссылки на объект, обновлены CTA-тексты.
- Вторичная CTA-кнопка преобразована в текстовую WhatsApp-ссылку с prefilled message для быстрого старта диалога.

### Изменения
- `components/drone/DroneContactStitch.tsx`
  - Заголовок: `ОБСУДИМ ВАШУ ЗАДАЧУ`, размер `text-[20px] md:text-3xl`.
  - Подзаголовок: новый текст, `leading-snug` на всех размерах.
  - `Способ связи`: `Email` заменён на `Звонок`; placeholder-логика обновлена с кейсом `Звонок`.
  - Поле `Сайт, Instagram или адрес объекта` открыто на mobile, тип `text`, новый placeholder.
  - Submit CTA: `Получить расчёт`.
  - Secondary CTA: `или написать в WhatsApp`, новый `href` с pretext:
    - `https://wa.me/995574619393?text=Здравствуйте%2C+меня+интересует+съёмка.+Расскажите+подробнее.`
  - Дисклеймер: `Нажимая кнопку, вы соглашаетесь на обработку контактных данных.`
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по данному фиксу.

### Build
- `npm run build` — ✅ clean

### Status
- local ready

---

## 2026-04-11 (drone-service: contact buttons forced single-row)
### Session Summary
- В `DroneContactStitch` выполнен точечный UX-фикс: кнопки `Отправить` и `WhatsApp` закреплены в одну горизонтальную строку на всех размерах экрана.

### Изменения
- `components/drone/DroneContactStitch.tsx`
  - Контейнер CTA-кнопок изменён:
    - `flex flex-col gap-2.5 pt-0.5 sm:flex-row sm:gap-3 md:pt-1`
    - →
    - `flex flex-row gap-2 pt-0.5 md:pt-1`
  - `flex-1` у обеих кнопок сохранён, ширина остаётся 50/50.
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по фиксу.

### Build
- `npm run build` — ✅ clean

### Status
- local ready

---

## 2026-04-11 (drone-service pre-deploy: 3 mobile fixes)
- DroneProcessStitch: компактный горизонтальный вид на мобиле, описания скрыты
- DroneMapStitch: удалён из page.tsx (компонент сохранён)
- DroneFlightConditionsNote: текст заменён на однострочный про GCAA
- DroneContactStitch: на мобиле скрыты поля «Имя», «Услуги», «Ссылка», дисклеймер; форма влазит в один экран iPhone 14 Pro
- npm run build: ✅
- Статус: local ready

---

## 2026-04-11 (drone-service: add ItemList schema with 18 directions)
### Session Summary
- На `/drone-service` добавлен отдельный JSON-LD `ItemList` schema для L2-хаба услуг аэросъёмки.
- Схема вставлена рядом с текущими schema-скриптами в начале `<main>`, без изменений существующих schema-блоков.

### Изменения
- `app/drone-service/page.tsx`
  - После `{jsonLdSchemas.map(...)}` добавлен новый `<script type="application/ld+json">` с:
    - `@type: ItemList`
    - `name: Услуги аэросъёмки дроном в Тбилиси`
    - `numberOfItems: 18`
    - `itemListElement` из 18 `ListItem` (позиции 1–18) с URL на `https://breus.media/...`
  - Блок размещён до `<DronePageScrollProgress />` как запрошено.
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по текущему schema-обновлению.

### Build
- `npm run build` — ✅ clean

### Status
- local ready

---

## 2026-04-11 (drone-service: remove duplicate related label + add source to 68% hero line)
### Session Summary
- На `/drone-service` выполнены 2 точечные текстовые правки: убран дублирующий строчный лейбл в related-блоке и добавлен источник к mobile-строке про `68%`.
- Изменения ограничены только `DroneRelatedLinksCompact` и mobile-частью `DroneHeroStitch`.

### Изменения
- `components/drone/DroneRelatedLinksCompact.tsx`
  - Удалён `<p>`-лейбл над `h2`, который дублировал заголовок.
  - `h2` `Другие услуги Breus Media` оставлен без изменений.
- `components/drone/DroneHeroStitch.tsx`
  - В mobile-блоке (`block md:hidden`) строка обновлена:
    - `Объекты с аэровидео продаются на 68% быстрее.` →
    - `Объекты с аэровидео продаются на 68% быстрее (MLS / NAR).`
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по текущему мини-батчу.

### Build
- `npm run build` — ✅ clean

### Status
- local ready

---

## 2026-04-11 (drone-service: remove roof inspection card from services data)
### Session Summary
- По точечному запросу из `droneServicesData` удалена карточка направления `Инспекция крыш`.
- Остальные карточки и компоненты страницы не изменялись; выполнена проверка сборкой.

### Изменения
- `components/drone/droneServicesData.ts`
  - Удалён объект карточки:
    - `slug: inspekciya-krysh`
    - `title: Инспекция крыш`
  - Другие элементы массива `droneServiceItems` оставлены без изменений.
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по текущей правке.

### Build
- `npm run build` — ✅ clean

### Status
- local ready

---

## 2026-04-11 (drone-service related links + roof href + real estate metric update)
### Session Summary
- Для `/drone-service` обновлены related-ссылки под актуальные соседние услуги Breus Media и синхронизирован заголовок related-блока.
- В данных карточек исправлены ссылка `Инспекция крыш` и метрика в описании карточки `Недвижимость`.

### Изменения
- `constants/droneDirectionPages.ts`
  - В `droneDirectionPages.droneService.relatedLinks` полностью заменён массив на 4 пункта:
    - `360° виртуальные туры` → `/360-tours-service`
    - `Reels и короткое видео` → `/reels-service`
    - `Промо-видео` → `/promo-video-service`
    - `AI-визуализация` → `/ai-visualization-service`
  - Для чистоты после замены удалены неиспользуемые деструктурированные роуты (`hotels`, `restaurants`, `tourism`).
- `components/drone/DroneRelatedLinksCompact.tsx`
  - Заголовочная пара текстов обновлена:
    - eyebrow: `Другие услуги Breus Media`
    - `h2`: `Другие услуги Breus Media`
  - Визуальная структура компонента не менялась.
- `components/drone/droneServicesData.ts`
  - Карточка `Недвижимость`: в `description` заменено упоминание `68%` на
    `94% больше просмотров получают объявления с аэрофото — по данным HomeJab.`
  - Карточка `Инспекция крыш`: `primaryHref` изменён на `/drone-services/drone-roof-inspection`.
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по этому батчу.

### Build
- `npm run build` — ✅ clean

### Status
- local ready

---

## 2026-04-11 (drone-service mobile cleanup: services title removal + compact contact form)
### Session Summary
- По мобильному фидбеку убран лишний заголовок перед карточками услуг и очищен нижний hint-блок направлений.
- Контактная форма на `/drone-service` уплотнена под телефонный экран, чтобы ключевые поля и CTA занимали меньше вертикального пространства.

### Изменения
- `components/drone/DroneServicesStitch.tsx`
  - Удалён заголовок `Направления съёмки` и декоративная золотая линия над сеткой карточек `#services`.
- `components/drone/DroneServicesMobileList.tsx`
  - Удалён двухстрочный поясняющий текст под grid направлений.
  - Сохранён якорный CTA `смотреть карточки` со стрелкой на `#services`.
- `components/drone/DroneContactStitch.tsx`
  - Проведена mobile-компрессия формы:
    - уменьшены паддинги секции/карточки
    - уплотнены интервалы формы и размеры label/input/button/chips
    - уменьшена высота textarea на mobile
  - Desktop-поведение сохранено через `md:`-правила.
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по текущему батчу.

### Build
- `npm run build` — ✅ clean

### Status
- local ready

---

## 2026-04-10 (drone-service content batch: stats + faq + mobile hint + trust removal)
### Session Summary
- Для `/drone-service` обновлён контентный блок после services: удалён trust-lite, добавлен новый stats strip с 4 метриками и обновлён FAQ до 8 вопросов.
- В mobile-блок направлений возвращён нижний hint с якорем на карточки услуг, чтобы пользователю было проще перейти к детальному описанию.

### Изменения
- `components/drone/DroneServicesMobileList.tsx`
  - Добавлен нижний hint-блок под grid направлений:
    - текст: `Каждое направление — отдельная страница...`
    - CTA-якорь: `href="#services"` с `ChevronDown` и подписью `смотреть карточки`
  - Импорт иконок обновлён: `ChevronRight` + `ChevronDown`.
- `components/drone/DroneStatsStrip.tsx` (new)
  - Добавлен новый блок `Аэросъёмка в цифрах` с 4 карточками:
    - `68%` — `MLS / NAR`
    - `94%` — `HomeJab, 2025`
    - `403%` — `Inman / MLS`
    - `73%` — `NAR`
  - Стили: тёмный фон, gold-акценты, grid `2 -> 4` колонки.
- `app/drone-service/page.tsx`
  - Удалён импорт и рендер `DroneTrustLite`.
  - Добавлен импорт и рендер `DroneStatsStrip`.
  - Новый порядок в зоне services/pricing:
    - `DroneServicesStitch`
    - `DroneStatsStrip`
    - `DronePricingStitch`
- `components/drone/DroneFAQExpanded.tsx`
  - Полностью заменён FAQ-массив на 8 новых вопросов/ответов (стоимость, FPV, география, GCAA, форматы, сроки, ниши, фото-only).
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по этому батчу.

### Build
- `npm run build` — ✅ clean

### Status
- local ready

---

## 2026-04-10 (drone-service mobile ux polish: anchors, ctas, messenger icons)
### Session Summary
- По живому UX-фидбеку оптимизирован мобильный флоу `/drone-service`: hero-copy, позиционирование стрелки, компактность блока направлений и поведение якорей.
- Для карточек услуг добавлены две CTA-кнопки, а в mobile bottom bar заменены буквенные заглушки на реальные иконки мессенджеров с фирменными цветами.

### Изменения
- `components/drone/DroneHeroStitch.tsx`
  - Mobile-описание в hero заменено на новый набор из 4 смысловых строк:
    - `С земли не видно главного...`
    - `Объекты с аэровидео продаются на 68% быстрее.`
    - `...FPV-технология.`
    - `Один полёт — контент...`
  - Блок с chevron и подписью переработан:
    - стрелка над текстом
    - подпись: `19 направлений — найдите своё · от 250 ₾`
    - блок поднят выше для предотвращения конфликта с нижней зоной экрана
  - Поведение staged reveal сохранено (fade-in).
- `components/drone/DroneServicesMobileList.tsx`
  - Уплотнён layout блока направлений:
    - уменьшены паддинги/гапы карточек
    - удалён нижний hint-блок
    - заголовок обновлён на `Направления съёмки`
  - Ссылки переключены на внутренние якоря карточек: `#service-[slug]`.
  - Для стабильной посадки по якорю добавлен `scroll-mt-20` на `#directions`.
  - Для нечётного количества элементов (19) последняя карточка растягивается на 2 колонки (убран пустой чёрный блок).
- `components/drone/DroneServicesStitch.tsx`
  - В карточках услуг вместо одной кнопки `Подробнее` добавлены 2 кнопки:
    - `Открыть услугу` (на `detailsHref`)
    - `Обсудить задачу` (на `#contact`)
  - Удалена debug-обёртка заголовка `id={10301}`.
- `components/drone/MobileBottomBar.tsx`
  - Буквы `W` / `T` заменены на SVG-иконки WhatsApp и Telegram.
  - Добавлен фирменный цвет и обводка:
    - WhatsApp: `#25D366`
    - Telegram: `#229ED9`
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по этому набору правок.

### Build
- `npm run build` — ✅ clean

### Status
- deployed
- Deployment URL: https://breus-media-v2.vercel.app

---

## 2026-04-10 (drone-service mobile hero typewriter + directions list)
### Session Summary
- В мобильной версии `/drone-service` hero переведён на typewriter-сценарий с поэтапным раскрытием описания/цены/стрелки.
- Добавлен отдельный mobile-only блок направлений между hero и карточками; существующий вводный trust-блок оставлен только для desktop.

### Изменения
- `components/drone/DroneHeroStitch.tsx`
  - Добавлен mobile-only слой `block md:hidden` с typewriter-текстом:
    - `АЭРОСЪЁМКА`
    - `ДЛЯ БИЗНЕСА`
    - `В ГРУЗИИ` (gold)
  - Реализована одноразовая печать через `useEffect + useState`:
    - 40ms на символ
    - 120ms на перенос строки
    - мигающий курсор `|` (gold), исчезает после завершения печати
  - Добавлены staged fade-in слои на mobile:
    - `+400ms` — 2 строки описания
    - `+800ms` — pill `от 250 ₾`
    - `+1200ms` — bounce chevron с якорем `#directions`
  - Существующий контент hero вынесен в `hidden md:block` (desktop без изменений).
  - Удалён мобильный chips-навигационный блок (`lg:hidden`) во избежание дублирования.
  - Нижняя hero-стрелка ограничена desktop (`hidden md:block`).
- `components/drone/DroneServicesMobileList.tsx` (new)
  - Добавлен mobile-only блок `id="directions"`:
    - заголовок + подзаголовок с количеством направлений
    - grid 2 колонки по всем `droneServiceItems`
    - ссылки на `item.primaryHref` (fallback `#contact`)
    - `ChevronRight` в пунктах и `ChevronDown` в hint-блоке
  - Добавлен нижний hint: `Карточки с описанием и ценами — ниже`.
- `app/drone-service/page.tsx`
  - Подключён и вставлен `<DroneServicesMobileList />` между hero и services.
  - Текущий вводный trust-блок после hero переведён в `hidden md:block` (desktop-only).
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по изменениям mobile hero/list.

### Build
- `npm run build` — ✅ clean

### Status
- local ready

---

## 2026-04-10 (drone-service L2 Perplexity audit fixes batch 2)
### Session Summary
- Для `/drone-service` добавлены новые контентные и CTA-слои по Perplexity-аудиту: вводный SEO-текст, trust strip, mid-page CTA, sticky CTA и mobile bottom bar.
- Проведён аудит `primaryHref` карточек направлений: проверены все 19 карточек, битые ссылки не обнаружены, для тонких маршрутов добавлены TODO-комментарии в data-файле.

### Изменения
- `app/drone-service/page.tsx`
  - Между hero и services добавлен inline-блок с вводным текстом и trust strip (`DJI Air 3S + Avata 2 · 4K · Тбилиси · Батуми · Кутаиси · от 250 ₾`)
  - Добавлен mid-page CTA после блока `DroneServicesStitch`:
    - текст: `Не нашли свою нишу?...`
    - кнопка: `Обсудить проект` → `#contact`
  - Подключены generic CTA-компоненты перед футером:
    - `<DroneStickyCta heroId="drone-service-hero" label="Обсудить съёмку" />`
    - `<MobileBottomBar primaryLabel="Обсудить съёмку" />`
  - Для корректного sticky-threshold hero обёрнут в контейнер с `id="drone-service-hero"`
- `components/drone/DroneStickyCta.tsx` (new)
  - Добавлен generic desktop sticky CTA с пропсами:
    - `heroId?: string`
    - `label?: string`
    - `contactId?: string`
    - `href?: string`
  - Поведение: появляется после hero и скрывается при достижении секции `#contact`
- `components/drone/MobileBottomBar.tsx` (new)
  - Добавлен generic mobile bottom bar с пропсами:
    - `primaryLabel?: string`
    - `contactHref?: string`
    - `whatsappHref?: string`
    - `telegramHref?: string`
  - Дефолтные ссылки: `#contact`, `https://wa.me/995574619393`, `https://t.me/breusmedia`
- `components/drone/droneServicesData.ts`
  - Выполнен аудит `primaryHref` 19 карточек: битых ссылок нет (0 замен на `#contact`)
  - Добавлены TODO-комментарии для тонких маршрутов:
    - `/drone-warehouses` (redirect alias)
    - `/drone-services/drone-brand-video` (тонкий server entrypoint)
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по batch 2.

### Build
- `npm run build` — ✅ clean

---

## 2026-04-09 (drone-service cards copy + local images relink)
### Session Summary
- На странице `/drone-service` выполнен крупный апдейт карточек: обновлены маркетинговые тексты пользователя и массово заменены изображения на локальные project assets.
- Данные карточек централизованно обновлены в `components/drone/droneServicesData.ts`.

### Изменения
- `components/drone/droneServicesData.ts`
  - Обновлены `category`, `description`, `price` для пакета карточек `/drone-service` по новому copy-брифу.
  - Переименован title карточки:
    - `Аэросьемка для авто и автосалонов` → `Автосалоны и шоурумы`
  - Для 16 карточек `image` переведены с внешних URL на локальные пути `/media/drone-service/*`:
    - `Недвижимость` → `/media/drone-service/real-estate-1.png`
    - `Мониторинг стройки` → `/media/drone-service/construction-monitoring-1.png`
    - `FPV Съёмка` → `/media/drone-service/fpv-2.png`
    - `Отели & Курорты` → `/media/drone-service/hotels-resorts-5.png`
    - `Рестораны` → `/media/drone-service/restaurants-3.png`
    - `Туризм и локации` → `/media/drone-service/tourism-6.png`
    - `Мероприятия` → `/media/drone-service/events-1.png`
    - `Инспекция объектов` → `/media/drone-service/object-inspection-from-territory-1.png`
    - `Мониторинг территорий` → `/media/drone-service/territory-monitoring-2.png`
    - `Съёмка интерьеров и складов` → `/media/drone-service/interiors-warehouses-1.png`
    - `Спорт комплексы` → `/media/drone-service/sport-complex-1.png`
    - `Реклама и бренд видео` → `/media/drone-service/brand-video-1.png`
    - `Автосалоны и шоурумы` → `/media/drone-service/auto-showroom-1.png`
    - `Агро и виноделие` → `/media/drone-service/agro-wine-1.png`
    - `Инспекция крыш` → `/media/drone-service/roof-inspection-1.png`
    - `Регулярные аэроотчёты` → `/media/drone-service/reporting-1.png`
- `public/media/drone-service/`
  - Добавлены соответствующие локальные изображения карточек (16 файлов, перечислены выше).
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя контекстная запись по этому апдейту.
- `CHANGELOG_ARCHIVE.md`
  - Добавлена эта append-only запись.

### Build
- Не запускался (контент и asset-path правки без изменения логики рендера компонентов).

---

## 2026-04-09 (drone-restaurants anchor audit force-reapply)
### Session Summary
- Проверен аудит якорей в целевой странице `/drone-services/drone-restaurants`: `#pricing` и `#contact` уже присутствуют на нужных корневых секциях.
- Для фиксации результата в истории выполнен force-touch секций без изменения поведения.

### Изменения
- `app/drone-services/drone-restaurants/page.tsx`
  - Секция `Пакеты и цены`: сохранён корневой `id="pricing"` с `scroll-mt-20 lg:scroll-mt-24` (JSX переоформлен в canonical multiline-вид)
  - Секция контакта с `DroneRestaurantsContactForm`: сохранён корневой `id="contact"` с `scroll-mt-20 lg:scroll-mt-24` (JSX переоформлен в canonical multiline-вид)
  - `id="faq"` не изменялся
- `components/shared/FaqSection.tsx`
  - Только проверка: `id` пробрасывается на корневой `<section>` (без правок в этом шаге)
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по force-reapply аудиту якорей
- `CHANGELOG_ARCHIVE.md`
  - Добавлена эта append-only запись

### Build
- `npm run build` — ✅ clean

---

## 2026-04-09 (drone-restaurants Perplexity + Cowork audit fixes)
### Session Summary
- Точечные SEO-правки по аудиту Perplexity: alt-теги, schema highPrice, визуальное сворачивание нижних FAQ-слоёв, коммерческие ключевые фразы.
- UX-правки по аудиту Cowork: починены якорные переходы #pricing / #contact / #faq, добавлен scroll-margin-top для sticky header.

### Изменения
- `app/drone-services/drone-restaurants/page.tsx`
  - formatExampleCards: 3 alt-тега заменены на уникальные описательные
  - serviceSchema.offers.highPrice: 2200 → 1300
  - Секция seoAnswers обёрнута в `<details>` с summary
  - Секция shortQA обёрнута в `<details>` с summary
  - seoAnswers: в ответ «Как дрон-съёмка помогает» добавлено «Видеосъёмка ресторана дроном»
  - PRE-CONTACT CTA: добавлена фраза «Заказать съёмку ресторана дроном в Тбилиси»
  - Секции #pricing и #contact: добавлен scroll-mt-20 lg:scroll-mt-24
  - FaqSection: anchor #faq использует корневой section c id, добавлен scroll-mt через компонент
- `components/shared/FaqSection.tsx`
  - Проверен проброс id; id={id} на корневом `<section>` присутствует
  - На корневой `<section>` добавлен `scroll-mt-20 lg:scroll-mt-24`
- `CONTEXT_NEXT_CHAT.md` — запись добавлена
- `CHANGELOG_ARCHIVE.md` — эта запись добавлена

### Build
- `npm run build` — ✅ clean

---

## 2026-04-09 (drone-restaurants Perplexity audit fixes)
### Session Summary
- Точечные SEO-правки по результатам аудита Perplexity: alt-теги, schema highPrice, визуальное сворачивание нижних FAQ-слоёв, добавление коммерческих ключевых фраз.

### Изменения
- `app/drone-services/drone-restaurants/page.tsx`
  - formatExampleCards: 3 alt-тега заменены на уникальные описательные
  - serviceSchema.offers.highPrice: 2200 → 1300
  - Секция seoAnswers обёрнута в `<details>` с summary
  - Секция shortQA обёрнута в `<details>` с summary
  - seoAnswers: в ответ «Как дрон-съёмка помогает» добавлено «Видеосъёмка ресторана дроном»
  - PRE-CONTACT CTA: добавлена фраза «Заказать съёмку ресторана дроном в Тбилиси»
- `CONTEXT_NEXT_CHAT.md` — запись добавлена
- `CHANGELOG_ARCHIVE.md` — эта запись добавлена

### Build
- `npm run build` — ✅ clean

---

## 2026-04-09 (drone-hotels parity sync + restaurant mobile pricing UX)
### Session Summary
- Страница отеля приведена к визуальной логике ресторана: синхронизированы hero-слои, блоки форматов, карточные секции и текстовые формулировки.
- Для restaurant pricing comparison добавлен мобильный режим без horizontal scroll.
- Карточки `Пакеты и цены` на ресторане уплотнены по высоте на мобильных экранах.

### Изменения
- `app/drone-hotels-tourism/page.tsx`
  - Удалён hero-бейдж `Hotels & Tourism Drone Content`.
  - H1 обновлён на `Аэросъёмка отелей и курортов в Тбилиси и по всей Грузии`.
  - Hero copy обновлён, длинные фрагменты разбиты на отдельные абзацы.
  - Обновлена карточка `Коротко` в hero (цена/тайминги/пункты).
  - Добавлен блок `Как это выглядит` с каруселью.
  - Добавлен блок `Примеры по форматам` с 3 карточками.
  - В секции `Что снимаем — и какую задачу это решает` обновлён текст и добавлены 5 карточек-результатов.
  - Удалена фраза `Это опция... Обсуждаем на брифе.` из FPV-абзаца.
  - В секции `Что вы получаете` блок файлов заменён на карточный `Как устроены файлы`.
  - Отель подключён к тем же изображениям, что используются в ресторане:
    - `@/services-images/drone-restaurants/final/1.png`
    - `@/services-images/drone-restaurants/final/2.png`
    - `@/services-images/drone-restaurants/final/3.png`
- `app/drone-services/drone-restaurants/page.tsx`
  - Заголовок секции проблем обновлён на `Что обычно говорят перед съёмкой?`.
  - Для `Сравнение пакетов` добавлен мобильный режим (`md:hidden`) без horizontal scroll: карточки по параметрам с 4 пакетами.
  - Desktop-таблица оставлена в `md:block`.
  - В `Пакеты и цены` уплотнены мобильные карточки:
    - `p-6 -> p-5` (mobile)
    - уменьшены mobile размеры заголовков, цены, подписи, notes и CTA
    - уменьшены mobile vertical gaps (`mt`, `space-y`)
- `app/drone-services/drone-restaurants/page.en.tsx`
  - Заголовок секции проблем обновлён на `What do people usually say before filming?`.
- `CONTEXT_NEXT_CHAT.md`
  - Добавлены верхние записи по этим изменениям.
- `CHANGELOG_ARCHIVE.md`
  - Добавлена эта append-only запись.

### Build
- `npm run build` — ✅ clean

---

## 2026-04-08 (gazeta NichesStack mobile rail touch-action handoff fix)
### Session Summary
- Устранён конфликт touch-жестов в mobile rail карточек на `/gazeta`: горизонтальный свайп по rail теперь явно помечен как `pan-x`.
- Изменение сделано точечно в контейнере с `servicesRailRef`, без изменения desktop-поведения и без вмешательства в существующую логику стрелок/inner-scroll.
- Контекстные файлы синхронизированы в рамках этой задачи.

### Изменения
- `components/gazeta/NichesStack.tsx`
  - На контейнер rail (`ref={servicesRailRef}` в мобильной ветке) добавлен inline style:
    - `touchAction: "pan-x"`
  - Ветка desktop не изменялась (`style` применяется только при `useMobileHorizontalServicesRail`).
- `DEBUG_KNOWN_ISSUES.md`
  - BUG-001 переведён в статус FIXED и перенесён в архив исправленных багов.
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по фиксу mobile rail touch-action.
- `CHANGELOG_ARCHIVE.md`
  - Добавлена эта append-only запись.

### Build
- `npm run build` — ✅ clean

---

## 2026-04-07 (drone-restaurants pricing comparison + short QA blocks)
### Session Summary
- В RU и EN версиях страницы `/drone-services/drone-restaurants` добавлены три новых структурных SEO/UX блока.
- После pricing + add-ons появился визуальный comparison layer для всех 4 пакетов и отдельный helper-блок для быстрого выбора.
- После `seoAnswers` добавлен компактный `shortQA` слой для AI-поиска и быстрых цитируемых ответов.

### Изменения
- `app/drone-services/drone-restaurants/page.tsx`
  - Добавлена константа `shortQA` с 7 короткими вопросами и ответами:
    - стоимость
    - что входит в съёмку
    - можно ли снимать внутри
    - сроки на объекте и выдача
    - разрешения
    - зачем ресторану дрон-видео
    - география съёмок
  - После `addonPricing` добавлена секция `Сравнение пакетов` с таблицей по 4 пакетам.
  - Сразу после таблицы добавлена секция `Как выбрать пакет`.
  - После секции `Подробные ответы на частые вопросы` и перед `Смежные услуги` добавлен блок `Коротко о главном`.
- `app/drone-services/drone-restaurants/page.en.tsx`
  - Добавлена константа `shortQA` с 7 короткими English Q&A для AI-search use case.
  - После `addonPricing` добавлена секция `Package comparison`.
  - Сразу после таблицы добавлена секция `How to choose`.
  - После секции `Detailed answers to common questions` и перед `Related services` добавлен блок `Quick answers`.
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по этому обновлению.
- `CHANGELOG_ARCHIVE.md`
  - Добавлена эта append-only запись.

### Build
- `npm run build` — ✅ clean

---

## 2026-04-07 (drone-restaurants package timing wording update)
### Session Summary
- В RU и EN версиях страницы `/drone-services/drone-restaurants` точечно обновлены формулировки времени на объекте внутри pricing-пакетов.
- Изменения ограничены только массивами `items` в `pricingCards`.
- Пакеты `Съёмка с готовым результатом / Full Package` не затрагивались.

### Изменения
- `app/drone-services/drone-restaurants/page.tsx`
  - В пакете `Полёт снаружи` строка времени заменена на `Около 1,5 часов на объекте — от подготовки до финального дубля`.
  - В пакете `Пролёт внутри (FPV)` строка времени заменена на `Около 1,5 часов на объекте — от подготовки до финального дубля`.
  - В пакете `Полная съёмка` строка времени заменена на `Около 2,5 часов на объекте — от подготовки до финального дубля`.
- `app/drone-services/drone-restaurants/page.en.tsx`
  - В пакете `Aerial Shot` строка времени заменена на `About 1.5 hours on site — from setup to final take`.
  - В пакете `FPV Fly-Through` строка времени заменена на `About 1.5 hours on site — from setup to final take`.
  - В пакете `Full Shoot` строка времени заменена на `About 2.5 hours on site — from setup to final take`.
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по этому обновлению.
- `CHANGELOG_ARCHIVE.md`
  - Добавлена эта append-only запись.

### Build
- Не запускался: 6 точечных copy-замен без структурных изменений

---

## 2026-04-07 (drone-restaurants SEO/GEO boost for RU+EN)
### Session Summary
- Для RU и EN версий страницы `/drone-services/drone-restaurants` добавлен новый SEO/GEO слой.
- Страница теперь имеет `hreflang`, `BreadcrumbList`, расширенное geo coverage в `serviceSchema`, GEO FAQ и отдельный районный блок по Тбилиси.
- В английской версии дополнительно уточнён hero/pricing/SEO copy, чтобы текст звучал компактнее и точнее.

### Изменения
- `app/drone-services/drone-restaurants/page.tsx`
  - В `metadata.alternates` добавлены `languages` для `ru` и `en`.
  - В metadata добавлен `twitter` блок (`summary_large_image`).
  - Добавлен `breadcrumbSchema` и подключён как отдельный JSON-LD script.
  - В `serviceSchema.areaServed` вместо одного `Place` добавлен массив городов:
    - `Tbilisi`
    - `Batumi`
    - `Kutaisi`
  - В `faqItems` добавлен новый вопрос `В каких районах Тбилиси вы снимаете?`
  - В `faqSchema` добавлен новый GEO question про районы Тбилиси.
  - После секции `Типичные ошибки...` добавлен новый блок `Где мы снимаем в Тбилиси` с district list.
- `app/drone-services/drone-restaurants/page.en.tsx`
  - В `metadata.alternates` добавлены `languages` для `ru` и `en`.
  - В metadata добавлен `twitter` блок (`summary_large_image`).
  - Добавлен `breadcrumbSchema` и подключён как отдельный JSON-LD script.
  - В `serviceSchema.areaServed` вместо одного `Place` добавлен массив городов:
    - `Tbilisi`
    - `Batumi`
    - `Kutaisi`
  - В `faqItems` добавлен новый GEO question `Which Tbilisi districts do you cover?`
  - В `faqSchema` добавлен новый GEO question `Which Tbilisi districts do you cover for restaurant filming?`
  - После секции `Common visual marketing mistakes for restaurants` добавлен новый блок `Where we shoot in Tbilisi` с district list.
  - Уточнён EN copy:
    - hero intro: `Photos and handheld video...`
    - hero delivery line: `We shoot, edit, and deliver...`
    - hero aside bullet: `We shoot and edit — you just publish`
    - `Aerial Shot` note переписан под direct use case
    - `seoAnswers` по срокам переформулирован в более concise English
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по этому обновлению.
- `CHANGELOG_ARCHIVE.md`
  - Добавлена эта append-only запись.

### Build
- `npm run build` — ✅ clean

---

## 2026-04-07 (drone-restaurants EN page + RU/EN header switch + hero overlap fix)
### Session Summary
- Для `/drone-services/drone-restaurants` создана отдельная английская версия страницы с адаптированным copy, EN metadata и переведённым schema.org.
- Верхний language switch на этой странице подключён к реальной навигации между RU и EN версиями.
- `SmartHeader` переведён в общий RU/EN режим: переведены sticky navigation labels, dropdown-меню, mobile menu и обе бегущие строки.
- После возврата ticker lines hero-контент на RU и EN версиях опущен ниже, чтобы заголовок больше не перекрывался бегущими строками.

### Изменения
- `app/drone-services/drone-restaurants/page.en.tsx`
  - Создан отдельный EN source file со всем основным контентом страницы.
  - Переведены и адаптированы hero, deliverables, process, pricing, FAQ, SEO answers, related services, contact block.
  - Сохранены термины `FPV`, `DJI Avata 2`, `Google Business Profile`, `Reels`, `Stories`, `TikTok`.
  - Пакеты адаптированы как:
    - `Aerial Shot`
    - `FPV Fly-Through`
    - `Full Shoot`
    - `Full Package`
  - `metadata`, `faqSchema`, `serviceSchema`, `localBusinessSchema` переведены на английский.
- `app/drone-services/drone-restaurants/en/page.tsx`
  - Добавлен реэкспорт для публичного EN route `/drone-services/drone-restaurants/en`.
- `app/drone-services/drone-restaurants/page.tsx`
  - Подключены `languageLinks` для `RU / EN` переключения.
  - Hero-top spacing увеличен до `pt-40 md:pt-48`, чтобы ticker lines не перекрывали заголовок.
- `components/gazeta/SmartHeader.tsx`
  - Добавлены optional props `initialLang` и `languageLinks`.
  - Введён общий RU/EN copy-layer для header labels, dropdown items, mobile menu и обеих ticker lines.
  - EN header теперь показывает:
    - `About`
    - `Industries`
    - `Services`
    - `AI Solutions`
    - `Discuss Project`
- `components/drone-restaurants/DroneStickyCta.tsx`
  - Добавлен optional prop `label` для локализации CTA.
- `components/drone-restaurants/MobileBottomBar.tsx`
  - Добавлен optional prop `primaryLabel` для локализации mobile CTA.
- `components/drone-restaurants/DroneRestaurantsContactForm.tsx`
  - Добавлены optional props для перевода labels/placeholders/submit button.
- `components/drone-restaurants/FormatExamplesSlideshow.tsx`
  - Добавлен optional prop `altTexts` для EN alt text.
- `components/drone/DroneFooterStitch.tsx`
  - Добавлены optional props для EN mission/menu/contact labels в футере.
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по этому обновлению.
- `CHANGELOG_ARCHIVE.md`
  - Добавлена эта append-only запись.

### Build
- `npm run build` — ✅ clean

---

## 2026-04-07 (drone-restaurants faq/seo/schema sync + pricing cleanup)
### Session Summary
- На странице `/drone-services/drone-restaurants` синхронизированы FAQ, SEO-ответы и schema.org под обновлённую ценовую и контентную матрицу.
- Убраны устаревшие формулировки про сырые файлы, venue, обработку фото как отдельный add-on и ограничительный тон в ответах про интерьерную съёмку.
- Дотянуты финальные copy-правки в pricing-блоке и вспомогательном блоке `Дополнительно по задаче`.

### Изменения
- `app/drone-services/drone-restaurants/page.tsx`
  - В `addonPricing` удалён пункт `10 обработанных фотографий: +60 ₾`.
  - В `faqItems` обновлены ответы и формулировки:
    - `Можно ли снимать внутри ресторана?`
    - `Где ещё можно использовать то, что мы снимем?`
    - `Сколько стоит аэросъёмка ресторана в Тбилиси?`
    - `Что входит в финальную выдачу файлов?`
  - В `seoAnswers` обновлены стоимость, формулировка `Она отвечает...`, ответ про интерьерную съёмку и вопрос/ответ про сроки готовности файлов.
  - В `faqSchema` синхронизированы ответы по цене, интерьерной съёмке и тому, что клиент получает после съёмки.
  - В блоке `Дополнительно по задаче` удалена нижняя фраза про сбор материалов под сайт, соцсети, Google Business Profile и presentation venue.
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по этому обновлению.
- `CHANGELOG_ARCHIVE.md`
  - Добавлена эта append-only запись.

### Build
- Не запускался отдельно после этого FAQ/SEO/schema mini-batch; последний полный `npm run build` по странице ранее проходил `✅ clean`

---

## 2026-04-07 (drone-restaurants pricing/content refinement + footer render cleanup)
### Session Summary
- На странице `/drone-services/drone-restaurants` проведена серия точечных copy/layout-уточнений без смены общей структуры страницы.
- Обновлены формулировки в блоках зон съёмки, процесса и пакетов, а pricing-карточки приведены к новой матрице текста.
- Дополнительно устранён TypeScript-конфликт в `DroneFooterStitch`, который остался после удаления пунктов футера.

### Изменения
- `app/drone-services/drone-restaurants/page.tsx`
  - В `Зоны съёмки` заменена строка на `FPV полёт сквозь пространство: детали интерьера в движении`.
  - В `Шаг 5 / Передача файлов` удалена фраза `Один раунд правок включён.`.
  - В секции `Пакеты и цены` заменены вводные абзацы под новую подачу.
  - Полностью обновлён контент 4 pricing-карточек:
    - `250 ₾` — аэросъёмка дроном с высоты
    - `350 ₾` — FPV-пролёт по залу
    - `500 ₾` — полная съёмка с воздуха + пролёт внутри
    - `от 900 ₾` — съёмка с воздуха + пролёт дроном внутри + монтаж и фото
  - У пакета `500 ₾` бейдж `Выгодно` перенесён к цене, чтобы освободить заголовочную область и визуально подтянуть цену по уровню к остальным карточкам.
  - Из пакета `от 900 ₾` убраны лишние формулировки про `всё под ключ`, разложенные папки и длинный explanatory note.
- `components/drone/DroneFooterStitch.tsx`
  - Убрана ветка `item.inactive` после того, как меню было сокращено до одной рабочей ссылки `Контакты`.
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по этому обновлению.
- `CHANGELOG_ARCHIVE.md`
  - Добавлена эта append-only запись.

### Build
- `npm run build` — ✅ clean

---

## 2026-04-07 (drone-restaurants format visuals dual placement)
### Session Summary
- Обновлён визуальный блок форматов на странице `/drone-services/drone-restaurants` по новой структуре из двух мест.
- В `Как это выглядит` теперь поочерёдная ротация трёх новых локальных изображений.
- Секция `Примеры по форматам` возвращена и показывает те же три изображения статичными карточками.

### Изменения
- `components/drone-restaurants/FormatExamplesSlideshow.tsx`
  - Создан client-компонент слайдера на локальных файлах:
    - `@/services-images/drone-restaurants/final/1.png`
    - `@/services-images/drone-restaurants/final/2.png`
    - `@/services-images/drone-restaurants/final/3.png`
  - Интервал смены слайдов: `3000ms`.
- `app/drone-services/drone-restaurants/page.tsx`
  - В блоке `Как это выглядит` удалена видео-заглушка и подключён `FormatExamplesSlideshow`.
  - Блок `Примеры по форматам` оставлен на странице и заполнен 3 статичными карточками на тех же новых изображениях.
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по этому обновлению.
- `CHANGELOG_ARCHIVE.md`
  - Добавлена эта append-only запись.

### Build
- `npm run build` — ✅ clean

---

## 2026-04-07 (drone-restaurants hero copy/layout refresh)
### Session Summary
- На странице `/drone-services/drone-restaurants` обновлён hero copy под новый текст.
- Убрана английская подпись над заголовком и переработан hero-лейаут для desktop-first восприятия.
- Текст увеличен и расширен по горизонтали, чтобы ключевой контент и CTA лучше помещались в первом экране.

### Изменения
- `app/drone-services/drone-restaurants/page.tsx`
  - Удалена строка `Restaurant Drone Filming in Tbilisi, Georgia`.
  - Заменён текстовый блок hero на новый copy (аэрофото/FPV, полный цикл, площадки публикации, итог по съёмочному дню).
  - Изменены отступы hero (`pt/pb`) и выравнивание контента (`items-start`) для более раннего входа заголовка и текста.
  - Текстовый блок расширен и увеличен по desktop (`max-w-none`, увеличенные `text-*`, `lg:columns-2`) для уменьшения вертикального роста.
  - CTA-блок (`Обсудить проект`, `Посмотреть цены`) смещён ближе к тексту (`mt-7`).
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись об этом обновлении.
- `CHANGELOG_ARCHIVE.md`
  - Добавлена эта append-only запись.

### Build
- Не запускался: copy + layout правка одного hero-блока

---

## 2026-04-07 (footer menu items removed sitewide)
### Session Summary
- Выполнено фактическое удаление неактуальных пунктов футера со всего сайта.
- Убраны `Портфолио`, `Оборудование`, `Карта полётов`; оставлен только рабочий пункт `Контакты`.
- Изменение внесено в общий футер-компонент, который подключён на страницах проекта.

### Изменения
- `components/drone/DroneFooterStitch.tsx`
  - В массиве пунктов меню удалены:
    - `Портфолио`
    - `Оборудование`
    - `Карта полётов`
  - `Контакты` (`href="#contact"`) оставлены без изменений.
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена запись о фактическом удалении пунктов меню.
- `CHANGELOG_ARCHIVE.md`
  - Добавлена эта append-only запись.

### Build
- Не запускался: точечная правка одного компонента футера

---

## 2026-04-07 (footer dead links sweep audit-only)
### Session Summary
- Выполнен повторный sweep всех футер-компонентов по задаче dead links.
- Подтверждено, что целевые пункты `Портфолио`, `Оборудование`, `Карта полётов` уже корректно неактивны в `DroneFooterStitch`.
- Код не менялся; синхронизированы только контекстные документы.

### Изменения
- `components/drone/DroneFooterStitch.tsx`
  - Подтверждено состояние без новых правок: три пункта рендерятся как `span` с `className="text-white/40 cursor-default"`.
  - `Контакты` остаётся рабочей ссылкой `href="#contact"`.
- `components/drone/DroneFooter.tsx`
  - Проверен: целевые пункты (`Портфолио`, `Оборудование`, `Карта полётов`) отсутствуют, изменений не требовалось.
- `app/real-estate-2/page.tsx`
  - Проверен inline footer: целевые пункты отсутствуют; найденные `href="#"` относятся к social-кнопкам формы и вне scope задачи.
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя audit-only запись.
- `CHANGELOG_ARCHIVE.md`
  - Добавлена эта append-only запись.

### Build
- Не запускался: doc-only фиксация, кодовых изменений нет

---

## 2026-04-07 (footer dead links class fix + 360-tour-restaurants route fix)
### Session Summary
- Точечно обновлён общий дрон-футер без изменения рабочей ссылки `Контакты`.
- Исправлена битая ссылка на 360° тур ресторана на странице `drone-restaurants`.
- Контекстные файлы синхронизированы в тот же коммит.

### Изменения
- `components/drone/DroneFooterStitch.tsx`
  - Для неактивных пунктов `Портфолио`, `Оборудование`, `Карта полётов` добавлен класс `cursor-default` на `span`.
- `app/drone-services/drone-restaurants/page.tsx`
  - `href` related service обновлён с `/360-tour-services/360-tour-restaurants` на `/360-tour-restaurants`.
- `CONTEXT_NEXT_CHAT.md`
  - Верхний контекст обновлён под этот точечный patch.
- `CHANGELOG_ARCHIVE.md`
  - Добавлена эта запись.

### Build
- Не запускался: не требовалось для двух точечных ссылочных правок

---

## 2026-04-06 (drone-restaurants visuals + footer cleanup)
### Session Summary
- Страница `/drone-services/drone-restaurants` усилена визуально без изменения цен, FAQ, processSteps и metadata.
- Hero переведён на автоматическое слайдшоу, добавлены два video/image placeholder-блока и обновлён блок папок.
- Футер очищен от мёртвых ссылок, документация синхронизирована в тот же коммит.

### Изменения
- `app/drone-services/drone-restaurants/page.tsx`
  - Hero background заменён на отдельный slideshow-компонент.
  - Сразу после hero добавлен `VIDEO_SLOT` placeholder с play-overlay.
  - После секции deliverables добавлен блок «Примеры по форматам» с тремя визуальными карточками.
  - Блок «Как организованы файлы» заменён на карточки папок.
- `components/drone-restaurants/HeroSlideshow.tsx`
  - Создан client-компонент с 4 слайдами, автосменой каждые 4 секунды и fade transition `opacity`.
- `components/drone/DroneFooterStitch.tsx`
  - `Портфолио`, `Оборудование`, `Карта полетов` переведены в неактивные `span`.
  - `Контакты` исправлены на рабочий якорь `#contact`.
- `CONTEXT_NEXT_CHAT.md`
  - Контекст обновлён под visual patch на странице ресторанов.
- `CHANGELOG_ARCHIVE.md`
  - Добавлена эта запись.

### Build
- `npm run build` — ✅ clean

---

## 2026-04-04 (restaurant + hotel pricing patch)
### Session Summary
- Синхронизирована ценовая матрица на двух страницах: ресторан и отель.
- Старый deliverables-формат карточек заменён на упрощённую pricing-структуру с `subtitle`, `note`, `popular`.
- Документация обновлена в тот же коммит, что и код.

### Изменения
- `app/drone-services/drone-restaurants/page.tsx`
  - Обновлён тип пакетов и полностью заменён `pricingCards`.
  - Обновлён `addonPricing`.
  - Переписан JSX карточек пакетов под новую структуру данных.
  - Hero aside обновлён на `от 250 ₾`.
  - FAQ / SEO / schema синхронизированы с новой ценовой матрицей.
- `app/drone-hotels-tourism/page.tsx`
  - Обновлён тип пакетов и полностью заменён `pricingCards`.
  - `addonItems` упрощён до строкового `addonPricing`.
  - Переписан JSX карточек и add-ons под новую структуру.
  - Hero aside обновлён на `от 250 ₾`.
  - FAQ / schema синхронизированы с новой ценовой матрицей.
- `CONTEXT_NEXT_CHAT.md`
  - Контекст обновлён под новый pricing-patch.
- `CHANGELOG_ARCHIVE.md`
  - Добавлена эта запись.

### Build
- `npm run build` — ✅ clean

---

## 2026-04-04 (drone-restaurants hero aside micro-patch + docs refresh)
### Session Summary
- В `app/drone-services/drone-restaurants/page.tsx` точечно обновлён hero aside блок «КОРОТКО».
- Формулировка про выдачу файлов переведена на «Полёт + видеофайлы. Монтаж — отдельно.».
- Время выдачи в aside изменено на «от 24 ч».
- Обновлены сопровождающие контекстные файлы: `CONTEXT_NEXT_CHAT.md` и этот архив.

### Build
- `npm run build` — ✅ clean

---

## 2026-04-02 — Consolidation Audit: About/Trust/Process blocks
#### Session Summary
- Проведён полный аудит наличия About/trust/process блоков в текущей ветке `main`.
- Все требуемые компоненты подтверждены в `main` — интеграция из других веток не потребовалась.
- Подтверждены:
  - `components/gazeta/AboutSection.tsx` ✓
  - `components/gazeta/HowWeWorkSection.tsx` ✓
  - `components/gazeta/ExperienceTrustSection.tsx` ✓
  - `app/about/page.tsx` (460 строк) ✓
  - SmartHeader: ссылка "О Нас" → `/about` (строка 196) ✓
  - `/gazeta` структура: Hero → Marquee → AboutSection → HowWeWorkSection → ExperienceTrustSection → NichesStack ✓
- Остановлены все стейл-серверы; запущен единственный dev-сервер на порту `3200`.
- Local: http://localhost:3200 | LAN/mobile: http://192.168.1.2:3200

#### Commits
- (doc-only сессия, код уже был в main — новых кодовых коммитов не потребовалось)

#### Technical Notes
- Ветки `backup-31mar-2026`, `claude/cool-cannon`, `claude/ecstatic-morse`, `claude/musing-swartz` существуют, но весь нужный код уже влит в `main`.
- Ветка `main` = единственный канонический источник истины.

#### Release Notes
- Статус: local only, no deploy.
- Сервер: http://localhost:3200 (desktop), http://192.168.1.2:3200 (LAN/mobile).

---

## 2026-04-02 (DebugWrapper h-full fix — hero video fills screen)
### Session Summary
- Fixed dark empty band above hero video on /gazeta
- Root cause: DebugWrapper's inner debug-content div was not inheriting h-full from wrapper

### Изменения
- `components/debug/DebugWrapper.tsx` — `data-debug-content` div now conditionally adds `h-full` when wrapper className contains `h-full`
  - This fixes any DebugWrapper-wrapped full-height containers in debug mode
  - Production mode (no debug): unaffected (DebugWrapper renders Fragment or plain div)

### Build
- ○ /gazeta (Static) ✓, full clean build

## 2026-04-02 (Hero poster generated from video frame)
### Session Summary
- Extracted a JPEG poster from the first strong frame of the hero video
- No code changes — HeroSection.tsx already had the correct poster path wired

### Изменения
- `public/media/hero/posters/breus-hero-demo-poster.jpg` — создан (1920×1088 JPEG, ~505KB)
  - Кадр: t=0.5s из `breus-hero-demo.mp4`, извлечён через VLC CLI
  - Путь уже прописан в `HeroSection.tsx` (`poster="/media/hero/posters/breus-hero-demo-poster.jpg"`)
  - Замена: заменить файл по тому же пути, код не трогать

### Build
- No code changes; existing build is clean

## 2026-04-02 (Hero media structure + local video wiring)
### Session Summary
- Created public folder structure for hero media assets
- Wired local video path into HeroSection.tsx, replacing Pixabay CDN placeholder

### Изменения
- `public/media/hero/video/` — создана (пустая, ожидает `breus-hero-demo.mp4`)
- `public/media/hero/posters/` — создана (пустая, ожидает `breus-hero-demo-poster.jpg`)
- `components/gazeta/HeroSection.tsx` — `<video>` переключён на `/media/hero/video/breus-hero-demo.mp4`
  - `poster="/media/hero/posters/breus-hero-demo-poster.jpg"` добавлен
  - autoPlay / loop / muted / playsInline сохранены
  - Fallback: отсутствие файла → poster/чёрный фон, лаяут не ломается
  - Swap: заменить файл, код не трогать

### Build
- ○ /gazeta (Static) ✓

## 2026-04-02 (Visual Asset Inventory Audit)
### Session Summary
- Read-only audit of visual assets across `/gazeta`, key L2 hubs, representative L3 pages
- No code changes made

### Что выявлено
- `/public/` содержит только 6 SVG-иконок — ноль фото, ноль видео, ноль портфолио
- 80+ Unsplash URL захардкожены в data-файлах и конфигах — весь визуал стоковый
- 2 hero-video элемента указывают на один Pixabay-плейсхолдер (природа, не связано с агентством)
- Единственная страница с реальным видео: `/promo-video/promo-hotel` (YouTube embed)
- Структурно сайт готов принять реальные ассеты — замена URL, не рефакторинг

### Что задокументировано
- `BREUS_MEDIA_VISUAL_ASSET_INVENTORY.md` — создан
  - 7 разделов: executive summary, сильные/слабые зоны, безопасные точки вставки, плейсхолдеры, матрица страниц, рекомендованный batch
  - Матрица: 14 страниц × 5 полей (visual state, empty slot, asset type, priority, notes)
  - Appendix: полный список video src, содержимое /public/, паттерны URL размеров

### Приоритет следующего batch
1. Заменить hero-video в HeroSection.tsx (Pixabay → демо-рил Breus Media)
2. Добавить YouTube embed на 2–3 promo-video L3 (по образцу promo-hotel)
3. Заменить 3–5 niche hero img в NichesStack реальными проектными фото

## 2026-04-02 (/gazeta — блок «Как мы работаем» + нишевой опыт)
### Session Summary
- Добавлен компактный блок «Как мы работаем» на `/gazeta` перед FAQ/contact
- Добавлен блок нишевого опыта «ExperienceTrustSection» (12 ниш, сетка 3-col)

### Что изменено
- `components/gazeta/HowWeWorkSection.tsx` — создан (4 шага процесса)
  - 01: Бриф и задача — «Начинаем с вопросов: что продаётся, кому, где и в какие сроки»
  - 02: Исследование — ниша, конкуренты, форматы; AI как слой ускорения
  - 03: Производство — съёмка / обработка / монтаж по ТЗ
  - 04: Упаковка и сдача — горизонталь, вертикаль, обложки, адаптации
  - framer-motion whileInView, DebugWrapper id={26}
- `components/gazeta/ExperienceTrustSection.tsx` — создан (12 нишевых контекстов)
  - Сетка 3-col, каждая карточка: icon + название + описание
  - DebugWrapper id={28}
- `app/gazeta/page.tsx` — добавлены HowWeWorkSection + ExperienceTrustSection между AboutSection и NichesStack

### Build
- ○ /gazeta (Static) ✓ — чистая сборка без ошибок

## 2026-04-02 (/about — полная страница «О студии»)
### Session Summary
- Создана полная B2B-страница `/about` как самостоятельный роут
- 9 секций: Hero, Who We Are, Approach, What We Do, AI Layer, Experience Areas, Process, Geography, CTA
- SmartHeader «О Нас» теперь ведёт на `/about` (ранее: `#market-reality`)
- Страница — server component (нет `"use client"`), статически пре-рендерится

### Что изменено
- `app/about/page.tsx` — создан с нуля (301 строка)
  - Metadata: title + description + canonical
  - Hero: заголовок «Визуальное производство для бизнеса», подзаголовок, WA/TG CTA
  - Who We Are: 2-колонки — текст + 4 карточки (Форматы, Ниши, География, Языки)
  - Approach: 4 карточки с номерами (01–04)
  - What We Do: 6 формат-карточек + ссылки на L2-страницы
  - AI Layer: 2-колонки — тезис + 6 bullet-пунктов применения AI
  - Experience Areas: 16 тегов реального опыта (без fake-кейсов)
  - Process: 5 последовательных шагов
  - Geography: 3 карточки (Тбилиси, Удалённые, Языки)
  - CTA: финальный блок с gold border, WA primary, TG secondary
  - DebugWrapper IDs: 20100–21000
- `components/gazeta/SmartHeader.tsx`:
  - `aboutHref` теперь всегда `/about` (убрана логика isLanding ? "#market-reality" : "/gazeta#market-reality")

### Структура секций
| ID | Секция |
|----|--------|
| 20100 | Hero |
| 20200 | Who We Are |
| 20300 | Approach |
| 20400 | What We Do |
| 20500 | AI Layer |
| 20600 | Experience Areas |
| 20700 | Process |
| 20800 | Geography |
| 20900 | CTA |
| 21000 | Footer |

### Параметры
- Фон: `#080808` / `#0D0D0D` (чередование)
- Акцент: `#D4AF37` (золото)
- Borders: `#2a2a2a`
- Нет видео, нет анимаций framer-motion, нет `"use client"`
- Страница: ○ /about (Static) в build

### Build
- `○ /about` — Static, без ошибок

## 2026-04-02 (About Section — /gazeta)
### Session Summary
- Добавлен компактный блок «О студии» на главную страницу `/gazeta`
- Позиция: после MarqueeSection, перед NichesStack
- Тон: серьёзный, B2B, аналитический — без fake-метрик, логотипов и раздутых формулировок

### Что изменено
- `components/gazeta/AboutSection.tsx` — новый компонент:
  - Eyebrow badge «О студии»
  - Заголовок: «Производство контента, которое работает на задачу.»
  - 3 коротких абзаца: позиционирование, арсенал + подход, открытость к нестандартным нишам
  - CTA «О студии подробнее» → `/about` (ArrowUpRight icon)
  - framer-motion `whileInView` анимации, `DebugWrapper id={25}`
  - Акцент `#D4AF37`, фон `bg-black`, тонкие горизонтальные бордеры
- `app/gazeta/page.tsx` — импорт и вставка `<AboutSection />` между MarqueeSection и NichesStack

### Параметры блока
| Параметр | Значение |
|----------|---------|
| DebugWrapper ID | 25 |
| Heading | «Производство контента, которое работает на задачу.» |
| CTA label | «О студии подробнее» |
| CTA href | `/about` |
| Анимации | whileInView, once: true, stagger 80ms |
| Фон | bg-black |
| Акцент | #D4AF37 |

### Файлы изменены
- `components/gazeta/AboutSection.tsx` (новый)
- `app/gazeta/page.tsx`
- `CONTEXT_NEXT_CHAT.md`
- `CHANGELOG_ARCHIVE.md`

## 2026-04-01 (Hero Title Staggered Reveal)
### Session Summary
- Добавлена cinematic staggered letter-reveal анимация для заголовка `Breus Media` на главной странице `/gazeta`
- Эффект: каждая буква поднимается снизу (y 24px → 0) + fade in, с задержкой 55ms между буквами слева направо
- Scroll-кинетика (shrink + translate вверх → логотип) не затронута

### Что изменено
- `components/gazeta/HeroSection.tsx`:
  - Добавлен импорт `useReducedMotion` из framer-motion
  - `TITLE_CHARS` константа — `"Breus Media".split("")` вне компонента
  - `motion.h1` children заменены на `TITLE_CHARS.map()` → `motion.span` с stagger
  - `aria-label="Breus Media"` добавлен на h1 для accessibility при letter-split
  - Пробел между словами — `"\u00A0"` внутри `inline-block` span

### Параметры анимации
| Параметр | Значение |
|----------|---------|
| Entrance | `opacity: 0→1`, `y: 24→0` |
| Duration | 0.6s |
| Stagger delay | 55ms per letter |
| Ease | `[0.22, 1, 0.36, 1]` (custom ease-out quint) |
| Reduced motion | `initial` = конечное состояние, `delay: 0` |

### Файлы изменены
- `components/gazeta/HeroSection.tsx`
- `CONTEXT_NEXT_CHAT.md`
- `CHANGELOG_ARCHIVE.md`

### Build: ✅ чистый (tsc --noEmit, 0 новых ошибок)

---

## 2026-04-01 (AI Entry Routing — кнопка 204)
### Session Summary
- SmartHeader кнопка `AI Решения` (id 204) перенаправлена на `/ai-visualization-service`
- Временное решение: AI Content и AI Solutions шарят одну страницу до расширения AI-семьи

### Что изменено
- `components/gazeta/SmartHeader.tsx`: `Link href` кнопки 204 — `gazetaDetailRoutes.aiContent` → `/ai-visualization-service` (hardcoded)

### AI entry points затронуты
| Entry point | Было | Стало |
|-------------|------|-------|
| SmartHeader кнопка 204 `AI Решения` | `/gazeta/ai-content` | `/ai-visualization-service` |

### /gazeta/it проверка
- Код: `app/gazeta/it/page.tsx` уже содержит `redirect("/business-service")` — изменений не требовалось
- Статус: только restart/deploy нужен если сервер не запущен с последним билдом

### Файлы изменены
- `components/gazeta/SmartHeader.tsx`
- `CONTEXT_NEXT_CHAT.md`
- `CHANGELOG_ARCHIVE.md`

### Build: ✅ чистый

---

## 2026-04-01 (IT Routing Cleanup)
### Session Summary
- `/gazeta/it` удалён из активного user journey — вместо него IT трафик идёт на `/business-service`
- Временное решение: IT и Business намеренно шарят одну страницу (обсуждение-first L2 hub)

### Что изменено
- `constants/gazetaRoutes.ts`: `gazetaDetailRoutes.it` `/gazeta/it` → `/business-service`
  - Автоматически фиксирует: `gazetaNicheLandingRoutes["07"]`, IT nav item в `gazetaIndustryNavItems`
- `app/gazeta/it/page.tsx`: создан новый файл — статический `redirect("/business-service")` — overrides dynamic [slug] handler для прямых URL-посетителей

### IT entry points затронуты
| Entry point | Было | Стало |
|-------------|------|-------|
| `gazetaDetailRoutes.it` | `/gazeta/it` | `/business-service` |
| `gazetaNicheLandingRoutes["07"]` (NichesStack screenLink + allServicesCard) | `/gazeta/it` | `/business-service` |
| SmartHeader `gazetaIndustryNavItems` IT item | `/gazeta/it` | `/business-service` |
| Прямой URL `/gazeta/it` | gazeta slug page (IT config) | redirect → `/business-service` |

### Файлы изменены
- `constants/gazetaRoutes.ts`
- `app/gazeta/it/page.tsx` (создан)
- `CONTEXT_NEXT_CHAT.md`
- `CHANGELOG_ARCHIVE.md`

### Build: ✅ чистый (84/84 страниц)

---

## 2026-04-01 (businessService Simplification + Gazeta Final Form Fix)
### Session Summary
- `businessService` переведён из fake catalog (6 карточек, 3 без href) в discussion-first broad entry page (3 честных карточки).
- Дублирование финальной формы на `/gazeta` подтверждено и исправлено.

### businessService — что изменено (`constants/l2DirectionConfigs.ts`)
- `h1`: «…объектов» → «…проектов»
- `intro`: добавлена фраза «Если ваша ниша не в списке — расскажите о задаче, подберём формат вместе»
- `heroSubtitle`: заменён на discussion-first copy про структурное сходство бизнес-задач
- `heroSupportingLine`: «Даже если ваша ниша не вписывается…» — invitation to discuss
- `servicesHeading`: «Услуги для бизнеса…» → «Форматы, которые работают для бизнеса»
- Карточки 2, 5, 6 удалены (`kontent-sayta-reklamy`, `semka-prostranstva-obekta`, `ai-upakovka-kontenta`) — у них не было valID L3 href, они создавали видимость fake catalog
- Остались 3 честных карточки: `imidzhevoe-video-biznesa` → `/promo-video/promo-business`, `reels-shorts` → `/reels-promo/reels-business`, `tury-360` → `/360-tour-business`
- `contact.title`: «ОБСУДИМ КОНТЕНТ…» → «РАССКАЖИТЕ О СВОЁМ ПРОЕКТЕ»
- `contact.description`: discussion-first, «даже если ниша не в списке — обсудим и найдём формат»
- `contact.serviceOptions`: упрощён до 5 широких вариантов

### Gazeta final form duplication — что исправлено (`app/gazeta/page.tsx`)
- **Подтверждено**: `FinalFormSection` (labeled «09 — Форма связи») рендерилась поверх `NichesStack`, который уже содержал step-09 (FAQ) и step-10 (contact form, `id="contact"`, `zIndex: 100`)
- **Исправление**: `<FinalFormSection />` и его import удалены из `app/gazeta/page.tsx`
- Стек NichesStack сохранён полностью; contact path через step-10 не затронут
- Импорт `FinalFormSection` убран из файла

### Файлы изменены
- `constants/l2DirectionConfigs.ts`
- `app/gazeta/page.tsx`
- `CONTEXT_NEXT_CHAT.md`
- `CHANGELOG_ARCHIVE.md`

---

## 2026-04-01 (businessService Product Decision Audit)
### Session Summary
- Проведён ручной product decision audit для 3 оставшихся карточек `businessService` без `primaryHref`.
- Код не изменялся — только документирование решений.
- Артефакт: `BREUS_MEDIA_BUSINESSSERVICE_REMAINING_DECISIONS.md`

### Решения по карточкам

| Card slug | Title | Decision | Обоснование |
|-----------|-------|----------|-------------|
| `kontent-sayta-reklamy` | Контент для сайта и рекламы | NEEDS_NEW_L3 | Landing/Ads/Performance intent отличен от brand video; нет существующей страницы покрывающей performance-контент |
| `semka-prostranstva-obekta` | Съёмка пространства / объекта | NEEDS_MANUAL_PRODUCT_MERGE | Компонент brand video пакета, не отдельный продукт; нужно расширить `/promo-video/promo-business`, затем линковать |
| `ai-upakovka-kontenta` | AI-упаковка контента | NEEDS_NEW_L3 | Естественный 3-й член семьи ai-content (hotel + tourism + business); чистый паттерн для создания |

### Статус businessService
- Связано: 3/6 (`imidzhevoe-video-biznesa`, `reels-shorts`, `tury-360`)
- Без href (решения приняты): 3/6 (`kontent-sayta-reklamy`, `semka-prostranstva-obekta`, `ai-upakovka-kontenta`)

### Рекомендованная последовательность следующих batches
- **D1** (минимальный): создать `/ai-content/business-ai-content` → businessService 3/6 → 4/6
- **D2**: расширить `/promo-video/promo-business` + линковать `semka-prostranstva-obekta` → 4/6 → 5/6
- **D3**: создать `/promo-video/promo-business-ads` → 5/6 → 6/6 (полная связность)

---

## 2026-04-01 (Coverage Gap Batch C)
### Session Summary
- Закрыты 4 карточки NEEDS_L3 из Coverage Gap Audit: создано 2 новые L3 страницы для бизнес-ниши.
- Все 4 `primaryHref` привязаны в `constants/l2DirectionConfigs.ts`.
- Build чистый.

### Что создано

#### Новые страницы

**C1 — `/reels-promo/reels-business`** (~380 строк)
- Reels для бизнеса: бренды, сервисы, личный бренд, коммерческие объекты.
- Паттерн: семья `reels-promo` (reels-restaurant как эталон).
- Пакеты: Basic 1 200 ₾ (6 роликов), Standard 1 600 ₾ (8 + Caption Bank), Full 2 000 ₾ (10 + реклама).
- FAQ: beginner + money, long-tail answers, short Q&A, myths, glossary.

**C2 — `/promo-video/promo-business`** (~420 строк)
- Имиджевое видео бизнеса: команда, пространство, ценностное предложение.
- Паттерн: семья `promo-video` (promo-restaurant как эталон).
- Пакеты: Basic 600 ₾, Standard 1 000 ₾, Full 1 500 ₾.
- FAQ: beginner + commercial, long-tail answers, short Q&A, myths, glossary.

### Что изменено

#### `constants/l2DirectionConfigs.ts` — 4 новых primaryHref

| Хаб | Card slug | primaryHref |
|---|---|---|
| reelsService | `reels-biznes` (card 7) | `/reels-promo/reels-business` |
| promoVideoService | `promo-video-biznes` (card 7) | `/promo-video/promo-business` |
| businessService | `imidzhevoe-video-biznesa` (card 1) | `/promo-video/promo-business` |
| businessService | `reels-shorts` (card 3) | `/reels-promo/reels-business` |

### Статус businessService после Batch C
- Связано: 3/6 карточек (`imidzhevoe-video-biznesa`, `reels-shorts`, `tury-360`)
- Без href: 3/6 (`kontent-sayta-reklamy`, `semka-prostranstva-obekta`, `ai-upakovka-kontenta`) — NEEDS_MANUAL_PRODUCT_DECISION

---

## 2026-04-01 (Coverage Gap Audit)
### Session Summary
- Проведён полный аудит пробелов покрытия L3-страниц по всем 10 L2-хабам.
- Найдено и классифицировано 11 карточек без `primaryHref` + 1 soft-mismatch.
- Сформированы рекомендации по следующему Batch C и продуктовым решениям.
- Изменения в код не вносились — только документирование.

### Классификация пробелов

| Хаб | Card slug | Заголовок | Статус |
|---|---|---|---|
| reelsService | `reels-biznes` | Reels для бизнеса | NEEDS_L3 → `/reels-promo/reels-business` |
| promoVideoService | `promo-video-biznes` | Промо-видео для бизнеса | NEEDS_L3 → `/promo-video/promo-business` |
| businessService | `imidzhevoe-video-biznesa` | Имиджевое видео бизнеса | NEEDS_L3 → `/promo-video/promo-business` |
| businessService | `reels-shorts` | Reels и Shorts | NEEDS_L3 → `/reels-promo/reels-business` |
| tourismService | `kontent-glemping-baza` | Контент для глэмпинга / базы | CAN_STAY_HUB_ONLY |
| clinicsService | `kontent-esteticheskih-uslug` | Контент для эстетических услуг | CAN_STAY_HUB_ONLY |
| clinicsService | `ai-upakovka-kontenta` | AI-упаковка контента | SHOULD_LINK_TO_EXISTING_HUB (soft-mismatch, tourism fallback) |
| restaurantsService | `ai-upakovka-menyu-opisaniy` | AI-упаковка меню и описаний | NEEDS_MANUAL_PRODUCT_DECISION |
| autoService | `ai-upakovka-obyavleniy` | AI-упаковка объявлений | NEEDS_MANUAL_PRODUCT_DECISION |
| businessService | `kontent-sayta-reklamy` | Контент для сайта и рекламы | NEEDS_MANUAL_PRODUCT_DECISION |
| businessService | `semka-prostranstva-obekta` | Съёмка пространства / объекта | NEEDS_MANUAL_PRODUCT_DECISION |
| businessService | `ai-upakovka-kontenta` | AI-упаковка контента | NEEDS_MANUAL_PRODUCT_DECISION |

### Рекомендованный следующий batch (Batch C)
- C1: `/reels-promo/reels-business` — закрывает `reelsService.reels-biznes` + `businessService.reels-shorts`
- C2: `/promo-video/promo-business` — закрывает `promoVideoService.promo-video-biznes` + `businessService.imidzhevoe-video-biznesa`

### Файл-артефакт
- `BREUS_MEDIA_COVERAGE_GAP_AUDIT.md`

---

## 2026-04-01 (Card/Binding Consistency Batch B)
### Session Summary
- Проверены 7 карточек без `primaryHref` в `businessService` (5 штук) и `reelsService` (2 штуки).
- Исправлена 1 карточка: `reelsService.reels-nedvizhimost` → `/reels-promo/reels-real-estate`.
- 6 карточек оставлены без `primaryHref` — канонические L3 страницы не существуют.
- Изменения данные-only: нет редизайна, нет правки цен, нет нормализации CTA.
- Build чистый.

### Что изменено

#### `constants/l2DirectionConfigs.ts` — reelsService

**B1 — reels-nedvizhimost (card 1):**
- Было: нет `primaryHref`
- Стало: `primaryHref: '/reels-promo/reels-real-estate'` (страница существует)

### Оставлено без href (L3 страница не существует)

| Хаб | Card slug | Причина |
|---|---|---|
| reelsService | reels-biznes (card 7) | `/reels-promo/reels-business` не существует |
| businessService | imidzhevoe-video-biznesa (card 1) | `/promo-video/promo-business` не существует |
| businessService | kontent-sayta-reklamy (card 2) | нет generic content-for-ads L3 |
| businessService | reels-shorts (card 3) | `/reels-promo/reels-business` не существует |
| businessService | semka-prostranstva-obekta (card 5) | нет space-shooting L3 |
| businessService | ai-upakovka-kontenta (card 6) | нет business-specific AI content L3 |

### Не тронуто
- Все существующие `primaryHref` в `businessService` (card 4: `/360-tour-business`) — без изменений
- Все существующие `primaryHref` в `reelsService` (cards 2,3,4,5,6,8) — без изменений
- Ценообразование — без изменений

---

## 2026-04-01 (Card/Binding Consistency Batch A)
### Session Summary
- Исправлены 2 подтверждённых неверных L3 href в `clinicsService` (`l2DirectionConfigs.ts`).
- Изменения данные-only: нет редизайна, нет правки цен, нет широкой нормализации карточек.
- Build чистый.

### Что изменено

#### `constants/l2DirectionConfigs.ts` — clinicsService

**A1 — ai-upakovka-kontenta (card 6):**
- Было: `primaryHref: '/ai-content/hotel-ai-descriptions'` (неверная hotel-family страница)
- Стало: `primaryHref: '/ai-content/tourism-ai-packaging'` (ближайший существующий AI Content вариант)

**A2 — kontent-esteticheskih-uslug (card 5):**
- Было: `primaryHref: '/promo-video/clinic-interior'` (дублировало href card 3 `semka-interera-kabinetov`)
- Стало: поле `primaryHref` удалено (нет уникальной L3 страницы для beauty/skin/dental/wellness)

### Не тронуто
- Cards 1–4, 7 в clinicsService — hrefs без изменений
- Ценообразование — без изменений
- Все другие L2 хабы — без изменений

---

## 2026-04-01 (Package Matrix Batch A recovery)
### Session Summary
- Обнаружено: коммит `cd591f2` (Package Matrix Batch A) отсутствовал на `main` после последующих коммитов.
- Восстановлены изменения вручную — без rollback, без потери более новых фиксов (form UX, analytics, routes/CTA).
- 16 кодовых файлов изменены (все контентные, нет архитектурных изменений).

### Что изменено

#### 360° tour pages (6 файлов) — FAQ hosting/storage wording
- `app/360-tour-auto/page.tsx`
- `app/360-tour-business/page.tsx`
- `app/360-tour-clinics/page.tsx`
- `app/360-tour-hotels/page.tsx`
- `app/360-tour-restaurants/page.tsx`
- `app/360-tour-tourism/page.tsx`

Вопрос "Где хранится тур?" и "Нужно ли платить ежемесячно за хостинг?" — смягчены. Было: жёсткое обещание бесплатного хостинга в пакете. Стало: передаём материалы, размещение согласуем; длительное хранение = support-опция.

#### drone-hotels-tourism — удалён trust-lowering placeholder
- `app/drone-hotels-tourism/page.tsx`: удалён абзац «Реальные кейсы Breus Media появятся после первых проектов. Свяжитесь — обсудим пилотный проект на выгодных условиях.»

#### drone-reporting — PDF add-on label
- `app/drone-services/drone-reporting/page.tsx`: «При заказе сводки: PDF-отчёт...» → «PDF-отчёт ... доступен как add-on к любому выезду (+100 ₾).»

#### reels pages (8 файлов) — лицензионная музыка
- `app/reels-promo/hotel-seasonal-content/page.tsx`
- `app/reels-promo/promo-zhk-launch/page.tsx`
- `app/reels-promo/reels-auto/page.tsx`
- `app/reels-promo/reels-clinic/page.tsx`
- `app/reels-promo/reels-hotel/page.tsx`
- `app/reels-promo/reels-real-estate/page.tsx`
- `app/reels-promo/reels-realtor/page.tsx`
- `app/reels-promo/reels-restaurant/page.tsx`

«музыка» → «лицензионная музыка» / «треки» → «лицензионные треки» в deliverables и glossary.

### Commits
- `5479476` — fix(content): recover package matrix batch A — hosting FAQ, PDF label, placeholder, licensed music

## 2026-04-01 (Live vs Local Visual Parity Audit)
### Session Summary
- Выполнен live-vs-local visual parity audit с приоритетом `/gazeta`, затем `/real-estate-service` и `/drone-service`.
- Сравнение проведено на desktop, mobile portrait, mobile landscape.
- Добавлен отдельный отчёт: `BREUS_MEDIA_LIVE_VS_LOCAL_VISUAL_PARITY.md`.
- Код страниц не менялся, обновлена документация и контекст.

### Baseline / Method
- Live reference: `https://breus-media-v2.vercel.app/gazeta`
- Local parity baseline: production-like (`NEXT_PUBLIC_DEBUG_MODE=false`, `npm run build`, `npm run start` на `PORT=3200`)
- Дополнительно зафиксировано, что `next dev` + `.env.local` (`NEXT_PUBLIC_DEBUG_MODE=true`) дают шум parity (debug badges + timing drift).

### Key Findings
- `/gazeta`: near-full parity на всех 3 breakpoint (структура, hero/marquee/header, section stack, FAQ/contact).
- Critical mismatch: `/drone-service` initial hero state (стартовый активный слайд и compact navigator порядок) не совпадает с live.
- Medium mismatch: hero secondary CTA copy на L2:
  - `/real-estate-service`: live `Заказать` vs local `Подобрать услугу`
  - `/drone-service`: live `Заказать` vs local `Подобрать услугу`
- L3 spot-check:
  - `/drone-construction-monitoring`: структура совпадает, copy-различия;
  - `/promo-video/promo-real-estate`: визуально совпадает.

### Added Docs
- `BREUS_MEDIA_LIVE_VS_LOCAL_VISUAL_PARITY.md`

### Artifacts
- `output/playwright/live-localprod-parity-2026-04-01/`
- `output/playwright/live-localprod-parity-2026-04-01/diff-metrics.tsv`

### Commits
- `(pending)` — docs: live-vs-local visual parity audit + context/changelog update

## 2026-04-01 (Form UX Honesty Batch)
### Session Summary
- Устранён UX-разрыв: форма выглядела как рабочая submission-форма, но никуда не отправляла данные.
- WhatsApp стал primary CTA. Форма — secondary, честно работает через WhatsApp pre-fill.
- Код изменён в 1 файле: `components/gazeta/FinalFormSection.tsx`.

### Что изменено

#### FinalFormSection.tsx
- Удалён импорт `Send` (иконка неактуальна), оставлен `MessageCircle`.
- Добавлены controlled state для `name`, `contact`, `niche`, `task` (для сборки WhatsApp-сообщения).
- `buildWhatsAppUrl()` — собирает pre-filled wa.me URL из данных формы.
- `handleSubmit()` — вместо fake submit открывает WhatsApp с заполненным сообщением + gtag event.
- Добавлен subtitle под h2: _"Напишите напрямую — или заполните форму, и мы откроем чат с вашим запросом."_
- `<select>` option values переключены на читаемые строки (раньше были `realestate`, `hotels`, etc.).

#### Кнопки (DebugWrapper #47)
| До | После |
|---|---|
| PRIMARY: `bg-white` "Написать" → ничего не делает | PRIMARY: `bg-white` → `hover:bg-[#D4AF37]` "Написать в WhatsApp" → прямой WhatsApp |
| SECONDARY: border "Перейти в WhatsApp" | SECONDARY: border "Отправить запрос" → WhatsApp pre-fill с данными формы |
| Нет пояснения | Footnote: "Данные формы откроются в WhatsApp" |

### Commits
- `c40f327` — ux(form): WhatsApp as primary CTA, honest submit via pre-fill

---

## 2026-04-01 (Analytics Batch — minimal pre-launch tracking)
### Session Summary
- Реализован минимальный аналитический слой перед soft launch.
- Код изменён в 2 файлах: `app/layout.tsx` и `components/gazeta/FinalFormSection.tsx`.

### Что сделано
- `app/layout.tsx`: добавлен GA4 через `next/script` `strategy="afterInteractive"`, управляется через `NEXT_PUBLIC_GA_ID`. Если переменная не задана — скрипт не вставляется, сайт работает без ошибок.
- `FinalFormSection.tsx`: WhatsApp-кнопка — `whatsapp_click` event; onSubmit формы — `form_submit_attempt` event. Оба через `window.gtag` с защитой `typeof gtag === "function"`.

### Events
| Событие | Где | Когда |
|---|---|---|
| `whatsapp_click` | FinalFormSection → WhatsApp ссылка | При клике на "Перейти в WhatsApp" |
| `form_submit_attempt` | FinalFormSection → onSubmit | При попытке отправить форму |

### Env var
- `NEXT_PUBLIC_GA_ID` — добавить в Vercel project env vars перед production деплоем

### Commits
- `c82bc61` — feat(analytics): add GA4 script and whatsapp_click/form_submit_attempt events

---

## 2026-04-01 (Regression Sanity Check — автоматический scheduled task)
### Session Summary
- Выполнен регрессионный чек против HEAD `e7c428f` (все 25 пунктов).
- Код не изменялся — только документация.

### Key Findings
- Все P1 blockers из `BREUS_MEDIA_LAUNCH_READINESS_AUDIT.md` подтверждены как RESOLVED в `77c634d`.
- CONTEXT_NEXT_CHAT.md исправлен: `[ ]` P1-задачи переведены в `[x]`, last commit обновлён до `77c634d`.
- CHANGELOG_ARCHIVE.md: `(pending)` для CTA Fix Batch 1 заменён на `77c634d`.
- 3 активных P2 подтверждены: `primaryCtaLabel 'Открыть услугу'` × 5, no sticky CTA на L2, no analytics.
- False positives от предыдущих аудитов задокументированы.

### False Positives Closed
- `/gazeta/[slug]` CTA hierarchy — resolved in `77c634d`
- `/gazeta/[slug]` contact href cross-page — resolved in `77c634d`
- `/gazeta` `#contact` anchor — existed in NichesStack.tsx:1617 all along
- AI Visual "Узнать цену" — never existed in production code

### Commits
- `(pending)` — docs: regression sanity check, fix stale P1 task markers

### Added Docs
- `BREUS_MEDIA_CURRENT_HEAD_REGRESSION_CHECK.md`

---

## 2026-04-01 (Localhost Visual Smoke Test)
### Session Summary
- Запущен prod-сервер на порту 3001 (`next start` после чистой сборки).
- Проверены 11 страниц на 3 viewport: desktop 1440×900, mobile portrait 390×844, landscape 844×390.
- Код не менялся — только аудит.

### Result
- **Критических проблем: 0**
- Все P1 CTA-фиксы (batch 1, commit 77c634d) подтверждены DOM-запросами.
- Единственная находка: DebugWrapper labels видны в локальной prod-сборке — это ожидаемо (env var не задан локально). На Vercel env выставлен корректно.
- Console errors/warnings: 0. Build errors: 0.

### Added Docs
- `BREUS_MEDIA_LOCALHOST_VISUAL_SMOKE_TEST.md`

---

## 2026-04-01 (Launch Readiness Audit — автоматический scheduled task)
### Session Summary
- Выполнен полный Launch Readiness Audit против HEAD `70065ab`.
- Все предыдущие blockers перепроверены против реального кода (не полагаясь на stale записи).
- Код не изменялся — только анализ и документация.

### Что проверено
- Все 102+ маршрутов: build passes (static), imports valid, TypeScript strict.
- Vercel: последний deploy READY, commit `70065ab`, production live.
- CTA labels на всех AI Visual L3 страницах: "Узнать цену" в коде НЕ существует — лейблы корректны.
- `id="contact"` anchor: EXISTS в `NichesStack.tsx:1617` — `/gazeta` hero CTA работает.
- `.env.local` `NEXT_PUBLIC_DEBUG_MODE=true` — только локальный dev, Vercel production не затронут.

### Активные issues, подтверждённые кодом
1. `/gazeta/[slug]` — инвертированная иерархия кнопок (P1): "Назад к Gazeta" = primary, "Обсудить проект" = secondary. Файл: `app/gazeta/[slug]/page.tsx:158–170`.
2. `/gazeta/[slug]` — cross-page anchor (P1): `href="/gazeta#contact"`. Файл: `app/gazeta/[slug]/page.tsx:165`.
3. `l2DirectionConfigs.ts` — 5 случаев `primaryCtaLabel: 'Открыть услугу'` ведут на L3 (P2).
4. L2 Hubs — нет sticky CTA (P2).
5. Нет analytics/tracking в root layout (P2).

### Исправлены stale записи в CONTEXT_NEXT_CHAT
- Предыдущие записи [x] для P1-задач помечены как выполненные, но код не изменён. Контекст скорректирован на актуальное состояние.

### Commits
- `(pending)` — docs: launch readiness audit (scheduled task 2026-04-01)

### Added Docs
- `BREUS_MEDIA_LAUNCH_READINESS_AUDIT.md` — полный аудит с executive summary, blockers, non-blocking, post-launch, stable areas, next batch.

---

## 2026-04-01 (CTA Fix Batch 1)
### Session Summary
- Реализованы P1 CTA-фиксы по итогам аудита.

### Changes
1. `components/gazeta/FinalFormSection.tsx` — добавлен `id="contact"` на внешний div-контейнер. Исправляет broken anchor `#contact` в hero CTA на `/gazeta`.
2. `app/gazeta/[slug]/page.tsx` — исправлена иерархия кнопок: "Обсудить проект" теперь white filled (primary), "Назад к Gazeta" — border (secondary). Контактный href изменён с `/gazeta#contact` на `https://wa.me/995574619393` (direct WhatsApp, надёжный путь).
3. AI Visual P1 — аудит-агент ошибся: лейбл "Узнать цену" не существует ни в одной из 7 страниц. Реальные лейблы ("Получить демо-визуализацию", "Прислать фото авто" и др.) корректны. Изменений не требуется.

### Commits
- `77c634d` — fix(cta-batch1): fix gazeta hero anchor, slug CTA hierarchy and contact path

### Technical Notes
- FinalFormSection — sticky slide-up компонент с h-[150vh]; добавление id="contact" на внешний div позволяет браузеру скроллить к нему, после чего анимация формы срабатывает штатно.
- gazeta/[slug] — WhatsApp выбран вместо on-page формы, т.к. страница категории не имеет своей формы, а cross-page anchor `/gazeta#contact` требует перехода и ненадёжен.

---

## 2026-04-01
### Session Summary
- Выполнен автоматический cross-family CTA & Contact Path Audit (scheduled task).
- Покрытие: /gazeta, все 10 L2 хабов, репрезентативные L3 страницы по 7 семействам (drone, 360, reels, promo, AI, monitoring/inspection).
- Код не изменялся — только анализ и документация.

### Commits
- `(pending)` — docs: cross-family CTA & contact path audit

### Findings
- **Сильные паттерны:** Drone L3 (двойной hero CTA + MidCta ×2-3 + sticky + 4-канальный контакт); L2 SmartHeader nav-якоря; Reels L3 hero pair.
- **Критические дефекты (P1):**
  1. `/gazeta` hero CTA `#contact` — broken anchor (нет id="contact" на FinalFormSection)
  2. `/gazeta/[slug]` — инвертированная иерархия кнопок (backward nav = primary)
  3. `/gazeta/[slug]` — contact href ведёт на `/gazeta#contact` (cross-page anchor, ненадёжно)
  4. AI Visual L3 — "Узнать цену" ведёт в WhatsApp (несоответствие ожидания)
- **Системный пробел (P2):** На L2 хабах нет sticky CTA, несмотря на 11 секций страниц.
- **Несогласованность:** Hero primary CTA использует 3 разные стратегии маршрутизации между семействами (anchor / direct WA / L3 href).

### Added Docs
- `BREUS_MEDIA_CTA_CONTACT_PATH_AUDIT.md` — полный аудит с таблицами и рекомендациями

### Release Notes
- Статус: только документация, деплой не требуется.

---

## 2026-03-27
### Session Summary
- Обновлён handover-контекст проекта и структура передачи знаний между чатами.
- Добавлен runbook деплоя/отката.
- Исправлены критичные визуальные проблемы на `/gazeta` локально.

### Commits
- `5824f02` — docs: обновлён CONTEXT_NEXT_CHAT с итогами сессии 27 марта
- `d58b014` — fix(gazeta): remove duplicate ticker layer and restore scroll reveal
- `976ee51` — fix(gazeta): align sticky stack under marquee height

### Technical Notes
- Дублирование ticker-слоёв было вызвано одновременным рендером в `SmartHeader` и `MarqueeSection`.
- Для `NichesStack` выровнен sticky offset относительно фактической высоты header+marquee.
- Сборка `npm run build` после фиксов проходит.

### Release Notes
- Статус: изменения подтверждены локально.
- Ограничение: в локальном репозитории не настроен `git remote`, поэтому автоматический push/deploy недоступен.

### Added Operational Docs
- `DEPLOYMENT.md` — регламент деплоя и rollback.
- `CONTEXT_NEXT_CHAT.md` — обновлён и приведён к формату “актуальный срез”.

### Session Update (GitHub + Vercel Sync)
- GitHub remote настроен: `origin -> https://github.com/TonyBreus/breus-media-v2.git`
- `main` успешно запушен в GitHub.
- Vercel проект подключен к GitHub репозиторию.
- Выполнен дополнительный safeguard для `/gazeta`, чтобы исключить повтор дублирования marquee из header.

#### Commits
- `03e19bc` — fix(gazeta): force-disable header ticker on landing to prevent duplicate marquee

#### Verification
- `npm run build` — OK.
- Live/local сравнение `/gazeta` (hero + marquee reveal) — консистентное поведение.

---

## 2026-03-27 (Live vs Local Recheck)
### Session Summary
- Прочитаны `CONTEXT_NEXT_CHAT.md`, `CHANGELOG_ARCHIVE.md`, `DEPLOYMENT.md`.
- Выполнено прицельное сравнение `/gazeta` на live и local по hero-анимации и количеству бегущих строк.

### Commits
- `N/A` — код не менялся, обновлена только документация handover/changelog.

### Technical Notes
- Замер выполнен через Playwright (viewport `1440x900`) с метриками до/после скролла.
- Hero-анимация совпадает:
  - до скролла: `transform: translateY(65vh)`;
  - после скролла ~`950px`: `transform: translateY(-60vh) scale(0.25)`.
- В marquee-блоке на live и local одинаково:
  - бегущих строк: `2`;
  - разделитель между строками: `1`.

### Release Notes
- Статус: `local verification only`.
- Деплой: не выполнялся (команда `DEPLOY NOW` не поступала).

---

## 2026-03-27 (Header/DebugWrapper Production Parity Fix)
### Session Summary
- Подтверждена причина визуального расхождения `/gazeta` между localhost и live в верхней части страницы.
- Внесён точечный фикс, чтобы production-режим повторял корректный layout из debug-режима.

### Commits
- `edb303d` — fix(gazeta): preserve header layout in non-debug mode

### Technical Notes
- Корень проблемы: `DebugWrapper` в non-debug режиме возвращал `Fragment`, из-за чего терялись `className/style` у обёрток.
- Это ломало layout в местах, где `DebugWrapper` использовался как структурный контейнер (например, `flex-1` в `SmartHeader`).
- Фикс в `components/debug/DebugWrapper.tsx`:
  - если debug выключен и есть `className/style`, рендерится обычный `<div className style>`;
  - иначе остаётся `Fragment`.
- Проверка:
  - `NEXT_PUBLIC_DEBUG_MODE=false PORT=3011 npm run dev` — `/gazeta` визуально соответствует ожидаемой “локальной” верхушке;
  - `npm run build` — успешно.

### Release Notes
- Статус: `deployed`.
- Деплой: выполнен после команды `DEPLOY NOW` (push `main` -> Vercel auto deploy).
- Post-deploy check: live `/gazeta` отдаёт обновлённый header markup с `flex-1` контейнером в левой секции.

---

## 2026-03-27 (Gazeta Cards -> L2 Source Of Truth)
### Session Summary
- Выполнена инициализация карточек Gazeta из реальных L2-источников вместо ручного/хаотичного массива.
- Обновлены оба контекста: основной `/gazeta` (stack cards `00–08`) и внутренние `/gazeta/[slug]`.

### Commits
- `1c7f85c` — feat(gazeta): sync 00-08 service cards with 5+1 cap

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - добавлены адаптеры данных из:
    - `droneServiceItems` для ниши `00`,
    - `realEstateServiceItems` для ниши `01`,
    - `l2DirectionConfigs` для ниш `02–08`;
  - карточки в `Card` теперь берутся из `canonicalServicesByNicheId` (source of truth), а не из вручную вшитого массива.
- `app/gazeta/[slug]/page.tsx`:
  - для slug `real-estate` добавлен источник `realEstateServiceItems`,
  - для L2-источников убран искусственный лимит `slice(0, 6)` — теперь рендерится полный набор доступных услуг.
- `npm run build` — успешно.

### Release Notes
- Статус: `local fix ready`.
- Деплой: не выполнялся в этой сессии (ожидается отдельная явная команда, если нужно выкатить).

---

## 2026-03-27 (Gazeta 01 Visual Parity + 7+1 Card Cap)
### Session Summary
- По запросу UX донастроен `NichesStack`: максимум 8 карточек на секцию (`7` услуг + `Все услуги`).
- Для секции `01` (Недвижимость) перенесён визуальный паттерн карточек из `RealEstateServicesStitch`.

### Commits
- `N/A` — изменения подготовлены локально (без нового деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - `sourceServices.slice(0, 7)` перед добавлением карточки `Все услуги`;
  - добавлен специализированный рендер карточки для `niche.id === "01"` с layout/className, повторяющими `RealEstateServicesStitch`:
    - image block,
    - badge/tag,
    - title/category/description/price,
    - CTA (`Подробнее` + `Заказать`).
  - `ServiceItem` расширен полем `featured`; в адаптерах прокинуты `tag/featured`.
- Проверки:
  - `npm run build` — успешно;
  - локальный HTML-check `/gazeta`: `service-card-target` = `7` (Real Estate сервисные карточки; 8-я карточка “Все услуги” отдельно).

### Release Notes
- Статус: `local refinement ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`, если нужно выкатывать).

---

## 2026-03-27 (Gazeta 00-08 Full Service-Card Parity)
### Session Summary
- Visual-parity карточек распространён с `01` на все секции `00–08` в `NichesStack`.
- Сервисные карточки на Gazeta теперь повторяют структуру/визуал карточек service pages по всем нишам.

### Commits
- `N/A` — изменения подготовлены локально (без нового деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - `ServiceItem` расширен полями `slug`, `featured`;
  - адаптеры источников (`Drone`, `RealEstate`, `L2`) теперь прокидывают `slug/tag/featured`;
  - для всех non-`all-services` карточек включён единый service-page parity рендер:
    - `service-card-target` wrapper,
    - image area + optional tag,
    - title/category/description/price,
    - CTA блок (`Подробнее` + `Заказать`),
    - поддержка internal/external href.
- DOM-check (`/gazeta`, local):
  - `00`: service cards `7`, total `8`;
  - `01`: service cards `7`, total `8`;
  - `02`: service cards `6`, total `7`;
  - `03`: service cards `7`, total `8`;
  - `04`: service cards `7`, total `8`;
  - `05`: service cards `7`, total `8`;
  - `06`: service cards `7`, total `8`;
  - `07`: service cards `6`, total `7`;
  - `08`: service cards `6`, total `7`.
- `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-27 (Gazeta Final Card Cap 5+1)
### Session Summary
- По финальному UX-решению ограничение карточек на `/gazeta` обновлено с `7+1` до `5+1` для всех секций `00–08`.

### Commits
- `1c7f85c` — feat(gazeta): sync 00-08 service cards with 5+1 cap

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - лимит сервисных карточек изменён на `sourceServices.slice(0, 5)`;
  - карточка `Все услуги` остаётся шестой.
- Проверки:
  - `npm run build` — успешно;
  - Playwright DOM-check (`/gazeta`, local):
    - `00`: `5 + 1`,
    - `01`: `5 + 1`,
    - `02`: `5 + 1`,
    - `03`: `5 + 1`,
    - `04`: `5 + 1`,
    - `05`: `5 + 1`,
    - `06`: `5 + 1`,
    - `07`: `5 + 1`,
    - `08`: `5 + 1`.

### Release Notes
- Статус: `deployed`.
- Деплой: выполнен после явной команды `DEPLOY NOW` (push `main` -> Vercel auto deploy).

---

## 2026-03-27 (Gazeta Mobile Landscape Top-Space Optimization)
### Session Summary
- Оптимизирована мобильная горизонтальная версия `/gazeta`: фиксированный верхний слой (header + marquee) стал компактнее и перестал занимать критично много экрана.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- Добавлен хук `hooks/useMobileLandscape.ts` для детекции mobile landscape (ориентация + короткий viewport).
- `components/gazeta/SmartHeader.tsx`:
  - высота header в mobile landscape уменьшена до `64px` (initial) / `56px` (scrolled);
  - компактированы мобильные контролы (language/CTA/menu), а также ticker-типографика в режиме compact.
- `components/gazeta/MarqueeSection.tsx`:
  - верхний fixed-offset стал адаптивным (`56px` в mobile landscape);
  - в mobile landscape показывается одна бегущая строка (вместо двух);
  - уменьшены вертикальные отступы и размеры элементов бегущей строки.
- `components/gazeta/NichesStack.tsx`:
  - sticky-top/height переведены на динамический расчёт;
  - для mobile landscape установлен top offset `108px` (вместо `184px`).
- `components/gazeta/FinalFormSection.tsx`:
  - offset/height синхронизированы с compact-top (`108px` в mobile landscape).
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-27 (Gazeta Landscape Fine-Tune: Return #209 + Smaller Rows)
### Session Summary
- По обратной связи в mobile landscape возвращена вторая бегущая строка `#209` и ещё сильнее ужаты фиксированные верхние элементы.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/MarqueeSection.tsx`:
  - строка `#209` возвращена в landscape-режим;
  - обе строки `#208/#209` уменьшены: типографика/горизонтальные и вертикальные отступы в compact-режиме.
- `components/gazeta/NichesStack.tsx`:
  - заголовочные строки секций `00–08` уменьшены в landscape примерно в 2 раза (`h-6` вместо `h-12`);
  - аналогично уменьшены строки `09` (FAQ) и `10` (Form);
  - отступ тела карточки синхронизирован с уменьшенной высотой строки (`pt-6`).
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-27 (Gazeta Mobile Card Grid 2/4 + Compact Cards)
### Session Summary
- По UX-запросу мобильные карточки в стеке `/gazeta` сделаны компактнее и перестроены в более плотную сетку.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - мобильная сетка карточек услуг:
    - portrait mobile: `2` колонки,
    - landscape mobile: `4` колонки;
  - высота сервисных карточек уменьшена (включая image блок и внутренние отступы);
  - уменьшены размеры текста, бейджей и CTA-кнопок на мобильных;
  - высота карточек приведена к более компактному виду (ориентир ~30% меньше), без изменения desktop-layout.
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-27 (Gazeta Real Estate 8410/8411 CTA + Price-Line Fix)
### Session Summary
- Точечно доработаны карточки `8410` и `8411` (секция `01` Недвижимость) и мобильный CTA layout.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - для карточек `8410`/`8411` отключён вывод жёлтой price-строки;
  - в мобильных режимах CTA-блок перестроен в вертикальную последовательность:
    - сначала `Подробнее`,
    - затем `Заказать`;
  - ширина кнопок переведена в `w-full`, чтобы исключить обрезание/уход `Заказать` за границы карточки.
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-27 (Gazeta Nested Scroll Handoff UX)
### Session Summary
- Снижен конфликт между внутренним и внешним скроллом на `/gazeta` для более интуитивного поведения.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - для внутренних scroll-областей секций, FAQ и Form добавлены `overscroll-y-contain` + `touch-pan-y`.
- `components/gazeta/FinalFormSection.tsx`:
  - для внутренней scroll-области также добавлены `overscroll-y-contain` + `touch-pan-y`.
- Эффект:
  - уменьшается “двойной” скролл-сдвиг (внутри карточки + сразу к следующей секции),
  - поведение передачи скролла между уровнями становится более последовательным.
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-27 (Gazeta Portrait Top Compact ~30%)
### Session Summary
- Верхняя фиксированная зона (`header + marquee + top rows`) уменьшена и для мобильного вертикального режима.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- Добавлен хук `hooks/useMobilePortrait.ts`.
- `components/gazeta/SmartHeader.tsx`:
  - portrait mobile теперь использует compact-высоты хедера (`~64/52`) и уменьшенные размеры контролов.
- `components/gazeta/MarqueeSection.tsx`:
  - для portrait mobile уменьшен верхний offset и включён compact-рендер строк.
- `components/gazeta/NichesStack.tsx`:
  - sticky top для portrait mobile снижен (`128px` вместо `184px`);
  - табы `00–08`/`09`/`10` в portrait стали ниже (`h-8`).
- `components/gazeta/FinalFormSection.tsx`:
  - portrait sticky top синхронизирован (`112px`) и header-строка уменьшена (`h-8`).
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-27 (Gazeta Gap Fix: #209 to #00)
### Session Summary
- Устранено заметное тёмное пространство между второй бегущей строкой (`#209`) и первой строкой стека (`#00 Аэросъёмка`).

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - скорректированы мобильные `stickyTop` offsets:
    - landscape: `84px` (было `108px`),
    - portrait: `96px` (было `128px`).
- `components/gazeta/FinalFormSection.tsx`:
  - синхронизирован `stickyTop`:
    - landscape: `84px`,
    - portrait: `96px`.
- Результат:
  - исчез зазор между `#209` и `#00`,
  - верхняя часть выглядит цельно без “тёмной полосы”.
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-27 (Gazeta Ticker Baseline + 209/00 Overlap Tuning)
### Session Summary
- Исправлены артефакты мобильного тикера: разная вертикаль текста в строке `#209` и наезд `00` под вторую бегущую строку.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/MarqueeSection.tsx`:
  - элементы тикера и ссылки переведены в `inline-flex items-center`,
  - добавлен `leading-none`, `shrink-0`, `items-center` для стабильной базовой линии текста.
- `components/gazeta/SmartHeader.tsx`:
  - аналогично выровнены ticker-элементы в шапке для консистентности.
- `components/gazeta/NichesStack.tsx`:
  - `PORTRAIT_STICKY_TOP_PX` увеличен до `104` для исключения наезда `00` под `209`.
- `components/gazeta/FinalFormSection.tsx`:
  - portrait offset синхронизирован до `104`.
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-27 (Gazeta Mobile Step Navigation)
### Session Summary
- Для мобильной версии добавлена явная пошаговая навигация по стеку секций, чтобы упростить скролл UX.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - добавлен mobile-only навигационный контрол:
    - `Назад`,
    - индикатор текущего шага (`00/10 ...`),
    - `Далее ↓`;
  - реализован `scrollToStep(...)` с плавным переходом к следующему/предыдущему шагу;
  - текущий шаг синхронизируется через `useMotionValueEvent(scrollYProgress, ...)`.
- Цель:
  - уменьшить фрустрацию от nested-scroll на телефонах,
  - сохранить визуальный эффект стековых карточек, но добавить понятный способ перехода.
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-27 (Gazeta Mobile Step Navigation Rollback)
### Session Summary
- По UX-обратной связи step navigation (`Назад / Далее`) отменён: ощущался сложнее и перегружал мобильный сценарий.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - удалены `useMotionValueEvent`-трекер шага, `scrollToStep(...)` и fixed mobile step-контрол.
- Текущий подход:
  - возвращён базовый “каскадный” стековый скролл без пошаговой панели.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-27 (Gazeta Mobile Hard Handoff + Inner Scroll Rail)
### Session Summary
- Внедрён более интуитивный mobile-скролл: сначала прокрутка контента внутри текущей секции, затем переход к следующей.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - добавлен hard handoff для mobile:
    - `wheel/touch` внутри секции сначала прокручивают внутренний контейнер,
    - внешний scroll пропускается только когда внутренняя секция дошла до границы;
  - добавлена внутренняя “скролл-лента” справа (визуал прогресса секции);
  - добавлен нижний маркер `Далее {id} {title}` при достижении конца внутреннего контента.
- Цель:
  - снизить конфликт nested-scroll,
  - сделать явным, где пользователь сейчас скроллит (внутри секции или между секциями).
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-27 (Gazeta Mobile UX Pack Deployed)
### Session Summary
- Выполнен продакшн-деплой пакета мобильных UX-улучшений для `/gazeta`.

### Commits
- `413c9d2` — feat(gazeta): optimize mobile compact layout, cards, and scroll handoff

### Technical Notes
- В релиз вошли локальные доработки этой сессии:
  - compact top для mobile landscape и portrait (header + marquee + top rows),
  - мобильная сетка карточек (`2` колонки portrait, `4` колонки landscape),
  - точечный фикс карточек `8410/8411` (убран highlight-price, CTA вертикально на mobile),
  - nested-scroll handoff (`overscroll-y-contain` + `touch-pan-y`),
  - устранение зазора между `#209` и `#00` через корректировку sticky offsets.

### Release Notes
- Статус: `deployed`.
- Деплой: выполнен после явной команды `DEPLOY NOW` (push `main` -> Vercel auto deploy).

---

## 2026-03-27 (Gazeta Duplicate In-Section Label Cleanup)
### Session Summary
- Убрано дублирование названий ниш внутри контент-блоков секций `/gazeta` (пример: повтор `02 Отели` и `04 Автобизнес` внутри той же секции).

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - удалён fallback-показ внутреннего `eyebrow` вида `${niche.id} / ${niche.title}`;
  - внутренний `eyebrow` теперь рендерится только при наличии `niche.detailedContent.eyebrow`.
- Результат:
  - убран визуальный дубль заголовков ниш внутри секции,
  - освобождено вертикальное пространство для карточек и контента.
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-27 (Gazeta Mobile Scroll + Label Cleanup Deployed)
### Session Summary
- После явной команды `DEPLOY NOW` изменения по мобильному UX `/gazeta` и очистке дублей заголовков внутри секций выведены в прод.

### Commits
- `82c6e14` — feat(gazeta): refine mobile scroll UX and remove duplicate niche labels

### Technical Notes
- В релиз вошли:
  - уточнение mobile-scroll поведения в стеке секций,
  - выравнивание визуала бегущих строк/оффсетов (`209 -> 00`),
  - удаление дублирующих подписей ниш внутри контент-блока секций (`02/04` и аналогичные fallback-лейблы).
- Проверка перед деплоем:
  - `npm run build` — успешно.

### Release Notes
- Статус: `deployed`.
- Деплой: выполнен после явной команды `DEPLOY NOW` (push `main` -> Vercel auto deploy).

---

## 2026-03-27 (Gazeta Clickable Next-Section Hint)
### Session Summary
- Подсказка `Далее` внутри секций `/gazeta` сделана интерактивной для более понятной межстраничной навигации.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - `Далее {id} {название}` заменён с пассивного `div` на кликабельную кнопку;
  - добавлена иконка `ArrowDown` (визуальная подсказка направления);
  - реализован обработчик `handleNextIndustryClick()` с плавным скроллом к следующей секции;
  - каждой секции назначен якорь `id="niche-step-{id}"` для точного перехода.
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-27 (Gazeta Prev/Next Navigation + Snap Alignment Fix)
### Session Summary
- Добавлена двусторонняя навигация между секциями (`Назад/Далее`) и исправлена неточная “посадка” секций в стек при клике.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - добавлена верхняя кнопка `Назад {id} {название}` (стрелка вверх) для перехода к предыдущей секции;
  - логика перехода между секциями изменена:
    - вместо фиксированного расчёта по `index * 100vh` используется выравнивание по фактической позиции целевой секции (`getBoundingClientRect`);
    - добавлена post-smooth корректировка (дополнительные авто-выравнивания), чтобы заголовок целевой секции стабильно становился в sticky-позицию;
  - усилены `z-index` и интерактивный слой кнопок, чтобы клики не перехватывались контентом карточек.
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-27 (Gazeta Left Touch Scroll Control + Header Back Button)
### Session Summary
- Для мобильного UX добавлен левый сенсорный scroll-control и переработано размещение кнопки возврата в строке секции.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - добавлен левый touch-control (`↑`/`↓`) в центре экрана для внутренних секций:
    - скролл внутри текущей секции на фиксированный шаг;
    - при достижении границы — переход к предыдущей/следующей секции;
  - кнопка `Назад` перенесена в верхнюю строку секции (`00/01/02 ...`) и увеличена для удобного тапа;
  - мобильные карточки услуг в стеке слегка уменьшены (высота превью + внутренние отступы), чтобы освободить центральную область под control.
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-27 (Gazeta Controls Position Refinement)
### Session Summary
- Донастроено позиционирование controls по обратной связи: кнопка `Назад` смещена к центру, левый control зафиксирован статично.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - header-строка секции переразложена:
    - `Назад` теперь визуально ближе к центру строки (`00/01/02...`), а не на крайнем правом крае;
    - использован балансирующий правый spacer для стабильной центровки кнопки;
  - левый touch scroll-control (`↑`/`↓`) перенесён из внутреннего скролл-контейнера в внешний статичный слой карточки-секции;
  - эффект: control остаётся фиксированным по центру секции и не смещается при прокрутке внутреннего контента.
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-27 (Gazeta Static Top/Bottom Section Navigation)
### Session Summary
- По UX-обратной связи `Назад` убран из линии секции и вынесен отдельным статичным блоком под линией; `Далее` вынесен в отдельный статичный блок внизу секции.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - удалена кнопка `Назад` из header-линии `00/01/02...`;
  - добавлен верхний статичный блок навигации под линией с кнопкой `Назад {id} {название}`;
  - добавлен нижний статичный блок навигации с кнопкой `Далее {id} {название}`;
  - кнопки размещены вне внутреннего scroll-контейнера, поэтому не “едут” вместе с внутренним скроллом карточек.
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-27 (Gazeta Full Step Navigation to 09/10 + Back Clickability)
### Session Summary
- Сделана финальная доработка мобильной навигации: `Назад` стабильно кликается, а `Далее` расширено до шагов `09` и `10`.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - добавлен единый список шагов стека: `00..08`, `09 (Частые вопросы)`, `10 (Форма связи)`;
  - `Card` теперь использует предыдущий/следующий шаг из полного списка, поэтому `08` корректно ведёт на `09`;
  - переходы обобщены на диапазон `0..totalSteps-1`, якоря шагов унифицированы (`niche-step-XX`);
  - `FAQCard` (`09`) получил статичные nav-кнопки:
    - `Назад` к `08`,
    - `Далее` к `10`;
  - `FormCard` (`10`) получил статичную `Назад` к `09`;
  - сохранён anchor `#contact` (добавлен внутренний якорь при основном `id="niche-step-10"`).
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-27 (Gazeta Up Navigation No-Op Fix)
### Session Summary
- Исправлен кейс, когда при клике `Назад`/`↑` визуально “ничего не происходило”.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - доработан `scrollToNicheStep(...)`:
    - добавлен coarse-scroll к шагу по индексу (`containerTop + index * viewportHeight`),
    - сохранена последующая auto-коррекция к sticky-позиции целевого шага;
  - причина фикса:
    - в sticky-стеке `getBoundingClientRect` для шага выше иногда уже был близок к sticky-offset, что давало `delta ≈ 0` и отсутствие фактического перехода вверх.
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-27 (Gazeta Mobile Nav Controls Pack Deployed)
### Session Summary
- После команды `DEPLOY NOW` выкачен пакет мобильной навигации `/gazeta`: статичные `Назад/Далее`, расширение до шагов `09/10`, фиксы перехода вверх.

### Commits
- `08a3a05` — feat(gazeta): finalize static mobile nav controls and full 00-10 step flow

### Technical Notes
- В релиз вошли:
  - перенос `Назад` из линии секции в отдельный статичный верхний блок;
  - статичный нижний блок `Далее {id} {индустрия}`;
  - расширение step-навигации до `09 (FAQ)` и `10 (Форма связи)`;
  - унификация якорей `niche-step-00...10`;
  - фикс no-op кейса на переходе вверх (`coarse-scroll + sticky auto-correction`).
- Проверка перед релизом:
  - `npm run build` — успешно.

### Release Notes
- Статус: `deployed`.
- Деплой: выполнен после явной команды `DEPLOY NOW` (push `main` -> Vercel auto deploy).

---

## 2026-03-27 (Gazeta Center Floating Scroll Control)
### Session Summary
- Добавлен единый фиксированный пульсирующий scroll-control по центру экрана для более предсказуемого скролла внутри `/gazeta`.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - добавлен глобальный floating-control (`↑/↓`) в `NichesStack`:
    - `position: fixed` по центру viewport,
    - индикатор текущего шага (`00..10`),
    - `animate-pulse` для визуального акцента;
  - реализована логика управления:
    - вычисление активного шага по scroll-позиции контейнера,
    - `↑/↓` сначала скроллят внутренний `.custom-scrollbar` активной секции,
    - на границах секции выполняется переход между шагами стека через `scrollToNicheStep`;
  - удалены локальные left-controls внутри каждого `Card`, чтобы исключить дубли и рассинхрон.
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-27 (Gazeta Left-Center Control + Header Snap-In)
### Session Summary
- По UX-обратной связи плавающий контрол смещён в левую зону, а вход секций ускорен, чтобы заголовки `00/01/...` сразу фиксировались наверху.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - floating-control:
    - позиция изменена с центра экрана на левую зону при сохранении вертикального центра;
    - `z-index` повышен (`z-[200]`) для стабильной кликабельности поверх слоёв контента;
  - анимация входа секций:
    - окно transition сокращено (`entryStart/entryEnd`), чтобы строки `00/01/...` быстро вставали в верхнюю sticky-позицию и не “ползли” по экрану.
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-28 (Gazeta Left-Center Control + Snap-In Deployed)
### Session Summary
- После команды `DEPLOY NOW` выкачен пакет UX-правок: перенос floating-control в левую зону и ускоренный snap строк секций.

### Commits
- `2715ebf` — feat(gazeta): move floating control left and speed up section snap

### Technical Notes
- В релиз вошли:
  - fixed floating-control перенесён в левую часть экрана (по вертикальному центру),
  - повышен `z-index` для надежного single-click поведения мышью,
  - сокращено окно входа карточек, чтобы строки `00/01/...` быстро вставали в верхнюю sticky-позицию без длительного “проползания”.
- Проверка перед релизом:
  - `npm run build` — успешно.

### Release Notes
- Статус: `deployed`.
- Деплой: выполнен после явной команды `DEPLOY NOW` (push `main` -> Vercel auto deploy).

---

## 2026-03-28 (Gazeta Mobile Horizontal Rail + 4-Way Joystick)
### Session Summary
- Для мобильной версии `/gazeta` карточки внутри секций переведены на горизонтальную прокрутку, а floating-control расширен до 4 направлений.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - в мобильном режиме включён horizontal rail карточек (`overflow-x-auto`, `snap-x`) вместо вертикального внутреннего скролла;
  - карточкам добавлены мобильные rail-ширины (`w-[76vw]` portrait, `w-[44vw]` landscape) для свайпа слева-направо;
  - добавлен атрибут `data-services-rail="true"` для точечного управления текущей лентой;
  - floating-control обновлён с `↑/↓` до джойстика `↑ ↓ ← →`;
  - `←/→` прокручивают rail активной секции, `↑/↓` сохраняют переходы по шагам вверх/вниз (и inner-scroll там, где применимо);
  - вертикальный inner-scroll отключается только в мобильном режиме horizontal rail, desktop логика не изменена.
- Проверка:
  - `npm run build` — успешно.
  - локал доступен по `http://127.0.0.1:3099/gazeta`.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-28 (Gazeta Mobile UX v2: Slim Vertical Control + Side Card Arrows)
### Session Summary
- По обратной связи убран 4-way floating joystick; мобильный UX переработан под тонкий вертикальный control и боковые стрелки прямо у карточек.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - floating-control:
    - удалён формат `↑ ↓ ← →`,
    - добавлен тонкий левый вертикальный control с отдельными `↑/↓` и линейными разделителями;
  - карточки в mobile:
    - сохранена горизонтальная rail-логика (`overflow-x`, `snap-x`),
    - добавлены локальные кнопки `←/→` по бокам rails в каждой секции (эффект “выбора карточек”);
    - пересобраны размеры карточек под видимость ~2 карточек в кадре;
  - стек секций:
    - добавлен mobile preview-offset к `stickyHeight`, чтобы внизу кадра оставалась видимой следующая строка секции (`00/01/02...`).
- Проверка:
  - `npm run build` — успешно.
  - локал доступен по `http://127.0.0.1:3099/gazeta`.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-28 (Gazeta Section 00 Mobile Card Width Fix)
### Session Summary
- Исправлен mobile-баг секции `00` (аэросъёмка), где карточки сжимались и отображались почти все сразу вместо двух.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - ширина мобильной карточки закреплена на уровне `article` (`servicePageParityCardClassName`), а не через debug-wrapper;
  - это выровняло поведение секции `00` с остальными секциями независимо от debug-обёртки;
  - карточки в mobile теперь следуют целевому формату: ~2 карточки в кадре + горизонтальное перелистывание.
- Проверка:
  - `npm run build` — успешно.
  - локал доступен по `http://127.0.0.1:3099/gazeta`.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-28 (Gazeta Mobile Width Parity v2 + Aerial Mid-Zone Rail)
### Session Summary
- После дополнительной проверки исправлена системная причина разной ширины карточек между `00` и `01..08`; для `00` добавлено смещение rail к средней зоне экрана.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - `MaybeDebugWrapper`:
    - при `enabled=false` и `className` теперь возвращает `<div className={className}>...</div>` вместо `fragment`, чтобы не терять layout-классы;
  - карточки mobile rails:
    - ширина карточки снова задаётся на wrapper (`cardGridClassName`), а `article` получает `w-full`;
    - это выравнивает поведение всех секций, включая `00`, в формат ~2 карточки в кадре;
  - секция `00`:
    - добавлен mobile offset (`mt-[8vh]` landscape / `mt-[12vh]` portrait) для расположения rails ближе к середине экрана.
- Проверка:
  - `npm run build` — успешно.
  - `curl -I http://192.168.1.7:3099/gazeta` — `200 OK`.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-29 (Gazeta 00: Remove Intro Copy + Tighten Text/Card Spacing)
### Session Summary
- По запросу удалён лишний текст в секции `0.0` и уменьшен вертикальный разрыв между текстом и карточками для выравнивания с `0.1/0.2`.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - в `niches[00].detailedContent` удалено поле `introNote` с фразой про “10 форматов съёмки”;
  - в `Card` для aerial секции уменьшен отступ `headingBlockClassName` (`mb-*`) до более компактного значения;
  - удалён дополнительный `mobileAerialRailOffsetClassName` из контейнера rail, который создавал лишний зазор.
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-29 (Gazeta Mobile Experiment A/B/C/D by Section)
### Session Summary
- Добавлен мобильный эксперимент из 4 разных layout-вариантов карточек по секциям `00..03` в одном файле, без изменения desktop поведения.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - добавлен тип и маппинг вариантов:
    - `MobileCardsLayoutVariant`
    - `mobileCardsVariantByNicheId = {00:A, 01:B, 02:C, 03:D}`;
  - mobile-only switch в `Card`:
    - variant booleans (`isVariantA/B/C/D`),
    - variant-specific rail container classes,
    - variant-specific card width presets, image heights, description density;
  - variant `D`:
    - добавлен text-only orientation block (карточек N + список названий + swipe cue);
  - left vertical floating control:
    - отключён в mobile для эксперимента (desktop untouched).
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-29 (Gazeta Mobile Winner Standardized Globally)
### Session Summary
- Победивший mobile layout (ранее на секции `01->02`) применён как единый стандарт для всех индустриальных секций `/gazeta`.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - удалены variant-specific A/C/D ветки из mobile rails/card presentation;
  - mobile rails/card sizing/spacing унифицированы по паттерну `01->02`:
    - 2 видимые карточки + partial third cue,
    - horizontal rail + snap, боковые стрелки сохранены;
  - desktop ветка не менялась;
  - links/titles/prices/CTAs/service mapping/order не менялись;
  - left mobile floating vertical control остаётся скрытым.
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-29 (Gazeta: Remove Duplicate Industry Headings Inside Sections)
### Session Summary
- Убраны дубли названий индустрий внутри блоков секций `/gazeta`, которые повторяли строку `00/01/02...`.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - добавлена нормализация заголовков (`normalizeIndustryHeading`) и проверка дубля (`isDuplicateIndustryHeading`);
  - внутренний `h2` (`niche.detailedContent.heading`) рендерится только если не дублирует `niche.title`;
  - покрыт кейс с префиксом `УСЛУГИ` и различием регистра/`ё` (`УСЛУГИ АЭРОСЪЁМКИ` == `АЭРОСЪЁМКА`).
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-29 (Gazeta 00: Hide Eyebrow + Inner Heading)
### Session Summary
- По запросу скрыты две текстовые строки внутри секции `00` (`Аэросъёмка`), которые занимали лишнее место.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - добавлен флаг `shouldRenderDetailedEyebrow` и условие на `shouldRenderDetailedHeading` для секции `00`;
  - в `00` не рендерятся:
    - `Тбилиси • Батуми • Вся Грузия` (`eyebrow`),
    - `УСЛУГИ АЭРОСЪЁМКИ` (`detailedContent.heading`);
  - секции `01..08` не затронуты.
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-29 (Gazeta Mobile: Raise Bottom Next Button Above Browser UI)
### Session Summary
- Нижняя кнопка `Далее` на мобильной версии поднята выше, чтобы не перекрываться нижней навигацией браузера.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - добавлен `bottomStaticNavOffsetClassName` для mobile `portrait/landscape`;
  - нижний отступ теперь учитывает `safe area`:
    - portrait: `bottom-[calc(env(safe-area-inset-bottom,0px)+6.25rem)]`,
    - landscape: `bottom-[calc(env(safe-area-inset-bottom,0px)+4.25rem)]`;
  - блок кнопки `Далее` переведён на новый offset-класс.
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-29 (Gazeta Mobile: Static Global Next Button + Lifted Inner Content)
### Session Summary
- Кнопка `Далее` стабилизирована в одной позиции (fixed), а контент внутри mobile-подстраниц поднят выше, чтобы карточки не конфликтовали с нижней навигацией.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - в `Card` удалена локальная нижняя `Далее` (absolute внутри каждой секции);
  - на уровне `NichesStack` добавлена единая `fixed` mobile-кнопка:
    - берёт `activeStepIndex`,
    - показывает `activeStepIndex + 1`,
    - вызывает `scrollToNicheStep(activeStepIndex + 1)`;
  - для мобильного контента добавлен подъём отступов в подстраницах:
    - landscape: `pt-14 pb-14`,
    - portrait: `pt-16 pb-20`;
  - это поднимает текст и rails карточек выше и уменьшает пересечение с зоной кнопки.
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-29 (Gazeta Mobile Nav: Unique Button IDs)
### Session Summary
- Для удобной коммуникации и точечной отладки добавлены уникальные номера для кнопок `Назад/Далее`.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - добавлен helper `getBackButtonUiId(nicheId)`:
    - back-кнопки получают `data-ui-id` в формате `91{nicheId}` (`9100..9108`);
  - добавлена константа `GLOBAL_NEXT_BUTTON_UI_ID = "9200"`:
    - глобальная fixed-кнопка `Далее` получает `data-ui-id="9200"`;
  - для обеих кнопок добавлены `data-ui-name`:
    - `GAZETA_BACK_<id>`,
    - `GAZETA_NEXT_9200`.
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-29 (Gazeta Mobile Nav: Visible #ID Badges on Back/Next Buttons)
### Session Summary
- Технические номера кнопок сделаны видимыми на UI: добавлены ярлычки `#xxxx` прямо на кнопки `Назад` и `Далее`.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - добавлен компонент `UiIdBadge`;
  - для верхней кнопки `Назад` в секциях добавлен видимый бейдж `#91xx`;
  - для глобальной фиксированной кнопки `Далее` добавлен видимый бейдж `#9200`;
  - `data-ui-id` и `data-ui-name` сохранены для стабильной адресации.
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-29 (Gazeta 01 Mobile Spacing Tune + 9200 Bottom Reposition)
### Session Summary
- На примере `01 Недвижимость` подтянуты вертикальные отступы (верхний блок и карточки), а кнопка `#9200` опущена ближе к нижней safe-area линии.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - добавлен флаг `isRealEstateScreen` (`niche.id === "01"`);
  - для `01` уменьшены верхние/межблочные отступы:
    - `headingBlockClassName` для `01`: более компактные `mt/mb`,
    - `mobileContentPaddingOverrideClassName` для `01`: `pt-10/pt-12` (landscape/portrait),
    - `mobileRailShellClassName` для `01`: лёгкий отрицательный `margin-top` для приближения карточек к тексту;
  - позиция глобальной fixed-кнопки `#9200`:
    - landscape: `bottom-[calc(env(safe-area-inset-bottom,0px)+0.9rem)]`,
    - portrait: `bottom-[calc(env(safe-area-inset-bottom,0px)+1.15rem)]`.
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-29 (Gazeta 01: Card Prototype for 8412/8413 + 2-Card Rail)
### Session Summary
- В секции `01` реализован тестовый компактный шаблон карточек на `#8412` и `#8413` с целью унификации высоты, плюс rail настроен на показ ровно двух карточек без видимого хвоста третьей.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - добавлен helper `clampLinesStyle` для строгого line-clamp по месту;
  - только для `niche.id === "01"`:
    - rail container/shell перестроены под 2 карточки в viewport (без partial 3rd);
    - боковые стрелки сдвинуты в боковые зоны и выше по вертикали, чтобы не перекрывать текст;
  - только для карточек `serviceId === 8412 || 8413`:
    - уменьшены image/body/button размеры;
    - заголовок/категория/описание ограничены по строкам (2/3/3);
    - для `#8412` добавлен принудительный split title на 2 строки;
    - price-line упакована в компактный жёлтый chip вместо длинного пустого блока;
    - для `#8413` добавлен отдельный контрастный визуальный акцент (box-shadow).
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-29 (Gazeta 01: Edge Arrows + Wider Cards + 2-Line Yellow Chips)
### Session Summary
- Для теста в секции `01` стрелки вынесены ближе к краям, карточки слегка расширены, а жёлтые блоки у `#8412/#8413` ужаты до 2 строк.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - mobile rail для `01`:
    - уменьшены боковые отступы shell (`px-3/px-4`) и gap (`gap-1.5`) для расширения карточек;
    - формула ширины карточки для `01` обновлена: `calc((100% - 0.375rem) / 2)`;
    - стрелки сдвинуты к краям (`-left-3`, `-right-3`);
  - стрелки `01`:
    - заменены на `motion.button` с цикличной анимацией `opacity/scale`;
  - карточки `#8412/#8413`:
    - price-chip теперь поддерживает перенос в 2 строки (`replace(" · ", "\n") + clampLinesStyle(2)`).
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-29 (Gazeta 01: Extra Edge Shift for Arrows + Remove “Context” in Chip)
### Session Summary
- По дополнительному запросу стрелки раздвинуты ещё дальше к краям, а в жёлтом chip удалено слово `Context`, чтобы формат был аккуратнее в 2 строки.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - для `01`:
    - arrow offsets обновлены:
      - portrait: `-left-6`, `-right-6`,
      - landscape: `-left-5`, `-right-5`;
  - для prototype-карточек `#8412/#8413`:
    - в price-string удаляется `GEO Context` -> `GEO`,
    - удаляется `контекст` (если встречается),
    - затем применяется перенос в 2-строчный chip.
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-29 (Gazeta 01: Increase 8412 Inner Scale to Use Bottom Space)
### Session Summary
- Для карточки `#8412` увеличен внутренний scale (текст и блоки), чтобы карточка стала чуть выше и использовала нижний запас пространства.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - только для `serviceId === 8412`:
    - увеличены image-height значения;
    - увеличены text-size и spacing для title/category/description;
    - увеличен размер price-chip и CTA-кнопок (`Подробнее` / `Заказать`).
  - `#8413` этим изменением не затронута.
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-29 (Gazeta 01: Reduce 8412 Yellow Chip by ~15%)
### Session Summary
- По запросу слегка уменьшен жёлтый блок в `#8412`, чтобы чуть сократить высоту карточки снизу при сохранении читаемости.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - только для `serviceId === 8412` в `servicePagePriceClassName`:
    - уменьшены paddings (`px/py`),
    - уменьшен font-size (`portrait` и `landscape`),
    - уменьшен `mb`;
  - визуальная цель: примерно `-15%` размера chip и около `-3%` общей высоты карточки снизу.
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-29 (Gazeta 01: Price Chip Rule Locked to Phone-Only for 8412/8413)
### Session Summary
- Зафиксировано правило: двухстрочный price-chip для `#8412/#8413` действует только на телефонах; планшет/desktop — всегда однострочно.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - добавлен локальный viewport-detector в `Card`:
    - `isPhoneViewport = (innerWidth <= 640) || (innerHeight <= 520)`;
  - для prototype-карточек `#8412/#8413`:
    - перенос ` · ` в `\n` и `clampLinesStyle(2)` включаются только при `isPhoneViewport`;
    - на non-phone принудительно `whitespace-nowrap` и однострочный chip.
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-29 (Gazeta 01: 8412 Price Block Back to Thin-Line Style)
### Session Summary
- Для карточки `#8412` price-блок возвращён к стилю “тонкая линия + жёлтый текст” без жёлтой плашки.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - только для `serviceId === 8412` обновлён `servicePagePriceClassName`:
    - удалены фон и рамка chip-стиля,
    - добавлен `border-t border-[#2a2a2a]`,
    - оставлен жёлтый текст (`#F2C94C`) в price-зоне;
  - `#8413` не изменялась этим шагом.
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-29 (Gazeta 01: Unified 8410..8415 Card System)
### Session Summary
- По запросу карточки `8410..8415` в `01 Недвижимость` унифицированы по внешнему виду и высоте; в `8410/8411` добавлена нижняя price-линия как у `8412`.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - введён единый флаг `isRealEstateReferenceCard` для диапазона `8410..8415`;
  - все карточки в диапазоне получили общие размеры (включая фиксированную высоту на mobile, единые text/cta размеры);
  - `isRealEstatePriceEnabledCard` применяется для `8410..8414`:
    - тонкая разделительная линия сверху + жёлтый price-текст без chip-фона;
  - для `8415` (`Все услуги`) добавлен невидимый spacer в зоне price-линии для равной высоты;
  - сохранено правило переноса price-текста:
    - phone: 2 строки,
    - tablet/desktop: 1 строка.
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-30 (Gazeta 01: Typography Fill Test for 8412/8413)
### Session Summary
- Для снижения тёмного пустого промежутка перед price-блоком усилена типографика верхних 3 блоков отдельно в `#8412` и `#8413`.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - добавлены точечные условия:
    - `isRealEstateCard8412` (`serviceId === 8412`),
    - `isRealEstateCard8413` (`serviceId === 8413`);
  - для `#8412`:
    - title/category/description увеличены примерно на ~15%;
  - для `#8413`:
    - title/category/description увеличены примерно на ~10%;
  - внешний размер карточек не менялся; изменена только внутренняя плотность текста.
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-30 (Gazeta 01: +10% More for 8412 and No Description Truncation for 8412/8413)
### Session Summary
- По уточнению увеличена типографика в `#8412` ещё на ~10%, а обрезание 3-го блока в `#8412/#8413` отключено.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - добавлен флаг `shouldUnclampDescription` для `8412/8413`;
  - `#8412`: дополнительно увеличены размеры:
    - title (`text-[16.5px] sm:text-[18.5px]`),
    - category (`text-[11.5px]`),
    - description (`text-[13.5px]`);
  - `#8412/#8413`: снят `clampLinesStyle(3)` с description, поэтому текст не обрезается `...`.
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-30 (Gazeta 01: 8412 Description -10% to Fix Cropped Feel)
### Session Summary
- По новому фидбеку уменьшен 3-й текстовый блок в карточке `#8412`, чтобы убрать эффект “обрезания” и выровнять визуальный размер с соседними карточками.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - для `isRealEstateCard8412` обновлён класс описания:
    - `text-[13.5px]` → `text-[12px]` (примерно -10%),
    - `leading-[1.25]` → `leading-[1.22]`.
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-30 (Gazeta 01: Unified 8410..8415 to 8412 Typography + Common Bottom Spacer)
### Session Summary
- По запросу все карточки в подстранице `01 Недвижимость` (`8410..8415`) приведены к единому виду по образцу `#8412`: одинаковая типографика, одинаковая карточка и единый нижний отступ.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - удалены отдельные исключения по `#8412/#8413` для title/category/description;
  - для всех `isRealEstateReferenceCard` (`8410..8415`) установлены единые размеры:
    - title: `text-[16.5px] sm:text-[18.5px]`,
    - category: `text-[11.5px]`,
    - description: `text-[12px] leading-[1.22]`;
  - для описания у `8410..8415` применён единый clamp (`3` строки), чтобы карточки держали одинаковый ритм;
  - добавлен общий `servicePageBottomSpacerClassName` (чёрный нижний отступ) для всех `8410..8415`, чтобы нивелировать разницу длины текста и сохранить одинаковый визуальный размер карточек.
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-30 (Gazeta 01: Single-CTA Test on 8412/8411/8410)
### Session Summary
- Для теста визуальной и стратегической читаемости заменён двухкнопочный CTA-блок на single-CTA в трёх карточках секции `01 Недвижимость`.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `components/gazeta/NichesStack.tsx`:
  - добавлен точечный single-CTA switch по `serviceId`:
    - `8412` → `Смотреть примеры`,
    - `8411` → `Узнать стоимость`,
    - `8410` → `Посмотреть услугу`;
  - для этих карточек:
    - убран двухкнопочный блок (`Подробнее` + `Заказать`),
    - рендерится одна primary-кнопка в текущем карточном стиле;
  - link-логика в тесте:
    - `8411` → `#contact`,
    - `8412`/`8410` → `svc.link` (с поддержкой internal/external перехода);
  - остальные карточки и структура карточки не затронуты.
- Проверка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-31 (Trust-Lowering Phrases Removal)
### Session Summary
- Удалены фразы "кейсы появятся / портфолио наполняется / честный placeholder" из трёх страниц сервиса недвижимости и 360-туров.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `app/drone-real-estate/page.tsx`:
  - удалён `<p>` "Реальные кейсы Breus Media для этой страницы появятся..." (секция `#381200 Social Proof`, подзаголовок);
  - удалён `<p>` "Реальные кейсы Breus Media появятся после первых проектов..." (хвост секции `#381200`);
  - закомментирован целиком блок `<div id="examples">` / `DebugWrapper #381500 Portfolio Section` ("Портфолио наполняется", "честный placeholder").
- `app/360-tour-real-estate/page.tsx`:
  - закомментирован целиком блок `<div id="examples">` / `DebugWrapper #360500 Tour Examples Section` ("Реальные кейсы появятся после первых съёмок в Тбилиси").
- `app/360-tour-restaurants/page.tsx`:
  - совпадений не найдено, файл не изменялся.
- Проверка:
  - `npm run build` — успешно (81/81 страниц, без ошибок).

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-31 (CTA Audit: Real Estate + Drone Service Pages)
### Session Summary
- По запросу выполнена проверка карточек услуг на страницах `real-estate-service` и `drone-service` на предмет двух кнопок `Подробнее` + `Заказать`.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- Проверены:
  - `app/real-estate-service/page.tsx`
  - `app/drone-service/page.tsx`
- Установлено, что сервисные карточки этих страниц рендерятся через:
  - `components/real-estate-service/RealEstateServicesStitch.tsx`
  - `components/drone/DroneServicesStitch.tsx`
- В обоих stitch-компонентах удалена кнопка `Заказать` из карточек услуг:
  - `RealEstateServicesStitch`: удалён `<a href="#contact">Заказать</a>`;
  - `DroneServicesStitch`: удалён `<a href="#contact">Заказать</a>`;
- В карточках оставлена одна кнопка `Подробнее` (ссылка на страницу услуги).
- Дополнительно выполнена сборка:
  - `npm run build` — успешно.

### Release Notes
- Статус: `verified local`.
- Деплой: не выполнялся (по явному требованию не деплоить).

---

## 2026-03-31 (Service Images Workflow Added)
### Session Summary
- Введён новый workflow для service images с корневой структурой `/services-images`.
- Добавлены сервисные папки и `SERVICE_IMAGE_PLAN.md` как стандарт процесса подготовки image sets.
- Полные правила и usage-логика зафиксированы в `CONTEXT_NEXT_CHAT.md`.

### Commits
- `N/A` — обновлены project memory файлы (`CONTEXT_NEXT_CHAT.md`, `CHANGELOG_ARCHIVE.md`).

### Release Notes
- Статус: `documentation updated`.

---

## 2026-03-31 (Noindex for Draft Pages + Remove Заказать CTA)
### Session Summary
- Добавлен `robots: noindex, nofollow` для страницы `/real-estate-2` через `layout.tsx`.
- Убрана кнопка `Заказать` с карточек услуг на `/real-estate-service` и `/drone-service`.

### Commits
- `N/A` — изменения подготовлены локально (без деплоя).

### Technical Notes
- `app/real-estate-2/layout.tsx` — создан новый файл:
  - `export const metadata: Metadata = { robots: 'noindex, nofollow' }`;
  - `page.tsx` в этой директории — `"use client"`, metadata в нём не может быть, поэтому используется `layout.tsx`.
- `app/dronetest/` и `app/test-docking/` — директории не существуют, пропущены.
- `components/real-estate-service/RealEstateServicesStitch.tsx`:
  - удалена `<a href="#contact">Заказать</a>` из CTA-блока карточек.
- `components/drone/DroneServicesStitch.tsx`:
  - то же самое.
- Проверка:
  - `npm run build` — успешно (81/81 страниц, без ошибок).

### Release Notes
- Статус: `local ready`.
- Деплой: не выполнялся (ожидается явная команда `DEPLOY NOW`).

---

## 2026-03-31 (Deploy: trust-lowering cleanup + CTA + noindex)
### Session Summary
- Задеплоены все изменения сессии 31.03.2026: удалены placeholder-блоки, кнопка Заказать, добавлен noindex.

### Commits
- `70065ab` — `fix: remove trust-lowering placeholders, Заказать CTA, add noindex for drafts`

### Technical Notes
- Деплой: `npx vercel --prod` → Vercel production.
- Deployment ID: `dpl_9QGsQx1hpE3D5Uvx1rScHuSgeZxS`
- Статус: `READY`

### Release Notes
- Статус: `deployed`.
- Live: https://breus-media-v2.vercel.app

---

## 2026-03-31 (Deploy Sync: 29–31 March Commits)
### Session Summary
- Синхронизирована документация с фактическим состоянием `main`: ключевые правки 29–31 марта отмечены как реально задеплоенные.

### Commits
- `add7f74` — `fix(gazeta): unify real estate mobile cards to 8412 baseline`
- `70065ab` — `fix: remove trust-lowering placeholders, Заказать CTA, add noindex for drafts`

### Release Notes
- `add7f74` — status: `deployed`.
- `70065ab` — status: `deployed`.

---

## 2026-03-31 (Doc Sync + Batch 1-3 Deployed)
- Синхронизированы CONTEXT и CHANGELOG с реальным git-состоянием.
- Батч 1: trust-фразы убраны (`drone-real-estate`, `360-tour-real-estate`).
- Батч 2: двойные кнопки убраны (`RealEstateServicesStitch`, `DroneServicesStitch`).
- Батч 3: noindex на черновых страницах.
- Все три батча в коммите `70065ab`, задеплоены.

---

## 2026-03-31 (Page Cleanup: 360 Tour + Construction Monitoring + Object Inspection)
### Session Summary
- Выполнен page-family cleanup в режиме package truth-check + CTA stabilization + content layering для:
  - `/360-tour-real-estate`
  - `/drone-construction-monitoring`
  - `/drone-object-inspection`
- Подход: не редизайн, а rephrase / move-lower / boundary clarification / CORE vs PREMIUM разделение.

### Technical Notes
- `360-tour-real-estate`:
  - hosting/storage сохранены как тема, но переведены в support-формат по согласованию срока и условий;
  - жёсткие формулировки (“без доплат/скрытых подписок/на наших серверах”) заменены на мягкие и операционно реалистичные.
- `drone-construction-monitoring`:
  - deliverables и pricing разделены на `CORE` и `PREMIUM / ADD-ON`;
  - investor/bank-ready слой (брендированный PDF, архив по ссылке, monthly timelapse, ZIP, executive summary) перенесён в расширенный пакет;
  - app-based и advanced automation зафиксированы как `future capability` (manual roadmap), не как default promise.
- `drone-object-inspection`:
  - добавлена явная граница: visual inspection/documentation support, без инженерной сертификации по умолчанию;
  - outputs разделены на `CORE` и `PREMIUM / ADD-ON`;
  - верх страницы упрощён через отдельный flow-блок: задача → как это работает → что получает клиент → CTA.
- Проверка:
  - `npm run build` — успешно (81/81 страниц).

### Release Notes
- Статус: `local ready` (без деплоя в этой сессии).

---

## 2026-03-31 (Batch 2 Cleanup: Reels Real Estate + Promo Real Estate + AI Real Estate)
### Session Summary
- Выполнен Batch 2 cleanup для:
  - `/reels-promo/reels-real-estate`
  - `/promo-video/promo-real-estate`
  - `/ai-visual/ai-real-estate`
- Подход: content layering без редизайна с нуля и без массового удаления deep-контента.

### Technical Notes
- На всех трёх страницах:
  - сохранён rich слой (SEO/GEO/AEO/AI-search-supporting), но переразложен по приоритету чтения;
  - добавлены ранние entry-блоки для быстрого перехода к пакетам/контакту;
  - deep-секции переведены в collapsible (`details/accordion`) для снижения визуального шума:
    - частые ошибки,
    - расширенные long-tail ответы,
    - мифы и реальность,
    - мини-словарь терминов;
  - снижено дублирование смыслов в верхнем слое без потери полезного текста.
- Проверка:
  - `npm run build` — успешно (81/81 страниц).

### Release Notes
- Статус: `local ready` (без деплоя в этой сессии).

---

## 2026-03-31 (Batch 3 Cleanup: L2 Hub Clarity + Route Sanity)
### Session Summary
- Выполнен Batch 3 cleanup для L2-хабов:
  - `/real-estate-service`
  - `/drone-service`
  - `/tourism-service`
  - `/hotels-service`
  - `/restaurants-service`
- Фокус: ускорить путь выбора услуги, снизить верхний шум и стабилизировать CTA/route flow без редизайна.

### Technical Notes
- Обновлены:
  - `app/real-estate-service/page.tsx`
  - `app/drone-service/page.tsx`
  - `components/l2-direction/L2DirectionRenderer.tsx`
  - `components/l2-direction/L2DirectionSections.tsx`
  - `components/real-estate-service/RealEstateHeroStitch.tsx`
  - `components/drone/DroneHeroStitch.tsx`
- Что сделано:
  - блок `services` поднят сразу после hero на L2 hub flow;
  - в `SmartHeader` добавлен быстрый якорь `Услуги` (`#services`);
  - secondary CTA в hero переведён из раннего `Заказать` в `Подобрать услугу` с переходом к `#services`;
  - CTA в L2 service cards смещён в пользу перехода на страницу услуги (`Открыть услугу`) с более мягким вторичным contact-шага (`Подобрать пакет`);
  - минимальная высота hero уменьшена (`700px -> 620px`) для более раннего появления сервисных карточек;
  - на `/drone-service` hero-стрелка ведёт к `#services`, а не к social proof.
- Проверка:
  - `npm run build` — успешно (81/81 страниц).

### Release Notes
- Статус: `local ready` (без деплоя в этой сессии).

---

## 2026-03-31 (Batch 4 Audit: Visual Consistency + Legacy Junk Sweep)
### Session Summary
- Выполнен cross-page consistency sweep по активному слою сайта:
  - `/gazeta`,
  - активные L2 hubs,
  - репрезентативные L3 (drone / 360 / reels / promo / AI / inspection-monitoring).
- Подход: cleanup-oriented аудит без редизайна и без mass deletion.

### Technical Notes
- Создан итоговый аудит-файл:
  - `BREUS_MEDIA_BATCH4_VISUAL_CONSISTENCY_SWEEP.md`
- В отчёте зафиксированы группы проблем:
  - shared component leftovers (`Coverage v1`, `Шаблонный L2 блок`, `Google Presence`, internal labels),
  - CTA consistency drift,
  - anchor consistency drift,
  - visible legacy wording/junk (`CTA №1`, `L3 Услуга`, placeholder copy),
  - route-sanity хвосты в части drone related links.
- Сформирован первый implementation plan (Batch 4A/4B/4C) для точечной стабилизации без полной переработки страниц.

### Release Notes
- Статус: `audit complete / local docs update`.
- Деплой: не выполнялся.

---

## 2026-03-31 (Route Fix Batch: P0/P1 Route Sanity)
### Session Summary
- Выполнен Route Fix Batch по приоритету P0 -> P1 для route safety и hub integrity.
- Без редизайна страниц: только route-логика, redirects, mapping и crawl hygiene.

### Technical Notes
- P0 (route safety):
  - `/real-estate` переведён на server redirect -> `/real-estate-service`.
  - `/real-estate-3` переведён на server redirect -> `/real-estate-service`.
  - `/drone-service/monitoring-stroiki` переведён на server redirect -> `/drone-construction-monitoring`.
  - удалены активные входы в legacy `monitoring-stroiki`:
    - `constants/gazetaRoutes.ts` (`monitoringStroiki` теперь `/drone-construction-monitoring`);
    - `app/drone-real-estate/page.tsx` (related service href обновлён).
- P1 (route logic / hub integrity):
  - исправлен дублирующий mapping ниш в `gazetaNicheLandingRoutes`:
    - `07` -> `/gazeta/it`,
    - `08` -> `/business-service`.
  - `gazetaDetailRoutes.realEstate` переключён с `/gazeta/real-estate` на `/real-estate-service`.
  - `/360-tour-commercial-real-estate` оставлен как secondary/supporting и помечен `robots: noindex, nofollow`.
- Проверка:
  - `npm run build` — успешно (81/81 страниц).

### Release Notes
- Статус: `local ready` (без деплоя в этой сессии).

---

## 2026-03-31 (Batch 4A: Shared Wording + CTA + Anchor Normalization)
### Session Summary
- Реализован Batch 4A без редизайна: точечная очистка shared-visible слоя и унификация CTA/anchors на активных семействах страниц.

### Technical Notes
- Shared legacy wording cleanup:
  - `constants/l2DirectionConfigs.ts`
  - `constants/droneDirectionPages.ts`
  - удалены/заменены: `Coverage v1`, `Google Presence`, `Шаблонный L2 блок`, internal labels вида `Категория ...`/`L2-страница ...`.
- CTA normalization:
  - `components/l2-direction/L2DirectionRenderer.tsx` (`Пакеты` -> `#pricing`);
  - `components/l2-direction/L2DirectionSections.tsx` (hero CTA `Открыть услугу`);
  - `components/gazeta/NichesStack.tsx` (унификация CTA `Открыть услугу`, secondary `Обсудить задачу`).
- Visible legacy remnants cleanup:
  - `components/360-tour-*/TourHero.tsx` (`Смотреть демо` -> `Смотреть примеры`, удалён `L3 Услуга`);
  - `app/reels-promo/reels-real-estate/page.tsx` (убраны `CTA №1/CTA №2`, очищены placeholder-style заголовки).
- Anchor normalization across active families:
  - `app/reels-promo/*`, `app/ai-visual/*`, `app/ai-content/*`:
    - `#packages` -> `#pricing` (header links, inline links, section id).
- Verification:
  - выполнена проверка через `rg` и `git diff`;
  - `npm run build` в этой сессии не запускался.

### Release Notes
- Статус: `local ready` (без деплоя в этой сессии).

---

---

## 2026-04-01 — Analytics & Tracking Readiness Audit
#### Session Summary
- Проведён полный аудит состояния аналитики перед soft launch.
- Ключевые находки:
  - В codebase **ноль** tracking-кода (0 вхождений gtag/GTM/Metrika/pixel/etc. по всем tsx/ts файлам).
  - `app/layout.tsx` (14 строк) — чистый, без каких-либо Script-тегов аналитики.
  - `FinalFormSection.tsx:58` — форма делает `e.preventDefault()` и ничего более: **нет бэкенда, нет API-вызова**. Единственная реальная конверсия на сайте — WhatsApp-ссылка `wa.me/995574619393` (строка 150).
  - 13+ CTA-компонентов (DroneStickyCta ×7, TourStickyCta ×8, MidCta, FinalFormSection) — все без onClick-трекинга.
- Составлен план минимального pre-launch трекинга: 2 файла, ~10 строк.
- Документ: `BREUS_MEDIA_ANALYTICS_READINESS_AUDIT.md`

#### Commits
- (doc-only сессия, без изменений кода)

#### Technical Notes
- Приоритеты трекинга (порядок):
  1. GA4 Script в `app/layout.tsx` (env: `NEXT_PUBLIC_GA_ID`)
  2. `whatsapp_click` event — onClick на `wa.me` link в FinalFormSection
  3. `form_submit_attempt` event — onClick на submit button в FinalFormSection
- Post-launch (можно подождать): sticky CTA clicks, MidCta clicks, Metrika/Clarity, форма с реальным бэкендом.

#### Release Notes
- Статус: docs only, no code changes, no deploy.

---

---

## 2026-04-01 — Card & Pricing Consistency Audit
#### Session Summary
- Проведён полный аудит карточек и ценообразования по 10 активным L2 хабам (`l2DirectionConfigs.ts`), `/gazeta` NichesStack и `/real-estate-service`.
- Ключевые находки:
  - **11 карточек без primaryHref** — пользователь не может перейти к L3 услуге; 5 из них в `businessService` (хаб практически полностью отвязан от L3).
  - **2 неверных href**: `clinicsService.ai-upakovka-kontenta` → `/ai-content/hotel-ai-descriptions` (неверная семья); `clinicsService.kontent-esteticheskih-uslug` → дублирует href card 3.
  - **Ценовые несоответствия**: `businessService` 360° карточка = 550 ₾ vs 500 ₾ везде; рестораны reels = 350 ₾ vs 450 ₾ везде; `autoService` featured plan = 600 ₾ (нечётное между 550/650).
  - **CTA label**: только `clinicsService` и `promoVideoService` имеют `primaryCtaLabel: 'Открыть услугу'` — неравномерно проставлено внутри этих же семей.
  - **Смешанный ценовой формат**: `reelsService` card 8 vs cards 1–7; `aiVisualizationService` cards 8–9 vs остальных 7.
  - **Эталонные семьи**: `tours360Service` (7/7 с href, единый формат), `hotelsService` (чистая структура).
- Документ: `BREUS_MEDIA_CARD_AND_PRICING_CONSISTENCY_AUDIT.md`

#### Commits
- (doc-only сессия, без изменений кода)

#### Technical Notes
- Все нарушения — только в данных `constants/l2DirectionConfigs.ts`, компоненты стабильны.
- Исправления разбиты на батчи: Batch A (2 неверных href) → Batch B (AI Content hrefs) → Batch C (businessService, требует новых L3) → Batch D (3 ценовых правки).
- Новые L3 для полной связности: `/promo-video/promo-business`, `/reels-promo/reels-business`.

#### Release Notes
- Статус: docs only, no code changes, no deploy.

---

## 2026-04-04 — Drone Hotels Tourism Standardization
#### Session Summary
- Приведена к стандарту ресторана страница `app/drone-hotels-tourism/page.tsx`.
- Обновлена ценовая структура: 4 пакета `250 / 350 / 500 / от 900 ₾` + add-ons.
- Убраны англицизмы и жаргон из hero, pricing, deliverables, FAQ и niche copy.

#### Commits
- working tree only, commit pending

#### Technical Notes
- Hero aside переведён на `Полёт + видеофайлы. Монтаж — отдельно.` и `от 24 ч`.
- Deliverables-блок переписан: понятные папки выдачи, технические параметры и сроки.
- `whyUsCards`, `nicheCards` и FAQ синхронизированы с новой ценовой логикой.
- `serviceSchema.offers` подтверждён на `lowPrice=250`, `highPrice=2600`, `offerCount=4`.

#### Release Notes
- Статус: local only
- Проверка: `npm run build` — OK

---

## 2026-04-09 (SmartHeader CTA override for drone-restaurants RU+EN)
### Session Summary
- Добавлен управляемый override для CTA в `SmartHeader`: при передаче `ctaHref` кнопка «Обсудить проект / Discuss Project» в desktop header и mobile menu использует переданный href.
- Для ресторанных страниц RU/EN передан `ctaHref="#contact"`; fallback-поведение на остальных страницах сохранено без изменений.

### Изменения
- `components/gazeta/SmartHeader.tsx`
  - В props добавлен optional `ctaHref?: string`
  - Сохранён существующий fallback `contactHref = isLanding ? "#contact" : "/gazeta#contact"`
  - Добавлен `resolvedCtaHref = ctaHref ?? contactHref`
  - Desktop CTA и mobile CTA в меню переведены на `resolvedCtaHref`
- `app/drone-services/drone-restaurants/page.tsx`
  - В `SmartHeader` добавлен `ctaHref="#contact"`
- `app/drone-services/drone-restaurants/page.en.tsx`
  - В `SmartHeader` добавлен `ctaHref="#contact"`
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя контекстная запись по этой сессии
- `CHANGELOG_ARCHIVE.md`
  - Добавлена эта append-only запись

### Build
- `npm run build` — ✅ clean

---

## 2026-04-09 (drone-restaurants EN sync)
### Session Summary
- Синхронизированы оставшиеся расхождения EN-страницы `drone-restaurants` относительно RU-версии: SEO-теги, schema highPrice, сворачиваемые FAQ-блоки, коммерческие формулировки и якорные отступы под sticky header.

### Изменения
- `app/drone-services/drone-restaurants/page.en.tsx`
  - `formatExampleCards`: alt-теги заменены на 3 уникальных описательных EN-формулировки
  - `serviceSchema.offers.highPrice`: `2200` → `1300`
  - Секция `shortQA` обёрнута в `<details>` с `Click to expand`
  - Секция `seoAnswers` обёрнута в `<details>` с `Click to expand`
  - В ответ `How does drone filming help a restaurant attract guests?` добавлено `Restaurant drone videography...`
  - В PRE-CONTACT CTA добавлена фраза `Book restaurant drone filming in Tbilisi...`
  - Для секций `#pricing` и `#contact` добавлен `scroll-mt-20 lg:scroll-mt-24`
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по EN sync
- `CHANGELOG_ARCHIVE.md`
  - Добавлена эта append-only запись

### Build
- `npm run build` — ✅ clean

## Шаблон новой записи (копировать в конец файла)
### YYYY-MM-DD
#### Session Summary
- ...

#### Commits
- `<sha>` — <message>

#### Technical Notes
- ...

#### Release Notes
- Статус: local only / deployed
- Проверка: ...

---

## 2026-04-09 (drone-service L2 hub cleanup)
### Session Summary
- Выполнен cleanup L2-хаба `/drone-service` перед EN/SEO этапом.
- Убраны пустые/неактуальные секции, обновлён порядок блоков, синхронизированы якоря в header.
- Обновлены metadata и schema под `breus.media`, добавлены pricing-правки и пояснение FPV для непрофильной аудитории.

### Изменения
- `app/drone-service/page.tsx`
  - Удалены `DroneSocialProofStitch` и `DroneGoogleTrustLite` (импорты + рендер).
  - Порядок секций приведён к целевому: Hero → Services → Pricing → Trust → Process → Flight Note → Map → FAQ → Related → Contact → Footer.
  - `SmartHeader.sectionLinks`: `#services`, `#pricing`, `#faq`.
  - Metadata расширена: `openGraph`, `twitter`, `canonical` на `https://breus.media/drone-service`.
  - Из description убрано слово «Профессиональная».
- `constants/droneDirectionPages.ts`
  - Для `droneService.seo` добавлены:
    - `offers` (`AggregateOffer`, `lowPrice=250`, `highPrice=2600`, `offerCount=4`, `priceCurrency=GEL`)
    - `providerTelephone: +995574619393`
    - `areaServed` как массив городов: Тбилиси, Батуми, Кутаиси.
  - SEO description для `droneService` обновлён без запрещённых слов.
- `lib/seo/directionSeo.ts`
  - Добавлен проброс `offers` в `Service` schema из config.
  - Добавлен проброс `provider.telephone` в `LocalBusiness` из config.
  - `BreadcrumbList` продолжает генерироваться автоматически (без дубля в `page.tsx`).
- `components/drone/DronePricingStitch.tsx`
  - Обновлены пакеты: `250 ₾`, `350 ₾`, `500 ₾`, `от 900 ₾`.
  - Добавлены add-ons: `+150 ₾`, `+150 ₾`, `+80 ₾`.
  - Для FPV добавлено пояснение: что это компактный дрон для полётов внутри помещений.
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по этому cleanup.
- `CHANGELOG_ARCHIVE.md`
  - Добавлена эта append-only запись.

### Build
- `npm run build` — ✅ clean

---

## 2026-04-13 (gazeta cleanup: niche 08 removed, IT cards fixed, business routes retired)
### Session Summary
- На Gazeta выполнен cleanup-проход в один коммит: удалена ниша `08` (`Ваш бизнес`), niche `07` возвращён к IT-специфичным карточкам, `/business-service` и `/gazeta/custom-business` переведены на редирект в `/gazeta#contact`, а ticker line 1 скрыт на mobile.

### Изменения
- `components/gazeta/NichesStack.tsx`
  - Удалена ниша `08` (`Ваш бизнес`) из массива `niches`.
  - Для ниши `07` оставлены только 6 IT-карточек:
    - `Продуктовое видео`
    - `Кейс-стади в видео`
    - `Видео для инвесторов`
    - `AI-контент для LinkedIn и X`
    - `Корпоративная съёмка`
    - `Reels для IT-бренда`
  - Ссылки niche `07`, которые вели на `/business-service`, заменены на `#contact`.
  - Из `l2NicheToConfigKey` удалены `07` и `08`, чтобы `NichesStack` больше не подменял IT-карточки данными `businessService`.
  - Карточка `Мероприятия` в niche `00` оставлена на `/drone-weddings-events`; route существует.
- `components/gazeta/SmartHeader.tsx`
  - Ticker line 1 (`DebugWrapper id=208`) обёрнут в `hidden md:block`, поэтому на mobile скрыт, а на desktop поведение не меняется.
  - В EN navigation `IT` переведён на `/gazeta/it`.
  - Удалены оставшиеся EN `Your Business` nav/ticker entries.
- `constants/gazetaRoutes.ts`
  - `gazetaDetailRoutes.it`: `/business-service` → `/gazeta/it`.
  - Удалён `customBusiness` route key.
  - Из `gazetaNicheLandingRoutes` удалён mapping для `08`.
  - Из `gazetaIndustryNavItems`, `gazetaTickerLine1` и `gazetaCategoryPagesBySlug` удалены `Ваш бизнес` / `custom-business`.
  - На IT Gazeta page `allServicesHref` переведён на `/gazeta#contact`.
  - В category-page `events` карточка `Полный пакет для события` переведена с `/business-service` на `/gazeta#contact`.
- `constants/l2DirectionConfigs.ts`
  - Во всех user-facing related links на L2-страницах `/business-service` заменён на `#contact`.
  - Из `businessService.page.relatedLinks` удалён `customBusiness`-переход.
  - Удалён `customBusiness` import из `gazetaDetailRoutes`.
- `app/business-service/page.tsx`
  - Вместо рендера страницы теперь серверный `redirect('/gazeta#contact')`.
- `app/gazeta/custom-business/page.tsx`
  - Добавлен новый redirect-route на `/gazeta#contact`.
- `app/gazeta/[slug]/page.tsx`
  - Удалён slug mapping `"custom-business": "businessService"`.
- `app/gazeta/it/page.tsx`
  - Удалён старый static redirect на `/business-service`, чтобы `/gazeta/it` снова открывался через dynamic route `app/gazeta/[slug]/page.tsx`.
- `app/reels-promo/reels-business/page.tsx`, `app/promo-video/promo-business/page.tsx`
  - Локальные business-links заменены на `#contact`, потому что у обеих страниц есть собственный contact section.
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись по текущему cleanup-проходу.

### Build
- `npm run build` — ✅ clean

### Status
- local ready

---

## 2026-04-10 (drone-service pricing sync from drone-restaurants)
### Session Summary
- На L2-хабе `/drone-service` тарифные карточки синхронизированы с текущей витриной `/drone-services/drone-restaurants`.
- Цель: единая упаковка пакетов и одинаковая логика presentation на уровне дрон-направлений.

### Изменения
- `components/drone/DronePricingStitch.tsx`
  - Перенесена структура карточек под стиль restaurants:
    - `title`, `subtitle`, `price`, `items`, `note`, CTA `Обсудить этот пакет →`
  - Синхронизированы 4 пакета:
    - `Полёт снаружи` — `250 ₾`
    - `Пролёт внутри (FPV)` — `350 ₾`
    - `Полная съёмка` — `500 ₾` (бейдж `Выгодно`)
    - `Съёмка с готовым результатом` — `от 900 ₾`
  - Блок add-ons синхронизирован с restaurants:
    - `Монтаж Reels до 30 сек (музыка + субтитры): +150 ₾`
    - `Монтаж ролика 30–60 сек для сайта: +150 ₾`
    - `360° панорама с воздуха: +80 ₾`
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись о синхронизации pricing.
- `CHANGELOG_ARCHIVE.md`
  - Добавлена эта append-only запись.

### Build
- `npm run build` — ✅ clean

---

## 2026-04-10 (drone-service contact form pilot updates)
### Session Summary
- На `/drone-service` обновлена форма обратной связи как пилот перед масштабированием на другие страницы.
- Цель: снизить трение при отправке и быстрее получать контекст по объекту.

### Изменения
- `components/drone/DroneContactStitch.tsx`
  - Добавлено новое поле:
    - label: `ССЫЛКА НА ОБЪЕКТ (необязательно)`
    - placeholder: `Instagram, сайт, Google Maps — любая ссылка`
  - Поле `Ваше имя` сделано необязательным:
    - убран маркер `*`
    - убран `required`
  - В чипах услуг заменено:
    - `Аэросъемка` → `Инспекция`
  - Порядок `Интересующие услуги` приведён к согласованному:
    - `Недвижимость`, `Отели`, `Рестораны`, `Туризм`, `Инспекция`, `Мониторинг`
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись о form pilot update.
- `CHANGELOG_ARCHIVE.md`
  - Добавлена эта append-only запись.





---

## 2026-04-16 (gazeta terminal screen spacing & layout)
### Session Summary
- Оптимизация финального экрана страницы Gazeta (Форма связи + Футер).
- Цель: уменьшить пустые пространства, сделать форму и футер визуально "одним экраном" и исправить верстку.

### Изменения
- `components/gazeta/NichesStack.tsx`
  - Убрано принудительное прижатие карточки формы к низу (`justify-end`, `min-h-full`).
  - Верхний отступ карточки сокращен в 3 раза через `pt-4 md:pt-6` (вместо `pt-20` на контейнере).
  - Добавлена нижняя набивка `pb-10` для корректного зазора до футера.
  - Исправлен синтаксический баг (отсутствующий `</div>`), вызывавший ошибку сборки.
- `app/gazeta/page.tsx`
  - Убраны отрицательные отступы (`-mt-20`) — теперь элементы стоят в естественном потоке.
- `components/drone/DroneFooterStitch.tsx`
  - Уменьшен верхний отступ футера (`pt-3 md:pt-4`) для достижения зазора в **40px** до формы.
- `CONTEXT_NEXT_CHAT.md`
  - Добавлена запись об оптимизации терминального экрана.

### Build
- Проверено: ошибка парсинга исправлена.

---

## 2026-04-17 (align drone-restaurants to hotels reference structure)
### Session Summary
- `/drone-services/drone-restaurants` приведена к эталонной структуре `/drone-hotels-tourism`.
- Сокращён и сфокусирован контентный слой: удалены дубли и шаблонные SEO-блоки, сохранены ключевые секции и якоря.

### Изменения
- `app/drone-services/drone-restaurants/page.tsx`
  - Hero:
    - Заменены 2 абзаца на уникальные ресторанные формулировки.
    - Убраны дубли текста с отельной страницей.
  - Данные/типы:
    - Удалены `RoleCard`, `SeoAnswer`.
    - Удалены массивы: `audienceCards`, `roleScenarios`, `nicheMistakes`, `freeImprovements`, `shootChecklist`, `seoAnswers`, `shortQA`.
    - Добавлены `StatCard` и `statsCards` (4 карточки с внешними источниками).
  - Секции:
    - Добавлена секция `Что говорят цифры` сразу после `Как это выглядит`.
    - Удалены секции: `Кому это нужно`, `Типичные ошибки...`, `Что сделать прямо сейчас — бесплатно`, `Чеклист...`, `Подробные ответы...`, `Коротко о главном`.
    - Удалены вне-эталонные постпрайсинг-блоки: `Как выбрать пакет`, `Post-pricing CTA`.
    - Оставлен один FAQ-блок через `FaqSection`.
    - Порядок после Hero выровнен под эталон: форматы → цифры → problems → what-is → deliverables → примеры → Mid-CTA1 → process note → process → pricing + comparison → FAQ → why-us → niches → Mid-CTA2 → Грузия+правила → related → геоблок → pre-contact → форма.
    - `Где мы снимаем в Тбилиси` перемещён вниз (после `Смежные услуги`, перед `Pre-contact CTA`).
  - FAQ:
    - `faqItems` сокращён с 16 до 13 вопросов.
    - Удалены вопросы: про «большие/дорогие рестораны», «только фото/только видео», «в каких районах Тбилиси снимаете».
    - Обновлён вопрос/ответ: `Подходят ли кадры для Instagram, Wolt, Glovo, Google Maps и рекламы?`.
  - Schema/тексты:
    - `faqSchema` синхронизирован через генерацию из `faqItems`.
    - Удалены упоминания `Google Business Profile`.
    - Удалены упоминания `Батуми`/`Batumi` в `page.tsx` (включая schema/copy).
  - Contact:
    - В блоке `#contact` заменён локальный `DroneRestaurantsContactForm` на `DroneContactStitch preselectedServices={['drone']}`.

- `CONTEXT_NEXT_CHAT.md`
  - Добавлена верхняя запись о выравнивании `/drone-services/drone-restaurants` под эталон `/drone-hotels-tourism`.

- `CHANGELOG_ARCHIVE.md`
  - Добавлена эта append-only запись.

---

## 2026-04-17 — stats fix drone-hotels-tourism
- fix(stats): replace 2 dead Think with Google URLs with working sources
- fix(stats): replace support.google.com 2.7x URL with searchendurance.com
- fix(stats): deduplicate Google/Ipsos 2014 research (was in 2 cards under different numbers)
- feat(stats): add 2 new Expedia-sourced hotel-specific stats (+60% bookings, ×2 engagement)
- refine(stats): simplify RMS Cloud conversion to verified 1.5-2.5% (drop unsourced 3-5%)

---

## 2026-04-18 — drone-hotels-tourism package CTA message prefill
- feat(contact): add `components/drone-hotels-tourism/PackageCta.tsx` to prefill message for pricing package CTA clicks
- feat(contact): wire pricing-card CTA in `/drone-hotels-tourism` to `PackageCta` (`label`, `packageName`, `packagePrice`)
- feat(form): extend `DroneContactStitch` props with optional `initialMessage?: string`
- feat(form): make task textarea controlled with `message` state initialized from `initialMessage ?? ''`
- feat(form): add `id=\"contact-message\"` on task textarea for stable target semantics
- feat(form): on mount, read one-time sessionStorage key `drone-hotels-tourism-prefill-message` (only on `/drone-hotels-tourism`) and sync it into React state, then clear key
- chore(verification): run `npm run build` successfully after changes

---

## 2026-04-20 (gazeta CTA/menu cleanup + desktop routing policy)
- `/drone-hotels-tourism/en`:
  - removed `(~$...)` price equivalents from EN pricing cards in both source files (`page.tsx` and `drone-hotel-page-en.tsx`).
- `/drone-service`:
  - hid `Промо видео` ticker item via `tickerExcludeTexts`.
- `/gazeta`:
  - removed intro overlay `element 901` that visually overlapped the section.
  - forced uppercase in sticky top step line labels.
  - removed `Промо-видео` from:
    - desktop intro chooser (`NichesStack`),
    - mobile chooser (`GazetaMobileStepChooser`),
    - contact service chips (`NichesStack` form + `DroneContactStitch`).
  - removed language `GE` from header language dropdown.
  - removed `Promo Video` and `Events/Мероприятия` from `Услуги` menu (EN+RU sources).
  - removed top section link `Ниши` from `/gazeta` page config (element `#210` gone).
  - implemented desktop-only CTA gating policy in `NichesStack`:
    - allowlist + hard href overrides for selected L3 cards,
    - hide `Открыть услугу` for non-allowed cards,
    - keep only `Все услуги аэросъёмки` bottom button (niche `02`).
  - additional UX exceptions applied:
    - restored `Открыть услугу` for `02:nedvizhimost`, `02:oteli-kurorty`, `02:restorany`;
    - set `02:nedvizhimost` route to `/drone-services/drone-real-estate`;
    - aligned desktop image/title links with override route logic.
  - reordered aerial cards on desktop so `monitoring-stroiki` appears after `restorany`.

## 2026-04-20 (gazeta: restore Open CTA for 360 cards on desktop)
- `components/gazeta/NichesStack.tsx`:
  - added `03:tury-360-nedvizhimost` and `03:tury-360-oteli` to desktop open-service allowlist.
  - added hard route overrides:
    - `03:tury-360-nedvizhimost` -> `/360-tour-real-estate`
    - `03:tury-360-oteli` -> `/360-tour-hotels`
- outcome:
  - restored `Открыть услугу` button for cards:
    - `360° туры для недвижимости`
    - `360° туры для отелей`

## 2026-04-20 (gazeta: hotels/restaurants cards copy + image parity with drone-service)
- `constants/l2DirectionConfigs.ts`:
  - Hotels:
    - updated `aerosemka-territorii` title to `Аэросъёмка отелей и курортов`;
    - synced hotels card copy/tags to requested wording;
    - set `aerosemka-territorii` image equal to `videotur-otelya` image URL.
  - `videotur-otelya`: replaced description and tags with new brief text.
  - `sezonnyy-kontent-paket`: replaced subtitle/description/tags with marketing-focused version.
  - Restaurants:
    - set `aerosemka-lokacii` image to `/media/drone-service/restaurants-3.png` for parity with drone-service card.
    - updated `imidzhevoe-video-restorana` subtitle/description/tags.
    - updated `semka-interera-podachi` subtitle/description/tags.
- verification:
  - build passed after edits (`npm run build`);
  - local runtime check: `curl -I http://localhost:3200/gazeta` -> `200 OK`.

## 2026-04-21 (gazeta: image sync batch + sticky top nav click fix)
### Session Summary
- Выполнена пакетная синхронизация изображений карточек по IAB-комментариям.
- Исправлена нестабильная кликабельность верхней sticky-навигации шагов `01–14` на `/gazeta`.

### Изменения
- `constants/l2DirectionConfigs.ts`
  - `autoService`:
    - `video-dilerskogo-centra` -> `services-images/auto/final/2.png`
    - `aerosemka-avtoploshadki` -> `/media/drone-service/auto-showroom-1.png`
    - `kontent-servisa-deteylinga` -> `services-images/auto/final/1.png`
    - `tur-360-avtobiznesa` -> `services-images/auto/final/3.png`
  - `hotelsService`:
    - `sezonnyy-kontent-paket` -> `services-images/hotels-content/final/1.png`
  - `restaurantsService`:
    - `imidzhevoe-video-restorana` -> `services-images/promo-restaurant/final/1.png`
  - `clinicsService`:
    - `imidzhevoe-video-kliniki` -> `services-images/reels-clinic/final/2.png`
    - `video-vracha-napravleniya` -> `services-images/reels-clinic/final/3.png`
    - `reels-kliniki` -> `services-images/reels-clinic/final/1.png`
    - `semka-interera-kabinetov` -> `services-images/reels-clinic/final/4.png`
    - `tur-360-klinik` -> `services-images/reels-clinic/final/5.png`
  - `tours360Service`:
    - `tury-360-kliniki` -> `services-images/reels-clinic/final/5.png`
  - `businessService`:
    - `tury-360` синхронизирован по изображению с карточкой `#8426`.
  - Добавлены импорты ассетов:
    - `autoImageOne`, `autoImageTwo`, `autoImageThree`
    - `hotelsContentImageOne`
    - `promoRestaurantImageOne`
    - `reelsClinicImageTwo`, `reelsClinicImageThree`, `reelsClinicImageFour`, `reelsClinicImageFive`
- `components/gazeta/NichesStack.tsx`
  - переписан `scrollToNicheStep`:
    - переход по шагу рассчитывается через прогресс контейнера (`targetIndex / totalSteps`) и `containerScrollRange`,
    - сохранён fallback на прямой scroll к `niche-step-*`.
  - эффект: клики по элементам `01–14` в sticky-ленте работают предсказуемо и попадают в нужный блок.
- `CONTEXT_NEXT_CHAT.md`
  - добавлена синхронизированная запись с полным перечнем изменений.

### Verification
- Локальный runtime после правок: `curl -I http://localhost:3200/gazeta` -> `HTTP/1.1 200 OK`.
- Hot reload/compile успешен на локальном сервере (`PORT=3200`).

## 2026-04-21 (gazeta: minimal footer only for /gazeta + intro spacing refinement)
### Session Summary
- На `/gazeta` внедрён новый узкий минималистичный футер, визуально согласованный с хедером.
- Точечно скорректирован intro layout (шаг `01`) для большего «воздуха» снизу и более свободной композиции по ширине.

### Изменения
- `components/gazeta/GazetaMinimalFooter.tsx`
  - добавлен новый компонент футера с фиксированным RU-контентом:
    - `BREUS MEDIA | Тбилиси, Грузия | +995 574 619 393 | hello@breus.media`
    - `© 2026 BREUS MEDIA PRODUCTION. ALL RIGHTS RESERVED.`
  - удалены любые элементы дублирующей навигации: соцсети, меню, CTA-кнопки.
  - стиль: `bg-black`, `border-t`, белый текст, золотистые разделители, приглушённый copyright.

- `app/gazeta/page.tsx`
  - в мобильной footer-секции `DroneFooterStitch` заменён на `GazetaMinimalFooter`.

- `components/gazeta/NichesStack.tsx`
  - в нижней части `FormCard` `DroneFooterStitch` заменён на `GazetaMinimalFooter` (desktop path `/gazeta`).
  - в intro-экране (`niche.isIntro`) улучшена компоновка:
    - `max-w-[1360px]` -> `max-w-[1520px]`
    - `md:grid-cols-[42fr_58fr]` -> `md:grid-cols-[44fr_56fr]`
    - `md:px-4 md:py-10 lg:px-5` -> `md:px-2 md:py-8 lg:px-3 xl:px-4`
    - внутренние карточки: `py-7` -> `py-6`
    - текст слева: `text-[clamp(0.98rem,1.05vw,1.22rem)]` -> `text-[clamp(0.95rem,0.98vw,1.14rem)]`

### Scope Guard
- Общий переиспользуемый компонент `components/drone/DroneFooterStitch.tsx` не изменялся.
- Изменения футера ограничены только страницей `/gazeta`.

### Verification
- Применены точечные изменения в целевых компонентах `/gazeta`.
- Отдельный build/visual прогон в этой сессии не запускался.

## 2026-04-22 (gazeta: SEO hardening + organization schema/domain consistency)
### Session Summary
- Выполнена безопасная SEO-докрутка `/gazeta`.
- Синхронизирован `rootOrganizationSchema` под текущее состояние бренда/доменов.
- Подтверждена доменная консистентность `https://breus.media` в рабочем коде.

### Изменения
- `app/gazeta/page.tsx`
  - добавлены `openGraph` и `twitter` для страницы `/gazeta`.
  - сохранены существующие `title`, `description`, `canonical`.
- `components/gazeta/NichesStack.tsx`
  - обновлены alt-тексты карточек услуг на SEO-варианты с гео-привязкой (Тбилиси).
- `app/layout.tsx`
  - `rootOrganizationSchema` дополнен контактными полями (`email`, `telephone`, `address`).
  - удалён `logo` (временно, до готовности публичного файла).
  - `sameAs` оставлен только с подтверждёнными ссылками Instagram/Facebook.
  - LinkedIn удалён.

### Domain Audit
- `breusmedia.com` в рабочих файлах приложения: не найден.
- Остаточные упоминания `breusmedia.com` остаются только в документах-снапшотах и служебном контексте.

### Verification
- `npm run build` — passed.
- локальный запуск: `PORT=3200 npm run dev` (`http://localhost:3200`).

## 2026-04-25 (gazeta mobile chooser: context/changelog normalization for session continuity)
### Session Summary
- Нормализованы записи по текущему чату до уровня детализации, принятого в проектной истории.
- Описана полная последовательность mobile-правок chooser и зафиксирован конечный rollback-state для предсказуемого обсуждения в следующем чате.

### Changes
- `CONTEXT_NEXT_CHAT.md`
  - добавлен расширенный блок с этапами mobile-итераций для `/gazeta`.
  - отдельно отмечены: эксперимент универсального inline-блока и последующий откат к `Аэросъёмка-only inline`.
- `CHANGELOG_ARCHIVE.md`
  - добавлена синхронная сессия с кратким technical summary и scope.

### Scope
- Документационные изменения only (без новых функциональных правок в runtime-компонентах).

### Verification
- Основание на последней технической проверке chooser: `eslint` без ошибок (только `no-img-element` warnings).

## 2026-04-29 (gazeta/drone mobile: iterative UI alignment batch)
### Session Summary
- Проведён пакет итерационных mobile-правок по комментариям IAB для `/gazeta` и `/drone-service`.
- Основной фокус: выравнивание сеток/рамок/CTA, стабилизация уровней кнопок между слайдами, синхронизация карточек с desktop-источниками.

### Changes
- `components/gazeta/GazetaMobileStepChooser.tsx`
  - Industry inline-preview расширен на 6 индустрий с динамическими слайдами (по 4 карточки в экран).
  - Источники карточек индустрий привязаны к `realEstateServiceItems` и `l2DirectionConfigs.*.data.services`.
  - Сервисные карточки `Услуги` выровнены по размеру с `Индустриями` (`h-[118px]`).
  - Service-preview выровнен по ширине с верхней сеткой (`-mx-2`).
  - Кнопки первого сервисного слайда уменьшены по высоте (`h-[32px]`).
  - Для 2-го слайда `Аэросъёмка` реализована сетка 2x3 из 6 карточек с изображениями + оверлейными названиями:
    - `FPV Съёмка`, `Мониторинг стройки`, `Земельные участки`, `Регулярные аэроотчёты`, `Инспекция фасадов`, `Мероприятия`.
  - Выравнен уровень CTA-кнопок между 1-м и 2-м слайдами `Аэросъёмка`.
- `components/drone/DroneServicesStitch.tsx`
  - Для карточки `Недвижимость` заголовок перенесён в зону изображения (overlay).
  - В текстовом блоке этой карточки заголовок скрыт (без дублирования).
  - Уплотнены mobile-отступы/межстрочные интервалы в сервисных карточках для более компактной композиции.

### Verification
- Многократные `npm run build` в ходе сессии — passed.
- Локальный dev runtime доступен на `http://localhost:3200`.

## 2026-05-02 (drone hero rollout + gazeta 360 CTA + context/changelog sync)
### Session Summary
- Утверждён и внедрён новый hero switcher для `/drone-service` (desktop-right panel).
- Для процесса согласования добавлен отдельный preview route `/drone-service/hero-preview`.
- На `/gazeta` добавлена кнопка «Все услуги» в блоке 360° по аналогии с аэросъёмкой.
- По замечанию пользователя отменено создание отдельного инструкционного файла; записи перенесены в рабочие журналы.

### Changes
- `components/drone/DroneHeroStitch.tsx`
  - новая цельная desktop-панель справа: активная услуга + индекс + CTA + переключатели;
  - удалён неиспользуемый `Link` import;
  - введён `safeCurrentIndex` вместо sync `setState`-clamp эффекта.
- `components/drone/DroneHeroSwitcherMockup.tsx`
  - добавлен standalone mockup-компонент для визуального согласования.
- `app/drone-service/hero-preview/page.tsx`
  - добавлен preview route для отдельного просмотра hero-варианта.
- `components/gazeta/NichesStack.tsx`
  - условие рендера CTA «Все услуги» расширено с `02` на `02 || 03` (добавлен блок 360°).
- Документационная корректировка:
  - удалён временно созданный `OUR_INSTRUCTIONS.md`;
  - итоговые записи внесены в `CONTEXT_NEXT_CHAT.md` и `CHANGELOG_ARCHIVE.md`.

### Deploy / Verification
- Локально:
  - `npm run build` — passed.
  - `npx eslint components/drone/DroneHeroStitch.tsx` — passed.
  - `npx eslint components/gazeta/NichesStack.tsx` — existing pre-existing errors/warnings in unrelated sections.
- Vercel:
  - fallback deploy script failed at upload/deploy stage;
  - successful preview deploy via `npx vercel deploy -y`;
  - preview URL: `https://breus-media-v2-6wns6elsn-tony-breus-projects.vercel.app`.

## 2026-05-27 (reels-service: marquee & ticker rollout + vercel preview deployment)
### Session Summary
- Выполнен успешный Vercel Preview Deployment для проверки переведенных страниц (без индексации поисковиками).
- Внедрена бегущая строка (marquee) на страницу Reels-услуг `/reels-service/en` и `/reels-service` по аналогии с `/ai-visualization-service/en`.
- Синхронизирована верхняя шапочная бегущая строка (ticker) на странице Reels с общим списком услуг Breus Media (как на странице AI Visualization).
- Проведена верификация сборки проекта локально (`npm run build` — passed).

### Changes
- `constants/l2DirectionConfigs.ts`
  - Добавлена секция `'marquee'` в массив `sectionOrder` для `reelsService`, что активировало рендеринг бегущей строки на страницах `/reels-service` и `/reels-service/en`.
  - Добавлен массив `marqueeItems` в базовую конфигурацию `reelsService` на русском языке для корректного отображения бегущей строки в русскоязычной версии.
- `components/l2-direction/L2DirectionRenderer.tsx`
  - Добавлен `'reels-service'` в список `DRONE_SERVICE_TICKER_SCHEMA_KEYS`, чтобы в шапке страницы Reels отображался стандартный сквозной тикер услуг Breus Media (AERIAL FILMING • 360° TOURS • AI CONTENT • REELS...).
- `.vercelignore`
  - Создан файл исключений для предотвращения загрузки лишних директорий (`.next`, `.claude`, `node_modules`, `output`, `.playwright-mcp`, `.playwright-cli`) при развертывании в Vercel.

### Deploy / Verification
- Локально:
  - `npm run build` — успешно завершен (сгенерировано 97 страниц).
  - С помощью curl подтверждено наличие элементов бегущей строки в HTML на `http://localhost:3200/reels-service/en` (Reels, Shorts, TikTok) и `http://localhost:3200/reels-service` (вертикальное видео, локальный бизнес).
  - Подтвержден вывод сквозного тикера в шапке (AERIAL FILMING, 360° TOURS) на странице Reels.
- Vercel:
  - Выполнен Vercel Preview Deployment.
  - Preview URL: `https://breus-media-v2-ox8u3xs73-tony-breus-projects.vercel.app`


## 2026-09-17: drone-service-v13 catalog strict schema & multi-category refactoring
- **drone-service-v13**: Переведено на строгие TypeScript интерфейсы (`DroneCategoryId`, `DroneCategory`, `DroneServiceCard`).
- **UI/UX каталога**: 
  - Реализован корректный UI-заглушек для карточек "В разработке" (status: 'soon'), предотвращающий пустые скроллы вверх.
  - Вывод `status: 'ready'` карточек первыми в сетке.
  - Прямые ссылки на WhatsApp с динамически сгенерированным текстом-приветствием.
  - Вывод счетчиков в названиях табов (категорий).
- **Архитектура данных**: Замена `categoryId` (string) на `categoryIds` (массив string[]). Это позволило дублировать отображение карточек (Мониторинг стройки, Аэроотчеты, FPV-пролёты) в нескольких связанных категориях ("Недвижимость", "Отели и рестораны", "Стройка") без физического дублирования объектов в коде.
- **Инфраструктура**: Пройден успешный `npm run build` с 0 ошибок TS. Сделан пуш в `main`.

## 2026-09-18: drone-service-v13 P0 Audit Fixes
- **Hero SSR**: `<button onClick>` → `<a href="#...">` в DroneHeroV11 (SSR-совместимость, краулеры парсят якоря).
- **GeoSemantic A11y**: убран конфликтный `aria-hidden="true"` с `sr-only` блока (риск пенализации за cloaking).
- **FAQPage Schema**: добавлен JSON-LD `FAQPage` с 8 Q&A-парами в page.tsx (Google Rich Results / AI Overviews).
- Сборка `npm run build`: 0 ошибок, 130/130 страниц. Пуш в `main`.

## 2026-09-18: drone-service-v14 Release (P1 Audit Fixes)
- **Изоляция:** создан новый роут `/drone-service-v14` и V14-версии компонентов (Pricing, Addons, Catalog, Process, Iceberg).
- **Zero JS / SSR:** убран `'use client'` у 4 статических компонентов.
- **AggregateOffer Schema:** разметка ценового диапазона (200-700 GEL) добавлена в page.tsx.
- **Каталог (Empty Banner):** добавлена плашка-CTA для категорий, где все карточки со статусом `soon`.
- **Аддоны:** добавлены кнопки WhatsApp к карточкам (устранён ложный hover-аффорданс).
- **Price Anchors:** дифференцированы цены в карточках каталога (300 ₾ для FPV, 450 ₾, 700 ₾).
- **Mobile Safe Zone:** отступ `pb-24` в карусели каталога во избежание перекрытия виджетом контактов.

## 2026-09-19: drone-service-v14 P2 Audit Fixes (AUDIT COMPLETE)
- **Context-aware Widget**: `MultiContactWidgetV14` — WA-текст динамически подставляет секцию (catalog/pricing/faq).
- **Schema.org fix**: `GeoSemanticLayerV14` — `@type: City` → `@type: AdministrativeArea` для районов Тбилиси.
- **A11y fixes**: aria-label на тарифных кнопках, aria-hidden на стрелках FAQ, семантический `<nav>` в футере, aria-label/aria-expanded на виджете.
- Сборка: 0 ошибок, 131/131 страниц. Пуш в `main`. Аудит полностью закрыт (10/10 тикетов).

## 2026-09-19: drone-service-v14 Mobile UX & Friction Fixes
- **Hero**: `scroll-mt-24` for precise anchor scrolling.
- **Catalog**: 1-line heading on mobile, 2-col category grid, reduced paddings.
- **Pricing**: Implemented horizontal swipe (`snap-x`) on mobile to save vertical space.
- **Addons**: Compact row layout, `line-clamp`, direct WA "Заказать" button.
- **Process**: Mobile steps collapsed into semantic `<details>` accordion (SSR preserved).
- **FAQ**: Smooth height transition via `grid-rows-[1fr]` (fixed `<details>` animation jank).
- Build: 0 errors (131 pages). Deployed to Vercel Preview.

## 2026-09-19: drone-service-v14 Catalog, Addons & Iceberg Refactor
- **Catalog**: Removed 'All' tab and counters. Defaulted to 'real-estate-land'. Implemented 2x3 grid on mobile.
- **Addons**: Simplified header. Implemented ultra-compact row design with price tags and text truncation. Removed order buttons.
- **Iceberg (GCAA)**: Removed top badge and subtitle for a cleaner B2B aesthetic.

## 2026-09-20: drone-service-v15 Isolated Release & Lower Third Widget
- Created `v15` route strictly replicating `v14` for A/B testing.
- Built `MultiContactWidgetV15.tsx` integrating a dynamic "Lower Third" WhatsApp notification banner. 
- Implemented smart visibility logic (delay 10s -> show 4.5s -> wait 40s -> max 3 loops) via `useEffect` and `framer-motion` `AnimatePresence`.

## 2026-09-24: drone-service-v15 WA Widget & Catalog Compaction
- **WhatsApp Widget**: Added scroll trigger (>400px), shrunk button to 44px/48px, added slow organic breathing pulse (100% -> 50% -> 100%).
- **Catalog UI**: Low-profile category tabs (34-36px), removed bottom border and excess padding on mobile, compacted description capsule.

## 2026-09-24: drone-service-v15 Clean Card 2026 & WA Duplicate Fix
- **Clean Card 2026 Standard**: В `DroneServicesCatalogV15` убраны `priceAnchor` и нижние теги из карточек. Внедрена строгая матрица LSI-сущностей (`lsiSubtitle`). Кнопки прижаты сразу под описание.
- **WhatsApp Duplicate Fix**: Отключен глобальный виджет `FloatingWhatsAppButton` на роутах `/drone-service-v14` и `/drone-service-v15` для предотвращения визуального конфликта.

## 2026-09-25: drone-service-v16 Release (Mobile UX & AEO Refactoring)
- **Изоляция**: Создана изолированная страница `/drone-service-v16` с компонентами Hero, Catalog и Header версии V16. Глобальный виджет WA скрыт для V16.
- **Hero**: Оптимизирована иерархия кнопок (главная `bg-[#D4A017]`, вторичная контурная `border-white/20`). Подзаголовок сокращен до 1 предложения.
- **Catalog**: Удален `min-h-[48px]` в описаниях. Скрыта серая кнопка «В разработке», заменена на полноразмерную кнопку WA. Бейдж «Готово к просмотру» изменен на «• Страница услуги».
- **AEO**: Тексты категорий сжаты до 2 предложений, слово «визуал» заменено на «материалы для публикации».
- **Header**: Добавлена/подтверждена ссылка «Тарифы» в мобильное меню.

## 2026-09-27: /gazeta Roast Wave 1 — Hero Rewrite, A11y & Footer Fixes
- **H1 рефакторинг**: «Агентство визуального продакшена...» → «Видео, фото и AI-контент для вашего бизнеса в Грузии» (Zero Fluff, клиентская выгода вместо агентского жаргона).
- **Подзаголовок**: Сжат с 4 предложений до 2 строк (лид + саблид с сроками и договором).
- **Hero CTA**: Убрана кнопка WhatsApp с первого экрана (оставлен только скролл-индикатор).
- **Kinetic text**: Opacity снижена с 0.25 до 0.12.
- **A11y (MobileStepChooser)**: Карточки `<div onClick>` → `<button>` (WCAG 2.1.1 fix).
- **Цены**: Размер шрифта 9px → 11px.
- **Footer**: Правый отступ `pr-0` → `pr-14` (фикс перекрытия WA-виджетом). Миссия → «Тбилиси · Пн–Сб 10:00–19:00».
- **SmartHeader**: aria-label + aria-expanded на бургер-кнопку.

## 2026-09-27: /gazeta Roast Wave 2 — Social Proof & FAQ Anchor Fix
- **Social Proof**: Создан компонент `GazetaStatsStrip.tsx` (150+ проектов, 4K & FPV, сдача 24ч, B2B-договор). Вставлен между Hero и каталогом.
- **FAQ якорь**: Удалён мёртвый пункт «Вопрос-ответ» из мобильного меню SmartHeader.

## 2026-10-04: /gazeta-v2 Isolated Release
- Новый роут `/gazeta-v2` (noindex, A/B), `/gazeta` не тронута.
- Новые компоненты в `components/gazeta/v2/`: портфолио-лента (8 работ, свайп), выбор отрасли 2x3 (6 отраслей x 3 решения с ценой, L2 и WA с предзаполнением), 3 пакета (Старт 250 / Бизнес 700 / Индивидуально), процесс 4 шага. Данные в `gazetaV2Data.ts`.
- Подключён видимый `GazetaFaqSection` + FAQPage JSON-LD (в /gazeta компонент импортирован, но не выводился).
- Полоса доверия без непроверенного «150+».

## 2026-10-05: drone-service-v17 Release
- Изолированный роут `/drone-service-v17` (noindex), v16 не тронут.
- Рыночные цифры (+68%, +94%, 3x) заменены честной полосой: DJI 4K/FPV, 24–48ч, полёты по правилам GCAA, B2B.
- Добавлено портфолио «Наши полёты» (8 кадров, свайп).
- Каталог V17: готовые карточки каруселью, «скоро» одним списком + одна WA-кнопка на отрасль.
- 5 тарифов → 3 (200 / 350 / 700 ₾), состав взят из V14. Аддоны и Айсберг убраны, вместо них компактный блок «Безопасность и техника».
- Форма связи `#contact` перед футером. Глобальная WA-кнопка скрыта на v17.
