/* ===================================
   STELLAR MEDIA — Premium Landing Page JS
   GSAP + Custom Cursor + Particles
   =================================== */

document.addEventListener('DOMContentLoaded', () => {

  // --- Page Loader ---
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      initGSAP();
    }, 2200);
  });

  // Fallback: hide loader after 4s max
  setTimeout(() => {
    loader.classList.add('hidden');
    initGSAP();
  }, 4000);

  // --- Custom Cursor ---
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');

  if (window.innerWidth > 768 && cursor && follower) {
    let mx = 0, my = 0, fx = 0, fy = 0;

    document.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      cursor.style.left = mx + 'px';
      cursor.style.top = my + 'px';
    }, { passive: true });

    function animateCursor() {
      fx += (mx - fx) * 0.15;
      fy += (my - fy) * 0.15;
      follower.style.left = fx + 'px';
      follower.style.top = fy + 'px';
      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover effect on interactive elements
    const hoverEls = document.querySelectorAll('a, button, .magnetic, input, select, textarea');
    hoverEls.forEach(el => {
      el.addEventListener('mouseenter', () => follower.classList.add('hover'));
      el.addEventListener('mouseleave', () => follower.classList.remove('hover'));
    });
  }

  // --- Star Particles ---
  const particleContainer = document.getElementById('particles');
  if (particleContainer) {
    const count = window.innerWidth > 768 ? 80 : 40;
    for (let i = 0; i < count; i++) {
      const star = document.createElement('div');
      star.classList.add('star');
      star.style.left = Math.random() * 100 + '%';
      star.style.top = Math.random() * 100 + '%';
      star.style.setProperty('--duration', (2 + Math.random() * 4) + 's');
      star.style.setProperty('--delay', (Math.random() * 5) + 's');
      star.style.setProperty('--opacity', (0.3 + Math.random() * 0.7).toString());
      const size = 1 + Math.random() * 2;
      star.style.width = size + 'px';
      star.style.height = size + 'px';
      particleContainer.appendChild(star);
    }
  }

  // --- Navbar ---
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }
  }, { passive: true });

  // --- Mobile Nav Toggle ---
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });
  }

  // --- Smooth Scroll ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = nav.offsetHeight + 20;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // --- Counter Animation ---
  const counters = document.querySelectorAll('.stat__number');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => counterObserver.observe(c));

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const duration = 2000;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  // --- Magnetic Button Effect ---
  const magneticBtns = document.querySelectorAll('.magnetic');
  if (window.innerWidth > 768) {
    magneticBtns.forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0, 0)';
      });
    });
  }

  // --- Form Handling ---
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = 'Sending...';
      btn.disabled = true;

      setTimeout(() => {
        btn.textContent = 'Thank You! We\'ll Be in Touch.';
        btn.style.background = '#6fda44';
        btn.style.color = '#000';

        setTimeout(() => {
          btn.textContent = originalText;
          btn.style.background = '';
          btn.style.color = '';
          btn.disabled = false;
          contactForm.reset();
        }, 3000);
      }, 1200);
    });
  }

  // --- GSAP Animations ---
  function initGSAP() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
      // Fallback: just show everything
      document.querySelectorAll('[data-animate]').forEach(el => el.classList.add('animated'));
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    // Hero entrance
    const heroTl = gsap.timeline({ delay: 0.3 });

    heroTl.from('.hero__badge', {
      y: 30, opacity: 0, duration: 0.8, ease: 'power3.out'
    })
    .from('.hero__title', {
      y: 60, opacity: 0, duration: 1, ease: 'power3.out'
    }, '-=0.4')
    .from('.hero__subtitle', {
      y: 30, opacity: 0, duration: 0.8, ease: 'power3.out'
    }, '-=0.5')
    .from('.hero__cta', {
      y: 30, opacity: 0, duration: 0.8, ease: 'power3.out'
    }, '-=0.4')
    .from('.hero__scroll', {
      opacity: 0, duration: 1, ease: 'power2.out'
    }, '-=0.2');

    // Set initial state visible for hero elements (GSAP handles them)
    gsap.set('.hero__badge, .hero__title, .hero__subtitle, .hero__cta', {
      clearProps: 'transform'
    });

    // Marquee entrance
    gsap.from('.marquee', {
      scrollTrigger: { trigger: '.marquee', start: 'top 90%' },
      opacity: 0, duration: 1
    });

    // Scroll-triggered animations for all sections
    const animateEls = document.querySelectorAll('[data-animate]');
    animateEls.forEach(el => {
      // Skip hero elements (handled by timeline)
      if (el.closest('.hero')) return;

      ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        onEnter: () => el.classList.add('animated'),
        once: true
      });
    });

    // Service cards stagger
    gsap.from('.service-card', {
      scrollTrigger: { trigger: '.services__grid', start: 'top 80%' },
      y: 40,
      opacity: 0,
      stagger: 0.1,
      duration: 0.8,
      ease: 'power3.out'
    });

    // Stats counter trigger
    gsap.from('.stat', {
      scrollTrigger: { trigger: '.stats__grid', start: 'top 80%' },
      y: 30,
      opacity: 0,
      stagger: 0.15,
      duration: 0.8,
      ease: 'power3.out'
    });

    // Testimonial cards
    gsap.from('.testimonial-card', {
      scrollTrigger: { trigger: '.testimonials__grid', start: 'top 80%' },
      y: 40,
      opacity: 0,
      stagger: 0.12,
      duration: 0.8,
      ease: 'power3.out'
    });

    // Showreel
    gsap.from('.showreel__frame', {
      scrollTrigger: { trigger: '.showreel__frame', start: 'top 85%' },
      y: 60,
      opacity: 0,
      scale: 0.95,
      duration: 1,
      ease: 'power3.out'
    });

    // Contact section
    gsap.from('.contact__info', {
      scrollTrigger: { trigger: '.contact__inner', start: 'top 80%' },
      x: -40,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out'
    });

    gsap.from('.contact__form', {
      scrollTrigger: { trigger: '.contact__inner', start: 'top 80%' },
      x: 40,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out'
    });
  }

});
