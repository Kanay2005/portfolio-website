let arrived: (() => void) | undefined;

/** Called once the new page is on screen, so its half of the transition can start. */
export function pageArrived() {
  arrived?.();
  arrived = undefined;
}

/**
 * Runs a client-side navigation inside a view transition, which is what flies
 * the folder names into the tab bar. Without support, or with reduced motion,
 * it just navigates.
 */
export function withPageTransition(navigate: () => void) {
  if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    navigate();
    return;
  }
  const transition = document.startViewTransition(
    () =>
      new Promise<void>((resolve) => {
        arrived = resolve;
        navigate();
        // Don't hold the old page on screen if the new one is slow.
        setTimeout(resolve, 1200);
      }),
  );
  // Skipped transitions (a second click, a hidden tab) reject; the page still changes.
  transition.ready.catch(() => {});
  transition.finished.catch(() => {});
}
