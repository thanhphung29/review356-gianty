'use client';

import { useSyncExternalStore } from 'react';

const noopSubscribe = () => () => {};

/** false during SSR and hydration, true afterwards (no setState-in-effect needed). */
export function useHydrated() {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}

/**
 * A browser-only value that never changes during the page's life (user agent, a random
 * A/B bucket...). Returns `serverValue` during SSR/hydration. `read` must return a stable value.
 */
export function useClientValue<T>(read: () => T, serverValue: T) {
  return useSyncExternalStore(noopSubscribe, read, () => serverValue);
}
