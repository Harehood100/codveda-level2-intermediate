import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Minify JS and strip console/debugger statements from the production
    // bundle.
    minify: 'esbuild',
    // Split third-party libraries into their own chunk, separate from
    // app code. Vendor code changes far less often than app code, so
    // this lets browsers cache it across deploys instead of
    // re-downloading React/Router/Axios every time app code changes.
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          http: ['axios'],
        },
      },
    },
  },
});
