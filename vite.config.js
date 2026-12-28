import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Use '/' for root domains (Vercel, Netlify, Hostinger, cPanel, local dev)
// Set VITE_BASE_PATH='/shreeshivshakti/' when building for GitHub Pages subpath hosting.
const base = process.env.VITE_BASE_PATH || '/';

export default defineConfig({
  base,
  plugins: [react()],
  server: {
    port: 5173,
    watch: {
      ignored: ['**/*.jpeg', '**/server/data/**', '**/server/uploads/**'],
    },
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
      '/uploads': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          motion: ['framer-motion'],
          icons: ['lucide-react'],
        },
      },
    },
  },
});
