const loader = document.getElementById('loader');
const nav = document.getElementById('nav');
const scrollProgress = document.getElementById('scrollProgress');
const backTop = document.getElementById('backTop');
const navToggle = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');
const revealItems = document.querySelectorAll('.reveal, .reveal-up');
const statNums = document.querySelectorAll('.stat-num');
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
const baTabs = document.querySelectorAll('.ba-tab');
const baPanes = document.querySelectorAll('.ba-pane');
const baWidgets = document.querySelectorAll('[data-ba-widget]');
const galleryBtns = document.querySelectorAll('.gf-btn');
const galleryItems = document.querySelectorAll('.gitem');
const lightbox = document.getElementById('lightbox');
const lbImage = document.getElementById('lbImage');
const lbCaption = document.getElementById('lbCaption');
const lbClose = document.getElementById('lbClose');
const lbPrev = document.getElementById('lbPrev');
const lbNext = document.getElementById('lbNext');
const faqItems = document.querySelectorAll('.faq-item');
const tTrack = document.getElementById('tTrack');
const tDots = document.getElementById('tDots');
const processFill = document.getElementById('processFill');

let activeGalleryIndex = 0;
let activeTestimonial = 0;
let galleryImages = [];
let testimonialTimer;

window.addEventListener('load', () => {
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.classList.remove('loading');
  }, 900);
});

window.addEventListener('scroll', handleScroll);
window.addEventListener('resize', () => {
  if (window.innerWidth > 900) {
    mobileMenu.classList.remove('open');
    navToggle.classList.remove('active');
    document.body.classList.remove('menu-open');
  }
});

function handleScroll() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = `${progress}%`;

  nav.classList.toggle('scrolled', scrollTop > 18);
  backTop.classList.toggle('show', scrollTop > 620);

  if (processFill) {
    const processSection = document.getElementById('process');
    const rect = processSection.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.82) {
      processFill.style.width = '100%';
    }
  }

  revealItems.forEach((item) => {
    const rect = item.getBoundingClientRect();
    if (rect.top < window.innerHeight - 90) {
      item.classList.add('is-visible');
    }
  });

  statNums.forEach((stat) => {
    if (!stat.dataset.animated && stat.getBoundingClientRect().top < window.innerHeight - 80) {
      animateCount(stat);
    }
  });
}

function animateCount(el) {
  const target = Number(el.dataset.count || 0);
  const duration = 1200;
  const start = performance.now();
  el.dataset.animated = 'true';

  function frame(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(target * eased);
    el.textContent = `${value}`;
    if (progress < 1) {
      requestAnimationFrame(frame);
    } else {
      el.textContent = `${target}`;
    }
  }

  requestAnimationFrame(frame);
}

navToggle?.addEventListener('click', () => {
  const isOpen = navToggle.classList.toggle('active');
  mobileMenu.classList.toggle('open', isOpen);
  document.body.classList.toggle('menu-open', isOpen);
});

mobileMenu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    navToggle.classList.remove('active');
    document.body.classList.remove('menu-open');
  });
});

backTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

if (baTabs.length) {
  baTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const index = Number(tab.dataset.ba || 0);
      baTabs.forEach((t) => t.classList.toggle('active', t === tab));
      baPanes.forEach((pane) => pane.classList.toggle('active', Number(pane.dataset.pane) === index));
      document.getElementById('baSlider').dataset.index = index;
    });
  });
}

baWidgets.forEach((compareWidget) => {
  compareWidget.addEventListener('pointermove', (event) => {
    const rect = compareWidget.getBoundingClientRect();
    const percent = ((event.clientX - rect.left) / rect.width) * 100;
    compareWidget.style.setProperty('--split', `${Math.min(100, Math.max(0, percent))}%`);
  });

  compareWidget.addEventListener('pointerdown', () => {
    compareWidget.classList.add('is-dragging');
  });

  compareWidget.addEventListener('pointerup', () => {
    compareWidget.classList.remove('is-dragging');
  });
  compareWidget.addEventListener('pointerleave', () => {
    compareWidget.classList.remove('is-dragging');
  });
});

function setupGallery() {
  galleryImages = Array.from(galleryItems).map((item) => ({
    src: item.querySelector('img').src,
    caption: item.querySelector('figcaption').textContent,
  }));

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      activeGalleryIndex = Array.from(galleryItems).indexOf(item);
      openLightbox(activeGalleryIndex);
    });
  });

  galleryBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      galleryBtns.forEach((b) => b.classList.toggle('active', b === btn));
      galleryItems.forEach((item) => {
        const match = filter === 'all' || item.dataset.cat === filter;
        item.classList.toggle('is-hidden', !match);
      });
    });
  });
}

function openLightbox(index) {
  const image = galleryImages[index];
  if (!image) return;
  lbImage.src = image.src;
  lbImage.alt = image.caption;
  lbCaption.textContent = image.caption;
  lightbox.classList.add('active');
  document.body.classList.add('menu-open');
}

function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.classList.remove('menu-open');
}

lbClose?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

lbPrev?.addEventListener('click', () => {
  activeGalleryIndex = (activeGalleryIndex - 1 + galleryImages.length) % galleryImages.length;
  openLightbox(activeGalleryIndex);
});

lbNext?.addEventListener('click', () => {
  activeGalleryIndex = (activeGalleryIndex + 1) % galleryImages.length;
  openLightbox(activeGalleryIndex);
});

document.addEventListener('keydown', (event) => {
  if (!lightbox.classList.contains('active')) return;
  if (event.key === 'Escape') closeLightbox();
  if (event.key === 'ArrowRight') lbNext.click();
  if (event.key === 'ArrowLeft') lbPrev.click();
});

faqItems.forEach((item) => {
  const btn = item.querySelector('.faq-q');
  btn?.addEventListener('click', () => {
    const isActive = item.classList.contains('active');
    faqItems.forEach((faq) => faq.classList.remove('active'));
    if (!isActive) item.classList.add('active');
  });
});

function initTestimonials() {
  const cards = Array.from(tTrack.children);
  cards.forEach((card, index) => {
    const dot = document.createElement('button');
    dot.className = `t-dot${index === 0 ? ' active' : ''}`;
    dot.setAttribute('aria-label', `Show testimonial ${index + 1}`);
    dot.addEventListener('click', () => goToTestimonial(index));
    tDots.appendChild(dot);
  });

  goToTestimonial(0);
  startTestimonials();
}

function goToTestimonial(index) {
  activeTestimonial = index;
  tTrack.style.transform = `translateX(-${index * 100}%)`;
  Array.from(tDots.children).forEach((dot, dotIndex) => {
    dot.classList.toggle('active', dotIndex === index);
  });
}

function startTestimonials() {
  clearInterval(testimonialTimer);
  testimonialTimer = setInterval(() => {
    const next = (activeTestimonial + 1) % tTrack.children.length;
    goToTestimonial(next);
  }, 6000);
}

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  let valid = true;
  const fields = contactForm.querySelectorAll('input, select, textarea');

  fields.forEach((field) => {
    const parent = field.closest('.form-field');
    const isEmpty = field.type === 'email' ? !field.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value) : field.value.trim() === '';
    const isPhone = field.name === 'fphone';
    if ((isPhone && !/^\+?[0-9\s().-]{7,}$/.test(field.value)) || (field.required && field.value.trim() === '')) {
      parent?.classList.add('error');
      valid = false;
    } else {
      parent?.classList.remove('error');
    }
  });

  if (valid) {
    formSuccess?.classList.add('visible');
    contactForm.reset();
  }
});

handleScroll();
setupGallery();
initTestimonials();
