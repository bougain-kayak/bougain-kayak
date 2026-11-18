const EVENT_NAME = "bougain-kayak:route-transition";

/**
 * Called by `AnchorLink` the moment a cross-route link is clicked, so the
 * route loader can cover the screen before the next page paints.
 *
 * The detail is the path being left, which is what the loader watches for a
 * change in to know the navigation has landed.
 */
export function startRouteTransition(fromPath: string) {
  window.dispatchEvent(new CustomEvent<string>(EVENT_NAME, { detail: fromPath }));
}

/** Subscribes to route transitions. Returns an unsubscribe function. */
export function onRouteTransition(callback: (fromPath: string) => void) {
  const handler = (event: Event) => callback((event as CustomEvent<string>).detail);
  window.addEventListener(EVENT_NAME, handler);
  return () => window.removeEventListener(EVENT_NAME, handler);
}
