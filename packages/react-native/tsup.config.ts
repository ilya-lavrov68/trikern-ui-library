import { defineConfig } from 'tsup'

// React Native components are pure JS/TS — no native code is compiled here.
// The package is consumed by a React Native app's bundler (Metro).
export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  sourcemap: true,
  clean: true,
  platform: 'neutral',
  external: ['react', 'react-native', '@trikern/tokens'],
})
