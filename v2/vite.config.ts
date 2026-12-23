import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: '..',
    emptyOutDir: false,
    assetsDir: 'assets',
    rollupOptions: {
      output: {
        entryFileNames: 'assets/v2-[name]-[hash].js',
        chunkFileNames: 'assets/v2-[name]-[hash].js',
        assetFileNames: 'assets/v2-[name]-[hash].[ext]',
      },
    },
  },
});
