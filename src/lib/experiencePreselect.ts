const EVENT_NAME = "bougain-kayak:preselect-experience";

/** Called by a CTA before it scrolls to Contact, so that section can preselect the right offering. */
export function setPreselectedExperience(title: string) {
  window.dispatchEvent(new CustomEvent<string>(EVENT_NAME, { detail: title }));
}

/** Subscribes to preselection requests. Returns an unsubscribe function. */
export function onPreselectedExperience(callback: (title: string) => void) {
  const handler = (event: Event) => callback((event as CustomEvent<string>).detail);
  window.addEventListener(EVENT_NAME, handler);
  return () => window.removeEventListener(EVENT_NAME, handler);
}
