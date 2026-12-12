// Builds the design system entry with the repo's own Vite setup (CSS Modules, Tailwind).
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const root = resolve(import.meta.dirname, '../..');
const out = resolve(root, '.design-sync/dist');
const FONTS = "@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&family=Work+Sans:wght@400;500;600&family=Quicksand:wght@400;500;600;700&display=swap');\n";

// The design system has no web server, so the Ommej case images travel inside the bundle.
const inlineCaseImages = {
  name: 'ds-inline-case-images',
  enforce: 'pre',
  resolveId: (id) => (id === 'virtual:ds-images' ? '\0ds-images' : null),
  async load(id) {
    if (id !== '\0ds-images') return null;
    const { readdirSync } = await import('node:fs');
    const files = [
      ...readdirSync(resolve(root, 'public/images/ommej')).filter((f) => f.endsWith('.webp')).map((f) => `/images/ommej/${f}`),
      '/images/home/portrait.webp', // contact section at the foot of the case page
    ];
    const map = Object.fromEntries(files.map((path) => [
      path, `data:image/webp;base64,${readFileSync(resolve(root, `public${path}`)).toString('base64')}`,
    ]));
    return `const map = ${JSON.stringify(map)};\nexport const dsImg = (path) => map[path] ?? path;\n`;
  },
  transform(code, id) {
    if (!id.startsWith(resolve(root, 'src')) || !/\.jsx?$/.test(id) || !/\/images\/(ommej\/|home\/portrait)/.test(code)) return null;
    const next = code
      .replace(/(\s[\w-]+)=(["'])(\/images\/(?:ommej\/|home\/portrait)[^"']*)\2/g, '$1={dsImg("$3")}')
      .replace(/(?<!dsImg\()(["'`])(\/images\/(?:ommej\/|home\/portrait)[^"'`]*)\1/g, 'dsImg($1$2$1)');
    return { code: `import { dsImg } from 'virtual:ds-images';\n${next}`, map: null };
  },
};

const fontsFirst = {
  name: 'ds-fonts-first',
  closeBundle() {
    const file = resolve(out, 'style.css');
    writeFileSync(file, FONTS + readFileSync(file, 'utf8'));
  },
};

export default defineConfig({
  root,
  publicDir: false,
  plugins: [inlineCaseImages, react(), tailwindcss(), fontsFirst],
  define: { 'process.env.NODE_ENV': '"production"' },
  build: {
    outDir: out,
    emptyOutDir: true,
    minify: false,
    cssCodeSplit: false,
    lib: {
      entry: resolve(root, '.design-sync/lib-build/entry.jsx'),
      formats: ['es'],
      fileName: () => 'index.es.js',
      cssFileName: 'style',
    },
    rollupOptions: {
      external: [/^react(\/.*)?$/, /^react-dom(\/.*)?$/],
      output: { codeSplitting: false },
    },
  },
});
