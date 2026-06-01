/* ============================================================
   THE CONSCIOUS STUDIO — Main JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Scroll Progress Bar ──
  const progressBar = document.getElementById('scroll-progress');
  if (progressBar) {
    window.addEventListener('scroll', () => {
      const scrolled = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
      progressBar.style.width = scrolled + '%';
    });
  }

  // ── Navbar Scroll Effect ──
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    });
  }

  // ── Mobile Nav Toggle ──
  const navToggle = document.querySelector('.nav-toggle');
  const navMobile = document.querySelector('.nav-mobile');
  const toggleSpans = document.querySelectorAll('.nav-toggle span');

  if (navToggle && navMobile) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMobile.classList.contains('open');
      navMobile.classList.toggle('open');
      document.body.style.overflow = isOpen ? '' : 'hidden';

      if (!isOpen) {
        toggleSpans[0].style.transform = 'translateY(6.5px) rotate(45deg)';
        toggleSpans[1].style.opacity = '0';
        toggleSpans[2].style.transform = 'translateY(-6.5px) rotate(-45deg)';
      } else {
        toggleSpans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
      }
    });

    navMobile.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMobile.classList.remove('open');
        document.body.style.overflow = '';
        toggleSpans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
      });
    });
  }

  // ── Active Nav Link ──
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ── Intersection Observer for Animations ──
  const fadeEls = document.querySelectorAll('.fade-up, .fade-in');
  if (fadeEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    fadeEls.forEach(el => observer.observe(el));
  }

  // ── Accordion ──
  document.querySelectorAll('.accordion-header').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.accordion-item');
      const body = item.querySelector('.accordion-body');
      const bodyInner = item.querySelector('.accordion-body-inner');
      const isOpen = item.classList.contains('open');

      // Close all
      document.querySelectorAll('.accordion-item').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.accordion-body').style.maxHeight = '0';
      });

      if (!isOpen) {
        item.classList.add('open');
        body.style.maxHeight = bodyInner.scrollHeight + 'px';
      }
    });
  });

  // ── Smooth Cursor Effect (desktop only) ──
  if (window.innerWidth > 768) {
    const cursor = document.createElement('div');
    cursor.id = 'custom-cursor';
    cursor.style.cssText = `
      position: fixed; width: 8px; height: 8px;
      background: var(--clay, #CFAF9B);
      border-radius: 50%; pointer-events: none;
      z-index: 99999; transition: transform 0.2s, opacity 0.3s;
      transform: translate(-50%, -50%);
      mix-blend-mode: multiply;
    `;
    const cursorRing = document.createElement('div');
    cursorRing.style.cssText = `
      position: fixed; width: 32px; height: 32px;
      border: 1px solid rgba(207,175,155,0.5);
      border-radius: 50%; pointer-events: none;
      z-index: 99998; transition: transform 0.5s cubic-bezier(0.25,0.46,0.45,0.94), opacity 0.3s;
      transform: translate(-50%, -50%);
    `;
    document.body.appendChild(cursor);
    document.body.appendChild(cursorRing);

    let mouseX = 0, mouseY = 0;
    document.addEventListener('mousemove', e => {
      mouseX = e.clientX; mouseY = e.clientY;
      cursor.style.left = mouseX + 'px';
      cursor.style.top = mouseY + 'px';
      cursorRing.style.left = mouseX + 'px';
      cursorRing.style.top = mouseY + 'px';
    });

    document.querySelectorAll('a, button, .card').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(2.5)';
        cursorRing.style.transform = 'translate(-50%, -50%) scale(1.5)';
      });
      el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        cursorRing.style.transform = 'translate(-50%, -50%) scale(1)';
      });
    });
  }

  // ── Lazy Load Images ──
  document.querySelectorAll('[data-bg]').forEach(el => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          el.style.backgroundImage = `url(${el.dataset.bg})`;
          observer.unobserve(el);
        }
      });
    });
    observer.observe(el);
  });

  // ── Parallax Hero Blobs ──
  const blobs = document.querySelectorAll('.blob');
  if (blobs.length && window.innerWidth > 768) {
    window.addEventListener('mousemove', e => {
      const { innerWidth: w, innerHeight: h } = window;
      const mx = (e.clientX / w - 0.5) * 30;
      const my = (e.clientY / h - 0.5) * 30;

      blobs.forEach((blob, i) => {
        const factor = (i % 2 === 0) ? 1 : -1;
        blob.style.transform = `translate(${mx * factor * 0.5}px, ${my * factor * 0.5}px)`;
      });
    });
  }

  // ── Contact Form ──
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const btn = contactForm.querySelector('[type="submit"]');
      const original = btn.textContent;
      btn.textContent = 'Message Sent ✓';
      btn.style.background = 'var(--sage)';
      setTimeout(() => {
        btn.textContent = original;
        btn.style.background = '';
        contactForm.reset();
      }, 3000);
    });
  }

  // ── Hero typing effect (subtle) ──
  const heroTagline = document.querySelector('.hero-tagline');
  if (heroTagline) {
    heroTagline.style.opacity = '0';
    setTimeout(() => {
      heroTagline.style.transition = 'opacity 1.2s ease';
      heroTagline.style.opacity = '1';
    }, 600);
  }

  // ── Number Counter Animation ──
  const stats = document.querySelectorAll('.stat-number[data-target]');
  if (stats.length) {
    const counterObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.target);
          const suffix = el.dataset.suffix || '';
          const duration = 2000;
          const step = target / (duration / 16);
          let current = 0;

          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            el.textContent = Math.floor(current) + suffix;
          }, 16);

          counterObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    stats.forEach(stat => counterObserver.observe(stat));
  }

});
