import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Served from the root of https://godvig.github.io, so base is '/'.
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    // The browsers Vite 5 built for. Vite 8's own default writes media queries as (width<=700px),
    // which iPhones before iOS 16.4 cannot read, so they would lose the phone layout.
    target: ['es2020', 'edge88', 'firefox78', 'chrome87', 'safari14'],
  },
});
