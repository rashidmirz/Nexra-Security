export const chapters = ["Approve", "Release", "Retest", "Review"] as const;

export function mountFilm(root: HTMLElement) {
  const video = root.querySelector("video")!;
  const controls = Array.from(root.querySelectorAll<HTMLButtonElement>("button[data-time]"));
  const motion = document.querySelector<HTMLInputElement>("#pause-motion");
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  const syncChapter = () => {
    const current = Math.min(controls.length - 1, Math.floor(video.currentTime / 6));
    controls.forEach((button, index) => button.setAttribute("aria-pressed", String(index === current)));
  };
  controls.forEach(button => button.addEventListener("click", () => {
    video.currentTime = Number(button.dataset.time);
    syncChapter();
  }, options));
  const pauseIfRequested = () => {
    if (motion?.checked || preference.matches) video.pause();
  };
  motion?.addEventListener("change", pauseIfRequested, options);
  preference.addEventListener("change", pauseIfRequested, options);
  video.addEventListener("timeupdate", syncChapter, options);
  video.addEventListener("seeked", syncChapter, options);
  const observer = new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting) { video.pause(); return; }

  }, {threshold: 0.35});
  observer.observe(video);
  syncChapter();
  return () => { observer.disconnect(); listeners.abort(); video.pause(); };
}
