(() => {
  'use strict';

  // LOADER
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      initReveals();
    }, 1600);
  });

  // PROGRESS BAR
  const progressBar = document.getElementById('progressBar');
  window.addEventListener('scroll', () => {
    const p = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    progressBar.style.width = p + '%';
  }, { passive: true });

  // CURSOR
  const cursor = document.getElementById('cursor');
  let mx = -100, my = -100, cx = -100, cy = -100;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
  (function animCursor() {
    if (cx === -100 && mx !== -100) {
      cx = mx; cy = my;
    } else {
      cx += (mx - cx) * .18;
      cy += (my - cy) * .18;
    }
    cursor.style.transform = `translate(${cx}px, ${cy}px)`;
    requestAnimationFrame(animCursor);
  })();
  document.querySelectorAll('[data-cursor]').forEach(el => {
    const t = el.dataset.cursor;
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-' + t));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-' + t));
  });
  // Magnetic effect
  document.querySelectorAll('.btn, .nav__cta, .footer__social-link').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .12}px, ${(e.clientY - r.top - r.height / 2) * .12}px)`;
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });

  // NAV
  const nav = document.getElementById('mainNav');
  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 60), { passive: true });
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('mobileMenu');
  toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
    menu.classList.toggle('open');
    document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    toggle.classList.remove('active'); menu.classList.remove('open'); document.body.style.overflow = '';
  }));

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (href === '#') return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
    });
  });

  // SCROLL REVEAL
  function initReveals() {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: .12, rootMargin: '0px 0px -50px 0px' });
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
  }

  // COUNTER ANIMATION
  function easeOut(t) { return t === 1 ? 1 : 1 - Math.pow(2, -10 * t); }
  function animateNum(el) {
    if (el.dataset.animated) return;
    el.dataset.animated = '1';
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    const dur = 2000, start = performance.now();
    (function tick(now) {
      const p = Math.min((now - start) / dur, 1);
      el.textContent = Math.round(easeOut(p) * target).toLocaleString() + suffix;
      if (p < 1) requestAnimationFrame(tick);
    })(start);
  }
  new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.querySelectorAll('[data-count]').forEach(animateNum);
    });
  }, { threshold: .4 }).observe(document.body);
  const counterObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) animateNum(e.target); });
  }, { threshold: .5 });
  document.querySelectorAll('[data-count]').forEach(el => counterObs.observe(el));

  // TILT ON PROJECT CARDS
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      card.style.transform = `perspective(1200px) rotateX(${(y - .5) * 3}deg) rotateY(${(x - .5) * -3}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });

  // BENTO CARD SPOTLIGHT
  document.querySelectorAll('.bento').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
      card.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
    });
  });

  // ESC KEY
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      toggle.classList.remove('active'); menu.classList.remove('open'); document.body.style.overflow = '';
    }
  });

  // REDUCED MOTION
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.reveal').forEach(el => { el.classList.add('visible'); el.style.transition = 'none'; });
  }
})();
