/* ============================================================
   KLB STUDIO — Main JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Page Loader ── */
  const loader = document.querySelector('.page-loader');
  if (loader) {
    setTimeout(() => loader.classList.add('hidden'), 2000);
  }

  /* ── Custom Cursor ── */
  const cursor = document.querySelector('.cursor');
  if (cursor) {
    const dot = cursor.querySelector('.cursor-dot');
    const ring = cursor.querySelector('.cursor-ring');
    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = mouseX + 'px';
      dot.style.top = mouseY + 'px';
    });

    function animateRing() {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      ring.style.left = ringX + 'px';
      ring.style.top = ringY + 'px';
      requestAnimationFrame(animateRing);
    }
    animateRing();

    const hoverTargets = document.querySelectorAll('a, button, .gallery-item, .service-card, .filter-btn, .service-option, .testimonial-slide, .blog-card, .pricing-card, .team-card, .featured-item, [data-cursor]');
    hoverTargets.forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });
  }

  /* ── Navbar Scroll ── */
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
    });
  }

  /* ── Mobile Menu ── */
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
      document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
    });
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ── Language Toggle ── */
  const langBtn = document.querySelector('.navbar-lang');
  if (langBtn) {
    let currentLang = 'fr';
    document.body.classList.add('lang-fr');
    langBtn.addEventListener('click', () => {
      currentLang = currentLang === 'fr' ? 'en' : 'fr';
      document.body.classList.toggle('lang-fr', currentLang === 'fr');
      document.body.classList.toggle('lang-en', currentLang === 'en');
      langBtn.textContent = currentLang === 'fr' ? 'EN' : 'FR';
    });
  }

  /* ── Scroll Reveal ── */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  if (revealEls.length) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
    revealEls.forEach(el => revealObserver.observe(el));
  }

  /* ── Counter Animation ── */
  function animateCounter(el, target, duration = 2000) {
    let start = 0;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    };
    requestAnimationFrame(step);
  }

  const counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          animateCounter(el, parseInt(el.dataset.count), 2000);
          counterObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(el => counterObserver.observe(el));
  }

  /* ── Gallery Filter ── */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item[data-cat]');
  if (filterBtns.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.dataset.filter;
        galleryItems.forEach(item => {
          const show = cat === 'all' || item.dataset.cat === cat;
          item.style.opacity = show ? '1' : '0.2';
          item.style.transform = show ? 'scale(1)' : 'scale(0.95)';
          item.style.pointerEvents = show ? 'auto' : 'none';
          item.style.transition = 'opacity 0.4s, transform 0.4s';
        });
      });
    });
  }

  /* ── Lightbox ── */
  const lightbox = document.querySelector('.lightbox');
  if (lightbox) {
    const lightboxImg = lightbox.querySelector('.lightbox-img');
    const lightboxClose = lightbox.querySelector('.lightbox-close');
    const lightboxPrev = lightbox.querySelector('.lightbox-prev');
    const lightboxNext = lightbox.querySelector('.lightbox-next');
    let currentImages = [];
    let currentIndex = 0;

    document.querySelectorAll('.gallery-item[data-src]').forEach((item, idx) => {
      item.addEventListener('click', () => {
        currentImages = Array.from(document.querySelectorAll('.gallery-item[data-src]'))
          .map(i => i.dataset.src);
        currentIndex = idx;
        lightboxImg.src = currentImages[currentIndex];
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });

    function closeLightbox() {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    }
    lightboxClose?.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
    lightboxPrev?.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
      lightboxImg.src = currentImages[currentIndex];
    });
    lightboxNext?.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % currentImages.length;
      lightboxImg.src = currentImages[currentIndex];
    });
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') lightboxPrev?.click();
      if (e.key === 'ArrowRight') lightboxNext?.click();
    });
  }

  /* ── Testimonials Slider ── */
  const track = document.querySelector('.testimonial-track');
  const dots = document.querySelectorAll('.slider-dot');
  const prevBtn = document.querySelector('.slider-prev');
  const nextBtn = document.querySelector('.slider-next');
  if (track && dots.length) {
    let current = 0;
    const slides = track.querySelectorAll('.testimonial-slide');
    const total = slides.length;

    function goTo(idx) {
      current = (idx + total) % total;
      track.style.transform = `translateX(-${current * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === current));
    }

    dots.forEach((dot, i) => dot.addEventListener('click', () => goTo(i)));
    prevBtn?.addEventListener('click', () => goTo(current - 1));
    nextBtn?.addEventListener('click', () => goTo(current + 1));

    const autoSlide = setInterval(() => goTo(current + 1), 5000);
    track.addEventListener('mouseenter', () => clearInterval(autoSlide));
  }

  /* ── Hero Parallax ── */
  const heroBg = document.querySelector('.hero-bg-radial');
  if (heroBg) {
    window.addEventListener('scroll', () => {
      const scroll = window.scrollY;
      heroBg.style.transform = `translateY(${scroll * 0.3}px)`;
    });
  }

  /* ── Contact Form → WhatsApp ── */
  const contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = contactForm.querySelector('[name="name"]')?.value || '';
      const service = contactForm.querySelector('[name="service"]')?.value || '';
      const budget = contactForm.querySelector('[name="budget"]')?.value || '';
      const date = contactForm.querySelector('[name="date"]')?.value || '';
      const message = contactForm.querySelector('[name="message"]')?.value || '';

      const text = `Bonjour KLB 👋\n\n*Nouvelle demande depuis le site*\n\n*Nom :* ${name}\n*Service :* ${service}\n*Budget estimé :* ${budget}\n*Date souhaitée :* ${date}\n*Message :* ${message}`;
      const encoded = encodeURIComponent(text);
      window.open(`https://wa.me/22893540908?text=${encoded}`, '_blank');
    });
  }

  /* ── Reservation Form → WhatsApp ── */
  const reservationForm = document.querySelector('#reservation-form');
  if (reservationForm) {
    reservationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(reservationForm);
      const text = `Bonjour KLB 👋\n\n*Demande de réservation*\n\n*Service :* ${data.get('service') || ''}\n*Date :* ${data.get('date') || ''}\n*Lieu :* ${data.get('location') || ''}\n*Nom :* ${data.get('name') || ''}\n*Téléphone :* ${data.get('phone') || ''}\n*Email :* ${data.get('email') || ''}\n*Notes :* ${data.get('notes') || ''}`;
      const encoded = encodeURIComponent(text);
      window.open(`https://wa.me/22893540908?text=${encoded}`, '_blank');
    });
  }

  /* ── Reservation Steps ── */
  const resNextBtns = document.querySelectorAll('.res-next');
  const resPrevBtns = document.querySelectorAll('.res-prev');
  const resPanels = document.querySelectorAll('.res-panel');
  const resSteps = document.querySelectorAll('.res-step');

  function showResPanel(idx) {
    resPanels.forEach((p, i) => {
      p.style.display = i === idx ? 'block' : 'none';
    });
    resSteps.forEach((s, i) => {
      s.classList.toggle('active', i === idx);
      s.classList.toggle('done', i < idx);
    });
  }

  if (resPanels.length) {
    showResPanel(0);
    resNextBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const panel = btn.closest('.res-panel');
        const panels = Array.from(resPanels);
        const idx = panels.indexOf(panel);
        if (idx < panels.length - 1) showResPanel(idx + 1);
      });
    });
    resPrevBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const panel = btn.closest('.res-panel');
        const panels = Array.from(resPanels);
        const idx = panels.indexOf(panel);
        if (idx > 0) showResPanel(idx - 1);
      });
    });
  }

  /* ── Service Option Select ── */
  document.querySelectorAll('.service-option').forEach(opt => {
    opt.addEventListener('click', () => {
      opt.closest('.service-options')?.querySelectorAll('.service-option').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      const hidden = opt.closest('form')?.querySelector('[name="service"]');
      if (hidden) hidden.value = opt.querySelector('.service-option-name')?.textContent || '';
    });
  });

  /* ── Smooth Scroll Anchors ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ── Active nav link ── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.navbar-nav a');
  if (sections.length && navLinks.length) {
    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 200) current = section.id;
      });
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}` || link.getAttribute('href') === `./${current}.html`);
      });
    });
  }

  /* ── Marquee Duplicate ── */
  const marqueeTrack = document.querySelector('.marquee-track');
  if (marqueeTrack) {
    const clone = marqueeTrack.innerHTML;
    marqueeTrack.innerHTML += clone;
  }

  console.log('%cKLB Studio Website — Built with passion', 'color:#8B5E3C;font-size:14px;font-weight:bold;');
});
