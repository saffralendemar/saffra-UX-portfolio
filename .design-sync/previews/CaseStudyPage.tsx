import { Layout, CaseStudyPage, MemoryRouter, Routes, Route } from 'saffra-ux-portfolio';

// The full page is very tall; the card shows it in a fixed-height scroll area.
// Lazy images below the fold would never load there, which stalls screenshots, so load them eagerly.
const eager = (node: HTMLElement | null) => {
  if (!node) return;
  const load = () => node.querySelectorAll('img[loading="lazy"]').forEach((img) => img.setAttribute('loading', 'eager'));
  load();
  new MutationObserver(load).observe(node, { childList: true, subtree: true });
};

export const Ommej = () => (
  <div ref={eager} style={{ height: 860, overflow: 'auto' }}>
    <MemoryRouter initialEntries={['/projects/ommej']}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="projects/:slug" element={<CaseStudyPage />} />
        </Route>
      </Routes>
    </MemoryRouter>
  </div>
);
