# Breus Media v3 — QA-аудит ядра (ветка `preview/v3-aerial`)

> Статический аудит, только чтение. Терминал, сборка и тесты не запускались. Прочитаны: `components/v3/v3-theme.css`, `V3Header.tsx`, `home/V3HomePage.tsx`, `home/V3HomeCover.tsx`, `home/V3HomeSheet.tsx`, `ServicePageTemplate.tsx`, `ServiceLeadForm.tsx`, `ServiceJsonLd.tsx`, `data/v3/homeData.ts`, `data/v3/localeRoutes.ts`, `data/v3/siteMapConfig.ts`. Плюс один список файлов `app/**/v3*/**/page.tsx`, чтобы сверить маршруты.
> Что проверено и в порядке: все `<img>` стоят в контейнерах с `aspect-*` и классом `object-cover`, поэтому растягивания и CLS от картинок нет. Маршруты: 16 из 16 `page.tsx` один к одному совпадают с `V3_LOCALIZED_ROUTES`. Один `<h1>` в `V3HomePage:108` и один в `ServicePageTemplate:361`; слоты hero и `AerialHeroCarousel` в скоуп не входили. Стоп-слово нашлось только «агентство» (`siteMapConfig`). Тексты `data/v3/services/*` не проверялись.

---

## 1. P0 — Критические баги

**P0-1**
- `components/v3/ServiceLeadForm.tsx : 162-168`
- Баг: в режиме `singleAction`, если выбран канал Telegram или «Звонок», форма показывает «Заявка зафиксирована — мы свяжемся», но ничего не отправляет: нет `fetch('/api/contact')`. Лид теряется молча.
- Фикс: оставить ранний `return` только для `singleAction && channel === "WhatsApp"` (`window.open` → `setStatus("success")` → `return`). Для остальных каналов идти дальше в общую ветку: валидация `contactValue`, затем `POST /api/contact`.

**P0-2**
- `components/v3/V3Header.tsx : 51-52 (+72-77)`
- Баг: `locale` берётся из контекста `useV3Theme().lang`, а не из URL. На `/v3/en/*` и `/v3-preview/en` в SSR-HTML уходят русская шапка и меню, а ссылки через `localizeInternalHref(...,"ru")` ведут на RU. Язык переключается только после `useEffect` (L72-77): получаются FOUC и утечка RU-ссылок в EN-HTML для краулера. Если провайдер берёт `lang` из `localStorage` в инициализаторе, это ещё и hydration mismatch.
- Фикс: `const routeLocale = getRouteLocale(pathname); const locale: HomeLocale = routeLocale ?? lang;` Тогда locale одинаковый на сервере и клиенте, а эффект L72-77 остаётся только для синхронизации контекста.

**P0-3**
- `components/v3/ServicePageTemplate.tsx : 472, 481-498`
- Баг: на ширине 768px у сетки тарифов `md:grid-cols-3` под текст карточки остаётся примерно 170px (контент 720 − gap 40, делённое на 3, минус `p-7`). Цена `whitespace-nowrap shrink-0 sm:text-[28px]` занимает около 110–150px, заголовку с `min-w-0` остаётся 20–60px. Слово «Стандарт» не переносится и наезжает на цену. На 1024px запас тоже на грани.
- Фикс: L481 заменить на `flex flex-col items-start gap-1.5 xl:flex-row xl:items-baseline xl:justify-between`, на L493 убрать `shrink-0` на `<xl`. Вариант: L472 сменить на `grid-cols-1 lg:grid-cols-3`.

---

## 2. P1 — Важные правки качества

**P1-1**
- `components/v3/V3Header.tsx : 456, 468, 490, 271`
- Баг: тап-зоны на 390px меньше 44px. RU/EN: `h-8 min-w-8` = 32px. Кнопка «Меню»: `h-9` = 36px. Пункты подменю: `min-h-9` = 36px.
- Фикс: на RU/EN добавить `relative after:absolute after:inset-x-0 after:-inset-y-1.5` (тот же приём, что в LeadForm L314). Кнопка меню: `h-11 md:h-10`. Пункты подменю: `min-h-11`.

**P1-2**
- `components/v3/V3Header.tsx : 114-129`
- Баг: в focus-trap селектор `a[href]` захватывает ссылки свёрнутого аккордеона с `tabIndex=-1`. В `grid-rows:0fr` у них есть `getClientRects()`, поэтому Tab уходит в невидимые пункты и фокус пропадает.
- Фикс: фильтр `.filter(el => el.tabIndex >= 0 && el.getClientRects().length > 0)`. На `.v3-menu-accordion` (L246) поставить `inert={!isExpanded || undefined}`.

**P1-3**
- `components/v3/V3Header.tsx : 84-93`
- Баг: при переключении RU↔EN теряются `#hash` и `?query`: `router.push(targetPath)` берёт только pathname. Если у маршрута нет пары, вызывается только `setLang` и страница становится смешанной: шапка EN, контент RU.
- Фикс: `if (!targetPath) return;` и затем `router.push(targetPath + window.location.search + window.location.hash)`. `setLang` вызывать только когда есть `targetPath`.

**P1-4**
- `components/v3/V3Header.tsx : 452-475`
- Баг: переключатель языка сделан кнопками `<button>`, поэтому в HTML нет crawlable-связи между RU и EN.
- Фикс: заменить на `<Link href={getLocalizedPath(pathname, "en") ?? homeEn} hrefLang="en" lang="en" aria-current={locale==="en" ? "true" : undefined}>` (то же для RU), `onClick` оставить для `setLang`.

**P1-5**
- `components/v3/home/V3HomePage.tsx : 1`
- Баг: `"use client"` висит на всей главной. H1, сетка, блок студии, контакты, `HOME_DATA` и `V3HomeStudioMaps` попадают в клиентский бандл ради одного `useState` шторки.
- Фикс: убрать `"use client"`, а состояние шторки и клики по карточкам с `children` вынести в маленький клиентский остров (`V3HomeSheetController`: кнопки-триггеры плюс `V3HomeSheet`). Остальное оставить серверным компонентом.

**P1-6**
- `components/v3/home/V3HomePage.tsx : 127-136 (+71)`
- Баг: `<button>` оборачивает `<div>`, `<h3>` и `<p>`. Это невалидная модель контента (в кнопке допустим только phrasing content). Заголовок h3 теряется в outline для скринридеров, а accessible name кнопки склеивается из пилюль, заголовка и описания.
- Фикс: оболочку карточки сделать `<div className={cardShellClass}>`. Внутри CardInner оставить, а триггер добавить так: `<button aria-haspopup="dialog" aria-controls="v3-home-sheet" className="absolute inset-0 z-[5]" aria-label={item.title[locale]} />` (stretched button).

**P1-7**
- `components/v3/home/V3HomeCover.tsx : 24-30`
- Баг: у всех 9 обложек сырой `<img loading="lazy">` без `sizes`/`srcset`. Первый ряд над сгибом грузится лениво (LCP проседает), JPG из `/media/home/*.jpg` отдаётся без оптимизации.
- Фикс: `<Image src={cover.src} alt={alt} fill sizes="(min-width:1024px) 380px, (min-width:768px) 50vw, 100vw" priority={priority} className="object-cover …" />`. Prop `priority` передавать из `V3HomePage` для `index < 3`. Исходные файлы не трогаются.

**P1-8**
- `components/v3/ServicePageTemplate.tsx : 409-414`
- Баг: LCP-картинка hero — сырой `<img>` без `fetchPriority` и без оптимизации формата (возможны тяжёлые PNG).
- Фикс: контейнеру L409 добавить `relative`, картинку заменить на `<Image src={data.hero.image} alt={data.hero.imageAlt} fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />`.

**P1-9**
- `components/v3/ServicePageTemplate.tsx : 679-683`
- Баг: картинки сценариев ниже сгиба грузятся сразу: нет `loading="lazy"`, конкурируют с hero.
- Фикс: добавить `loading="lazy" decoding="async"` или `<Image fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw">` в `relative` контейнер L678.

**P1-10**
- `components/v3/ServiceLeadForm.tsx : 258`
- Баг: на 390px `grid-cols-2` даёт полям «Имя» и «Телефон или @username» примерно по 154px. Подпись переносится, плейсхолдер «@username или телефон» (16px) обрезается.
- Фикс: `grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:items-end sm:gap-4`.

**P1-11**
- `components/v3/ServiceLeadForm.tsx : 332, 342`
- Баг: сегменты канала связи `h-9` = 36px на мобилке, меньше 44px.
- Фикс: контейнер `h-[52px] md:h-12`, кнопки `h-11 md:h-10`.

**P1-12**
- `components/v3/home/V3HomeSheet.tsx : 158`
- Баг: кнопка закрытия шторки `h-10 w-10` = 40px, меньше 44px.
- Фикс: `h-11 w-11`.

**P1-13**
- `components/v3/ServiceJsonLd.tsx : 31`
- Баг: `url` в Service и последний пункт BreadcrumbList берутся из `data.canonicalPath` без локализации, хотя крошки (L132) локализуются. Есть риск, что EN-страница заявит RU-URL.
- Фикс: `const pageUrl = \`${baseUrl}${localizeInternalHref(data.canonicalPath, locale)}\`;` (для уже-EN пути функция идемпотентна).

**P1-14**
- `components/v3/ServiceJsonLd.tsx : 56-57`
- Баг: `lowPrice`/`highPrice` передаются сырой строкой. Код сам проверяет `lowPrice` на `$` (L37), значит там бывают символы валют или «от …». Schema.org ждёт число, Rich Results выдаст ошибку.
- Фикс: `lowPrice: extractFirstNumericPrice(data.schema.lowPrice)`, `highPrice: data.schema.highPrice ? extractFirstNumericPrice(data.schema.highPrice) : undefined`. Если `undefined`, поле не выводить.

**P1-15**
- `data/v3/siteMapConfig.ts : 287-291`
- Баг: на EN в `resolveServiceHref` первым выбирается `node.whatsappTask` (всегда RU). EN-пользователь отправляет «Hello! I'm interested in: Аэросъёмка…».
- Фикс: `const taskName = customTaskTitle ?? (locale === "en" ? node?.title.en : node?.whatsappTask ?? node?.title.ru) ?? idOrPath;`

**P1-16**
- `data/v3/siteMapConfig.ts : 262-264, 493-496`
- Баг: стоп-слово «агентство»: «Об агентстве», «About Agency», «Сотрудничество с агентством Breus Media».
- Фикс: «О студии» / «About the studio» / «Сотрудничество со студией Breus Media».

**P1-17**
- `components/v3/v3-theme.css : 382-387`
- Баг: `.v3-focus-ring:focus-visible { border-radius: inherit; }` по специфичности (0,2,0) перебивает `rounded-full` и `rounded-xl`. При фокусе с клавиатуры кнопки-пилюли получают радиус родителя: фон становится квадратным, геометрия скачет.
- Фикс: удалить строку `border-radius: inherit;` (outline и так повторяет `border-radius` элемента).

**P1-18**
- `components/v3/v3-theme.css : 103-104 vs 685-699`
- Баг: `:root[data-v3-theme="dark"] .v3-root` (0,3,0) перебивает `.v3-root:has([data-v3-skin="home"])` (0,2,0). Если тёмная тема сохранена, на главной `--v3-text` становится светлым, а фон захардкожен `#F7F6F3`. Шапка и меню на главной становятся нечитаемыми.
- Фикс: селектор L685 → `.v3-root.v3-root:has([data-v3-skin="home"]), :root[data-v3-theme] .v3-root:has([data-v3-skin="home"])`. Специфичность ≥ (0,3,0), правило ниже в файле и поэтому побеждает.

**P1-19**
- `components/v3/v3-theme.css : 709`
- Баг: тёмная подложка меню срабатывает только при `.v3-root[data-v3-theme="dark"]`. Если тема висит на `:root` (вариант L103), панель остаётся белой `rgba(255,255,255,.94)`, а текст светлый `#F3F1EC`. Меню нечитаемо.
- Фикс: добавить второй селектор `:root[data-v3-theme="dark"] .v3-root:not(:has([data-v3-skin="home"])) .v3-apple-menu-panel`.

---

## 3. P2 — Косметика и чистка

**P2-1**
- `components/v3/v3-theme.css : 268-274, 285-289`
- Баг: правило hover `translateY(-2px)` для `.v3-card-interactive` объявлено дважды.
- Фикс: оставить один блок `@media (hover:hover)` с общим `transform` и отдельным правилом для `.v3-surface-tone` (shadow и bg).

**P2-2**
- `components/v3/v3-theme.css : 205-227`
- Баг: у `.v3-glass-surface`, `.v3-glass-strong` и `.v3-featured-card` на 80% одинаковые объявления.
- Фикс: общий базовый селектор `.v3-glass-surface, .v3-glass-strong, .v3-featured-card { border; backdrop-filter; }`, отличия вынести в модификаторы.

**P2-3**
- `components/v3/v3-theme.css : 373-380`
- Баг: `outline:none` повторён в `.v3-focus-ring` и `.v3-focus-ring:focus`.
- Фикс: удалить блок L378-380.

**P2-4**
- `components/v3/v3-theme.css : 536`
- Баг: `@media (max-width:768px)` пересекается с Tailwind `md` (≥768). На 768px одновременно действуют мобильный фон и десктопная вёрстка.
- Фикс: `@media (max-width: 767.98px)`.

**P2-5**
- `components/v3/v3-theme.css : 725-764` + `home/V3HomePage.tsx : 71, 82`
- Баг: `font-size`, `font-weight` и `line-height` карточек дублируются в CSS и в Tailwind-классах. `backdrop-filter` у `.v3-home-card-pill` объявлен в двух media.
- Фикс: оставить типографику только в Tailwind, `backdrop-filter` пилюли вынести в базовое правило вне media.

**P2-6**
- `components/v3/v3-theme.css : 188-196`
- Баг: `.v3-root h1…h6 { color }` (0,1,1) перебивает цветовые утилиты на заголовках, отсюда хаки `.v3-home-contact-heading`, `.v3-on-photo`.
- Фикс: `:where(.v3-root) :where(h1,h2,h3,h4,h5,h6) { … }` (специфичность 0), после чего удалить L198-203 и L766-768.

**P2-7**
- `components/v3/v3-theme.css : 1-5, 307-334, 389-421, 579-608`
- Баг: похоже на легаси v3.0/v3.1 (`--split-x`, split-panels, mascot-anchor, menu-card, range), всё грузится глобально.
- Фикс: проверить grep-ом использование. Живое перенести в CSS-модули соответствующих компонентов, мёртвое удалить.

**P2-8**
- `components/v3/V3Header.tsx : 22-24, 48`
- Баг: мёртвый prop `showDiscussButton`, `_props` не используется.
- Фикс: удалить интерфейс и параметр, сигнатура `export function V3Header()`.

**P2-9**
- `components/v3/V3Header.tsx : 31-46` + `home/V3HomeSheet.tsx : 15-35`
- Баг: `groupChildren` и `ChildGroup` скопированы один в один.
- Фикс: вынести в `data/v3/homeData.ts` (`export function groupHomeChildren`) и импортировать в оба файла.

**P2-10**
- `components/v3/V3Header.tsx : 537`
- Баг: `bg-[var(--v3-bg)] md:bg-transparent` — мёртвые классы, их перебивает `.v3-apple-menu-panel { background-color }`.
- Фикс: удалить оба класса.

**P2-11**
- `components/v3/V3Header.tsx : 281`
- Баг: `truncate` обрезает длинные RU-названия на 390px («360° для недвижимости и ресторанов»).
- Фикс: `line-clamp-2`, а у ссылки `min-h-11 py-2` вместо фиксированной высоты.

**P2-12**
- `components/v3/V3Header.tsx : 188-200`
- Баг: `preventDefault` + `scrollIntoView` не обновляют `#hash`, поэтому глубокая ссылка и кнопка «назад» теряются.
- Фикс: после скролла `history.replaceState(null, "", \`#${id}\`)`.

**P2-13**
- `components/v3/V3Header.tsx : 304, 315, 375, 386`
- Баг: после клика по пункту меню фокус остаётся на скрытом элементе (`closeMenu` с возвратом фокуса вызывается только по Escape и клику по фону).
- Фикс: в `onClick` пунктов вызывать `closeMenu` вместо `setIsMenuOpen(false)`.

**P2-14**
- `components/v3/V3Header.tsx : 111-112, 401` + `home/V3HomeSheet.tsx : 63-64, 121`
- Баг: два независимых body-lock без счётчика, шапка и шторка оба на `z-50`. Если их открыть одновременно, после закрытия возможен застрявший `overflow:hidden`. Плюс сдвиг на ширину скроллбара на десктопе.
- Фикс: общий хук `useBodyScrollLock()` со счётчиком ссылок, шторке дать `z-[60]`, на `html` поставить `scrollbar-gutter: stable`.

**P2-15**
- `components/v3/home/V3HomeSheet.tsx : 109` + `home/V3HomePage.tsx : 323`
- Баг: `onClose` создаётся инлайн-стрелкой. Любой ре-рендер родителя при открытой шторке перезапускает эффект: фокус прыгает на ✕, `lastFocusedRef` затирается.
- Фикс: в `V3HomePage` написать `const closeSheet = useCallback(() => setActiveSheetId(null), [])`.

**P2-16**
- `components/v3/home/V3HomePage.tsx : 114-119, 132`
- Баг: заголовки прыгают с `h1` сразу на `h3`, у секции products нет `h2`. На кнопке-триггере нет `aria-controls`.
- Фикс: добавить `<h2 className="sr-only">{copy.nav.products[locale]}</h2>`, а на триггер `aria-controls="v3-home-sheet"`.

**P2-17**
- `components/v3/home/V3HomePage.tsx : 315-317` + `ServicePageTemplate.tsx : 800-836`
- Баг: `<footer>` вложен в `<main>`, ориентир contentinfo теряется.
- Фикс: вынести `<footer>` сиблингом после `</main>`.

**P2-18**
- `data/v3/homeData.ts : 32, 34`
- Баг: поля `hasExistingFile` и `fallbackKey` нигде не используются. Если файла нет, показывается битая иконка.
- Фикс: удалить поля либо использовать их в `V3HomeCover` (`if (!cover.hasExistingFile)` рендерить только тон-фон).

**P2-19**
- `data/v3/localeRoutes.ts : 38-51`
- Баг: `getRouteLocale` обрабатывает `/v3` и `/v3/en`, но страниц там нет (404).
- Фикс: добавить в `next.config` redirect `/v3` → `/v3-preview` и `/v3/en` → `/v3-preview/en` либо убрать эти ветки.

**P2-20**
- `data/v3/localeRoutes.ts : 55-68`
- Баг: `localizeInternalHref` не понимает `?query` (`/v3/aerial?utm=…` на EN остаётся RU) и работает только в сторону RU→EN.
- Фикс: отделять `?` так же, как `#`, а для `locale === "ru"` вызывать `getLocalizedPath(path, "ru") ?? path`.

**P2-21**
- `data/v3/siteMapConfig.ts : 683-687`
- Баг: `resolvePrototypeHref` не принимает locale, поэтому WhatsApp-текст всегда RU.
- Фикс: добавить параметр `locale: V3Lang = "ru"` и передавать его в `buildWhatsAppHref(exhibit.whatsappTask, locale)`.

**P2-22**
- `components/v3/ServiceJsonLd.tsx : 139-152`
- Баг: `JSON.stringify` без экранирования `<`: строка `</script>` в данных сломает разметку.
- Фикс: `JSON.stringify(x).replace(/</g, "\\u003c")`.

**P2-23**
- `components/v3/ServiceJsonLd.tsx : 12-19, 47, 50`
- Баг: `detectPriceCurrency` не распознаёт `₾` и `€`. Свойства `inLanguage` у `Service` нет. `provider.@id` ссылается на `/#organization`: нужно убедиться, что узел Organization с этим `@id` реально выводится в layout.
- Фикс: добавить `/₾|\bGEL\b/` → GEL и `/€|\bEUR\b/` → EUR. Удалить `inLanguage` из `serviceSchema`. Проверить, что в layout есть Organization JSON-LD с `@id`.

**P2-24**
- `components/v3/ServiceLeadForm.tsx : 29-32, 64-66`
- Баг: телефон захардкожен в 4 строках, источник истины `V3_CONTACTS` дублируется.
- Фикс: шаблон `` `…: ${V3_CONTACTS.phoneDisplay}.` ``.

**P2-25**
- `components/v3/ServiceLeadForm.tsx : 266-297`
- Баг: нет `autoComplete`, `name` и `inputMode`: мобильная клавиатура и автозаполнение работают плохо.
- Фикс: имя — `name="name" autoComplete="name"`; контакт — `name="contact" autoComplete="tel" inputMode={channel==="Telegram" ? "text" : "tel"}`.

**P2-26**
- `components/v3/ServiceLeadForm.tsx : 230, 248, 267, 285, 362`
- Баг: статические `id`, поэтому две формы на одной странице дадут дубли id и сломают label.
- Фикс: `const uid = useId();` и id вида `${uid}-name` и т.п. (`contact-form` оставить как якорь только на обёртке).

**P2-27**
- `components/v3/ServiceLeadForm.tsx : 314`
- Баг: у чипов формата `whitespace-nowrap`: один длинный пункт вылезет за 318px на 390.
- Фикс: `max-w-full truncate` или `h-auto min-h-9 py-1.5 whitespace-normal text-left`.

**P2-28**
- `components/v3/ServicePageTemplate.tsx : 327-333`
- Баг: скин `aerial` применяется к хабам, но не к `aerial-real-estate`, `-hotels`, `-restaurants` и `tours-360-hotels`. Цвета фона (`#F7F5F0` против `#F7F6F3`) и muted-текста расходятся между хабом и дочерней страницей.
- Фикс: `data-v3-skin={/^(aerial|tours-360|ai-studio)/.test(data.id) ? "aerial" : undefined}`.

**P2-29**
- `components/v3/ServicePageTemplate.tsx : 431`
- Баг: у полосы фактов `px-6`, у остальной страницы `px-5`: на 390px сдвиг на 4px.
- Фикс: `px-5 sm:px-6 lg:px-10`.

**P2-30**
- `components/v3/ServicePageTemplate.tsx : 386, 454`
- Баг: CTA `href="#tariffs"` ведёт в никуда, если переданный `tariffsSlot` не содержит `id="tariffs"`.
- Фикс: `{tariffsSlot ? <div id="tariffs" className="scroll-mt-20">{tariffsSlot}</div> : (…)}` (и убрать дубль id внутри слотов).

**P2-31**
- `components/v3/ServicePageTemplate.tsx : 348`
- Баг: у хлебных крошек `min-h-8` = 32px, на мобилке трудно попасть.
- Фикс: `min-h-11` (или `py-2.5`).

---

## 4. План патча для Neon High (1 проход)

1. `components/v3/ServiceLeadForm.tsx`: P0-1, P1-10, P1-11, P2-24…27.
2. `components/v3/V3Header.tsx`: P0-2, P1-1…4, P2-8…14.
3. `components/v3/ServicePageTemplate.tsx`: P0-3, P1-8, P1-9, P2-17, P2-28…31.
4. `components/v3/v3-theme.css`: P1-17…19, P2-1…7.
5. `components/v3/home/V3HomePage.tsx`: P1-5, P1-6, P2-15…17. Новый клиентский остров `components/v3/home/V3HomeSheetController.tsx`.
6. `components/v3/home/V3HomeCover.tsx`: P1-7, P2-18.
7. `components/v3/home/V3HomeSheet.tsx`: P1-12, P2-9, P2-14.
8. `components/v3/ServiceJsonLd.tsx`: P1-13, P1-14, P2-22, P2-23.
9. `data/v3/siteMapConfig.ts`: P1-15, P1-16, P2-21.
10. `data/v3/localeRoutes.ts`: P2-19, P2-20. `data/v3/homeData.ts`: P2-9 (`groupHomeChildren`), P2-18.

Проверка после патча: `npm run build`, Vercel Preview на 1440, 768 и 390. Проходы клавиатурой: Tab и Escape в меню и шторке. Rich Results Test для `/v3/aerial` и `/v3/en/aerial`.
