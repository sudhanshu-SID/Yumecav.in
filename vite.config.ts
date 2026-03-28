import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/', // Use absolute root for Vercel/Standard deployments
  server: {
    port: 3000,
    host: true, // Listen on all local IPs to allow testing from the network
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
});
