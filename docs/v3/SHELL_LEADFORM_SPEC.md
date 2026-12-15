# SHELL + LEADFORM SPEC — Header / Footer / ServiceLeadForm (v3, preview/v3-aerial)

Источник токенов: `docs/v3/DESIGN_DIRECTOR_SPEC.md` §3 (`--v3-surface-1/2/raised`, `--v3-cta-*`, `--v3-accent-figure`, `--v3-focus`, `--v3-radius-*`, `--v3-ease-out`).
Прочитано: `components/v3/V3Header.tsx`, `components/v3/ServiceLeadForm.tsx`. Отдельный файл футера по прямым путям (`components/v3/{Footer,V3Footer,SiteFooter,V3SiteFooter,AerialFooter}.tsx`) не найден → матрица Footer привязана к `<footer>` из `ServicePageTemplate.tsx` (DESIGN_DIRECTOR_SPEC §2, стр. 75). Перед правкой сверить селекторы.
Контраст считан по WCAG 2.2 на `#F7F6F3` (bg), `#FFFFFF` (raised), `#EFEDE8` (surface-1). Ink `#111214`, muted `#45474D`.

## 1. ТОП-5 дефектов

1. **Шапка без состояния скролла.** `v3-glass-surface` (blur + border) висит постоянно с `scrollY = 0` → рамка и матовость над пустым `#F7F6F3`, нет сигнала «контент ушёл под шапку».
2. **Тач-цели < 40px.** Header: theme 32×32, RU/EN сегмент ≈ 24px (`py-1 text-[11px]`), Menu 32px. Form: чипы `formatOptions` и каналы 28px (`py-1.5 text-xs`). Footer: ссылки ≈ 16px высотой (`text-xs`, без `min-h`).
3. **Сломанная акцентная дисциплина.** Gold на Sun, `ArrowUpRight:hover`, Phone (меню), `Check` и ссылке успеха (`--v3-accent-gold-text`). Submit формы — ink с `hover:opacity-90` вместо `--v3-cta-bg`. Ошибка: `border-[#D95D39]/40` ≈ 1.6:1 (невидима как граница).
4. **Форма без иерархии.** Формат и канал — одинаковые ink-пиллы (два разных смысла, один вид). На 390 две полноширинные кнопки стопкой (+54px высоты). Placeholder `muted/75` ≈ 4.4:1 (FAIL). Радиус полей прыгает 12→16px на `md`. Заголовок 20/28px вне шкалы.
5. **Футер — служебная строка.** `text-xs` (12px), `gap-4`, без сетки и разделителя, ссылки без высоты; нет ритма 8-pt и отступа от последней секции.

## 2. Матрица точных правок

### 2.1 Header — `components/v3/V3Header.tsx` (+ CSS в `v3-theme.css`)

Высоты 52 / 68px **сохраняются** (на них завязаны `<main pt-[52px] md:pt-[68px]>` и `scroll-mt-*`).

| Селектор | Было | Стало |
|---|---|---|
| `<header>` | `v3-glass-surface fixed inset-x-0 top-0 z-50 h-[52px] md:h-[68px]` | `v3-header fixed inset-x-0 top-0 z-50 h-[52px] md:h-[68px]` + `data-scrolled={isScrolled \|\| isMenuOpen}` |
| state (новое) | — | `const [isScrolled,setIsScrolled]=useState(false)`; `useEffect`: `on=()=>setIsScrolled(window.scrollY>8)`, `on()`, `addEventListener("scroll",on,{passive:true})` + cleanup |
| inner container | `gap-2 px-6 lg:px-10` | `gap-3 px-5 sm:px-6 lg:px-10` (= паддинг контента шаблона), `max-w-[1320px]` без изменений |
| brand `Link` | `rounded-full px-1 py-1 text-[15px] tracking-[0.12em] hover:opacity-75` | `inline-flex h-10 items-center px-1 text-[15px] font-semibold tracking-[0.1em] transition-opacity duration-150 hover:opacity-70` |
| clock `span` (md+) | `text-[13px] font-medium muted tabular-nums` | без изменений + `tracking-[0.005em]`; `·` → `opacity-60` (декор). Контраст muted на scrolled-фоне ≥ 5.1:1 |
| right group | `gap-1.5 sm:gap-2.5` | `gap-1.5 md:gap-2` |
| Discuss CTA | `hidden sm:inline-flex h-9 px-3.5 text-[13px] font-medium bg-pill` | `inline-flex max-[359px]:hidden h-10 items-center rounded-full px-4 text-[14px] font-semibold tracking-[-0.005em] bg-[var(--v3-btn-primary-bg)] text-[var(--v3-btn-primary-text)] hover:bg-[var(--v3-btn-primary-hover)] transition-colors duration-150` (17.4:1; hover `#2A2C31` 12.9:1) |
| Theme button | `inline-flex h-8 w-8 md:h-9 md:w-9 bg-pill`; Sun `text-gold` | `hidden md:inline-flex h-10 w-10 bg-[var(--v3-surface-1)] hover:bg-[var(--v3-surface-2)]`; Sun `text-[var(--v3-text)]`; на `<md` переезжает в диалог (см. ниже) |
| RU/EN track | `inline-flex h-8 md:h-9 p-0.5 bg-pill` | `hidden md:inline-flex h-10 p-1 bg-[var(--v3-surface-1)]` |
| RU/EN segment | `px-2 py-1 text-[11px] md:px-2.5 md:text-[12px] tracking-[0.04em]` | `inline-flex h-8 min-w-10 items-center justify-center rounded-full px-2.5 text-[12px] font-semibold tracking-[0.04em]`; active ink, inactive `muted hover:text-[var(--v3-text)]` |
| Menu toggle | `h-8 px-3 text-[12px] md:h-9 md:px-4 md:text-[13px]`, текст всегда | `h-10 w-10 justify-center px-0 md:w-auto md:px-4 text-[14px] font-medium bg-[var(--v3-surface-1)] hover:bg-[var(--v3-surface-2)]`; label `sr-only md:not-sr-only`; иконки `h-5 w-5 md:h-4 md:w-4` |
| Mobile top-row в диалоге (новое, `<md`) | — | `mb-4 flex items-center justify-between md:hidden`: RU/EN `h-11 p-1`, сегменты `h-9 min-w-12 text-[13px]`; theme `h-11 w-11` |
| backdrop | `backdrop-blur-sm` (4px) | `backdrop-blur-[8px]`, `--v3-scrim` без изменений |
| dialog (mobile) | `v3-glass-strong top-[60px] left-3 right-3 rounded-[24px] p-4 max-h-[calc(100dvh-72px)]` | `top-[52px] inset-x-0 bottom-0 rounded-none bg-[var(--v3-bg)] px-5 pt-4 pb-[max(24px,env(safe-area-inset-bottom))] overflow-y-auto overscroll-contain` |
| dialog (md+) | `md:top-[80px] md:inset-x-6 md:p-7 max-w-[940px] rounded-[28px]` | `md:top-[76px] md:inset-x-6 md:bottom-auto md:max-h-[calc(100dvh-100px)] md:max-w-[940px] md:rounded-[var(--v3-radius-media)] md:bg-[var(--v3-surface-raised)] md:p-7 md:shadow-[var(--v3-shadow-raised)]` |
| dialog motion | `duration-200`, closed `-translate-y-2 scale-[0.985]` | `duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)]`, closed `-translate-y-1` (без scale), `motion-reduce:transition-none` |
| column heading `p` | `mb-2.5 text-[11px] tracking-[0.14em] uppercase` | `mb-3 px-1 text-[12px] font-semibold tracking-[0.06em] uppercase text-[var(--v3-text-muted)]` (8.6:1) |
| column `ul` | `space-y-2.5` | `space-y-1` |
| menu card (`linkClass`) | `v3-menu-card rounded-2xl p-3 sm:p-3.5` | `min-h-16 rounded-[var(--v3-radius-inner)] p-3 transition-colors duration-150 hover:bg-[var(--v3-surface-1)]` (если `.v3-menu-card` задаёт border/bg — убрать класс из `linkClass`, CSS не удалять) |
| icon box | `h-10 w-10 rounded-xl border bg-pill group-hover:border-strong` | `h-10 w-10 rounded-[10px] bg-[var(--v3-surface-1)] group-hover:bg-[var(--v3-surface-raised)]`, без `border` |
| card label / desc | `text-[14px] sm:text-[15px]` / `text-[12px] leading-[1.35]` | `text-[15px] leading-[1.3] font-semibold tracking-[-0.01em]` / `mt-0.5 text-[13px] leading-[1.4] muted` |
| `ArrowUpRight` hover | `group-hover:text-[var(--v3-accent-gold)]` | `group-hover:text-[var(--v3-text)]`, `duration-[180ms]` |
| bottom bar | `mt-5 rounded-2xl border bg-pill px-4 py-3.5` | `mt-6 md:mt-8 rounded-[var(--v3-radius-card)] bg-[var(--v3-surface-1)] p-4 md:px-5`, без `border` |
| Portfolio / About pills | `border bg-glass px-3.5 py-1.5 text-[13px]` | `inline-flex min-h-11 items-center rounded-full bg-[var(--v3-surface-raised)] px-4 text-[14px] font-semibold hover:bg-[var(--v3-surface-2)]`, без `border` |
| phone / WA / TG links | `px-1.5 py-1 text-[13px]`; Phone `text-gold`, иконки `h-3.5` | `inline-flex min-h-11 items-center px-2 text-[14px]`; Phone `text-[var(--v3-text-muted)]`; иконки `h-4 w-4` (WA `#25D366`, TG `#229ED9` — декор рядом с текстом) |

```css
/* v3-theme.css — шапка со состоянием скролла */
.v3-header { background-color: transparent; box-shadow: none;
  transition: background-color 200ms var(--v3-ease-out, ease-out), box-shadow 200ms var(--v3-ease-out, ease-out); }
.v3-header[data-scrolled="true"] {
  background-color: rgba(247,246,243,0.78);
  background-color: color-mix(in srgb, var(--v3-bg) 78%, transparent);   /* dark → #0C0E13 @78% */
  -webkit-backdrop-filter: saturate(180%) blur(20px); backdrop-filter: saturate(180%) blur(20px);
  box-shadow: inset 0 -1px 0 color-mix(in srgb, var(--v3-text) 8%, transparent); }
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .v3-header[data-scrolled="true"] { background-color: color-mix(in srgb, var(--v3-bg) 96%, transparent); } }
@media (prefers-reduced-transparency: reduce) {
  .v3-header[data-scrolled="true"] { background-color: var(--v3-bg); backdrop-filter: none; } }
```
Худший случай (чёрный контент под 78% `#F7F6F3`): ink 10.3:1, muted 5.1:1 — AA.
Terracotta в шапке **запрещён**: бюджет §1.1 DESIGN_DIRECTOR_SPEC = 3 CTA (hero, featured-тариф, submit). Акцент CTA шапки = единственная ink-заливка в баре.

### 2.2 Footer — `<footer>` в `ServicePageTemplate.tsx` (или общий компонент футера, если найден)

| Селектор | Было | Стало |
|---|---|---|
| `<footer>` | `pt-5 text-xs gap-4` | `border-t border-[color-mix(in_srgb,var(--v3-text)_8%,transparent)] pt-10 pb-[max(48px,env(safe-area-inset-bottom))] md:pt-12 md:pb-16 text-[14px] leading-[1.45]` |
| сетка | `flex flex-wrap gap-4` | `grid grid-cols-1 gap-y-8 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-[minmax(0,1.5fr)_repeat(3,minmax(0,1fr))] lg:gap-x-10`; колонки = существующие группы ссылок; при 1 группе `sm:grid-cols-[1fr_auto]` |
| brand | — / `text-xs` | `text-[15px] font-semibold tracking-[0.1em] text-[var(--v3-text)]` (= шапка) |
| заголовок колонки | — | `mb-3 text-[12px] font-semibold tracking-[0.06em] uppercase text-[var(--v3-text-muted)]` (8.6:1) |
| список ссылок | `gap-4`, ссылки без высоты | `flex flex-col` без gap; `a`: `inline-flex min-h-11 items-center text-[14px] text-[var(--v3-text-muted)] hover:text-[var(--v3-text)] hover:underline decoration-1 underline-offset-4 transition-colors duration-150` |
| inline-ряд ссылок (если есть) | `gap-4` | `flex flex-wrap gap-x-6 gap-y-0` (ряд держит `min-h-11`) |
| телефон | `text-xs` | `text-[15px] font-semibold tabular-nums text-[var(--v3-text)]` |
| нижняя строка (©, правовое) | в общем потоке | `mt-10 flex flex-col gap-2 border-t border-[color-mix(in_srgb,var(--v3-text)_8%,transparent)] pt-6 text-[12px] leading-[1.5] text-[var(--v3-text-muted)] md:flex-row md:items-center md:justify-between` |
| контраст | — | запрещены `opacity-*`, `/75`, `/80` на тексте футера (muted/75 ≈ 4.4:1 FAIL); gold не используется |

### 2.3 ServiceLeadForm — `components/v3/ServiceLeadForm.tsx`

| Селектор | Было | Стало |
|---|---|---|
| `#contact-form` | `v3-glass-surface rounded-[24px] p-4 sm:p-6 md:rounded-[28px] md:p-8` | `v3-surface-raised rounded-[var(--v3-radius-media)] p-4 sm:p-6 md:p-8` (24px на всех bp), `scroll-mt-24` сохранить |
| `h2` | `text-xl leading-tight tracking-tight md:text-[28px]` | `text-[22px] leading-[1.2] tracking-[-0.016em] font-bold md:text-[32px] md:leading-[1.15] md:tracking-[-0.024em]` |
| subheading `p` | `mt-1 text-sm leading-snug md:mt-2 md:text-base` | `mt-2 max-w-[52ch] text-[15px] leading-[1.5] text-[var(--v3-text-muted)] md:text-[17px] md:leading-[1.55]` (9.3:1 на `#FFF`) |
| `<form>` | `mt-3.5 gap-2.5 md:mt-6 md:gap-4` | `mt-4 gap-2.5 md:mt-7 md:gap-5` |
| labels (4 шт.) | `text-xs font-semibold muted md:text-sm` | `text-[13px] leading-[1.3] font-medium tracking-[0.005em] text-[var(--v3-text-muted)] md:text-[14px]` |
| `input` name/contact | `rounded-xl bg-input px-3 py-2 text-base md:rounded-2xl md:px-4 md:py-3`, placeholder `/75` | `h-11 md:h-12 rounded-[var(--v3-radius-inner)] bg-[var(--v3-surface-1)] px-3.5 md:px-4 text-[16px] leading-6 text-[var(--v3-text)] placeholder:text-[var(--v3-text-muted)]/85 hover:bg-[var(--v3-surface-2)] focus:bg-[var(--v3-surface-raised)] transition-colors duration-150` (текст 16:1, placeholder 5.5:1; 16px = нет zoom в iOS) |
| `textarea` | те же классы, `rows={2}` | как input, но вместо `h-11` → `min-h-[68px] py-2.5 md:py-3 resize-y`, `rows={2}` |
| contact invalid (атрибуты) | — | `aria-invalid={status==="error" && contactValue.trim().length<3}` `aria-describedby="v3-lead-error"`; класс `aria-invalid:ring-1 aria-invalid:ring-inset aria-invalid:ring-[var(--v3-accent-figure)]` (`#B8461F`, 4.56:1 на `#EFEDE8`) |
| focus (все поля/кнопки) | `v3-focus-ring` (gold box-shadow) | `v3-focus-ring` по §2 DESIGN_DIRECTOR_SPEC: `outline 2px #111214, offset 3px` (17:1) |
| chips wrapper | `flex flex-wrap gap-1.5 md:gap-2` | `-mx-4 flex snap-x gap-2 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0` (390: строго 1 ряд) |
| chip (`formatOptions`) | `rounded-full px-3 py-1.5 text-xs md:px-4 md:py-2 md:text-sm`; active ink | `relative h-9 shrink-0 snap-start whitespace-nowrap rounded-full px-3.5 text-[13px] font-medium md:h-10 md:px-4 md:text-[14px] after:absolute after:inset-x-0 after:-inset-y-1` (hit 44px); off `bg-[var(--v3-surface-1)] hover:bg-[var(--v3-surface-2)]`; on `bg-[var(--v3-surface-raised)] ring-[1.5px] ring-inset ring-[var(--v3-text)]` (18.8:1, вес шрифта не меняется → без reflow) |
| channel group | `grid grid-cols-3 gap-1.5 sm:flex sm:flex-wrap sm:gap-2` | сегмент-контрол: `grid h-11 grid-cols-3 gap-1 rounded-full bg-[var(--v3-surface-1)] p-1 sm:max-w-[360px] md:h-12` |
| channel segment | `rounded-full px-2.5 py-1.5 text-xs md:px-4 md:py-2 md:text-sm` | `h-9 md:h-10 rounded-full text-[13px] md:text-[14px] font-semibold transition-colors duration-150`; off `text-[var(--v3-text-muted)] hover:text-[var(--v3-text)]`; on `bg-[var(--v3-btn-primary-bg)] text-[var(--v3-btn-primary-text)]` (17.4:1) |
| actions wrapper | `mt-1 flex flex-col items-start gap-2.5` | `flex flex-col gap-2` |
| buttons row (email) | `flex flex-wrap items-center gap-2.5` | `grid grid-cols-[1fr_52px] gap-2 sm:flex sm:items-center sm:gap-3` |
| submit `v3-lead-email-submit` + `v3-lead-primary-submit` | ink, `min-h-[44px] md:min-h-[48px] py-2.5 hover:opacity-90 shadow-sm`, primary `text-sm` | `h-[52px] md:h-12 w-full sm:w-auto rounded-full px-7 text-[16px] font-semibold tracking-[-0.005em] bg-[var(--v3-cta-bg)] text-[var(--v3-cta-text)] hover:bg-[var(--v3-cta-bg-hover)] active:scale-[0.98] transition-[background-color,transform] duration-150 disabled:opacity-60 disabled:cursor-wait`, без `shadow-sm` (4.76:1 / hover 6.06:1; к `#FFF`-карте 4.1:1) |
| WhatsApp direct | `w-full min-h-[44px] border border-surface-border bg-pill px-5 text-sm` | `h-[52px] w-[52px] justify-center rounded-full bg-[var(--v3-surface-1)] text-[var(--v3-text)] hover:bg-[var(--v3-surface-2)] sm:h-12 sm:w-auto sm:px-5 sm:text-[15px]`, без `border`; `<span>WhatsApp</span>` → `sr-only sm:not-sr-only`; иконка `h-5 w-5 sm:h-4 sm:w-4` ink (3:1+ без бренд-зелёного 1.7:1) |
| consent `p` | `text-[11px] leading-snug md:text-xs` | `max-w-[60ch] text-[12px] leading-[1.4] text-[var(--v3-text-muted)]` (9.3:1) |
| success `v3-lead-status-success` | `rounded-2xl bg-pill px-4 py-3 text-sm`; Check `text-gold` | `rounded-[var(--v3-radius-inner)] bg-[var(--v3-surface-1)] px-3 py-2.5 text-[13px] leading-[1.45] md:px-4 md:py-3 md:text-[14px]`; Check `h-5 w-5 rounded-full bg-[var(--v3-text)] p-1 text-[var(--v3-surface-raised)]` |
| success WA-link | `text-[var(--v3-accent-gold-text)] underline underline-offset-4` | `inline-flex min-h-6 items-center font-semibold text-[var(--v3-text)] underline decoration-1 decoration-[rgba(17,18,20,0.35)] underline-offset-4 hover:decoration-[var(--v3-text)]` |
| error `v3-lead-status-error` | `rounded-2xl border border-[#D95D39]/40 bg-pill px-4 py-3 text-sm` | `id="v3-lead-error"` `rounded-[var(--v3-radius-inner)] bg-[rgba(194,78,42,0.08)] px-3 py-2.5 text-[13px] leading-[1.45] text-[var(--v3-text)] md:px-4 md:py-3 md:text-[14px]`, без `border`; dark `bg-[rgba(224,113,77,0.12)]` |
| error icon | `text-[var(--v3-accent-terracotta)]` (`#D95D39`) | `mt-[2px] h-4 w-4 text-[var(--v3-accent-figure)]` (`#B8461F`, 4.65:1 на тинте) |

**Бюджет высоты 390×844** (H2 и подзаголовок — по 2 строки, формат — 1 ряд):
32 (p-4) + 53 (H2) + 53 (sub) + 16 (mt) + 40 (4×gap 10) + 67 (имя|контакт) + 59 (чипы) + 67 (канал) + 91 (задача) + 94 (кнопки 52 + 8 + consent 34) = **≈ 572px idle**.
Ошибка `errSubmit` (3 строки × 18.9 + 20 + gap 10) = +87 → **≈ 659px** ≤ 680. Текущая форма ≈ 600px idle.

## 3. Красные линии

- `#contact-form` на 390×844 ≤ **680px** в idle / error (`errSubmit`) / success (singleAction + WhatsApp). QA: Playwright `setViewportSize({width:390,height:844})` → `getBoundingClientRect().height`.
- Контраст AA: CTA фон `#C24E2A` (белый 4.76:1), hover `#A9411F` (6.06:1), цифры/ошибки текст `#B8461F` (4.94:1 на `#F7F6F3`, 4.56:1 на `#EFEDE8`). `#D95D39` — не текст < 24px и не фон под белым < 18.66px bold. Muted только 100% (`/85` — исключительно placeholder).
- Логика не трогается: `fetch("/api/contact", POST)` и тело (`name, contact, channel, task, message, website, startedAt`), `selectedFormat`/`setSelectedFormat`, ветка `singleAction` + `window.open`, валидация `< 3`, honeypot (`sr-only`, `tabIndex={-1}`), слушатель `v3-prefill-task`. Допускаются только классы и атрибуты `aria-invalid`/`aria-describedby`/`id`.
- Тексты: `data/*.ts` и `FORM_COPY` не меняются; `copy.headerDiscuss`, `menuOpen/Close` — без правок.
- Сохранить: `data-testid` `v3-lead-primary-submit`, `v3-lead-email-submit`, `v3-lead-whatsapp-direct`, `v3-lead-status-success`, `v3-lead-status-error`; `id` `contact-form`, `v3-navigation-dialog`, `v3-lead-name|contact|task|website`.
- Header: высоты 52/68px, focus-trap/Escape/scroll-lock, событие `v3-menu-toggle`, `handleDiscussClick`, `handleLangSwitch`, SSR-DOM меню (`invisible`, не unmount) — без изменений.
- Брейкпоинты `sm 640 / md 768 / lg 1024` не сдвигаются; новые не добавляются (`max-[359px]` — только скрытие CTA).
- `.v3-glass-surface`, `.v3-glass-strong`, `.v3-menu-card`, `.v3-featured-card` не удалять из CSS — замена только в className.
