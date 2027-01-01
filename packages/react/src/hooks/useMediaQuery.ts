import * as React from 'react'

/**
 * useMediaQuery — track a CSS media query's match state.
 * SSR-safe (defaults to false on the server) and reacts to changes.
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = React.useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia(query).matches
  })

  React.useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mql = window.matchMedia(query)
    const onChange = () => setMatches(mql.matches)
    onChange()
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [query])

  return matches
}

/**
 * useDebouncedValue — returns a debounced copy of `value` that only updates
 * after `delay` ms of no changes. Useful for search inputs.
 */
export function useDebouncedValue<T>(value: T, delay = 250): T {
  const [debounced, setDebounced] = React.useState<T>(value)

  React.useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(id)
  }, [value, delay])

  return debounced
}

/**
 * useControllable — manage a value that can be either controlled (prop) or
 * uncontrolled (internal state). Returns the resolved value and a setter.
 */
export function useControllable<T>(
  controlled: T | undefined,
  defaultValue: T,
): [T, (next: T | ((prev: T) => T)) => void] {
  const isControlled = controlled !== undefined
  const [internal, setInternal] = React.useState<T>(defaultValue)
  const value = isControlled ? (controlled as T) : internal

  const setValue = React.useCallback(
    (next: T | ((prev: T) => T)) => {
      if (!isControlled) {
        setInternal((prev) => (typeof next === 'function' ? (next as (p: T) => T)(prev) : next))
      }
    },
    [isControlled],
  )

  return [value, setValue]
}
