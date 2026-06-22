/* =============================================
   PORTFOLIO — MAIN JAVASCRIPT
   Features: Navbar, Scroll Reveal, Skill Bars,
             Active Nav Link, Contact Form, Hamburger
   ============================================= */

'use strict';

/* =============================================
   1. NAVBAR — SCROLL STYLE + HAMBURGER
   ============================================= */
(function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  if (!navbar || !hamburger || !navLinks) return;

  /* Scroll: add .scrolled class after 60px */
  function handleNavScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll(); // run once on load

  /* Hamburger toggle */
  hamburger.addEventListener('click', function () {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  /* Close menu when a link is clicked (mobile) */
  navLinks.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });
})();

/* =============================================
   2. ACTIVE NAV LINK — HIGHLIGHT ON SCROLL
   ============================================= */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-link');

  if (!sections.length || !links.length) return;

  function updateActiveLink() {
    var scrollY = window.scrollY + 100;

    sections.forEach(function (section) {
      var top    = section.offsetTop;
      var height = section.offsetHeight;
      var id     = section.getAttribute('id');

      if (scrollY >= top && scrollY < top + height) {
        links.forEach(function (link) {
          link.classList.toggle(
            'active',
            link.getAttribute('href') === '#' + id
          );
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();
})();

/* =============================================
   3. SCROLL REVEAL — INTERSECTION OBSERVER
   ============================================= */
(function initScrollReveal() {
  var elements = document.querySelectorAll(
    '.reveal-up, .reveal-left, .reveal-right'
  );

  if (!elements.length) return;

  /* Fallback: show all if IntersectionObserver not supported */
  if (!('IntersectionObserver' in window)) {
    elements.forEach(function (el) {
      el.classList.add('visible');
    });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // reveal once only
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach(function (el) {
    observer.observe(el);
  });
})();

/* =============================================
   4. SKILL BARS — ANIMATE WHEN VISIBLE
   ============================================= */
(function initSkillBars() {
  var bars = document.querySelectorAll('.skill-bar');

  if (!bars.length) return;

  if (!('IntersectionObserver' in window)) {
    bars.forEach(function (bar) {
      var fill  = bar.querySelector('.skill-fill');
      var level = bar.getAttribute('data-level') || '0';
      if (fill) fill.style.width = level + '%';
    });
    return;
  }

  var barObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var bar   = entry.target;
          var fill  = bar.querySelector('.skill-fill');
          var level = bar.getAttribute('data-level') || '0';
          if (fill) {
            /* Small delay for visual delight */
            setTimeout(function () {
              fill.style.width = level + '%';
            }, 200);
          }
          barObserver.unobserve(bar);
        }
      });
    },
    { threshold: 0.5 }
  );

  bars.forEach(function (bar) {
    barObserver.observe(bar);
  });
})();

/* =============================================
   5. CONTACT FORM — BASIC VALIDATION & FEEDBACK
   ============================================= */
(function initContactForm() {
  var form = document.getElementById('contactForm');
  var note = document.getElementById('formNote');

  if (!form || !note) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var name    = form.querySelector('#name');
    var email   = form.querySelector('#email');
    var message = form.querySelector('#message');
    var submit  = form.querySelector('[type="submit"]');

    /* Simple validation */
    if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
      note.textContent = '⚠️ กรุณากรอกข้อมูลให้ครบทุกช่อง';
      note.className   = 'form-note';
      return;
    }

    /* Email format check */
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value.trim())) {
      note.textContent = '⚠️ รูปแบบอีเมลไม่ถูกต้อง';
      note.className   = 'form-note';
      return;
    }

    /* Simulate sending (replace with real API or FormSpree later) */
    submit.classList.add('btn-loading');
    submit.textContent = '';
    note.textContent   = '';

    setTimeout(function () {
      submit.classList.remove('btn-loading');
      submit.textContent = 'ส่งข้อความ →';
      note.textContent   = '✅ ส่งข้อความสำเร็จ! ฉันจะติดต่อกลับเร็วๆ นี้';
      note.className     = 'form-note success';
      form.reset();
    }, 1500);
  });
})();

/* =============================================
   6. SMOOTH SCROLL — for older browsers
   ============================================= */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();
