#!/usr/bin/env node
/**
 * Trikern UI — primitive colour scale generator.
 *
 * Derives perceptually-uniform tints/shades from the brand anchors using
 * OKLab interpolation. Run: `node scripts/generate-tokens.mjs`
 * Output: packages/ui/src/tokens/color.primitives.ts
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')

/* ------------------------------------------------------------------ */
/* OKLab helpers                                                       */
/* ------------------------------------------------------------------ */

const srgbToLinear = (c) => {
  c /= 255
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
}

const linearToSrgb = (c) => {
  const v = c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055
  return Math.round(Math.min(1, Math.max(0, v)) * 255)
}

function hexToRgb(hex) {
  const h = hex.replace('#', '')
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
  ]
}

function rgbToHex([r, g, b]) {
  return '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase()
}

function rgbToOklab([r, g, b]) {
  const R = srgbToLinear(r)
  const G = srgbToLinear(g)
  const B = srgbToLinear(b)
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B)
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B)
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B)
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ]
}

function oklabToRgb([L, a, b]) {
  const l = Math.pow(L + 0.3963377774 * a + 0.2158037573 * b, 3)
  const m = Math.pow(L - 0.1055613458 * a - 0.0638541728 * b, 3)
  const s = Math.pow(L - 0.0894841775 * a - 1.291485548 * b, 3)
  return [
    linearToSrgb(+4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    linearToSrgb(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    linearToSrgb(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
  ]
}

/** t = 0 -> a, t = 1 -> b (OKLab) */
function mix(a, b, t) {
  const A = rgbToOklab(hexToRgb(a))
  const B = rgbToOklab(hexToRgb(b))
  const M = A.map((v, i) => v + (B[i] - v) * t)
  return rgbToHex(oklabToRgb(M))
}

/* ------------------------------------------------------------------ */
/* Brand anchors                                                       */
/* ------------------------------------------------------------------ */

const WHITE = '#FFFFFF'
const INK = '#1D1B20'
const BLUE = '#1A58FB'
const SUCCESS = '#12A66B'
const WARNING = '#E0A11B'
const DANGER = '#E5484D'
const INFO = '#3D7BFF'
const VIOLET = '#7C5CFF'

/** Build a 12-step scale (50..950) around an anchor. */
function scale(anchor, name) {
  const tintStops = { 50: 0.07, 100: 0.16, 200: 0.3, 300: 0.48, 400: 0.68 }
  const shadeStops = { 600: 0.26, 700: 0.42, 800: 0.6, 900: 0.78, 950: 0.9 }
  const out = { 0: WHITE }
  for (const [k, t] of Object.entries(tintStops)) out[k] = mix(WHITE, anchor, t)
  out[500] = anchor
  for (const [k, t] of Object.entries(shadeStops)) out[k] = mix(anchor, INK, t)
  return out
}

const blue = scale(BLUE, 'blue')
const success = scale(SUCCESS, 'success')
const warning = scale(WARNING, 'warning')
const danger = scale(DANGER, 'danger')
const info = scale(INFO, 'info')
const violet = scale(VIOLET, 'violet')

/** Neutral ramp: white -> brand ink. */
const neutral = { 0: WHITE }
for (const [k, t] of Object.entries({ 50: 0.045, 100: 0.1, 200: 0.18, 300: 0.3, 400: 0.44, 500: 0.58, 600: 0.7, 700: 0.8, 800: 0.88, 900: 0.94, 950: 1 })) {
  neutral[k] = mix(WHITE, INK, t)
}

/* ------------------------------------------------------------------ */
/* Emit                                                                */
/* ------------------------------------------------------------------ */

const block = (name, obj) =>
  `export const ${name} = {\n` +
  Object.entries(obj)
    .map(([k, v]) => `  ${/^\d+$/.test(k) ? `'${k}'` : k}: '${v}',`)
    .join('\n') +
  `\n} as const\n\nexport type ${name[0].toUpperCase() + name.slice(1)}Step = keyof typeof ${name}\n`

const banner = `/* eslint-disable */\n/* GENERATED FILE — do not edit by hand. Run: node scripts/generate-tokens.mjs */\n\n`

const content =
  banner +
  `/** Brand anchors extracted from the Trikern logotype. */\n` +
  `export const brand = {\n  blue: '${BLUE}',\n  ink: '${INK}',\n  white: '${WHITE}',\n} as const\n\n` +
  block('blueScale', blue) +
  block('neutralScale', neutral) +
  block('successScale', success) +
  block('warningScale', warning) +
  block('dangerScale', danger) +
  block('infoScale', info) +
  block('violetScale', violet)

const out = resolve(root, 'packages/ui/src/tokens/color.primitives.ts')
mkdirSync(dirname(out), { recursive: true })
writeFileSync(out, content)
console.log('wrote', out)
