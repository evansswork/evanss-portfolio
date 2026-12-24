import { defineConfig } from 'vite';
import { site } from './scripts/vite-plugins.mjs';

// Dua halaman statis: index.html (portofolio) dan cv.html (CV siap cetak). Output: dist/
export default defineConfig({
  plugins: [site()],
  build: {
    target: 'es2022',
    modulePreload: { polyfill: false },
    rollupOptions: { input: ['index.html', 'cv.html'] },
  },
});
