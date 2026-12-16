import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { port: 5173, host: true, open: true },
  preview: {
    port: 12000,
    host: true,
    allowedHosts: ['.all-hands.dev', 'localhost'],
  },
});
