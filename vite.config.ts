import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function getAllowedHosts(): string[] | true {
  const raw = [
    process.env.VITE_ALLOWED_HOSTS,
    process.env.__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS,
  ]
    .filter(Boolean)
    .join(',');

  if (raw.trim().toLowerCase() === 'true') return true;

  const hosts = raw
    .split(',')
    .map((h) => h.trim())
    .filter(Boolean);

  return hosts.length > 0 ? hosts : true;
}

const allowedHosts = getAllowedHosts();

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts,
  },
  preview: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom'],
          motion: ['framer-motion'],
          rive: ['@rive-app/canvas'],
          lenis: ['lenis'],
        },
      },
    },
  },
});
