export function mountCyberMotion(root: HTMLElement) {
  const stage = root.querySelector<HTMLElement>('[data-cyber-stage]')!;
  const surface = root.closest<HTMLElement>('.nx-dragon-hero') || root;
  const dragon = root.classList.contains('nx-dragon-art');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = matchMedia('(hover: hover) and (pointer: fine)');
  const controller = new AbortController();
  const options = { signal: controller.signal };
  let visible = false, frame = 0;
  const reset = () => {
    cancelAnimationFrame(frame); frame = 0;
    stage.style.setProperty('--cyber-rx', '0deg');
    stage.style.setProperty('--cyber-ry', '0deg');
    stage.style.setProperty('--cyber-tx', '0px');
    stage.style.setProperty('--cyber-ty', '0px');
  };
  const sync = () => {
    const active = visible && !document.hidden && !reduced.matches;
    root.dataset.motionActive = String(active);
    if (active && !root.dataset.entered) root.dataset.entered = "true";
    if (!active) reset();
  };
  surface.addEventListener('pointermove', (event) => {
    if (root.dataset.motionActive !== 'true' || !pointer.matches || frame) return;
    const rect = surface.getBoundingClientRect();
    const x = Math.max(-.5, Math.min(.5, (event.clientX - rect.left) / rect.width - .5));
    const y = Math.max(-.5, Math.min(.5, (event.clientY - rect.top) / rect.height - .5));
    frame = requestAnimationFrame(() => {
      stage.style.setProperty('--cyber-rx', `${-y * (dragon ? 2.6 : 6)}deg`);
      stage.style.setProperty('--cyber-ry', `${x * (dragon ? 3.2 : 7)}deg`);
      stage.style.setProperty('--cyber-tx', String(-x * 16) + 'px');
      stage.style.setProperty('--cyber-ty', String(-y * 12) + 'px');
      frame = 0;
    });
  }, options);
  surface.addEventListener('pointerleave', reset, options);
  document.addEventListener('visibilitychange', sync, options);
  reduced.addEventListener('change', sync, options);
  pointer.addEventListener('change', reset, options);
  const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }, { threshold: .12 });
  observer.observe(root);
  sync();
  return () => { observer.disconnect(); controller.abort(); reset(); delete root.dataset.motionActive; };
}
