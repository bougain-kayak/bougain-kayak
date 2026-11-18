import { useSyncExternalStore } from "react";

/**
 * Whether the first-load overlay has finished.
 *
 * Module state rather than context: it is set once per page load and read by
 * components that must not start their opening choreography while the boot
 * loader is still covering the screen.
 */
let complete = false;
const listeners = new Set<() => void>();

/** Called by `BootLoader` as it begins to clear. */
export function markBootComplete() {
  if (complete) return;
  complete = true;
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return complete;
}

/**
 * The server snapshot is `false` to match the client's first render: on a
 * hard load this module is fresh, so nothing has completed yet. Keeping the
 * two in step is what avoids a hydration mismatch.
 */
function getServerSnapshot() {
  return false;
}

export function useBootComplete(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
