import { Layout, MemoryRouter, Routes, Route } from 'saffra-ux-portfolio';

export const Shell = () => (
  <MemoryRouter>
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<div style={{ minHeight: 320, display: 'grid', placeItems: 'center', fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)' }}>Page content</div>} />
      </Route>
    </Routes>
  </MemoryRouter>
);
