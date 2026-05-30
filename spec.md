# Спецификация: Улучшение читаемости и унификация ретро-стиля

## Цель
Устранить критическую проблему мелкого шрифта на всех страницах игрового блога и привести страницы, использующие стандартный Tailwind-стиль (profile, post detail, search, new post), к единому ретро-визуалу. Сохранить пиксельную эстетику NES/SNES при обеспечении комфортного чтения.

## Пользовательские истории
- Как читатель блога, я хочу читать тексты на страницах логина, регистрации, дашборда и списка постов без напряжения глаз, чтобы комфортно пользоваться сайтом.
- Как пользователь профиля, я хочу видеть страницу профиля, поста, поиска в том же ретро-стиле, что и остальной сайт, чтобы не было ощущения «сломанного дизайна».
- Как администратор, я хочу, чтобы кнопки и формы были достаточно крупными и читаемыми, чтобы управлять контентом без Zoom-браузера.

---

## Функциональные требования

### 1. Глобальные стили (globals.css) — увеличение базового размера шрифта и заголовков

| Свойство | Текущее значение | Новое значение |
|---|---|---|
| `body font-size` | 18px | 20px |
| `body line-height` | 1.6 | 1.7 |
| `h1 font-size` | 20px | 28px |
| `h2 font-size` | 16px | 22px |
| `h3 font-size` | 14px | 18px |

- `h1` line-height оставить 1.5.
- `h2`, `h3` line-height поднять до 1.6.

### 2. Компонент Button (shared/ui/button.tsx)

| Размер | Текущий `text-[8px]` | Новое значение |
|---|---|---|
| `sm` | `text-[8px]` | `text-[10px]` (или `text-xs` — 12px) |

- `md` (text-xs = 12px) — оставить без изменений.
- `lg` (text-sm = 14px) — оставить без изменений.
- Для `sm` также увеличить `px-3 py-2` → `px-4 py-2.5` для улучшения тач-таргета.

### 3. Страница Login (src/app/login/page.tsx)

| Элемент | Текущий размер | Новый размер |
|---|---|---|
| Заголовок "PLAYER LOGIN" | `text-xl` (20px) | `text-2xl` (24px) |
| Подзаголовок "INSERT YOUR CREDENTIALS" | `text-[8px]` | `text-[12px]` (или `text-sm` 14px) |
| Лейблы полей (EMAIL, PASSWORD) | `text-[8px]` | `text-[11px]` |
| Ошибки валидации | `text-[6px]` | `text-[10px]` |
| Текст демо-креденшелов | `text-[6px]` | `text-[10px]` |
| Линк "FORGOT PASSWORD?" | `text-[6px]` | `text-[10px]` |
| Строка "NEW PLAYER?" | `text-[8px]` | `text-[11px]` |
| Футер | `text-[8px]` | `text-[10px]` |
| Плейсхолдер кнопки "PRESS START" | — | проверить, что `text-sm` = 14px |
| Текст ошибки root | `text-[8px]` | `text-[11px] leading-relaxed` |

### 4. Страница Register (src/app/register/page.tsx)

| Элемент | Текущий размер | Новый размер |
|---|---|---|
| Заголовок "INSERT COIN" | `text-xl` | `text-2xl` |
| Подзаголовок "CREATE YOUR ACCOUNT" | `text-[8px]` | `text-[12px]` |
| Лейблы полей | `text-[8px]` | `text-[11px]` |
| Ошибки валидации | `text-[6px]` | `text-[10px]` |
| Текст Terms | `text-[6px]` | `text-[10px]` |
| Строка "ALREADY HAVE..." | `text-[8px]` | `text-[11px]` |
| Футер | `text-[8px]` | `text-[10px]` |

### 5. Страница Dashboard (src/app/dashboard/page.tsx)

| Элемент | Текущий размер | Новый размер |
|---|---|---|
| "Level USER" | `text-[8px]` | `text-[11px]` |
| Подписи стат-карт (TOTAL POSTS и т.д.) | `text-[8px]` | `text-[11px]` |
| Текст "LOADING..." | `text-[8px]` | `text-[11px]` |
| Empty state "NO POSTS YET" | `text-[8px]` | `text-[11px]` |
| Дата под постом | `text-[6px]` | `text-[10px]` |
| Бейдж статуса (PUBLISHED/DRAFT) | `text-[6px]` | `text-[9px]` с `px-3 py-1` |
| Ссылки VIEW / EDIT / DELETE | `text-[6px]` | `text-[10px]` |
| Имя пользователя в хедере | `text-[8px]` | `text-[11px]` |
| LOGOUT в хедере | `text-[8px]` | `text-[11px]` |
| Футер | `text-[8px]` | `text-[10px]` |

### 6. Страница Posts List (src/app/posts/page.tsx)

| Элемент | Текущий размер | Новый размер |
|---|---|---|
| Тэг и дата | `text-[8px]` | `text-[10px]` |
| Заголовок поста (h3) | `text-xs` (12px) | `text-[13px]` |
| Превью контента | `text-[8px]` | `text-[10px]` |
| Имя автора | `text-[8px]` | `text-[10px]` |
| Время чтения | `text-[6px]` | `text-[9px]` |
| Empty state | `text-[8px]` | `text-[11px]` |
| Футер | `text-[8px]` | `text-[10px]` |

### 7. Страница Search — ПОЛНЫЙ РЕДИЗАЙН (src/app/search/page.tsx)

**Проблема**: Страница использует стандартные Tailwind-классы (`container mx-auto`, `text-3xl font-bold`, `border rounded`, `text-gray-500`, `text-gray-600`), не вписывается в ретро-стиль.

**Что сделать**:
1. Обернуть страницу в `min-h-screen flex flex-col bg-[rgb(var(--background))]`.
2. Добавить `container-retro` вместо `container mx-auto px-4`.
3. Добавить ретро-заголовок с `text-glow` и тематической иконкой.
4. Результаты поиска заменить на `pixel-card` — каждый результат в стиле ретро-карточки.
5. Текст результатов с пиксельными шрифтами: `text-sm` / `text-base` для заголовков, `text-xs` / `text-[10px]` для описания.
6. Ссылки — через `text-[rgb(var(--accent))] hover:underline`.
7. Loading/empty state — в ретро-стиле (иконка + мигающий текст).
8. **Размер шрифта**: минимальный — 10px, основной — не менее 14px для контента.

### 8. Страница Profile — ПОЛНЫЙ РЕДИЗАЙН (src/app/profile/page.tsx)

**Проблема**: Стандартные `container mx-auto`, `text-3xl font-bold`, `border rounded-lg`, `text-gray-600`, `bg-blue-600 text-white` — не ретро.

**Что сделать**:
1. Обернуть в `min-h-screen flex flex-col bg-[rgb(var(--background))]`.
2. Добавить `container-retro`.
3. Заголовок сделать с иконкой + `text-glow` и ретро-стилем.
4. Карточка профиля — `pixel-card`.
5. Поля: лейблы — `text-[11px]`, значения — `text-sm` (VT323).
6. Кнопки: `nes-btn-...` вместо стандартных.
7. Инпут редактирования: стилизовать как ретро-поле (border-4, bg-background).
8. Loading state — с иконкой и blink-текстом.

### 9. Страница Post Detail — ПОЛНЫЙ РЕДИЗАЙН (src/app/posts/[id]/page.tsx)

**Проблема**: `container mx-auto px-4`, `text-4xl font-bold`, `text-gray-500`, `prose`.

**Что сделать**:
1. Обернуть в `min-h-screen flex flex-col bg-[rgb(var(--background))]`.
2. `container-retro` + `max-w-3xl mx-auto`.
3. Заголовок — с `text-glow`, через `<h1>` с глобальным стилем.
4. Дата — `text-sm` с цветом `muted-foreground`.
5. Контент — в `pixel-card p-6`, шрифт VT323, `text-lg` (18-20px), с `leading-relaxed`.
6. Добавить кнопку "← BACK TO POSTS" в ретро-стиле (nes-btn).
7. Loading — иконка + blink.
8. Not found — ретро-сообщение с иконкой.

### 10. Страница New Post — ПОЛНЫЙ РЕДИЗАЙН (src/app/posts/new/page.tsx)

**Проблема**: `container mx-auto px-4 max-w-3xl`, `text-3xl font-bold`, `text-muted-foreground`, стандартная кнопка, инпуты и textarea — без ретро-стиля.

**Что сделать**:
1. Оставить layout с Header, но фон сделать `bg-[rgb(var(--background))]`.
2. `container-retro` вместо `container mx-auto`.
3. Заголовок — ретро (иконка + text-glow).
4. Input и Textarea — заменить на кастомные ретро-поля: `bg-[rgb(var(--background))] border-4 border-[rgb(var(--border))] text-[rgb(var(--foreground))]`, пиксельный шрифт.
5. Label — `text-[11px]` с цветом muted-foreground.
6. Чекбокс — стилизовать под ретро.
7. Alert — использовать ретро-стиль (как на login: border-2, bg с прозрачностью).
8. Кнопки — через `nes-btn` классы.
9. Back link — в ретро-стиле.

### 11. Компонент SearchBar (features/search/ui/search-bar.tsx)

**Проблема**: Использует стандартные Tailwind-классы (`bg-white/80 backdrop-blur-sm`, `rounded-2xl`, `shadow-md`, `text-muted-foreground`), не вписывается в ретро.

**Что сделать**:
1. Инпут — `bg-[rgb(var(--background))] border-4 border-[rgb(var(--border))]`, без скруглений (radius: 0), с правильными цветами.
2. Кнопка поиска — через `nes-btn` или с классами `nes-btn nes-btn-primary`.
3. Иконка поиска — адаптировать под ретро-цвета.
4. Плейсхолдер — ретро-текст (например, "SEARCH ARTICLES...").
5. Убрать классы `rounded-2xl`, `backdrop-blur-sm`, `shadow-md`, `bg-white/80`.

### 12. Shared UI компоненты — ретро-стилизация

#### Input (shared/ui/input.tsx)
- Заменить классы на ретро-эквиваленты:
  - `rounded-md` → убрать (radius: 0 в css, но явно указать `rounded-none`)
  - `border border-input bg-background` → `border-4 border-[rgb(var(--border))] bg-[rgb(var(--background))]`
  - `text-sm` → оставить
  - `ring-offset-background focus-visible:ring-2 focus-visible:ring-ring` → `focus:border-[rgb(var(--primary))] focus:outline-none`
  - Убрать `file:` классы или адаптировать

#### Textarea (shared/ui/textarea.tsx)
- Аналогично Input: `rounded-md` → убрать, `border border-input bg-background` → `border-4 border-[rgb(var(--border))] bg-[rgb(var(--background))]`, ретро-фокус.

#### Card (shared/ui/card.tsx)
- Заменить `rounded-lg border bg-card text-card-foreground shadow-sm` на `pixel-card`.
- CardTitle: `text-2xl font-semibold` → оставить как есть (или адаптировать под ретро).

#### Label (shared/ui/label.tsx)
- Увеличить `text-sm` до `text-[11px]` (или `text-xs`, `12px`).
- Добавить цвет: `text-[rgb(var(--muted-foreground))]`.

#### Alert (shared/ui/alert.tsx)
- Для default variant: `bg-background text-foreground` — добавить `border-2 border-[rgb(var(--border))]`.
- Для destructive variant: `border-destructive/50` → `border-2 border-[rgb(var(--nes-red))] bg-[rgb(var(--nes-red))]/20`.

## Нефункциональные требования

- **Доступность**: минимальный размер шрифта — 10px (ранее 6px). Основной контент — не менее 14px.
- **Консистентность**: все страницы должны использовать единую систему CSS-переменных (через `rgb(var(--*))`), `pixel-card`, `nes-btn`.
- **Совместимость**: изменения не должны ломать существующую логику (авторизация, CRUD постов, поиск).
- **Производительность**: не добавлять новые библиотеки, все изменения — сугубо CSS/className.

## Критерии приёмки (Acceptance Criteria)

### Глобальные стили
- [ ] `body` font-size изменён с 18px на 20px
- [ ] `h1` font-size изменён с 20px на 28px
- [ ] `h2` font-size изменён с 16px на 22px
- [ ] `h3` font-size изменён с 14px на 18px

### Button
- [ ] `sm` размер Button имеет `text-[10px]` (или `text-xs`) вместо `text-[8px]`
- [ ] `sm` padding увеличен до `px-4 py-2.5`

### Login страница
- [ ] Нет ни одного `text-[6px]` или `text-[8px]` (минимальный — 10px)
- [ ] Лейблы полей — `text-[11px]`
- [ ] Заголовок — `text-2xl`
- [ ] Подзаголовок — `text-[12px]` или `text-sm`

### Register страница
- [ ] Нет ни одного `text-[6px]` или `text-[8px]`
- [ ] Лейблы полей — `text-[11px]`
- [ ] Заголовок — `text-2xl`
- [ ] Текст Terms — `text-[10px]`

### Dashboard
- [ ] Нет ни одного `text-[6px]` или `text-[8px]` (минимальный — 9px только для бейджей)
- [ ] Дата, ссылки — `text-[10px]`
- [ ] Подписи — `text-[11px]`

### Posts List
- [ ] Нет `text-[6px]` или `text-[8px]`
- [ ] Заголовки постов увеличены до `text-[13px]`
- [ ] Превью — `text-[10px]`

### Search (рефакторинг)
- [ ] Страница использует `min-h-screen`, `container-retro`, `pixel-card`
- [ ] Заголовок — ретро-стиль с text-glow
- [ ] Результаты — в pixel-card с пиксельными шрифтами
- [ ] Loading/empty — ретро-стиль

### Profile (рефакторинг)
- [ ] Страница использует `min-h-screen`, `container-retro`, `pixel-card`
- [ ] Кнопки — `nes-btn`
- [ ] Инпуты — ретро-стиль (border-4, правильные цвета)

### Post Detail (рефакторинг)
- [ ] Страница использует ретро-стиль, `pixel-card` для контента
- [ ] Шрифт VT323, размер `text-lg` (18-20px)
- [ ] Кнопка назад — `nes-btn`

### New Post (рефакторинг)
- [ ] Инпуты и textarea — ретро-стиль (border-4, bg-background, focus-стили)
- [ ] Кнопки — `nes-btn`
- [ ] Заголовок — ретро с text-glow
- [ ] Alert — в ретро-стиле

### SearchBar (рефакторинг)
- [ ] Инпут — `bg-[rgb(var(--background))] border-4 border-[rgb(var(--border))]`
- [ ] Кнопка — `nes-btn nes-btn-primary`
- [ ] Убраны `rounded-2xl`, `backdrop-blur-sm`, `bg-white/80`

### Shared UI
- [ ] Input — `rounded-none`, `border-4`, ретро-фокус
- [ ] Textarea — `rounded-none`, `border-4`, ретро-фокус
- [ ] Card — использует `pixel-card`
- [ ] Label — font-size увеличен, цвет — muted-foreground
- [ ] Alert — ретро-границы для default и destructive

## UI/UX

- **Сохранить**: пиксельную эстетику (Press Start 2P для заголовков, VT323 для текста), CRT-эффекты (scanline), неоновое свечение (text-glow), NES-кнопки, пиксельные карточки.
- **Улучшить**: читаемость за счёт увеличения размеров. Минимальный размер для Press Start 2P — 10px (для бейджей), для VT323 — 10px (для вспомогательного текста).
- **Цвета**: все изменения — в рамках существующей CSS-переменной палитры, никаких новых цветов.

## Оценка

- **Сложность**: средняя
- **Основные трудозатраты**: рефакторинг style-классов на 4 страницах (search, profile, post detail, new post) + поиск и замена всех `text-[6px]` и `text-[8px]` на адекватные значения.
- **Риски**: минимальные — все изменения CSS/className, логика не затрагивается.
