let cancel = () => {};

/** Scrolls to a section, then re-aligns once if late-loading fonts or images moved it on the way. */
export const goTo = (id: string) => {
  const target = document.getElementById(id);
  if (!target) return;
  cancel();
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });

  // Wait until the target has held still for a moment; stop if the visitor takes over.
  let last = NaN;
  let still = 0;
  const timer = setInterval(() => {
    const top = target.getBoundingClientRect().top;
    still = Math.abs(top - last) < 1 ? still + 1 : 0;
    last = top;
    if (still < 4) return;
    cancel();
    target.scrollIntoView({ behavior: 'auto' });
  }, 100);
  const inputs = ['wheel', 'touchstart', 'keydown', 'pointerdown'];
  const stop = () => {
    clearInterval(timer);
    inputs.forEach((type) => removeEventListener(type, stop));
  };
  inputs.forEach((type) => addEventListener(type, stop, { passive: true }));
  cancel = stop;
};
