import '@testing-library/jest-dom/vitest'

// jsdom does not implement matchMedia — polyfill for reduced-motion checks.
if (!window.matchMedia) {
  window.matchMedia = (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  })
}

// jsdom does not implement ResizeObserver / IntersectionObserver — both are
// used by Radix primitives (popover, select, combobox, datepicker, dialog).
// Polyfill them so those components can be exercised in tests.
class RO {
  observe() {}
  unobserve() {}
  disconnect() {}
}
if (!(globalThis as any).ResizeObserver) {
  ;(globalThis as any).ResizeObserver = RO
}
class IO {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return []
  }
}
if (!(globalThis as any).IntersectionObserver) {
  ;(globalThis as any).IntersectionObserver = IO
}
// Radix also reads element geometry; give jsdom elements a non-zero box.
if (!Element.prototype.getBoundingClientRect) {
  Element.prototype.getBoundingClientRect = () => ({
    x: 0, y: 0, top: 0, left: 0, bottom: 0, right: 0, width: 0, height: 0, toJSON: () => ({}),
  })
} else {
  const orig = Element.prototype.getBoundingClientRect
  Element.prototype.getBoundingClientRect = function () {
    const r = orig.call(this)
    if (r.width === 0 && r.height === 0) {
      return { x: 0, y: 0, top: 0, left: 0, bottom: 1, right: 1, width: 1, height: 1, toJSON: () => ({}) }
    }
    return r
  }
}
