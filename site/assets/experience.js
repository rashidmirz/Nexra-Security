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
});document.querySelectorAll("[data-cyber-motion]").forEach(function mountCyberMotion(root) {
    const stage = root.querySelector('[data-cyber-stage]');
    const surface = root.closest('.nx-dragon-hero') || root;
    const dragon = root.classList.contains('nx-dragon-art');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const pointer = matchMedia('(hover: hover) and (pointer: fine)');
    const controller = new AbortController();
    const options = { signal: controller.signal };
    let visible = false, frame = 0;
    const reset = () => {
        cancelAnimationFrame(frame);
        frame = 0;
        stage.style.setProperty('--cyber-rx', '0deg');
        stage.style.setProperty('--cyber-ry', '0deg');
        stage.style.setProperty('--cyber-tx', '0px');
        stage.style.setProperty('--cyber-ty', '0px');
    };
    const sync = () => {
        const active = visible && !document.hidden && !reduced.matches;
        root.dataset.motionActive = String(active);
        if (active && !root.dataset.entered)
            root.dataset.entered = "true";
        if (!active)
            reset();
    };
    surface.addEventListener('pointermove', (event) => {
        if (root.dataset.motionActive !== 'true' || !pointer.matches || frame)
            return;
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
});