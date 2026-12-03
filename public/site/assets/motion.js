document.querySelectorAll('[data-motion-demo]').forEach(function mountMotion(root) {
    const tabs = Array.from(root.querySelectorAll('[data-scene-tab]'));
    const scenes = Array.from(root.querySelectorAll('[data-scene]'));
    const play = root.querySelector('[data-motion-play]');
    const bar = root.querySelector('[data-motion-progress]');
    const status = root.querySelector('[data-motion-status]');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const controller = new AbortController();
    const options = { signal: controller.signal };
    const filmLink = root.querySelector('[data-motion-film]');
    const filmDialog = root.querySelector('[data-motion-film-dialog]');
    const film = filmDialog?.querySelector('video');
    let previousOverflow = '';
    const duration = 6000;
    let index = 0;
    let elapsed = 0;
    let lastTime = 0;
    let frame = 0;
    let visible = false;
    let userPaused = true;
    let completed = false;
    function show(next, announce = false) {
        index = next;
        root.dataset.activeScene = String(next);
        tabs.forEach((tab, i) => {
            tab.setAttribute('aria-selected', String(i === next));
            tab.tabIndex = i === next ? 0 : -1;
        });
        scenes.forEach((scene, i) => { scene.hidden = i !== next; });
        if (announce)
            status.textContent = tabs[next].textContent.trim();
    }
    function canPlay() {
        return visible && !document.hidden && !userPaused && !completed;
    }
    function update() {
        cancelAnimationFrame(frame);
        frame = 0;
        lastTime = 0;
        root.dataset.playing = String(canPlay());
        play.textContent = completed ? 'Replay walkthrough' : userPaused ? 'Play walkthrough' : 'Pause walkthrough';
        play.setAttribute('aria-label', play.textContent);
        if (canPlay())
            frame = requestAnimationFrame(tick);
    }
    function tick(time) {
        if (lastTime)
            elapsed += Math.min(time - lastTime, 100);
        lastTime = time;
        if (elapsed >= duration) {
            if (index === scenes.length - 1) {
                completed = true;
                bar.style.width = '100%';
                status.textContent = 'Walkthrough complete';
                update();
                return;
            }
            elapsed = 0;
            show(index + 1);
        }
        bar.style.width = ((index + elapsed / duration) / scenes.length * 100) + '%';
        frame = requestAnimationFrame(tick);
    }
    function choose(next) {
        elapsed = 0;
        userPaused = true;
        completed = false;
        show(next, true);
        bar.style.width = (next / scenes.length * 100) + '%';
        update();
    }
    tabs.forEach((tab, i) => {
        tab.addEventListener('click', () => choose(i), options);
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
        }, options);
    });
    play.addEventListener('click', () => {
        if (completed) {
            elapsed = 0;
            completed = false;
            show(0);
            bar.style.width = '0%';
            userPaused = false;
        }
        else
            userPaused = !userPaused;
        update();
    }, options);
    const observer = new IntersectionObserver(entries => {
        visible = entries[0].isIntersecting;
        update();
    }, { threshold: 0.25 });
    filmLink?.addEventListener('click', event => {
        if (!filmDialog || typeof filmDialog.showModal !== 'function')
            return;
        event.preventDefault();
        userPaused = true;
        update();
        previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        filmDialog.showModal();
        if (film) {
            film.preload = 'metadata';
            if (film.readyState === 0)
                film.load();
        }
        void film?.play().catch(() => { });
    }, options);
    filmDialog?.querySelector('[data-motion-film-close]')?.addEventListener('click', () => filmDialog.close(), options);
    filmDialog?.addEventListener('click', event => {
        if (event.target === filmDialog) {
            const bounds = filmDialog.getBoundingClientRect();
            if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)
                filmDialog.close();
        }
    }, options);
    filmDialog?.addEventListener('close', () => {
        film?.pause();
        document.body.style.overflow = previousOverflow;
        filmLink?.focus({ preventScroll: true });
    }, options);
    observer.observe(root);
    document.addEventListener('visibilitychange', update, options);
    reduced.addEventListener('change', () => {
        if (reduced.matches)
            userPaused = true;
        update();
    }, options);
    show(0);
    update();
    return () => {
        if (filmDialog?.open) {
            filmDialog.close();
            document.body.style.overflow = previousOverflow;
        }
        film?.pause();
        cancelAnimationFrame(frame);
        observer.disconnect();
        controller.abort();
    };
});