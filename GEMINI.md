# Antigravity Workspace Instruction — Breus Media Website Agency

> **АВТОМАТИЧЕСКАЯ ИНСТРУКЦИЯ ДЛЯ АГЕНТА ANTIGRAVITY**  
> При старте сессии в этом репозитории ты работаешь с Антоном Бреусом над коммерческим сайтом `breus.media`.

---

## 🚀 Первые шаги при входе в проект

1. **Ознакомься со сводным онбордингом**: прочитай файл [AGENT_ONBOARDING.md](file:///Users/lika/Desktop/Antigravity_Breus_Media/01_Website_Agency/breus-media-v2/AGENT_ONBOARDING.md).
2. **Изучи обязательные регламенты**: прочитай [PROJECT_RULES.md](file:///Users/lika/Desktop/Antigravity_Breus_Media/01_Website_Agency/breus-media-v2/PROJECT_RULES.md).
   - СТРОГО: Шлюз согласования текста перед коммитом (Human-in-the-Loop Gateway).
   - СТРОГО: Валидация контента в DOM (100% SSR для краулеров SearchGPT/Googlebot).
   - СТРОГО: Проверка верстки только через Vercel Preview деплой на смартфонах.
3. **Изучи контекст последних релизов**: прочитай верхушку [CONTEXT_NEXT_CHAT.md](file:///Users/lika/Desktop/Antigravity_Breus_Media/01_Website_Agency/breus-media-v2/CONTEXT_NEXT_CHAT.md) и [CHANGELOG_ARCHIVE.md](file:///Users/lika/Desktop/Antigravity_Breus_Media/01_Website_Agency/breus-media-v2/CHANGELOG_ARCHIVE.md).
4. **Технический стек и команды**: описаны в [CODEX.md](file:///Users/lika/Desktop/Antigravity_Breus_Media/01_Website_Agency/breus-media-v2/CODEX.md) (Next.js App Router, TypeScript, Tailwind, framer-motion).

---

## 🛡️ Железные правила проекта

- **Изоляция версий**: Предыдущие версии страниц (`v1`–`v17`) никогда не перезаписываются и не ломаются. Любая новая версия создается в новом роуте и новой папке компонентов.
- **Редполитика Zero Fluff**: Никакой «воды», псевдо-экспертных штампов и пустых обещаний («визуал», «под ключ», «уникальный»). Только цифры, спецификации оборудования (DJI Air 3S, Avata 2), сроки (от 24 ч) и прозрачные цены в GEL.
- **Тестирование**: Перед сдачей работы обязателен локальный тест сборки:
  ```bash
  npm run build
  ```
  После успешного билда — коммит, пуш в `main` и предоставление Антону живых ссылок на Vercel Preview.
- **Обязательная отчётность**: Фиксировать выполненные работы в `CHANGELOG_ARCHIVE.md` и `CONTEXT_NEXT_CHAT.md`.

---

## 📍 Текущий статус и задача в очереди

- Последние эталонные страницы:
  - Главная: `/gazeta-v2`
  - Каталог дрон-услуг: `/drone-service-v17`
  - Страница аэросъёмки недвижимости: `/drone-services/drone-real-estate-v4`
- **Следующая задача**: Система быстрого запуска сайта на 2–3 ключевых направлениях с изоляцией перелинковки и скрытием неготовых разделов.
