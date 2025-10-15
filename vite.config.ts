/// <reference types="vitest" />
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react-swc';
import path from 'path';
import { defineConfig } from 'vite';
import { coverageConfigDefaults } from 'vitest/config';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  test: {
    globals: true,
    environment: 'happy-dom', // or 'jsdom'
    setupFiles: ['./vitest-setup.ts'],
    coverage: {
      include: ['src'],
      exclude: [
        'src/components/atoms',
        'src/components/ui',
        'src/App.tsx',
        'src/main.tsx',
        'src/mocks',
        'src/types',
        ...coverageConfigDefaults.exclude,
      ],
      // ウォッチモードで前回実行したカバレッジの結果を削除しない
      // cleanOnRerun: false,
    },
  },
});
