/* ===== LINSEED WEBSITE — script.js ===== */

document.addEventListener('DOMContentLoaded', () => {

  // ── NAVBAR SCROLL EFFECT ──────────────────────────────────────────────
  const navbar = document.getElementById('navbar');
  const backTop = document.getElementById('backTop');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    if (scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    if (scrollY > 400) {
      backTop.classList.add('visible');
    } else {
      backTop.classList.remove('visible');
    }
  }, { passive: true });

  // ── MOBILE NAV TOGGLE ─────────────────────────────────────────────────
  const navToggle = document.getElementById('navToggle');
  const navLinks  = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const isOpen = navLinks.classList.contains('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  // Close mobile nav when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // ── REVEAL ON SCROLL ──────────────────────────────────────────────────
  const revealItems = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.10,
    rootMargin: '0px 0px -40px 0px'
  });

  revealItems.forEach(item => revealObserver.observe(item));

  // ── STAGGERED CHILDREN ANIMATION ─────────────────────────────────────
  // Animate child cards within grid parents
  const staggerParents = document.querySelectorAll(
    '.about-cards, .macro-grid, .chem-grid, .benefits-grid, .warnings-grid, .resources-grid, .detection-cards'
  );

  staggerParents.forEach(parent => {
    const children = parent.children;
    Array.from(children).forEach((child, i) => {
      child.style.transitionDelay = `${i * 60}ms`;
    });
  });

  // ── TABS (Uses section) ───────────────────────────────────────────────
  const tabBtns    = document.querySelectorAll('.tab-btn');
  const tabPanels  = document.querySelectorAll('.tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;

      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      document.getElementById(target).classList.add('active');
    });
  });

  // ── FAQ ACCORDION ─────────────────────────────────────────────────────
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-q');
    const ans = item.querySelector('.faq-a');

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all
      faqItems.forEach(fi => {
        fi.classList.remove('open');
        fi.querySelector('.faq-a').style.display = 'none';
      });

      // Open clicked (if it was closed)
      if (!isOpen) {
        item.classList.add('open');
        ans.style.display = 'block';
      }
    });
  });

  // ── GALLERY LIGHTBOX ──────────────────────────────────────────────────
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox     = document.getElementById('lightbox');
  const lbImg        = document.getElementById('lbImg');
  const lbCaption    = document.getElementById('lbCaption');
  const lbClose      = document.getElementById('lbClose');
  const lbPrev       = document.getElementById('lbPrev');
  const lbNext       = document.getElementById('lbNext');

  let currentIndex = 0;

  const galleryData = Array.from(galleryItems).map(item => ({
    src:     item.dataset.src,
    caption: item.dataset.caption || ''
  }));

  function openLightbox(index) {
    currentIndex = index;
    lbImg.src = galleryData[index].src;
    lbCaption.innerHTML = galleryData[index].caption;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    lbImg.src = '';
  }

  function navigate(dir) {
    currentIndex = (currentIndex + dir + galleryData.length) % galleryData.length;
    lbImg.style.opacity = '0';
    setTimeout(() => {
      lbImg.src = galleryData[currentIndex].src;
      lbCaption.innerHTML = galleryData[currentIndex].caption;
      lbImg.style.opacity = '1';
    }, 200);
  }

  lbImg.style.transition = 'opacity 0.2s ease';

  galleryItems.forEach((item, i) => {
    item.addEventListener('click', () => openLightbox(i));
  });

  lbClose.addEventListener('click', closeLightbox);
  lbPrev.addEventListener('click', () => navigate(-1));
  lbNext.addEventListener('click', () => navigate(1));

  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });

  // Keyboard navigation
  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape')      closeLightbox();
    if (e.key === 'ArrowLeft')   navigate(-1);
    if (e.key === 'ArrowRight')  navigate(1);
  });

  // Swipe support for touch devices
  let touchStartX = 0;
  lightbox.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });
  lightbox.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) navigate(dx < 0 ? 1 : -1);
  }, { passive: true });

  // ── ACTIVE NAV HIGHLIGHT ON SCROLL ───────────────────────────────────
  const sections   = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navAnchors.forEach(a => {
          a.style.background = '';
          a.style.color = '';
          if (a.getAttribute('href') === `#${id}`) {
            a.style.background = 'var(--green-soft)';
            a.style.color = 'var(--green-dark)';
          }
        });
      }
    });
  }, {
    threshold: 0.4,
    rootMargin: '-64px 0px 0px 0px'
  });

  sections.forEach(s => sectionObserver.observe(s));

  // ── SMOOTH SCROLL OFFSET FOR FIXED NAV ───────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const offset = 72; // navbar height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  // ── MICRO INTERACTION: INFO CARDS HOVER GLOW ─────────────────────────
  document.querySelectorAll('.info-card, .macro-card, .chem-card, .res-card').forEach(card => {
    card.addEventListener('mouseenter', e => {
      card.style.borderColor = 'var(--green-light)';
    });
    card.addEventListener('mouseleave', e => {
      card.style.borderColor = '';
    });
  });

  // ── COUNTER ANIMATION (nutrient stats in benefits section) ───────────
  // (Optional lightweight enhancement — no external deps needed)
  function animateNumber(el, from, to, duration, suffix) {
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = progress < 0.5
        ? 2 * progress * progress
        : -1 + (4 - 2 * progress) * progress;
      el.textContent = Math.round(from + (to - from) * eased) + (suffix || '');
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  // ── PRINT STYLES HELPER ───────────────────────────────────────────────
  // Ensure faq answers are visible when printing
  window.addEventListener('beforeprint', () => {
    document.querySelectorAll('.faq-a').forEach(a => a.style.display = 'block');
    document.querySelectorAll('.tab-content').forEach(t => t.style.display = 'flex');
  });
  window.addEventListener('afterprint', () => {
    document.querySelectorAll('.faq-a').forEach(a => {
      if (!a.closest('.faq-item').classList.contains('open')) a.style.display = '';
    });
    document.querySelectorAll('.tab-content').forEach(t => {
      if (!t.classList.contains('active')) t.style.display = '';
    });
  });

  // ── INIT: ensure first FAQ is accessible ─────────────────────────────
  // All closed by default — no action needed
  document.querySelectorAll('.faq-a').forEach(a => a.style.display = 'none');

});
