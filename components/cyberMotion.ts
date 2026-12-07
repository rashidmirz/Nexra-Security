export function mountCyberMotion(root: HTMLElement) {
  const stage = root.querySelector<HTMLElement>('[data-cyber-stage]')!;
  const button = root.querySelector<HTMLButtonElement>('[data-cyber-pause]')!;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = matchMedia('(hover: hover) and (pointer: fine)');
  const controller = new AbortController();
  const options = { signal: controller.signal };
  let paused = false, visible = false, frame = 0;
  const reset = () => {
    cancelAnimationFrame(frame); frame = 0;
    stage.style.setProperty('--cyber-rx', '0deg');
    stage.style.setProperty('--cyber-ry', '0deg');
  };
  const sync = () => {
    const active = visible && !document.hidden && !reduced.matches && !paused;
    root.dataset.motionActive = String(active);
    button.hidden = reduced.matches;
    button.setAttribute('aria-pressed', String(paused));
    button.setAttribute('aria-label', paused ? 'Resume artwork animation' : 'Pause artwork animation');
    button.querySelector('[data-motion-label]')!.textContent = paused ? 'Play motion' : 'Pause motion';
    if (!active) reset();
  };
  button.addEventListener('click', () => { paused = !paused; sync(); }, options);
  root.addEventListener('pointermove', (event) => {
    if (root.dataset.motionActive !== 'true' || !pointer.matches || frame) return;
    const rect = root.getBoundingClientRect();
    const x = Math.max(-.5, Math.min(.5, (event.clientX - rect.left) / rect.width - .5));
    const y = Math.max(-.5, Math.min(.5, (event.clientY - rect.top) / rect.height - .5));
    frame = requestAnimationFrame(() => {
      stage.style.setProperty('--cyber-rx', `${-y * 4}deg`);
      stage.style.setProperty('--cyber-ry', `${x * 5}deg`);
      frame = 0;
    });
  }, options);
  root.addEventListener('pointerleave', reset, options);
  document.addEventListener('visibilitychange', sync, options);
  reduced.addEventListener('change', sync, options);
  pointer.addEventListener('change', reset, options);
  const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }, { threshold: .12 });
  observer.observe(root);
  sync();
  return () => { observer.disconnect(); controller.abort(); reset(); delete root.dataset.motionActive; };
}
