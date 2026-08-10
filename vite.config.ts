/// <reference types="vitest" />
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'prompt',
      includeAssets: ['favicon-32x32.png', 'favicon-16x16.png', 'apple-touch-icon.png', 'turtle_icon.png'],
      manifest: {
        name: 'タートルビデオ',
        short_name: 'TurtleVideo',
        description: 'ブラウザで動作する動画編集アプリ',
        theme_color: '#1e3a5f',
        background_color: '#0f172a',
        display: 'standalone',
        orientation: 'portrait',
        scope: '/',
        start_url: '/',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-cache',
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365, // 1年
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
        ],
      },
    }),
  ],
  // GitHub Pages用のベースパス設定
  base: '/',
  server: {
    port: 3000,
    open: true,
  },
  // `/*! ... */` の法的コメントをミニファイ後も残す（既定の esbuild は除去する）。
  // 著作権表示を配布物へ残すためだけの設定で、実行時の挙動には影響しない。
  esbuild: {
    legalComments: 'inline',
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
    rollupOptions: {
      output: {
        // 著作権表示はミニファイでコメントが除去されても残るよう banner で出力へ焼き込む。
        // GPL-3.0 の頒布時告知を満たす目的。表示のみで実行時の挙動には影響しない。
        banner: '/*! Turtle Video | Copyright (C) 2026 safubuki (Turtle Village) | GPL-3.0-or-later | https://github.com/safubuki/turtle-video */',
      },
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    // jsdom の重いテスト群を並列実行した際だけ既定 5 秒を超える誤失敗を防ぐ。
    // 単体実行では 1 秒未満で完了するため、処理の遅延を隠す目的ではない。
    testTimeout: 15_000,
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/test/**', 'src/vite-env.d.ts'],
    },
  },
});
