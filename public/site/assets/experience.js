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
    // Viewport flight uses a separate transparent sprite, outside clipped hero layers.
    let flightStarted = false;
    let flightAnimation;
    let flyer;
    let flightLayer;
    let landingTimer = 0;
    const finishFlight = () => {
        clearTimeout(landingTimer);
        flightAnimation?.cancel();
        flightAnimation = undefined;
        flyer?.remove();
        flyer = undefined;
        flightLayer?.remove();
        flightLayer = undefined;
        if (dragon)
            root.dataset.flight = "done";
    };
    const startFlight = async () => {
        if (!dragon || flightStarted)
            return;
        flightStarted = true;
        if (reduced.matches || window.scrollY > 100 || document.hidden)
            return;
        const source = root.querySelector('.nx-dragon-flight-source');
        if (!source)
            return;
        const sprite = new Image();
        sprite.src = source.currentSrc || source.src;
        try {
            await Promise.race([sprite.decode(), new Promise((_, reject) => setTimeout(() => reject(new Error("Flight image timeout")), 1800))]);
        }
        catch {
            return;
        }
        if (controller.signal.aborted || reduced.matches || window.scrollY > 100 || document.hidden)
            return;
        const w = document.documentElement.clientWidth, h = window.innerHeight;
        const box = root.getBoundingClientRect();
        const size = Math.min(285, Math.max(155, w * .21));
        const targetX = w <= 750 ? w * .58 : w * .73;
        const targetY = box.top + Math.min(box.height * .43, h * .46);
        const targetScale = Math.min(2.55, Math.max(1.1, box.height * .75 / size));
        const points = [
            [w + size * .4, h * .28, -.2, .7],
            [w * .77, h * .16, -12, .85],
            [w * .37, h * .15, -8, .78],
            [w * .16, h * .35, -24, .84],
            [w * .22, h * .72, -8, .9],
            [w * .58, h * .81, 12, .95],
            [w * .85, h * .58, 18, 1],
            [w * .84, h * .25, 8, 1.08],
            [targetX, targetY, 0, targetScale]
        ];
        const frames = [];
        for (let segment = 0; segment < points.length - 1; segment++) {
            for (let step = 0; step < 10; step++) {
                const t = step / 10;
                const a = points[Math.max(0, segment - 1)], b = points[segment];
                const c = points[segment + 1], d = points[Math.min(points.length - 1, segment + 2)];
                const sample = (axis) => .5 * ((2 * b[axis]) + (-a[axis] + c[axis]) * t + (2 * a[axis] - 5 * b[axis] + 4 * c[axis] - d[axis]) * t * t + (-a[axis] + 3 * b[axis] - 3 * c[axis] + d[axis]) * t * t * t);
                const offset = (segment + t) / (points.length - 1);
                frames.push({
                    offset,
                    transform: "translate3d(" + sample(0) + "px," + sample(1) + "px,0) translate(-50%,-50%) rotate(" + sample(2) + "deg) scale(" + sample(3) + ")",
                    opacity: offset < .06 ? offset / .06 : offset > .91 ? (1 - offset) / .09 : 1
                });
            }
        }
        frames.push({ offset: 1, transform: "translate3d(" + targetX + "px," + targetY + "px,0) translate(-50%,-50%) scale(" + targetScale + ")", opacity: 0 });
        flyer = sprite;
        sprite.className = "nx-dragon-flyer";
        sprite.alt = "";
        sprite.setAttribute("aria-hidden", "true");
        sprite.style.width = size + "px";
        flightLayer = document.createElement("div");
        flightLayer.className = "nx-dragon-flight-layer";
        flightLayer.setAttribute("aria-hidden", "true");
        flightLayer.appendChild(sprite);
        document.body.appendChild(flightLayer);
        root.dataset.flight = "running";
        flightAnimation = sprite.animate(frames, { duration: 5200, easing: "linear", fill: "forwards" });
        landingTimer = window.setTimeout(() => { root.dataset.flight = "landing"; }, 4500);
        flightAnimation.onfinish = finishFlight;
    };
    window.addEventListener("scroll", finishFlight, { ...options, passive: true });
    window.addEventListener("resize", finishFlight, options);
    document.addEventListener("keydown", (event) => { if (event.key === "Escape")
        finishFlight(); }, options);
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
        if (active)
            startFlight();
        if (!active) {
            reset();
            finishFlight();
        }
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
    return () => { observer.disconnect(); controller.abort(); finishFlight(); reset(); delete root.dataset.motionActive; };
});