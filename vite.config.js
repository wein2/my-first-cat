import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ command, isPreview }) => ({
  plugins: [react()],
  base: command === 'build' || isPreview ? '/my-first-cat/' : '/',
  server: { cors: { origin: '*' } },
  preview: { cors: { origin: '*' } },
}));
