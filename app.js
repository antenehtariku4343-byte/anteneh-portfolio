(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Scroll Progress & Parallax Orbs (rAF throttled)
  const progressBar = document.getElementById('scrollProgress');
  const parallaxEls = document.querySelectorAll('[data-parallax]');
  let ticking = false;

  function updateScrollEffects() {
    const doc = document.documentElement;
    const maxScroll = doc.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    if (progressBar) progressBar.style.width = `${(ratio * 100).toFixed(2)}%`;

    if (!prefersReduced) {
      parallaxEls.forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || '0');
        el.style.transform = `translate3d(0, ${(window.scrollY * speed).toFixed(1)}px, 0)`;
      });
    }
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateScrollEffects);
      ticking = true;
    }
  }, { passive: true });
  updateScrollEffects();

  // 2. IntersectionObserver for Scroll Reveals & Chapter Highlighting
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-scale');
  if (prefersReduced) {
    revealEls.forEach((el) => el.classList.add('is-revealed'));
  } else {
    const revealObs = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el) => revealObs.observe(el));
  }

  const chapterEls = document.querySelectorAll('[data-chapter]');
  const chapterDots = document.querySelectorAll('.chapter-dot');
  const navLinks = document.querySelectorAll('.nav-links .nav-link');

  const chapterObs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.dataset.chapter;
      chapterDots.forEach((dot) => dot.classList.toggle('is-active', dot.dataset.section === id));
      navLinks.forEach((link) => {
        const href = link.getAttribute('href');
        link.classList.toggle('is-active', href === `#${id}`);
      });
    });
  }, { rootMargin: '-40% 0px -45% 0px' });
  chapterEls.forEach((sec) => chapterObs.observe(sec));

  // 3. Pointer Cursor Aura & Subtle 3D Tilt
  const cursorAura = document.getElementById('cursorAura');
  if (!prefersReduced && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('pointermove', (e) => {
      if (cursorAura) {
        cursorAura.style.opacity = '1';
        cursorAura.style.left = `${e.clientX}px`;
        cursorAura.style.top = `${e.clientY}px`;
      }
    }, { passive: true });

    document.querySelectorAll('[data-tilt]').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  // 4. Theme Switcher (Obsidian Dark <-> Warm Parchment Light)
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const themeLabel = document.getElementById('themeLabel');

  function applyTheme(theme) {
    htmlEl.setAttribute('data-theme', theme);
    if (themeLabel) themeLabel.textContent = theme === 'light' ? 'Parchment' : 'Obsidian';
    try { localStorage.setItem('at-portfolio-theme', theme); } catch (_) {}
  }

  try {
    const saved = localStorage.getItem('at-portfolio-theme');
    if (saved === 'light' || saved === 'dark') applyTheme(saved);
  } catch (_) {}

  themeToggle?.addEventListener('click', () => {
    const next = htmlEl.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    applyTheme(next);
  });

  // 5. Mobile Menu Toggle
  const menuToggle = document.getElementById('menuToggle');
  const navContainer = document.getElementById('navLinks');
  menuToggle?.addEventListener('click', () => {
    const open = navContainer.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navContainer?.classList.remove('is-open');
      menuToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  // 6. Interactive Aristotle Admin Tabs
  const adminTabs = document.querySelectorAll('.admin-tab');
  const adminPanels = document.querySelectorAll('.admin-panel');
  adminTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.adminTab;
      adminTabs.forEach((t) => t.classList.toggle('is-active', t === tab));
      adminPanels.forEach((p) => p.classList.toggle('is-active', p.dataset.adminPanel === target));
    });
  });

  // 7. AI Lab 6-Stage Interactive Pipeline
  const stageCopy = [
    '<strong>01 · Concept Development:</strong> Define narrative arc, audience hook, historical accuracy, and visual mood before touching any tool.',
    '<strong>02 · Prompt Engineering:</strong> Craft structured style, lighting, lens, and consistency tokens tailored to each scene.',
    '<strong>03 · Generation:</strong> Produce visual assets, voiceover pacing, and motion clips across specialized AI models.',
    '<strong>04 · Evaluation:</strong> Audit visual coherence, factual fidelity, and Amharic/English narrative rhythm.',
    '<strong>05 · Refinement:</strong> Iterate keyframes, color temperature, and sound design until every beat feels intentional.',
    '<strong>06 · Final Output:</strong> Master and ship platform-ready reels, YouTube essays, and digital product visuals.'
  ];
  const processSteps = document.querySelectorAll('.process-step');
  const processDetail = document.getElementById('processDetail');
  processSteps.forEach((step) => {
    step.addEventListener('click', () => {
      const idx = parseInt(step.dataset.step || '0', 10);
      processSteps.forEach((s) => s.classList.toggle('is-active', s === step));
      if (processDetail && stageCopy[idx]) processDetail.innerHTML = stageCopy[idx];
    });
  });

  // 8. Cinema Video Modal (Lazy YouTube iframe)
  const modal = document.getElementById('videoModal');
  const modalIframe = document.getElementById('modalIframe');
  const modalTitle = document.getElementById('modalTitle');
  const modalClose = document.getElementById('modalClose');
  const modalBackdrop = document.getElementById('modalBackdrop');

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    if (modalIframe) modalIframe.src = '';
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.video-thumb').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.videoId;
      const title = btn.dataset.videoTitle || 'Video Preview';
      if (!modal || !modalIframe || !id) return;
      if (modalTitle) modalTitle.textContent = title;
      modalIframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });

  modalClose?.addEventListener('click', closeModal);
  modalBackdrop?.addEventListener('click', closeModal);

  // 8b. Book Cover & Admin Screenshot Lightbox Modal
  const imgModal = document.getElementById('imageModal');
  const imgModalSrc = document.getElementById('imgModalSrc');
  const imgModalTitle = document.getElementById('imgModalTitle');
  const imgModalClose = document.getElementById('imgModalClose');
  const imgModalBackdrop = document.getElementById('imgModalBackdrop');

  function closeImgModal() {
    if (!imgModal) return;
    imgModal.hidden = true;
    if (imgModalSrc) imgModalSrc.src = '';
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-lightbox]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const src = trigger.dataset.lightbox;
      const title = trigger.dataset.lightboxTitle || 'Artwork Preview';
      if (!imgModal || !imgModalSrc || !src) return;
      imgModalSrc.src = src;
      if (imgModalTitle) imgModalTitle.textContent = title;
      imgModal.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });

  imgModalClose?.addEventListener('click', closeImgModal);
  imgModalBackdrop?.addEventListener('click', closeImgModal);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modal && !modal.hidden) closeModal();
      if (imgModal && !imgModal.hidden) closeImgModal();
    }
  });

  // 9. Copy-to-Clipboard Toast
  const toast = document.getElementById('copyToast');
  let toastTimer = null;
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
      } catch (_) {
        const tmp = document.createElement('textarea');
        tmp.value = value;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        tmp.remove();
      }
      if (toast) {
        toast.textContent = `Copied: ${value}`;
        toast.classList.add('is-visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2200);
      }
    });
  });
})();
