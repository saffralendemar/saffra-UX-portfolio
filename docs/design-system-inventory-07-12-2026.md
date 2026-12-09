# Design system inventory

Snapshot of the portfolio's current design system (branch `a-short-way-in-new-UI`, 2026-12-07), taken before updating the UI to the new Figma case page. Paths are relative to `src/`.

Overall: there is a real token file and the hand-written components mostly use it. Most hardcoded values sit in the case-study content files (`projects/*/CaseStudy.jsx`) and a few component modules.

---

## 1. Tech stack

| | |
|---|---|
| Framework | React 19 + Vite 8, React Router 7. Single-page app deployed on Vercel. |
| Styling | **CSS Modules** (one `X.module.css` per component) plus **CSS custom properties** from `styles/tokens.css`. Components also set **inline CSS variables** from props, e.g. `style={{ '--section-gap': '80px' }}`. |
| Tailwind | v4 via `@tailwindcss/vite`. Used **only** by the Figma-exported `projects/*/artwork/*.jsx` files, as arbitrary-value classes. No `@theme` block, so the tokens aren't available to Tailwind. |
| Global styles | `styles/global.css`: reset, body font, focus ring, `.visually-hidden`, `.skip-link`. Imports Tailwind and `tokens.css`; loaded in `main.jsx`. |
| Fonts | Google Fonts in `index.html`: Poppins, Work Sans, Quicksand, Inter. Quicksand and Inter are only used inside artwork files. |

---

## 2. Tokens that exist today

All live in `styles/tokens.css`. "Uses" = references outside that file.

### Colour

| Token | Value | Uses |
|---|---|---|
| `--color-bg` | `#ffffff` | 7 |
| `--color-bg-subtle` | `#fcfcfc` | 2 |
| `--color-bg-muted` | `#f9f9f9` | 1 |
| `--color-ink` | `#000000` | many |
| `--color-ink-body` | `oklch(0.145 0 0)` | 1 (body) |
| `--color-ink-muted` | `#494949` | 5 |
| `--color-ink-soft` | `#5d5c5c` | 1 |
| `--color-ink-strikethrough` | `#959595` | 1 |
| `--color-ink-icon` | `#121330` | 2 |
| `--color-border` | `#a7a7a7` | 2 |
| `--color-divider` | `#d9d9d9` | **0** |
| `--color-tag-bg` | `#f1f1f1` | 1 |
| `--color-button-dark` | `#494949` | 1 (same value as `ink-muted`) |
| `--color-status-available` | `#bbf7e9` | 1 |
| `--color-linkedin` | `#ababe7` | 1 |
| `--gradient-home-hero` | `linear-gradient(142.28deg, rgb(171,171,231) 27.861%, rgb(143,225,208) 97.621%)` | 1 |
| `--gradient-dark-card` | `linear-gradient(-22.1925deg, rgb(49,49,49) 23.475%, rgb(0,0,0) 76.525%)` | 1 |
| `--gradient-persona-card` | `linear-gradient(-53.3266deg, rgb(49,49,49) 23.475%, rgb(0,0,0) 76.525%)` | 1 |

Case-level theme variables, set in `components/case-study/CaseStudyLayout.module.css` and overridden by the `theme` prop:

| Variable | Default | Notes |
|---|---|---|
| `--case-accent` | `#c8caff` | phase badges, active tab |
| `--case-highlight` | `#4956ca` | `Highlight` text |
| `--case-accent-strong` | `#4956ca` | set but **never read** |

### Spacing

| Token | Value |
|---|---|
| `--space-1` | 4px |
| `--space-2` | 8px |
| `--space-3` | 12px |
| `--space-4` | 16px |
| `--space-5` | 24px |
| `--space-6` | 32px |
| `--space-7` | 40px |
| `--space-8` | 48px |
| `--space-9` | 64px |
| `--space-10` | 80px |
| `--space-11` | 100px |
| `--space-12` | 120px |

### Radius

| Token | Value | Uses |
|---|---|---|
| `--radius-sm` | 7px | 1 |
| `--radius-md` | 12px | 6 |
| `--radius-lg` | 16px | 2 |
| `--radius-xl` | 20px | 7 |
| `--radius-pill` | 23.916px | 1 |

### Shadow

| Token | Value | Uses |
|---|---|---|
| `--shadow-card-hover` | `0 12px 32px rgba(0,0,0,0.12)` | 1 (ProjectCard) |

### Typography

| Kind | Token | Value |
|---|---|---|
| Family | `--font-display` | `'Poppins', sans-serif` |
| Family | `--font-body` | `'Work Sans', sans-serif` |
| Size | `--text-caption` | 11px |
| Size | `--text-sm` | 14px |
| Size | `--text-md` | 18px |
| Size | `--text-lg` | 29px |
| Size | `--text-xl` | 47px |
| Weight | `--weight-light` | 300 |
| Weight | `--weight-regular` | 400 |
| Weight | `--weight-medium` | 500 |
| Weight | `--weight-semibold` | 600 |
| Line height | `--leading-tight` | 1.2 |
| Line height | `--leading-normal` | 1.5 |
| Line height | `--leading-relaxed` | 1.7 |
| Line height | `--leading-display` | 70px |
| Letter spacing | — | none defined |

### Layout

| Token | Value | Notes |
|---|---|---|
| `--header-height` | 93px | 72px below 768px |
| `--page-max-width` | 1200px | |
| `--page-gutter` | 32px | 24px below 768px |
| `--content-width` | 1062px | |
| `--panel-width` | 1280px | |
| `--feature-width` | 1288px | |
| `--column-main` | 620px | **unused** |
| `--column-aside` | 327px | **unused** |

### Motion

| Token | Value |
|---|---|
| `--ease` | `ease` |
| `--duration-fast` | 0.18s |
| `--duration-base` | 0.25s |

### Breakpoints

Documented only in a comment: 640 / 768 / 1024 / 1280. Media queries in use:

| Query | Count |
|---|---|
| `max-width: 767px` | 15 |
| `min-width: 900px` | 4 (not on the documented list) |
| `min-width: 768px` | 3 |
| `min-width: 1024px` | 3 |
| `min-width: 640px` / `max-width: 639px` | 2 / 2 |
| `max-width: 1023px` | 1 |
| `max-width: 1100px` | 1 (not on the documented list) |

---

## 3. Hardcoded values that should be tokens

Counts cover the CSS modules and the non-artwork JSX. Artwork files are excluded (Figma exports).

### Colours

| Value | Count | Where | Suggestion |
|---|---|---|---|
| `#ffffff` | 7 CSS + 2 JS | Button, BackLink, HighlightCard, PersonaCard, SiteHeader | new `--color-ink-inverse` |
| `#4956ca` | 2 CSS + 4 JS | focus ring, CaseStudyLayout defaults, Ommej theme, 2× Ommej `Button color`, Ommej logo | new `--color-brand` / `--color-focus` |
| `#606cd7` | 2 | ProjectIntro link + hover | new `--color-link` |
| `#f8f8f8` | 2 | BackLink tile, ProductTabs tablist | new `--color-bg-tile` |
| `#f9f9f9`, `#fafafa`, `#f0f0f0`, `#fcfcfc` | 1 each | Ommej `CaseSection background=` props, `.prototypeStrip` | merge into existing `bg-*` tokens |
| `#4a4a4a` | 1 | header button once scrolled | ≈ `--color-button-dark` (#494949) |
| `rgba(0,0,0,.12)` / `rgba(0,0,0,.22)` | 1 / 1 | Button hover / pressed overlay | `--state-hover` / `--state-pressed` |
| `rgba(0,0,0,.1)` / `rgba(0,0,0,.2)` | 1 / 1 | header hover / pressed overlay | same as above |
| `rgba(0,72,127,.4)` | 1 | header contact button over hero | `--color-header-button` |
| `rgba(255,255,255,.01)`, `rgba(255,255,255,.92)` | 1 / 1 | header bar, mobile menu | `--color-glass` |
| `rgba(47,47,47,.3)` | 1 | BackLink overlay fill | |
| `#1a1a1a`, `#666666` | 1 / 1 | ProductTabs "coming soon" | map to `--color-ink` / `--color-ink-soft` |
| `#828282` | 2 | CookieMonster requirements `tone` | map to `--color-ink-strikethrough` |
| `#c8caff`, `#99c8ff`, `#5d97db`, `#7e7e7e` | per project | `theme` objects in each `CaseStudy.jsx` | fine as per-project theme values |
| `rgb(158,164,226)` / `rgb(94,101,175)` / `rgb(122,130,207)` | 8 / 4 / 4 | Ommej gradients in `index.js` + `CaseStudy.jsx`, written 4× with slightly different angles | per-project gradient token |
| `rgb(153,200,255)` etc. | 3+ | CookieMonster gradients | per-project gradient token |

### Spacing

| Value | Count | Notes |
|---|---|---|
| 24px | 5 | = `--space-5` |
| 40px | 5 | = `--space-7` |
| 18px | 4 | button-sm horizontal padding |
| 32px | 3 | = `--space-6` |
| `9px 18px` | 3 | Button sm, ProductTabs tab, header contact: one repeated "button-sm" padding |
| 10px | 3 | icon-to-label gap (Button, ProjectIntro link, header); off-scale |
| 109px | 2 CSS + 6 JSX strings | panel side padding (`padding="80px 109px"`) and CaseStudyLayout top padding |
| 80px | 2 | = `--space-10` |
| 140px / 180px | 2 / 1 | home section padding; off-scale |
| 27px | 2 | list indent |
| 17, 26, 33, 58, 145px | 1 each | off-scale one-offs |
| fractional (8.394, 7.348, 5.996, 36.488, 24.325…) | many | Figma-scaled values in FikaCard, AboutSection, PersonaCard, Logo |

Spacing passed as JSX props in case studies (all raw numbers):

| Prop | Count | On scale? |
|---|---|---|
| `gap={24}` | 9 | yes (`--space-5`) |
| `gap={32}` | 8 | yes (`--space-6`) |
| `gap={16}` | 7 | yes (`--space-4`) |
| `gap={80}` | 5 | yes (`--space-10`) |
| `gap={8}` | 4 | yes (`--space-2`) |
| `gap={40}` | 3 | yes (`--space-7`) |
| `gap={56}`, `gap={120}` | 2 each | 120 yes, 56 no |
| `gap={98}`, `gap={100}`, `gap={64}`, `gap={48}`, `gap={38.6}`, `gap={8.277}` | 1 each | mixed |
| `CaseSection padding="80px 109px"` and variants | 7 | no |

### Radii

| Value | Count | Where | Suggestion |
|---|---|---|---|
| `20.831px` | 2 | InfoCard, PersonaCard | `--radius-xl` |
| `50%` | 2 | PersonaAvatar, RequirementList bullet | new `--radius-full` |
| `radius={16}` | 2 | Ommej `Figure` props | `--radius-lg` |
| `radius: 4.138` | 4 | Ommej `ImageGrid` images | |
| `1px` | 1 | header menu icon bars | |

### Typography

| Value | Count | Where |
|---|---|---|
| `font-size: 24px` | 3 | mobile size for `--text-lg` (HighlightCard, PhaseBadge, Callout) |
| `clamp(32px, 4vw, var(--text-xl))` + variants with 28px / 36px minimums | 5 | CaseHero, ProjectCard, ProjectIntro, Contact, HomeHero |
| `clamp(18–22px, 2.4–2.5vw, 29px)` | 3 | fluid `--text-lg` (CaseHero subtitle, AboutSection lead, HomeHero greeting) |
| `32px`, `72px` | 1 each | ProductTabs "coming soon" |
| `25.194px`, `15.638px` | 1 each | PersonaCard (Figma-scaled) |
| `line-height: normal` | 8 | |
| `line-height: 70px` | 1 | Contact (duplicate of `--leading-display`) |
| `line-height: 1.49`, `1.3`, `1` | 1 each | |

### Motion

| Value | Count | Where |
|---|---|---|
| 0.15s | 1 | ProductTabs |
| 0.22s | 2 | ProjectCard lift |
| 1.6s | 1 | status blink animation |

### Shadows

None hardcoded. `Figure` has a `shadow` prop, but nothing passes it.

---

## 4. Shared components

### Button — `components/ui/Button.jsx`
- **Props:** `variant` (`solid` | `soft`), `size` (`md` | `sm`), `color` → `--button-bg`, `textColor` → `--button-ink`, `icon`, `iconPosition` (`start` | `end`). Renders a router link (`to`), `<a>` (`href`), `<button>` (`onClick`), or a non-interactive `<span>`.
- **Tokens:** `--color-button-dark`, `--radius-md`, `--font-display`, `--weight-regular`, `--leading-normal`, `--text-md` / `--text-sm`, `--duration-*`, `--ease`
- **Hardcoded:** `#fff`, rgba overlays, `12px 24px`, `9px 18px`, 45px height, 10px gap

### Tag / TagList — `components/ui/Tag.jsx`
- **Props:** `size` `sm` (11px, project cards) | `md` (18px, case meta); `tone {background, color, blend}` per project.
- **Tokens:** `--color-tag-bg`, `--color-ink`, `--radius-sm`, `--space-1/2`, `--text-caption` / `--text-md`, `--leading-normal` / `--leading-relaxed`
- **Hardcoded:** `2px` padding

### Cards

No generic Card; six specialised ones:

| Card | File | Key props | Tokens / hardcoded |
|---|---|---|---|
| ProjectCard | `components/projects/ProjectCard.jsx` | `project.card`: gradient, layout offsets, tags, tagTone | `--radius-xl`, `--shadow-card-hover`, `--space-5/6`, `--text-xl/md` |
| HighlightCard | `components/case-study/HighlightCard.jsx` | `eyebrow`, `children` | `--gradient-dark-card`, `--radius-xl`, `--space-6/12` |
| InfoCard | `components/case-study/InfoCard.jsx` | `icon`, `title`, `width` (484) | `--color-bg-muted`, `--space-5/7` + 20.831px radius |
| ResultCard | `components/case-study/ResultCard.jsx` | `gradient`, `blocks`, `artwork`, `textWidth`, `paddingBlock`, `minHeight` | `--radius-xl`, `--space-7/8` + 80px, 600px |
| PersonaCard | `components/case-study/PersonaCard.jsx` | `icon`, `tagline`, `name`, `description`, `painPoint`, `descriptionFont`, `headerMuted` | `--gradient-persona-card` + many fractional px |
| CaseHero | `components/case-study/CaseHero.jsx` | `gradient`, `textColor`, `title`, `titleAs`, `subtitle`, `artwork`, `layout {left, gap, textWidth, textGap, height, offsetY}`, `topLeft`, `action` | `--radius-xl`, `--space-6`, `--text-xl/lg`, `--leading-display/relaxed` |

### Header — `components/navigation/SiteHeader.jsx`
- **Props:** none. State via `data-scrolled`; mobile menu.
- **Tokens:** `--header-height`, `--color-ink(-muted)`, `--radius-md`, `--text-sm`, `--duration-*`
- **Hardcoded:** 8 colour literals; 24px, 32px, 8px, 20px spacing

### Footer — `components/footer/SiteFooter.jsx`
- **Props:** none; content from `content/site.js`.
- **Tokens:** `--color-border`, `--color-ink-muted`, `--color-linkedin`, `--space-2/4/5/6`, `--page-max-width`, `--page-gutter`, `--text-sm`
- **Hardcoded:** 20px divider height, 1.23px border

### Section — `components/case-study/CaseSection.jsx`
- **Props:** `variant` `plain` (1062) | `wide` (1224) | `panel` (1280, rounded, `#fcfcfc`); `gap` (default 80); `padding` and `background` overrides. Wraps `components/layout/Container.jsx` (sizes `page`, `content`, `wide`, `panel`, `feature`).
- **Tokens:** `--space-8/10/12`, `--radius-xl`, `--color-bg-subtle`
- **Hardcoded:** 109px; 1224px in Container (no token)

### Image and caption
- **Figure** (`components/media/Figure.jsx`): props `src`, `alt`, `width`/`height` (aspect ratio), `radius`, `caption`, `crop`, `shadow`, `background`. Tokens `--space-2`, `--font-body`, `--text-caption`, `--leading-normal`. Radius and shadow passed as raw values.
- **ImageGrid** (`components/media/ImageGrid.jsx`): props `images`, `gap` (default 8).
- **Artwork** (`components/media/Artwork.jsx`): scales Figma-exported JSX to fit. Props `width`, `height`, `label`, `offsetTop`, `align`. No tokens.

### Case page layout
- **CaseStudyLayout** (`components/case-study/CaseStudyLayout.jsx`): prop `theme {accent, accentStrong, highlight}` → `--case-*`. Tokens `--space-5/7`. Hardcoded `padding-top: 109px`.
- **Split** (`components/case-study/Split.jsx`): props `mainWidth` (620), `asideWidth` (327), `align`. Stacks below 900px.

### Text primitives — `components/case-study/Text.jsx`
`SectionTitle`, `Eyebrow` (`tone="muted"`), `SubHeading`, `Paragraph` (`align="justify"`), `Highlight`, `BulletList` (`gap`), `Callout` (`eyebrow`, `compact`), `TextBlock` (`eyebrow`, `gap`, `width`), `Stack` (`gap`, `width`, `align`). Main users of the type tokens.

### Other case-study components
PhaseBadge (`--case-accent`, `--radius-pill`), ProductTabs (`--case-accent`), BackLink (`light` | `overlay`), MetaList, ColumnGrid, ProjectIntro, CtaBlock, Bleed.

---

## 5. How case pages are built today

1. **Route:** `projects/:slug` in `App.jsx` → `pages/CaseStudyPage.jsx`. All pages sit inside `Layout` (header, `<main>`, footer).
2. **Registry:** `projects/index.js`. Each `projects/<slug>/index.js` holds metadata, home-card data (gradient, layout px, tag tone) and `CaseStudy: lazy(() => import('./CaseStudy'))`.
3. **Rendering:** `<PageMeta>` → case study inside `<Suspense>` → shared `<ContactSection>`.
4. **Content:** each `CaseStudy.jsx` is hand-written JSX — no Markdown or data file. Copy is inline, composed from `components/case-study`:
   - **Ommej:** `CaseStudyLayout theme` → `BackLink` → `CaseSection > ProjectIntro` → `ProductTabs`; the first tab holds `CaseHero` + ~10 `CaseSection`s, each opening with a `PhaseBadge`.
   - **CookieMonster:** `CaseHero` → ~10 `CaseSection`s.
   - **MATT:** hero only.
5. **Per-project styling:** layout details in each project's `CaseStudy.module.css`; illustrations in `projects/<slug>/artwork/` (Tailwind-based Figma exports).
6. **Where values come from:** most per-section spacing, widths and backgrounds are passed as props with raw numbers (`padding="80px 109px"`, `gap={98}`, `background="#f9f9f9"`). This is the main source of hardcoded values and the first thing the new design will need to change.

---

## Proposed token scheme

Keeps every existing name and follows the `--{category}-{role}` pattern. ✅ = already in use. 🆕 = new name for a value that is currently hardcoded.

| Status | Token | Value | Replaces / notes |
|---|---|---|---|
| ✅ | `--color-bg` | `#ffffff` | |
| ✅ | `--color-bg-subtle` | `#fcfcfc` | |
| ✅ | `--color-bg-muted` | `#f9f9f9` | also takes `#fafafa` |
| 🆕 | `--color-bg-tile` | `#f8f8f8` | BackLink, ProductTabs tablist |
| 🆕 | `--color-bg-inset` | `#f0f0f0` | Ommej prototype strip |
| ✅ | `--color-ink` | `#000000` | also takes `#1a1a1a` |
| ✅ | `--color-ink-body` | `oklch(0.145 0 0)` | |
| ✅ | `--color-ink-muted` | `#494949` | |
| ✅ | `--color-ink-soft` | `#5d5c5c` | also takes `#666666` |
| ✅ | `--color-ink-strikethrough` | `#959595` | also takes `#828282` |
| ✅ | `--color-ink-icon` | `#121330` | |
| 🆕 | `--color-ink-inverse` | `#ffffff` | 9 literals |
| ✅ | `--color-border` | `#a7a7a7` | |
| ✅ | `--color-divider` | `#d9d9d9` | currently unused |
| ✅ | `--color-tag-bg` | `#f1f1f1` | |
| ✅ | `--color-button-dark` | `#494949` | also takes header `#4a4a4a` |
| 🆕 | `--color-brand` | `#4956ca` | focus ring, Ommej buttons, default `--case-highlight` |
| 🆕 | `--color-focus` | `var(--color-brand)` | `:focus-visible` outline |
| 🆕 | `--color-link` | `#606cd7` | ProjectIntro link |
| ✅ | `--color-status-available` | `#bbf7e9` | |
| ✅ | `--color-linkedin` | `#ababe7` | |
| 🆕 | `--color-header-button` | `rgba(0, 72, 127, 0.4)` | header contact button over hero |
| 🆕 | `--color-glass` | `rgba(255, 255, 255, 0.92)` | mobile menu |
| 🆕 | `--state-hover` | `rgba(0, 0, 0, 0.12)` | Button + header overlays |
| 🆕 | `--state-pressed` | `rgba(0, 0, 0, 0.22)` | Button + header overlays |
| ✅ | `--case-accent` | per project | |
| ✅ | `--case-highlight` | per project | |
| ✅ | `--case-accent-strong` | per project | unused: wire up or remove |
| 🆕 | `--case-gradient` | per project | Ommej / CookieMonster gradients repeated in JSX |
| ✅ | `--gradient-home-hero` | as today | |
| ✅ | `--gradient-dark-card` | as today | |
| ✅ | `--gradient-persona-card` | as today | |
| ✅ | `--space-1` … `--space-12` | 4 … 120px | |
| 🆕 | `--space-13` | 140px | Projects / Contact section padding |
| 🆕 | `--space-14` | 180px | Contact bottom padding |
| 🆕 | `--space-icon-gap` | 10px | icon-to-label gap |
| 🆕 | `--space-list-indent` | 27px | BulletList, RequirementList |
| 🆕 | `--space-panel-x` | 109px | panel side padding |
| 🆕 | `--space-page-top` | 109px | CaseStudyLayout top padding |
| 🆕 | `--button-sm-padding` | `9px 18px` | Button sm, tab, header contact |
| 🆕 | `--button-sm-height` | 45px | same three |
| ✅ | `--radius-sm` | 7px | |
| ✅ | `--radius-md` | 12px | |
| ✅ | `--radius-lg` | 16px | also takes `radius={16}` props |
| ✅ | `--radius-xl` | 20px | also takes 20.831px |
| ✅ | `--radius-pill` | 23.916px | |
| 🆕 | `--radius-full` | 50% | avatars, list bullets |
| ✅ | `--shadow-card-hover` | `0 12px 32px rgba(0,0,0,0.12)` | |
| 🆕 | `--shadow-image` | TBD from Figma | for `Figure shadow` if the new design uses one |
| ✅ | `--font-display` | Poppins | |
| ✅ | `--font-body` | Work Sans | |
| ✅ | `--text-caption` | 11px | |
| ✅ | `--text-sm` | 14px | |
| ✅ | `--text-md` | 18px | |
| ✅ | `--text-lg` | 29px | |
| ✅ | `--text-xl` | 47px | |
| 🆕 | `--text-lg-mobile` | 24px | 3 mobile overrides |
| 🆕 | `--text-xl-fluid` | `clamp(32px, 4vw, var(--text-xl))` | 5 clamp variants |
| 🆕 | `--text-lg-fluid` | `clamp(22px, 2.4vw, var(--text-lg))` | 3 clamp variants |
| ✅ | `--weight-light` | 300 | |
| ✅ | `--weight-regular` | 400 | |
| ✅ | `--weight-medium` | 500 | |
| ✅ | `--weight-semibold` | 600 | |
| ✅ | `--leading-tight` | 1.2 | |
| ✅ | `--leading-normal` | 1.5 | |
| ✅ | `--leading-relaxed` | 1.7 | |
| ✅ | `--leading-display` | 70px | also takes Contact's literal 70px |
| 🆕 | `--leading-auto` | `normal` | 8 literals |
| 🆕 | `--tracking-eyebrow` | TBD from Figma | uppercase eyebrows have no letter-spacing today |
| ✅ | `--header-height` | 93px / 72px | |
| ✅ | `--page-max-width` | 1200px | |
| ✅ | `--page-gutter` | 32px / 24px | |
| ✅ | `--content-width` | 1062px | |
| 🆕 | `--wide-width` | 1224px | hardcoded in Container |
| ✅ | `--panel-width` | 1280px | |
| ✅ | `--feature-width` | 1288px | |
| ✅ | `--column-main` | 620px | unused: make it the `Split` default |
| ✅ | `--column-aside` | 327px | unused: make it the `Split` default |
| ✅ | `--ease` | `ease` | |
| ✅ | `--duration-fast` | 0.18s | also takes 0.15s |
| ✅ | `--duration-base` | 0.25s | |
| 🆕 | `--duration-card` | 0.22s | ProjectCard lift; or fold into `--duration-base` |

### Cleanup the scheme implies

1. Replace raw spacing numbers passed as props (`gap={24}`, `padding="80px 109px"`) with token names or a `space` key, so `CaseSection` and `Stack` read from the scale.
2. Fold the 900px and 1100px breakpoints into the documented set.
3. Rename the near-duplicate background greys (`#f8`, `#f9`, `#fa`, `#fc`, `#f0`) only after checking them against the Figma variables, since the new design may collapse them.
