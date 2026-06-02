import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base must match the GitHub Pages repo name so assets resolve when served
// from https://<user>.github.io/orbit-saas-dashboard/
export default defineConfig({
  plugins: [react()],
  base: '/orbit-saas-dashboard/',
});
