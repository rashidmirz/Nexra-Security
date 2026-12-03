document.querySelectorAll("[data-hero-media]").forEach(function mountHeroMedia(root) {
    const video = root.querySelector('video');
    const button = root.querySelector('[data-hero-toggle]');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const controller = new AbortController();
    const options = { signal: controller.signal };
    let started = false;
    const sync = () => {
        const playing = !video.paused && !video.ended;
        button.querySelector('span').textContent = playing ? 'Pause' : video.ended ? 'Replay' : 'Play';
        button.setAttribute('aria-label', (playing ? 'Pause' : 'Play') + ' infrastructure animation');
        button.querySelector('path').setAttribute('d', playing ? 'M7 5h4v14H7Zm7 0h4v14h-4Z' : 'm9 5 11 7-11 7Z');
    };
    button.addEventListener('click', () => {
        if (video.paused) {
            if (video.ended)
                video.currentTime = 0;
            void video.play().catch(sync);
        }
        else
            video.pause();
    }, options);
    ['play', 'pause', 'ended'].forEach(name => video.addEventListener(name, sync, options));
    const observer = new IntersectionObserver(entries => {
        if (!entries[0].isIntersecting) {
            video.pause();
            return;
        }
        if (!started && !reduced.matches) {
            started = true;
            void video.play().catch(sync);
        }
    }, { threshold: .3 });
    observer.observe(root);
    reduced.addEventListener('change', () => { if (reduced.matches)
        video.pause(); }, options);
    sync();
    return () => { observer.disconnect(); controller.abort(); video.pause(); };
});document.querySelectorAll("[data-product-explorer]").forEach(function mountProductExplorer(root) {
    const controller = new AbortController();
    const tabs = Array.from(root.querySelectorAll('[role="tab"]'));
    const panels = Array.from(root.querySelectorAll('[role="tabpanel"]'));
    const choose = (index) => {
        tabs.forEach((tab, i) => { tab.setAttribute('aria-selected', String(i === index)); tab.tabIndex = i === index ? 0 : -1; panels[i].hidden = i !== index; });
    };
    tabs.forEach((tab, i) => {
        tab.addEventListener('click', () => choose(i), { signal: controller.signal });
        tab.addEventListener('keydown', event => {
            let next = i;
            if (event.key === 'ArrowRight')
                next = (i + 1) % tabs.length;
            else if (event.key === 'ArrowLeft')
                next = (i + tabs.length - 1) % tabs.length;
            else if (event.key === 'Home')
                next = 0;
            else if (event.key === 'End')
                next = tabs.length - 1;
            else
                return;
            event.preventDefault();
            choose(next);
            tabs[next].focus();
        }, { signal: controller.signal });
    });
    return () => controller.abort();
});