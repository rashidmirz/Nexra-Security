export function mountNavigation(header: HTMLElement) {
  const controller = new AbortController();
  const options = { signal: controller.signal };
  const groups = Array.from(header.querySelectorAll<HTMLDetailsElement>(".nx-group"));
  const mobile = header.querySelector<HTMLDetailsElement>(".nx-mobile");
  const desktop = window.matchMedia("(min-width: 1101px)");

  mobile?.addEventListener('toggle',()=>{
    mobile.querySelector('summary')?.setAttribute('aria-label',mobile.open?'Close navigation':'Open navigation');
  },options);

  function closeAll() {
    groups.forEach(group => { group.open = false; });
    if (mobile) mobile.open = false;
  }
  groups.forEach(group => {
    group.addEventListener("toggle", () => {
      if (group.open) groups.forEach(other => {
        if (other !== group) other.open = false;
      });
    }, options);
  });
  document.addEventListener("pointerdown", event => {
    if (!header.contains(event.target as Node)) closeAll();
  }, options);
  document.addEventListener("focusin", event => {
    if (!header.contains(event.target as Node)) closeAll();
  }, options);
  header.addEventListener("click", event => {
    if ((event.target as Element).closest("a")) closeAll();
  }, options);
  header.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    const open = (event.target as Element).closest<HTMLDetailsElement>(".nx-group[open]") ||
      groups.find(group => group.open) || (mobile?.open ? mobile : undefined);
    if (open) {
      event.preventDefault();
      open.open = false;
      open.querySelector<HTMLElement>("summary")?.focus();
    }
  }, options);
  desktop.addEventListener("change", closeAll, options);
  return () => controller.abort();
}
