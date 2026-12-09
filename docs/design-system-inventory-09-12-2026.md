# Design system inventory: Figma vs code

Snapshot from 2026-12-09. It compares the Figma design system in *Portfolio V2 byggd med Claude* (local variables and styles) with the code tokens in `src/styles/tokens.css` on branch `a-short-way-in-new-UI`.

The code hasn't changed since the first inventory (`design-system-inventory-07-12-2026.md`), so that file still describes the code side: hardcoded values, components and how case pages are built. This file covers what is new: how Figma and code line up.

**Legend**
- ✅ Same name, same value.
- ⚠️ Same name, different value. Code needs updating.
- 🆕 Only in Figma. Code needs a new token.
- ⛔ Only in code. Decide whether to keep it, add it to Figma or remove it.

**Summary**
- **Names:** every Figma variable has a code name (WEB code syntax), and every one follows the code's `--{category}-{role}` pattern. No name clashes: where both sides have a token, the names are identical.
- **Values:** 6 variables and 1 gradient have the same name but a new value in Figma.
- **New in Figma:** 25 variables, 4 gradients, 8 effect styles and several text styles have no code token yet.
- **Only in code:** the font, type-scale, layout and motion tokens. Figma has text styles instead of type variables, and no layout or motion variables.

---

## 1. Colour variables (Figma collection "Color", 31)

| | Figma variable | Code syntax | Figma value | Code value | Note |
|---|---|---|---|---|---|
| ✅ | color-bg | `--color-bg` | `#ffffff` | `#ffffff` | |
| ⚠️ | color-bg-subtle | `--color-bg-subtle` | `#fdfdfc` | `#fcfcfc` | changed 2026-12-08 |
| ✅ | color-bg-muted | `--color-bg-muted` | `#f9f9f9` | `#f9f9f9` | |
| 🆕 | color-bg-tile | `--color-bg-tile` | `#f8f8f8` | — | replaces `#f8f8f8` literals in BackLink, ProductTabs |
| 🆕 | color-bg-tint | `--color-bg-tint` | `#eceffe` | — | stat strip, ledger, AI panel |
| 🆕 | color-bg-page | `--color-bg-page` | `#f5f4f0` | — | warm page background from case page V3 |
| ✅ | color-ink | `--color-ink` | `#000000` | `#000000` | |
| ✅ | color-ink-body | `--color-ink-body` | `#0a0a0a` | `oklch(0.145 0 0)` | same colour; keep the oklch value in code |
| ✅ | color-ink-muted | `--color-ink-muted` | `#494949` | `#494949` | |
| ✅ | color-ink-soft | `--color-ink-soft` | `#5d5c5c` | `#5d5c5c` | |
| 🆕 | color-ink-faint | `--color-ink-faint` | `#808080` | — | |
| ✅ | color-ink-strikethrough | `--color-ink-strikethrough` | `#959595` | `#959595` | |
| ✅ | color-ink-icon | `--color-ink-icon` | `#121330` | `#121330` | |
| 🆕 | color-ink-inverse | `--color-ink-inverse` | `#ffffff` | — | replaces 9 `#fff` literals |
| ✅ | color-border | `--color-border` | `#a7a7a7` | `#a7a7a7` | |
| ⚠️ | color-divider | `--color-divider` | `#e3e3e3` | `#d9d9d9` | unused in code today |
| 🆕 | color-line | `--color-line` | `#757575` | — | flow connectors |
| ✅ | color-tag-bg | `--color-tag-bg` | `#f1f1f1` | `#f1f1f1` | |
| ⚠️ | color-button-dark | `--color-button-dark` | `#313131` | `#494949` | |
| 🆕 | color-brand | `--color-brand` | `#4956ca` | — | replaces `#4956ca` literals |
| 🆕 | color-focus | `--color-focus` | → color-brand | — | alias; in code `var(--color-brand)` |
| 🆕 | color-link | `--color-link` | `#606cd7` | — | ProjectIntro link |
| ✅ | color-status-available | `--color-status-available` | `#bbf7e9` | `#bbf7e9` | |
| 🆕 | color-status-dot | `--color-status-dot` | `#90f7d6` | — | "Open for work" dot; code syntax added 2026-12-09 |
| 🆕 | color-status-ink | `--color-status-ink` | `#2b3070` | — | status pill text |
| 🆕 | color-flow-primary | `--color-flow-primary` | `#9b6bf2` | — | flow diagrams |
| 🆕 | color-flow-success | `--color-flow-success` | `#66d575` | — | flow diagrams |
| ⚠️ | case-accent | `--case-accent` | `#b0b6f7` | `#c8caff` | code default lives in `CaseStudyLayout.module.css` |
| 🆕 | case-accent-soft | `--case-accent-soft` | `#dadaff` | — | |
| ✅ | case-highlight | `--case-highlight` | → color-brand | `#4956ca` | same value; in code `var(--color-brand)` |
| ✅ | case-accent-strong | `--case-accent-strong` | → color-brand | `#4956ca` | still unused in code |

## 2. Spacing variables (Figma collection "Spacing", 20)

| | Figma variable | Code syntax | Figma | Code | Note |
|---|---|---|---|---|---|
| ✅ | space-1 … space-12 | `--space-1` … `--space-12` | 4 … 120 | 4 … 120 | all 12 match |
| 🆕 | space-icon-gap | `--space-icon-gap` | 10 | — | icon-to-label gap |
| 🆕 | space-section-x | `--space-section-x` | 160 | — | |
| 🆕 | space-panel-x | `--space-panel-x` | 112 | — | code uses 109px literals; the value changed |
| 🆕 | button-sm-padding-y / -x | `--button-sm-padding` | 9 / 18 | — | two Figma variables → one CSS shorthand `9px 18px` |
| 🆕 | button-sm-height | `--button-sm-height` | 45 | — | |
| 🆕 | tag-padding-y / -x | `--tag-padding` | 8 / 12 | — | two Figma variables → one shorthand `8px 12px`; code Tag uses `2px` today |

Not in Figma, proposed in the first inventory: `--space-13` (140), `--space-14` (180), `--space-list-indent` (27), `--space-page-top` (109). Add them to Figma only if the new design still uses those values.

## 3. Radius variables (Figma collection "Radius", 8)

| | Figma variable | Code syntax | Figma | Code |
|---|---|---|---|---|
| 🆕 | radius-xs | `--radius-xs` | 3 | — |
| ⚠️ | radius-sm | `--radius-sm` | 8 | 7px |
| ✅ | radius-md | `--radius-md` | 12 | 12px |
| ✅ | radius-lg | `--radius-lg` | 16 | 16px |
| ✅ | radius-xl | `--radius-xl` | 20 | 20px |
| 🆕 | radius-2xl | `--radius-2xl` | 24 | — |
| 🆕 | radius-3xl | `--radius-3xl` | 36 | — |
| ⚠️ | radius-pill | `--radius-pill` | 999 | 23.916px |

Not in Figma: `--radius-full` (50%, proposed). `radius-pill` at 999 covers pills; circles still need `50%` in code.

## 4. Gradients (Figma paint styles; code custom properties)

Figma has these as paint styles, not variables, so they have no code syntax field. The names are the link.

| | Figma style | Code token | Figma stops | Code value | Note |
|---|---|---|---|---|---|
| ⚠️ | gradient-home-hero | `--gradient-home-hero` | `#8fe1d0` 10% → `#ababe7` 100% | 142.28°, `#ababe7` 27.9% → `#8fe1d0` 97.6% | stop positions differ; check the angle in Figma before copying |
| 🆕 | black-gradient | `--black-gradient` | `#000000` 0% → `#313131` 100% | — | kept as is; will replace the header button colour |
| ⛔ | — | `--gradient-dark-card`, `--gradient-persona-card` | — | `#313131` 23.5% → `#000` 76.5% | brighter black gradients; may stay code-only for CookieMonster cards |
| 🆕 | case-gradient | `--case-gradient` (proposed) | `#6d74b9` 0%, `#9ea4e2` 31–77%, `#7a82cf` 100% | — | Ommej values; per project in code |
| 🆕 | gradient-section-card | `--gradient-section-card` | white 0% → transparent 70–80% → white 100% | — | section fades |
| 🆕 | gradient-hero-card | `--gradient-hero-card` | white 0% → transparent 84% | — | hero-only fade |

## 5. Effects (Figma effect styles)

| | Figma style | Code token | Figma value |
|---|---|---|---|
| ✅ | shadow-card-hover | `--shadow-card-hover` | `0 12px 32px rgba(0,0,0,.12)` |
| 🆕 | shadow-card | `--shadow-card` | `0 3px 8px rgba(40,46,120,.18), 0 1px 2px rgba(40,46,120,.10)` |
| 🆕 | shadow-image | `--shadow-image` | `0 4px 13px rgba(0,0,0,.14)` (was "TBD" in the first inventory) |
| 🆕 | shadow-screenshot | `--shadow-screenshot` | `0 4px 4px -4px rgba(12,12,13,.05), 0 16px 32px -4px rgba(12,12,13,.10)` |
| 🆕 | shadow-screen | `--shadow-screen` | 4 layered drop shadows |
| 🆕 | shadow-device | `--shadow-device` | same as shadow-screen + a 5th layer at 0% opacity |
| 🆕 | shadow-mockup | `--shadow-mockup` | `37px 37px 70px rgba(0,0,0,.25), 9px 9px 23px rgba(0,0,0,.35)` |
| 🆕 | blur-glass | `--blur-glass` | background blur 50 → `backdrop-filter: blur(25px)` (Figma blur ≈ 2× CSS) |
| 🆕 | blur-soft | `--blur-soft` | layer blur 4.7 → `filter: blur(~2.4px)` |

`shadow-screen` and `shadow-device` are nearly the same; consider keeping one.

## 6. Typography

Figma has **no type variables**. It uses 29 text styles with fixed values. Code has separate size, weight and line-height tokens. Each text style will map to a combination of code tokens.

### Families

| | Figma | Code |
|---|---|---|
| ✅ | Poppins | `--font-display` |
| ✅ | Work Sans | `--font-body` |
| 🆕 | Inter (only in `label/nav-v3`) | none; Inter is only loaded for artwork today |

### Sizes used by the text styles

| Size | Code token | Styles |
|---|---|---|
| 47 | `--text-xl` ✅ | heading/display, display-bold, display-regular |
| 32 | 🆕 | heading/stat |
| 29 | `--text-lg` ✅ | heading/section-title, subtitle, callout |
| 24 | 🆕 (code has it only as a mobile override) | heading/card-title |
| 20 | 🆕 | body/body, body/body-semibold |
| 18 | `--text-md` ✅ | heading/eyebrow, step-title, body/subheading, body/body-sm, label/logo |
| 16 | 🆕 | heading/persona-name |
| 15 | 🆕 | label/nav-v3, caption/stat-label, caption/figure |
| 14 | `--text-sm` ✅ | label/link, tab, nav, tag |
| 12 | 🆕 | caption/status, persona, persona-strong |
| 11 | `--text-caption` ✅ | caption/caption, caption-regular |
| 10 | 🆕 | caption/caption-xs |

New sizes need code tokens. A possible naming: `--text-2xs` 10, `--text-xs` 12, `--text-base` 15, `--text-md-plus` 16, `--text-body` 20, `--text-lg-sm` 24, `--text-stat` 32. Decide the scale in Figma first, then mirror it.

### Weights and line heights

| | Figma | Code |
|---|---|---|
| ✅ | Regular 400, Medium 500, SemiBold 600 | `--weight-regular`, `-medium`, `-semibold` |
| 🆕 | Bold 700 (heading/stat, display-bold) | none; add `--weight-bold` |
| ⛔ | — | `--weight-light` 300 (no Figma style uses it) |
| ✅ | 150% | `--leading-normal` 1.5 |
| ✅ | 170% | `--leading-relaxed` 1.7 |
| ✅ | 70px | `--leading-display` |
| ✅ | 120% | `--leading-tight` 1.2 |
| 🆕 | 110%, 125%, 140%, 145%, 22.5px | none |
| 🆕 | letter-spacing −0.15px (label/nav-v3) | no tracking tokens in code |

### Text-style naming

- `label/nav-v3` has a version in its name. Rename it (for example `label/nav`) once the old Poppins `label/nav` is retired, so the name survives into code.
- `heading/eyebrow` is SemiBold 18 uppercase with no letter-spacing. `--tracking-eyebrow` from the first inventory isn't needed unless you add tracking.

## 7. Only in code: layout and motion

Figma has no variables for these. They stay code-only unless you want them documented in Figma.

| Token | Value |
|---|---|
| `--header-height` | 93px / 72px mobile |
| `--page-max-width` | 1200px |
| `--page-gutter` | 32px / 24px mobile |
| `--content-width` | 1062px |
| `--panel-width` | 1280px (matches the Figma nav/footer width) |
| `--feature-width` | 1288px |
| `--column-main` / `--column-aside` | 620 / 327px, unused |
| `--ease`, `--duration-fast`, `--duration-base` | ease, 0.18s, 0.25s |

## 8. Checks on the linked frame (Home/V3 – auto layout v2, `217:2913`)

604 layers.
- **Variables used most:** space-3, radius-md, radius-xl, space-4, radius-2xl, radius-sm, space-6, color-ink, color-bg.
- **Remote variables:** 4 variables from another library are bound (about 30 uses). They won't come through to code; swap them for local ones.
- **Old styles:** "Old Color Palette (don't use)/Black" is applied 11 times, "Blue ice" twice and "Indigo Midnight" once. Also used: "Black", "White", "Black (Muted)", "M3/sys/light/on-surface-variant" and the text style "Button L". These aren't part of the new system.
- **Unbound values:** most are inside scaled mockups (fractional sizes such as 2.38, 7.14, Inter/Quicksand at 3–9px). Those are artwork and can stay raw. The real UI has about 54 unbound white fills and 42 black fills that should be `color-bg` / `color-ink`.

---

## Done 2026-12-09

- `color-status-dot` has the code syntax `var(--color-status-dot)`.
- `black-gradient` is kept; in code it will replace the header button colour.
- `--color-linkedin` is removed from code. The footer's LinkedIn icon now uses `--color-ink`, as in the Figma Footer.

## To fix in Figma before implementing

1. Rename `label/nav-v3` once the old `label/nav` is gone.
2. Replace the old and remote styles and variables in `217:2913`.
3. Optional: add font-size variables, so text styles bind to tokens the way colours and spacing do.

## To change in code (later)

1. Update the 7 ⚠️ values: `--color-bg-subtle`, `--color-divider`, `--color-button-dark`, `--case-accent`, `--radius-sm`, `--radius-pill` and `--gradient-home-hero`.
2. Add the 🆕 colour, spacing, radius, gradient and shadow tokens with the names in the "Code syntax" column.
3. Add the new font sizes, `--weight-bold` and the extra line heights once the type scale is settled.
4. Then replace the hardcoded literals listed in the first inventory with the new tokens.
