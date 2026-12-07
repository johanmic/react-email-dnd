import { defineConfig } from 'vitest/config';
import { resolve } from 'path';

export default defineConfig({
  test: {
    environment: 'jsdom',
    setupFiles: './tests/setup.ts',
    globals: true,
    coverage: {
      reporter: ['text', 'lcov', 'html'],
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/index.ts'],
    },
  },
  resolve: {
    alias: {
      '@react-email-dnd/shared': resolve(import.meta.dirname, '../shared/src'),
    },
  },
});
