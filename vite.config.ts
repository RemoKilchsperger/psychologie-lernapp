import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// Installierbare App (PWA): Nach dem ersten Öffnen ist alles im Gerät gespeichert,
// danach läuft die App auch ohne Internet und ohne lokalen Server.
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['apple-touch-icon.png'],
      manifest: {
        name: 'Psychologie Lernapp',
        short_name: 'Psycho-Lernen',
        description: 'Theorie, Karteikarten, Quiz und Prüfungssimulation fürs Psychologie-Studium',
        lang: 'de',
        start_url: './',
        scope: './',
        display: 'standalone',
        background_color: '#f7f7fb',
        theme_color: '#4f46e5',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Alle Inhalte inkl. Abbildungen offline verfügbar machen
        globPatterns: ['**/*.{js,css,html,png,jpg,jpeg,svg,webp,gif,woff2}'],
        maximumFileSizeToCacheInBytes: 15 * 1024 * 1024,
        cleanupOutdatedCaches: true,
      },
    }),
  ],
  base: './',
});
