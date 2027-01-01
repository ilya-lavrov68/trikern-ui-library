import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  clean: true,
  sourcemap: true,
  treeshake: true,
  splitting: false,
  external: ['react', 'react-dom', 'react/jsx-runtime', /^@radix-ui\//],
  esbuildOptions(options) {
    options.target = 'es2020'
    options.legalComments = 'none'
  },
})
