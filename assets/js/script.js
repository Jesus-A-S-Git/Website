(function () {
    var root = document.documentElement;

    // Theme toggle, remembered between visits. It needs JS, so it starts hidden.
    var toggle = document.getElementById('themeToggle');
    var darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
    function isDark() {
        var t = root.getAttribute('data-theme');
        return t ? t === 'dark' : darkQuery.matches;
    }
    function syncToggle() {
        if (toggle) toggle.setAttribute('aria-pressed', isDark() ? 'true' : 'false');
        // Match the browser UI colour to a picked theme; with no pick, the media-query metas apply
        if (root.hasAttribute('data-theme')) {
            document.querySelectorAll('meta[name="theme-color"]').forEach(function (m) {
                m.setAttribute('content', isDark() ? '#161514' : '#fbfaf8');
            });
        }
    }
    if (toggle) {
        toggle.hidden = false;
        syncToggle();
        toggle.addEventListener('click', function () {
            var next = isDark() ? 'light' : 'dark';
            root.setAttribute('data-theme', next);
            try { localStorage.setItem('theme', next); } catch (e) {}
            syncToggle();
        });
        // Follow OS changes while no theme has been picked
        if (darkQuery.addEventListener) darkQuery.addEventListener('change', syncToggle);
    }

    // Give "Save as PDF" (Ctrl+P) a clean default file name
    var prevTitle = document.title;
    window.addEventListener('beforeprint', function () {
        prevTitle = document.title;
        document.title = 'Jesus A. Saenz – Résumé';
    });
    window.addEventListener('afterprint', function () { document.title = prevTitle; });

    // Section nav: show the name in the bar once the header has scrolled away
    var nav = document.querySelector('.section-nav');
    var masthead = document.querySelector('.masthead');
    if (nav && masthead && 'IntersectionObserver' in window) {
        new IntersectionObserver(function (entries) {
            nav.classList.toggle('is-stuck', !entries[0].isIntersecting);
        }, { rootMargin: '28px 0px 0px 0px' }).observe(masthead);   // 28px = the nav's top margin
    }

    // Section nav: mark the section currently in view
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.section-nav li:not(.nav-home) a[href^="#"]'));
    var sections = navLinks.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
    if (navLinks.length && sections.every(Boolean)) {
        var navList = navLinks[0].closest('ul');
        var current = -1;
        var ticking = false;
        function update() {
            ticking = false;
            var line = window.innerHeight * 0.3;
            var idx = -1;
            sections.forEach(function (sec, i) {
                if (sec.getBoundingClientRect().top <= line) idx = i;
            });
            // At the very bottom, the last (short) section counts as current,
            // unless a link to an earlier section that is on screen was just followed
            if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
                idx = (pinned >= 0 && sections[pinned].getBoundingClientRect().top < window.innerHeight) ? pinned : sections.length - 1;
            }
            if (idx === current) return;
            current = idx;
            navLinks.forEach(function (a, i) {
                if (i === idx) a.setAttribute('aria-current', 'true');
                else a.removeAttribute('aria-current');
            });
            // Keep the active link visible in the scrollable row (mobile) without moving the page
            var link = navLinks[idx];
            if (link && navList.scrollWidth > navList.clientWidth) {
                var left = link.offsetLeft - navList.offsetLeft;
                if (left < navList.scrollLeft || left + link.offsetWidth > navList.scrollLeft + navList.clientWidth) {
                    navList.scrollLeft = left - 16;
                }
            }
        }
        function onScroll() {
            if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
        }
        // Remember which section a followed link (or the page's #hash) points at; forget it once the reader scrolls
        var pinned = -1;
        function pinHash() {
            var id = location.hash.slice(1);
            id = { leadership: 'volunteering' }[id] || id;
            pinned = sections.map(function (s) { return s.id; }).indexOf(id);
        }
        pinHash();
        window.addEventListener('hashchange', function () { pinHash(); onScroll(); });
        navLinks.forEach(function (a, i) {
            a.addEventListener('click', function () { pinned = i; onScroll(); });
        });
        ['wheel', 'touchstart', 'keydown'].forEach(function (type) {
            window.addEventListener(type, function () { pinned = -1; }, { passive: true });
        });
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        update();
    }

    // If a photo can't load, keep its box (the CSS weave shows instead) and hide
    // the now-meaningless credit; nothing moves, so there's no layout shift
    document.querySelectorAll('figure img').forEach(function (img) {
        function fail() {
            img.closest('figure').classList.add('is-fallback');
            img.alt = '';
        }
        if (img.complete && img.naturalWidth === 0) fail();
        else img.addEventListener('error', fail);
    });

    var year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();
})();
