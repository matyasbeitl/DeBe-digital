/* ==============================
   DeBe Digital – script.js
   ============================== */

document.addEventListener('DOMContentLoaded', () => {

  // ── Scroll progress bar ─────────────────────────────────────────────
  const progressBar = document.getElementById('progress-bar');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = progress + '%';
  }, { passive: true });


  // ── Navbar scroll class ─────────────────────────────────────────────
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    }
  }, { passive: true });


  // ── Mobile menu ─────────────────────────────────────────────────────
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileNav.classList.toggle('open');
    });

    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileNav.classList.remove('open');
      });
    });
  }


  // ── Typed text animation ─────────────────────────────────────────────
  const typedEl = document.getElementById('typedEl');

  if (typedEl) {
    const phrases = [
      'vydělávají',
      'zaujmou',
      'přitahují',
      'lákají',
      'rostou',
    ];

    // Add blinking cursor
    const cursor = document.createElement('span');
    cursor.className = 'typed-cursor';
    typedEl.after(cursor);

    let phIdx = 0;
    let chIdx = 0;
    let deleting = false;

    function tick() {
      const phrase = phrases[phIdx];

      if (deleting) {
        chIdx--;
      } else {
        chIdx++;
      }

      typedEl.textContent = phrase.slice(0, chIdx);

      let delay = deleting ? 45 : 85;

      if (!deleting && chIdx === phrase.length) {
        delay = 2200;
        deleting = true;
      } else if (deleting && chIdx === 0) {
        deleting = false;
        phIdx = (phIdx + 1) % phrases.length;
        delay = 380;
      }

      setTimeout(tick, delay);
    }

    // Start after hero animations settle
    setTimeout(tick, 1100);
  }


  // ── Counter animation ────────────────────────────────────────────────
  const counters = document.querySelectorAll('.count');

  function animateCount(el) {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const duration = 1600;
    const start = performance.now();

    function frame(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  const counterObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCount(e.target);
        counterObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.6 });

  counters.forEach(c => counterObs.observe(c));


  // ── Scroll reveal (data-anim) ────────────────────────────────────────
  const animEls = document.querySelectorAll('[data-anim]');

  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in-view');
        revealObs.unobserve(e.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px',
  });

  animEls.forEach(el => revealObs.observe(el));


  // ── Active nav link highlight ────────────────────────────────────────
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-a');

  const secObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-a[href="#${e.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.45 });

  sections.forEach(s => secObs.observe(s));


  // ── Contact form ─────────────────────────────────────────────────────
  const form = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const formOk = document.getElementById('formOk');

  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();

      submitBtn.innerHTML = `
        <span>Odesílám…</span>
        <svg class="spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" opacity="0.25"/>
          <path d="M21 12a9 9 0 0 0-9-9"/>
        </svg>`;
      submitBtn.disabled = true;

      // Simulate async send – replace with real handler (Formspree / EmailJS)
      setTimeout(() => {
        form.style.opacity = '0';
        form.style.transition = 'opacity 0.3s';

        setTimeout(() => {
          form.style.display = 'none';
          formOk.classList.add('show');
        }, 300);

        // Reset after 5 s
        setTimeout(() => {
          form.reset();
          form.style.display = 'flex';
          form.style.opacity = '1';
          formOk.classList.remove('show');
          submitBtn.innerHTML = `
            <span>Odeslat zprávu</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="22" y1="2" x2="11" y2="13"/>
              <polygon points="22 2 15 22 11 13 2 9 22 2"/>
            </svg>`;
          submitBtn.disabled = false;
        }, 5300);
      }, 1300);
    });
  }


  // ── Subtle parallax on hero glow & grid on mouse move ───────────────
  const heroGlow = document.querySelector('.hero-glow');
  const heroGrid = document.querySelector('.hero-grid');

  document.addEventListener('mousemove', e => {
    if (!heroGlow) return;
    const xR = (e.clientX / window.innerWidth - 0.5);
    const yR = (e.clientY / window.innerHeight - 0.5);
    heroGlow.style.transform = `translate(${xR * 30}px, ${yR * 20}px)`;
    if (heroGrid) heroGrid.style.transform = `translate(${xR * 8}px, ${yR * 6}px)`;
  });


  // ── Project item hover tilt (subtle) ────────────────────────────────
  document.querySelectorAll('.proj-item').forEach(item => {
    item.addEventListener('mousemove', e => {
      const rect = item.getBoundingClientRect();
      const yR = (e.clientY - rect.top) / rect.height - 0.5;
      item.style.transform = `translateX(3px) rotateX(${-yR * 2}deg)`;
    });

    item.addEventListener('mouseleave', () => {
      item.style.transform = '';
    });
  });


  // ── Smooth scroll for anchor links ──────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

});
