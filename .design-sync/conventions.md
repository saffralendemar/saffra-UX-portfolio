# Portfolio Designsystem V2

Designsystem built as the V2 portfolio was deployed, at the time when the Ommej/A shorter way in was added.

## How to build with it

Components are on `window.Portfolio`. Styles come from `components/bundle.css` (tokens, global styles, fonts from Google Fonts: Poppins and Work Sans).

## Setup
- No theme provider is needed.
- `Button` with `to`, `Layout` and `CaseStudyPage` need a router: wrap them in `Portfolio.MemoryRouter`. Never nest two routers.
- `Layout` takes no props. Use it as a parent route so the page renders inside header and footer:

```jsx
const { Layout, CaseStudyPage, MemoryRouter, Routes, Route } = window.Portfolio;

<MemoryRouter initialEntries={['/projects/ommej']}>
  <Routes>
    <Route element={<Layout />}>
      <Route path="projects/:slug" element={<CaseStudyPage />} />
    </Route>
  </Routes>
</MemoryRouter>
```

Only the Ommej case has its images in this bundle.

## Styling your own layout
Use CSS variables, not class names (component class names are generated).

- Colour: `--color-bg`, `--color-bg-page`, `--color-ink`, `--color-ink-muted`, `--color-brand`, `--color-link`, `--color-button-dark`, `--color-divider`
- Type: `--font-display` (headings, labels), `--font-body`; sizes `--text-sm` 14, `--text-base` 16, `--text-body` 20, `--text-card` 24, `--text-xl` 47
- Spacing: `--space-1` 4px to `--space-12` 120px (`--space-4` 16, `--space-6` 32)
- Radius: `--radius-sm` 8, `--radius-md` 12, `--radius-xl` 20, `--radius-2xl` 24, `--radius-pill`
- Elevation and motion: `--shadow-card`, `--shadow-card-hover`, `--duration-fast`, `--ease`

## Components
- `Button`: `variant` `solid` (default) | `secondary` | `link` | `soft` (on coloured backgrounds), `size` `md` | `sm`, `icon`, `color`.
- Icons (`ArrowDownIcon`, `ExternalLinkIcon`, `ChevronLeftIcon`, ...): `size`, `title`; colour follows `currentColor`. `Chevron` is sized by CSS.

```jsx
const { Button, ExternalLinkIcon } = window.Portfolio;
<div style={{ display: 'flex', gap: 'var(--space-4)', padding: 'var(--space-6)', background: 'var(--color-bg-page)' }}>
  <Button type="button" icon={<ExternalLinkIcon size={16} />}>Open prototype</Button>
</div>
```

Read `components/<Name>/README.md` and `components/index.d.ts` before using a component.
