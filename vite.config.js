import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

const here = (f) => fileURLToPath(new URL(f, import.meta.url));

export default defineConfig({
  plugins: [react()],
  base: './', // so the built deck in dist/ also opens from a plain folder
  build: {
    // two pages: the presentation (index.html) and the backup slides (backup.html)
    rollupOptions: { input: { main: here('./index.html'), backup: here('./backup.html') } },
  },
});
