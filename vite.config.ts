import vue from '@vitejs/plugin-vue';
import laravel from 'laravel-vite-plugin';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
    optimizeDeps: {
        include: ['pannellum', 'pannellum/build/pannellum.css'],
    },
    plugins: [
        laravel({
            input: ['resources/js/app.ts'],
            ssr: 'resources/js/ssr.ts',
            refresh: true,
        }),
        tailwindcss(),
        vue({
            template: {
                transformAssetUrls: {
                    base: null,
                    includeAbsolute: false,
                },
            },
        }),
    ],
    server: {
    host: '0.0.0.0',
    port: Number(process.env.VITE_PORT || 5173),
    strictPort: true,
    origin: `http://127.0.0.1:${process.env.VITE_PORT || 5173}`,
    cors: {
      origin: /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/,
    },
    hmr: {
      host: '127.0.0.1',
    },
    watch: {
      usePolling: true,
      interval: 1000,
      ignored: ['**/vendor/**', '**/storage/**', '**/public/build/**'],
    }
  }
});
