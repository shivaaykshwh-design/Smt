/* =============================================================
   Smt Pana Devi Intermediate College — interactions
   ============================================================= */
document.addEventListener('DOMContentLoaded', () => {

    /* ---------- Loader ---------- */
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        setTimeout(() => loader && loader.classList.add('hide'), 250);
    });
    // Fallback in case 'load' already fired
    setTimeout(() => loader && loader.classList.add('hide'), 1800);

    /* ---------- Sticky header shadow ---------- */
    const header = document.getElementById('siteHeader');
    const onScroll = () => {
        if (window.scrollY > 12) header.classList.add('scrolled');
        else header.classList.remove('scrolled');

        toggleBackToTop();
        updateActiveNav();
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    /* ---------- Mobile nav toggle ---------- */
    const navToggle = document.getElementById('navToggle');
    const mainNav = document.getElementById('mainNav');
    const navClose = document.getElementById('navClose');

    const closeMobileMenu = (goHome = false) => {
        mainNav.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        if (goHome) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    navToggle.addEventListener('click', () => {
        const isOpen = mainNav.classList.toggle('open');
        navToggle.classList.toggle('open', isOpen);
        navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    if (navClose) {
        navClose.addEventListener('click', () => closeMobileMenu(true));
    }

    mainNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => closeMobileMenu());
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closeMobileMenu();
        const key = event.key.toLowerCase();
        const blocked = event.key === 'F12'
            || (event.ctrlKey && event.shiftKey && ['i', 'j'].includes(key))
            || (event.ctrlKey && key === 'u');
        if (blocked) {
            event.preventDefault();
            event.stopPropagation();
        }
    });

    document.addEventListener('contextmenu', (event) => event.preventDefault());
    window.addEventListener('resize', () => {
        if (window.innerWidth > 980) closeMobileMenu();
    });

    /* ---------- Active nav link on scroll ---------- */
    const navLinks = Array.from(document.querySelectorAll('[data-nav]'));
    const sections = navLinks
        .map(link => document.querySelector(link.getAttribute('href')))
        .filter(Boolean);

    function updateActiveNav() {
        const scrollPos = window.scrollY + 140;
        let currentId = null;
        sections.forEach(section => {
            if (section.offsetTop <= scrollPos) currentId = section.id;
        });
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
        });
    }

    /* ---------- Ticker: duplicate content for seamless loop ---------- */
    const tickerTrack = document.getElementById('tickerTrack');
    if (tickerTrack) {
        tickerTrack.innerHTML += tickerTrack.innerHTML;
    }

    /* ---------- Scroll reveal ---------- */
    const revealEls = document.querySelectorAll('[data-reveal]');
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
        revealEls.forEach(el => io.observe(el));
    } else {
        revealEls.forEach(el => el.classList.add('in'));
    }

    /* ---------- Animated stat counters ---------- */
    const counters = document.querySelectorAll('[data-count]');
    const animateCount = (el) => {
        const target = parseInt(el.getAttribute('data-count'), 10) || 0;
        const duration = 900;
        const start = performance.now();
        const step = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.round(eased * target);
            if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    };
    if ('IntersectionObserver' in window && counters.length) {
        const countIo = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCount(entry.target);
                    countIo.unobserve(entry.target);
                }
            });
        }, { threshold: 0.6 });
        counters.forEach(el => countIo.observe(el));
    } else {
        counters.forEach(animateCount);
    }

    /* ---------- Back to top button ---------- */
    const toTop = document.getElementById('toTop');
    function toggleBackToTop() {
        if (!toTop) return;
        toTop.classList.toggle('show', window.scrollY > 500);
    }

    /* ---------- Footer year ---------- */
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* ---------- Admission enquiry form (client-side only) ---------- */
    const form = document.getElementById('admissionForm');
    const note = document.getElementById('formNote');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const phone = form.phone.value.trim();
            const phoneOk = /^[0-9]{10}$/.test(phone);

            if (!form.pname.value.trim() || !phoneOk || !form.cclass.value) {
                note.textContent = phoneOk
                    ? 'Please fill in the parent name and choose a class.'
                    : 'Please enter a valid 10-digit phone number.';
                note.classList.add('error');
                return;
            }

            note.classList.remove('error');
            note.textContent = `Thank you, ${form.pname.value.trim()}. Your enquiry for ${form.cclass.value} has been noted — our admissions desk will call ${phone} soon.`;
            form.reset();
        });
    }

    // Initial state on load
    onScroll();
});