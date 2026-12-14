import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Relative asset paths so dist/ can be served from a sub-path (e.g. a GitHub
  // Pages project site) without reconfiguration. Note: opening dist/index.html
  // via file:// still fails, because browsers block ES modules from file://.
  base: './',
  plugins: [react()],
});
