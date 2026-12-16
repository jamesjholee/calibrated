/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import dts from 'vite-plugin-dts';

export default defineConfig({
  plugins: [react(), dts({ tsconfigPath: './tsconfig.build.json', entryRoot: 'src' })],
  css: {
    modules: {
      // Stable, readable class names: ds-Button_root_x1y2z
      generateScopedName: 'ds-[name]_[local]_[hash:base64:5]',
    },
  },
  build: {
    target: 'es2022',
    cssCodeSplit: false,
    lib: {
      entry: 'src/index.ts',
      formats: ['es'],
      cssFileName: 'styles',
    },
    rollupOptions: {
      // Never bundle React, Base UI or helpers: the consumer's bundler dedupes them.
      external: [
        /^react($|\/)/,
        /^react-dom($|\/)/,
        /^@base-ui\/react($|\/)/,
        'clsx',
        'class-variance-authority',
      ],
      output: {
        // One file per module keeps tree-shaking exact and lets each client
        // component keep its own "use client" directive.
        preserveModules: true,
        preserveModulesRoot: 'src',
        entryFileNames: '[name].js',
      },
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./vitest.setup.ts'],
    css: { modules: { classNameStrategy: 'non-scoped' } },
  },
});
