import { useCallback, useSyncExternalStore } from 'react';

// Guard against environments without matchMedia (jsdom in unit tests,
// or older runtimes). The hook just stays at `false` there — the only
// place we rely on it is `inert` on hidden responsive nav variants,
// which is harmless at `false` (the elements aren't rendered as
// visible-then-clicked in unit tests anyway).
const canMatchMedia = () =>
  typeof window !== 'undefined' && typeof window.matchMedia === 'function';

const getServerSnapshot = () => false;

/**
 * Hook to detect whether a CSS media query matches the current viewport.
 *
 * Returns `false` on the server (SSR) and during the initial client render
 * before hydration completes, then updates to the real value and follows
 * the matchMedia `change` event. Components that rely on this for
 * a11y semantics (e.g. setting `inert` on a hidden nav) get the correct
 * value on the second render, before user interaction.
 *
 * @example
 * const isDesktop = useMediaQuery('(min-width: 768px)');
 * <nav inert={isDesktop ? undefined : true} aria-label="Bottom navigation">…</nav>
 */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      if (!canMatchMedia()) return () => {};
      const mq = window.matchMedia(query);
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    },
    [query]
  );
  const getSnapshot = () => canMatchMedia() && window.matchMedia(query).matches;

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
