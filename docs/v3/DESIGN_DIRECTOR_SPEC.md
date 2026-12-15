# DESIGN DIRECTOR SPEC — шаблон услуг v3 (Apple / Linear tier)

Объект аудита: `components/v3/v3-theme.css` + `components/v3/ServicePageTemplate.tsx`. 360°-просмотрщик в шаблон не импортируется — вне аудита.
Шкала: 4/8-pt. Контраст посчитан по WCAG 2.2 относительно фона `#F7F6F3` (aerial light).
Новые классы добавляются рядом со старыми: `.v3-glass-surface` / `.v3-featured-card` **не удалять** — их используют другие компоненты.

## 1. ТОП-10 правок (по убыванию эффекта)

1. **Акцентная дисциплина.** Gold (`#7A540E`/`#F2D27A`) сейчас стоит на 9 типах элементов (strip, бейдж, буллеты, номера шагов, категории, actionLabel, featured-рамка, focus). Gold → только strip заменяется на нейтраль; terracotta вводится ровно в 3 CTA (hero primary, CTA featured-тарифа, кнопка отправки формы) и 2 типа цифр (цена featured-тарифа, metric/badge в proofStats).
2. **Terracotta не проходит AA как есть.** `#D95D39` на `#F7F6F3` = 3.49:1, белый на `#D95D39` = 3.77:1 → FAIL для 14–15px. Использовать: фон CTA `#C24E2A` (белый текст 4.76:1), hover `#A9411F` (6.06:1), текст-цифра `#B8461F` (4.94:1). `#D95D39` остаётся только как `--v3-accent-terracotta` для декора ≥24px bold.
3. **Рамки → тон поверхности.** Карточки (тарифы, шаги, proofStats, captureZones, answerCapsules, FAQ/details) теряют `border` + `backdrop-filter`; разделение = `--v3-surface-1: #EFEDE8` на `#F7F6F3` (1.09:1, как `#F5F5F7` у Apple). Featured-тариф = `#FFFFFF` + мягкая тень, без золотой рамки и inset-линии.
4. **Вертикальный ритм.** Межсекционный `gap` 32/40px → 56 / 72 / 96px (mobile / md / lg). Заголовок→контент 12–16px → 24/32px. Паддинг карточек 14–20px → 20/28px. Даёт ~42% пустоты на 1440 и ~40% на 390.
5. **Единая шкала заголовков.** Сейчас 5 разных H2 (20/24/26/28px, tracking -0.02em vs `tracking-tight`). Всё сводится к H1 / H2 / H2-tab / H3 из блока токенов §3.
6. **Аккордеон без скачков.** Grid FAQ/references растягивает соседа по ряду при открытии (default `align-items: stretch`) → `items-start`. Высота анимируется через `::details-content` + `interpolate-size`; паддинг переносится с `<details>` на `summary`/контент.
7. **Тач-цели 390×844.** Tariff CTA 42px, ссылки в references `text-xs py-2` (~32px), footer-ссылки 16px высотой → все ≥48px; hero-CTA на mobile `w-full`.
8. **Focus-ring.** Сейчас `box-shadow: 0 0 0 2px gold` — перетирает тень карточки (скачок) и даёт 2.4:1 на светлом. → `outline: 2px solid #111214; outline-offset: 3px` (17:1).
9. **Ложный hover.** `.v3-card-interactive` (lift −2px) висит на некликабельных тарифах и шагах процесса → убрать; оставить только на ссылочных карточках сценариев.
10. **Faux-italic.** У Manrope нет курсива — `italic` у `stat.source` синтезирует наклон и рвёт растр. → `not-italic`, 12px, `--v3-text-muted`.

## 2. Матрица точных правок

| Файл / Селектор | Было | Стало |
|---|---|---|
| css `.v3-root` | нет токенов шкалы | вставить блок §3 целиком |
| css `.v3-focus-ring:focus-visible` | `box-shadow: 0 0 0 2px var(--v3-accent-gold)` | `box-shadow: none; outline: 2px solid var(--v3-focus); outline-offset: 3px; border-radius: inherit` |
| css `details[open] > *:not(summary)` keyframe | `translateY(-4px)` + opacity, 200ms | только `opacity 0→1`, 240ms; внутри `@supports selector(::details-content)` → `animation: none` (см. §3) |
| css новый `@media (hover:hover) .v3-surface-tone.v3-card-interactive:hover` | — (базовый `.v3-card-interactive:hover` не трогать) | `transform: translateY(-2px); box-shadow: var(--v3-shadow-hover); background-color: var(--v3-surface-2)` |
| tsx `<main>` className | `pt-[52px] pb-20` | `pt-[52px] pb-24 md:pt-[68px] md:pb-32` |
| tsx hero `<section>` | `px-6 pt-4 pb-5 md:pt-4 md:pb-5` | `px-5 sm:px-6 lg:px-10 pt-4 pb-10 md:pt-6 md:pb-14` |
| tsx breadcrumbs `<nav>` | `mb-2.5 text-sm` | `mb-5 text-[13px] tracking-[0.005em]`; ссылки `inline-flex min-h-8 items-center px-1` |
| tsx hero grid | `gap-6 lg:gap-8` | `gap-8 lg:gap-14` |
| tsx hero text column | `gap-3.5` | `gap-5` |
| tsx `h1` | `text-[32px] leading-[1.08] tracking-[-0.025em] sm:text-[42px] lg:text-[48px]` | `text-[34px] leading-[1.1] tracking-[-0.022em] sm:text-[44px] sm:leading-[1.07] lg:text-[52px] lg:leading-[1.05] lg:tracking-[-0.03em]` |
| tsx hero subtitle | `max-w-xl text-base md:text-[18px] leading-relaxed` | `max-w-[34rem] text-[17px] leading-[1.55] md:text-[19px] md:leading-[1.5]` |
| tsx hero CTA row | `gap-3 pt-1` | `w-full flex-col gap-3 pt-2 sm:w-auto sm:flex-row` |
| tsx hero primary CTA | `min-h-[46px] bg-[var(--v3-btn-primary-bg)] hover:opacity-90` | `min-h-[52px] w-full justify-center sm:w-auto md:min-h-[48px] px-7 bg-[var(--v3-cta-bg)] text-[var(--v3-cta-text)] hover:bg-[var(--v3-cta-bg-hover)]` |
| tsx hero anchor CTA (secondary) | `min-h-[48px] border border-[--surface-border] bg-pill` | `min-h-[52px] w-full justify-center sm:w-auto md:min-h-[48px] px-7` без `border`, `bg-[var(--v3-surface-1)] hover:bg-[var(--v3-surface-2)]` |
| tsx hero visual wrappers | `rounded-[24px] border border-[...]` | `rounded-[var(--v3-radius-media)]` без `border`, тень сохранить |
| tsx facts strip | `py-3.5`, bg `--v3-strip-bg` (gold), span `text-xs tracking-wide sm:text-sm` | `py-3.5`; токен strip → нейтраль (§3); span `text-[13px] font-semibold tracking-[0.01em] sm:text-sm` |
| tsx content wrapper | `gap-8 px-6 md:gap-10`, `pt-7 md:pt-8` | `gap-14 px-5 sm:px-6 md:gap-[72px] lg:gap-24 lg:px-10`, `pt-12 md:pt-16` (без facts: `pt-4 md:pt-6`) |
| tsx все section-обёртки (`tariffs`, scenarios, capsules, references, faq) | `gap-3` / `gap-4` | `gap-6 md:gap-8` |
| tsx все section-`h2` (tariffs, scenarios, capsules) | `text-2xl md:text-[26–28px] tracking-tight / -0.02em` | `text-[26px] leading-[1.15] tracking-[-0.02em] md:text-[32px] md:tracking-[-0.024em] font-bold` |
| tsx tab-`h2` (references, faq) | `text-xl md:text-2xl` | `text-[22px] leading-[1.2] tracking-[-0.016em] md:text-[24px]` |
| tsx section subheadings | `mt-1.5 text-base md:text-[17px]`, tariffs `text-sm leading-snug` | `mt-2 max-w-[62ch] text-[15px] leading-[1.55] md:text-[17px]` |
| tsx tariffs grid | `gap-4 md:grid-cols-3` | `gap-3 md:gap-5 md:grid-cols-3` |
| tsx tariff `article` (обычный) | `v3-glass-surface v3-card-interactive rounded-[22px] p-4 md:p-5 gap-3` | `v3-surface-tone rounded-[var(--v3-radius-card)] p-5 md:p-7 gap-5` (без `v3-card-interactive`) |
| tsx tariff `article` (featured) | `v3-featured-card` | `v3-surface-raised` (§3) |
| tsx tariff `h3` | `text-lg md:text-[19px] font-bold tracking-tight` | `text-[18px] leading-[1.3] font-semibold tracking-[-0.012em] md:text-[20px]` |
| tsx tariff badge | gold border + `bg-gold-soft/35 text-[11px]` | `rounded-full bg-[var(--v3-text)] px-2.5 py-1 text-[11px] font-semibold tracking-[0.02em] text-[var(--v3-bg)]` без border |
| tsx tariff price | `text-[22px] sm:text-[26px] tracking-tight` | `text-[24px] sm:text-[28px] tracking-[-0.02em]`; featured: `+ text-[var(--v3-accent-figure)]` |
| tsx tariff features `ul` | `mt-2 space-y-1.5 text-sm leading-snug`; буллет `bg-gold-text` | `mt-3 space-y-2 text-[15px] leading-[1.5]`; буллет `h-1 w-1 mt-[10px] bg-[var(--v3-text)]/35` |
| tsx tariff description | `text-sm leading-snug` / `text-[15px] leading-[1.48]` | обе ветки `text-[15px] leading-[1.55]` |
| tsx tariff CTA | `min-h-[42px] md:text-[15px]`, featured `btn-primary`, обычный `border + pill` | `min-h-12 text-[15px]`; featured `bg-[var(--v3-cta-bg)] hover:bg-[var(--v3-cta-bg-hover)] text-[var(--v3-cta-text)]`; обычный `bg-[var(--v3-btn-primary-bg)] text-[var(--v3-btn-primary-text)] hover:bg-[var(--v3-btn-primary-hover)]` без border |
| tsx addons / baseIncluded | `text-xs md:text-sm` / `text-sm md:text-[15px]` | обе `text-[14px] leading-[1.55] md:text-[15px]`, `mt-1` |
| tsx proofStats grid + `article` | `gap-2.5 md:gap-4`; `border bg-elevated/90 rounded-[18px] p-3.5 md:p-5` | `gap-3 md:gap-5`; `v3-surface-tone rounded-[var(--v3-radius-card)] p-5 md:p-7` |
| tsx proofStats mobile badge | `border bg-pill text-lg text-[--v3-text]` | без border, `bg-[var(--v3-bg)] text-[20px] tracking-[-0.02em] text-[var(--v3-accent-figure)]` |
| tsx proofStats desktop metric | `text-xl md:text-[22px] text-[--v3-text]` | `text-[24px] md:text-[28px] leading-[1.15] tracking-[-0.022em] text-[var(--v3-accent-figure)]` |
| tsx stat category (все 3) | `text-[11px] tracking-[0.08em] text-gold` | `text-[12px] font-semibold tracking-[0.06em] text-[var(--v3-text-muted)]` |
| tsx stat source (все 3) | `text-[11px]/text-xs italic text-muted/85` | `text-[12px] not-italic text-[var(--v3-text-muted)]` |
| tsx stat description mobile | `text-[13px] leading-snug` | `text-[14px] leading-[1.5]` |
| tsx scenarios grid / card | `gap-4`; `rounded-[22px] p-3.5 v3-glass-surface` | `gap-3 md:gap-5`; `v3-surface-tone v3-card-interactive rounded-[var(--v3-radius-card)] p-4 md:p-5` |
| tsx scenario image | `rounded-[14px]`, `duration-500` | `rounded-[var(--v3-radius-inner)]`, `duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)]` |
| tsx scenario `h3` / actionLabel | `mt-3.5 text-lg` / `mt-3 text-gold` | `mt-4 text-[18px] leading-[1.3] font-semibold tracking-[-0.012em]` / `mt-4 text-[var(--v3-text)]` + `ArrowUpRight h-4 w-4` |
| tsx process grid / step | `gap-2.5 md:gap-3.5`; `v3-glass-surface v3-card-interactive rounded-[22px] p-3.5 md:p-5` | `gap-3 md:gap-4`; `v3-surface-tone rounded-[var(--v3-radius-card)] p-5 md:p-6 gap-2` |
| tsx step num | `bg-gold-soft/35 text-gold-text` | `bg-[var(--v3-bg)] text-[var(--v3-text-muted)] text-[12px]` |
| tsx captureZones / answerCapsules `article` | `border bg-elevated/90 rounded-[18–20px] p-4/p-5` | `v3-surface-tone rounded-[var(--v3-radius-card)] p-5 md:p-6` |
| tsx FAQ / references grid | `gap-2.5` / `gap-3` | `items-start gap-2 md:gap-3` |
| tsx `<details>` | `v3-glass-surface rounded-[20px] px-5 py-4` | `v3-surface-tone v3-accordion rounded-[var(--v3-radius-card)]` (без паддинга) |
| tsx `<summary>` | без высоты | `min-h-14 px-5 py-4 text-[16px] leading-[1.4] font-semibold rounded-[inherit] hover:bg-[var(--v3-surface-2)] transition-colors duration-150` |
| tsx details-контент | `mt-3 border-t pt-3` | `px-5 pb-5 pt-0` без border-t |
| tsx chevron | `h-4 w-4 duration-200` | `h-5 w-5 duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)]` |
| tsx references link-pill | `px-3 py-2 text-xs` | `min-h-12 px-4 text-[14px]` |
| tsx tag-pill | `border bg-pill py-2` | без border, `bg-[var(--v3-bg)] min-h-11` |
| tsx `#lead-form` section | `gap-5` | `gap-6 lg:gap-8` (внутренности `ServiceLeadForm` не трогать) |
| tsx footer + ссылки | `pt-5 text-xs gap-4`; ссылки без высоты | `pt-8 text-[13px] gap-x-6 gap-y-2`; ссылки `inline-flex min-h-11 items-center` |

## 3. Токены для `v3-theme.css` (копировать 1-в-1)

```css
/* ── вставить в конец блока .v3-root ── */
.v3-root {
  --v3-surface-1: #EFEDE8;          /* тон карточки, 1.09:1 к #F7F6F3 */
  --v3-surface-2: #E8E6E0;          /* hover тона; muted 7.4:1 */
  --v3-surface-raised: #FFFFFF;
  --v3-shadow-raised: 0 1px 2px rgba(17,18,20,0.04), 0 12px 32px -12px rgba(17,18,20,0.12);
  --v3-shadow-hover:  0 2px 4px rgba(17,18,20,0.04), 0 16px 40px -14px rgba(17,18,20,0.16);
  --v3-cta-bg: #C24E2A;             /* белый текст 4.76:1 */
  --v3-cta-bg-hover: #A9411F;       /* 6.06:1 */
  --v3-cta-text: #FFFFFF;
  --v3-accent-figure: #B8461F;      /* цифры, 4.94:1 на #F7F6F3 */
  --v3-btn-primary-hover: #2A2C31;
  --v3-focus: #111214;
  --v3-strip-bg: #111214;           /* было #F2D27A */
  --v3-strip-text: #F7F6F3;         /* 17.4:1 */
  --v3-radius-card: 20px;
  --v3-radius-inner: 12px;
  --v3-radius-media: 24px;
  --v3-ease-out: cubic-bezier(0.22, 1, 0.36, 1);
}
/* ── в блок dark ── */
:root[data-v3-theme="dark"] .v3-root, .v3-root[data-v3-theme="dark"] {
  --v3-surface-1: #161922; --v3-surface-2: #1D212C; --v3-surface-raised: #1F2330;
  --v3-shadow-raised: 0 1px 0 rgba(255,255,255,0.06) inset, 0 16px 40px -14px rgba(0,0,0,0.6);
  --v3-shadow-hover:  0 1px 0 rgba(255,255,255,0.08) inset, 0 20px 48px -14px rgba(0,0,0,0.7);
  --v3-cta-bg: #E0714D; --v3-cta-bg-hover: #EA8664; --v3-cta-text: #111214; /* 6.1:1 */
  --v3-accent-figure: #F0926F;      /* 7.4:1 на #0C0E13 */
  --v3-btn-primary-hover: #F2D27A; --v3-focus: #F3F1EC;
  --v3-strip-bg: rgba(255,255,255,0.06); --v3-strip-text: #F3F1EC;
}
/* ── новые поверхности ── */
.v3-surface-tone   { background-color: var(--v3-surface-1); }
.v3-surface-raised { background-color: var(--v3-surface-raised); box-shadow: var(--v3-shadow-raised); }
/* ── аккордеон без скачка ── */
.v3-accordion { interpolate-size: allow-keywords; }
.v3-accordion::details-content {
  block-size: 0; overflow: clip;
  transition: block-size 280ms var(--v3-ease-out), content-visibility 280ms allow-discrete;
}
.v3-accordion[open]::details-content { block-size: auto; }
@supports selector(::details-content) { .v3-accordion[open] > *:not(summary) { animation: none; } }
@media (prefers-reduced-motion: reduce) { .v3-accordion::details-content { transition: none; } }
```

## 4. Красные линии (не ломать)

- `ServiceLeadForm` на 390×844 — высота ≤ 680px. Внутренности формы не трогать; меняется только `gap` секции `#lead-form`. Кнопку отправки перекрасить в `--v3-cta-bg` можно только заменой токена/класса цвета, не меняя размеры.
- Контраст ≥ WCAG AA: текст ≥ 4.5:1, крупный (≥24px или ≥18.66px bold) и не-текстовые элементы/focus ≥ 3:1. `#D95D39` запрещён как цвет текста <24px и как фон под белым текстом <18.66px bold.
- Тексты, ключи и файлы `data/*.ts` не меняются; `data-testid` (`aerial-hero-tariffs-cta`, `aerial-tariff-cta-*`, `tariffs-base-included`, `aerial-tariffs-addons`, `service-proof-stats`, `service-answer-capsules`, `aerial-directions-tags`) сохраняются.
- Атрибут `data-v3-skin="aerial"` на `<main>` и блок `:root:not([data-v3-theme="dark"]) … [data-v3-skin="aerial"]` (`#F7F6F3` / `#111214` / `#45474D` / `#7A540E`) остаются без изменений.
- Брейкпоинты Tailwind (`sm` 640 / `md` 768 / `lg` 1024) и CSS-медиа `768px` / `1024px` не сдвигаются и новые не добавляются.
- `.v3-glass-surface`, `.v3-featured-card`, `.v3-card-interactive` не удалять и не переопределять глобально — замена только в классах `ServicePageTemplate.tsx`.
- `id="tariffs"`, `id="lead-form"`, `scroll-mt-*` и SSR-разметка `ServiceDetailsTabs` сохраняются; `::details-content` — прогрессивное улучшение, в Safari/Firefox без поддержки остаётся fade-in.
