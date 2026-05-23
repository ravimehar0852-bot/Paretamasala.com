/* ====================================================
   PARETA MASALE — script.js
==================================================== */

'use strict';

/* ---- PAGE LOADER ---- */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    loader.classList.add('hidden');
    initReveal();
    initCounters();
  }, 1800);
});

/* ---- NAVIGATION / PAGE SWITCHING ---- */
function navigateTo(page) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  // Show target
  const target = document.getElementById('page-' + page);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // Re-trigger animations for new page
    setTimeout(() => {
      initReveal();
      if (page === 'home') initCounters();
    }, 100);
  }
  // Update nav active state
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.page === page);
  });
  // Close mobile menu
  closeMobileMenu();
}

// Wire up all nav links and buttons with data-page attribute
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-page]');
  if (el) {
    e.preventDefault();
    navigateTo(el.dataset.page);
  }
});

/* ---- HAMBURGER MENU ---- */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);

  // Add nav-cta inside mobile menu if not already present
  if (isOpen && !navLinks.querySelector('.nav-cta')) {
    const cta = document.createElement('button');
    cta.className = 'nav-cta';
    cta.textContent = 'Get in Touch';
    cta.dataset.page = 'contact';
    navLinks.appendChild(cta);
  }
});

function closeMobileMenu() {
  navLinks.classList.remove('open');
  hamburger.classList.remove('open');
}

/* ---- NAVBAR SCROLL ---- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ---- SCROLL REVEAL ANIMATION ---- */
function initReveal() {
  const elements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  elements.forEach(el => {
    // Reset in case of page switch
    el.classList.remove('revealed');
    observer.observe(el);
  });
}

/* ---- ANIMATED COUNTERS ---- */
function initCounters() {
  const counters = document.querySelectorAll('.counter-num');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 2000;
  const start = performance.now();

  function tick(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(tick);
    else el.textContent = target;
  }
  requestAnimationFrame(tick);
}

/* ---- PRODUCT FILTER ---- */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const parent = btn.closest('.products-page, .gallery-page');
    if (!parent) return;

    // Determine if product or gallery filter
    const isGallery = btn.dataset.gfilter !== undefined;
    const filterKey = isGallery ? 'gfilter' : 'filter';
    const filterVal = btn.dataset[filterKey];
    const itemAttr = isGallery ? 'data-gcat' : 'data-category';

    parent.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const items = parent.querySelectorAll(isGallery ? '.gallery-item' : '.pf-card');
    items.forEach(item => {
      const cat = item.getAttribute(itemAttr);
      const show = filterVal === 'all' || cat === filterVal;
      item.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      if (show) {
        item.style.opacity = '1';
        item.style.transform = '';
        item.style.display = '';
      } else {
        item.style.opacity = '0';
        item.style.transform = 'scale(0.95)';
        setTimeout(() => {
          if (item.style.opacity === '0') item.style.display = 'none';
        }, 400);
      }
    });
  });
});

/* ---- PRODUCT MODAL ---- */
const modalData = {
  chilli: {
    title: 'Red Chilli Powder',
    cat: 'Powder',
    color: 'pf-red',
    icon: '🌶️',
    desc: 'Our premium Red Chilli Powder is sourced exclusively from Rajasthan\'s finest chilli-growing regions. Known for its deep crimson colour, intense aroma and authentic heat, this chilli powder elevates every dish it touches. Free from artificial colour and adulteration, this is the real taste of Indian cooking.',
    specs: [
      { label: 'Category', val: 'Spice Powder' },
      { label: 'Origin', val: 'Rajasthan, India' },
      { label: 'Available Sizes', val: '100g, 200g, 500g, 1kg' },
      { label: 'Shelf Life', val: '18 months' },
      { label: 'Certification', val: 'FSSAI Certified' },
      { label: 'Packaging', val: 'Airtight Hygienic Pack' }
    ]
  },
  turmeric: {
    title: 'Turmeric Powder',
    cat: 'Powder',
    color: 'pf-yellow',
    icon: '🌕',
    desc: 'Pareta Turmeric Powder is golden, fragrant and naturally rich in curcumin. Sourced from India\'s premier turmeric-growing belts and ground to perfection, this turmeric imparts a beautiful colour and warm, earthy flavour to every dish. No artificial colour, no filler — just pure turmeric.',
    specs: [
      { label: 'Category', val: 'Spice Powder' },
      { label: 'Origin', val: 'Maharashtra, India' },
      { label: 'Available Sizes', val: '100g, 200g, 500g, 1kg' },
      { label: 'Shelf Life', val: '18 months' },
      { label: 'Certification', val: 'FSSAI Certified' },
      { label: 'Packaging', val: 'Airtight Hygienic Pack' }
    ]
  },
  coriander: {
    title: 'Coriander Powder',
    cat: 'Powder',
    color: 'pf-green',
    icon: '🌿',
    desc: 'Our Coriander Powder is freshly stone-ground from premium coriander seeds, preserving the natural oils and giving it a uniquely fresh, citrusy aroma. Essential in Indian cooking, this powder blends seamlessly into curries, dals, chutneys and marinades, adding authentic depth of flavour.',
    specs: [
      { label: 'Category', val: 'Spice Powder' },
      { label: 'Origin', val: 'Rajasthan, India' },
      { label: 'Available Sizes', val: '100g, 200g, 500g, 1kg' },
      { label: 'Shelf Life', val: '12 months' },
      { label: 'Certification', val: 'FSSAI Certified' },
      { label: 'Packaging', val: 'Airtight Hygienic Pack' }
    ]
  },
  garam: {
    title: 'Garam Masala',
    cat: 'Blend',
    color: 'pf-brown',
    icon: '🫙',
    desc: 'Our signature Garam Masala is a masterfully crafted blend of warming whole spices — cardamom, clove, cinnamon, black pepper, bay leaf and more. Ground fresh to preserve fragrance and potency, this is the finishing touch that transforms a good dish into a great one.',
    specs: [
      { label: 'Category', val: 'Spice Blend' },
      { label: 'Contains', val: '12+ Premium Spices' },
      { label: 'Available Sizes', val: '50g, 100g, 200g, 500g' },
      { label: 'Shelf Life', val: '12 months' },
      { label: 'Certification', val: 'FSSAI Certified' },
      { label: 'Packaging', val: 'Airtight Hygienic Pack' }
    ]
  },
  kitchen: {
    title: 'Kitchen King Masala',
    cat: 'Blend',
    color: 'pf-orange',
    icon: '👑',
    desc: 'Kitchen King is our all-purpose masala blend designed to bring restaurant-quality flavour to home cooking. With a perfect balance of spices, it works beautifully with vegetables, paneer, rice dishes, pasta and more. One blend, endless possibilities — the true king of your kitchen.',
    specs: [
      { label: 'Category', val: 'Spice Blend' },
      { label: 'Use For', val: 'All-Purpose Cooking' },
      { label: 'Available Sizes', val: '50g, 100g, 200g' },
      { label: 'Shelf Life', val: '12 months' },
      { label: 'Certification', val: 'FSSAI Certified' },
      { label: 'Packaging', val: 'Airtight Hygienic Pack' }
    ]
  },
  sabji: {
    title: 'Sabji Masala',
    cat: 'Blend',
    color: 'pf-darkred',
    icon: '🥘',
    desc: 'Specially formulated for vegetable dishes, Pareta Sabji Masala enhances the natural flavours of vegetables without overpowering them. A careful blend of cumin, coriander, turmeric, chilli and aromatic spices makes every sabji taste like it was made with love and expertise.',
    specs: [
      { label: 'Category', val: 'Spice Blend' },
      { label: 'Best For', val: 'Vegetable Dishes' },
      { label: 'Available Sizes', val: '50g, 100g, 200g' },
      { label: 'Shelf Life', val: '12 months' },
      { label: 'Certification', val: 'FSSAI Certified' },
      { label: 'Packaging', val: 'Airtight Hygienic Pack' }
    ]
  }
};

function openModal(id) {
  const data = modalData[id];
  if (!data) return;

  const content = `
    <div class="modal-img ${data.color}">
      <div class="pp-inner">
        <span class="pp-brand" style="color:rgba(255,255,255,0.7)">Pareta Masale</span>
        <span class="gp-icon" style="font-size:3.5rem">${data.icon}</span>
        <span class="pp-name" style="font-size:1.1rem">${data.title}</span>
      </div>
    </div>
    <div class="modal-content">
      <h2>${data.title}</h2>
      <span class="modal-cat">${data.cat}</span>
      <p>${data.desc}</p>
      <div class="modal-specs">
        ${data.specs.map(s => `
          <div class="ms-item">
            <strong>${s.label}</strong>
            <span>${s.val}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  document.getElementById('modalContent').innerHTML = content;
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

// Close modal on Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeModal(); closeLightbox(); }
});

/* ---- GALLERY LIGHTBOX ---- */
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    const overlay = item.querySelector('.gi-overlay');
    const inner = item.querySelector('.gi-inner');
    if (!inner) return;

    const content = `
      <div style="
        width: min(90vw, 600px);
        height: min(80vh, 500px);
        border-radius: 16px;
        overflow: hidden;
        position: relative;
      ">
        <div style="
          width: 100%; height: 100%;
          background: ${getComputedStyle(inner).background};
          display: flex; align-items: center; justify-content: center;
        ">
          ${inner.innerHTML}
        </div>
        ${overlay ? `<div style="
          position: absolute; inset: 0;
          background: linear-gradient(0deg, rgba(0,0,0,0.6) 0%, transparent 60%);
          display: flex; flex-direction: column; justify-content: flex-end;
          padding: 24px; color: white;
        ">
          <h3 style="font-family:'Playfair Display',serif; font-size:1.5rem">${overlay.querySelector('h4')?.textContent || ''}</h3>
          <p style="opacity:0.8">${overlay.querySelector('p')?.textContent || ''}</p>
        </div>` : ''}
      </div>
    `;

    document.getElementById('lightboxContent').innerHTML = content;
    document.getElementById('lightbox').classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

/* ---- CONTACT FORM ---- */
function submitForm(e) {
  e.preventDefault();
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  const btn = form.querySelector('.form-submit');

  btn.textContent = 'Sending...';
  btn.disabled = true;

  // Simulate async submission
  setTimeout(() => {
    form.classList.add('hide');
    success.classList.add('show');
  }, 1200);
}

/* ---- SMOOTH SCROLL WITHIN HOME PAGE ---- */
document.querySelector('.scroll-hint')?.addEventListener('click', (e) => {
  e.preventDefault();
  const target = document.getElementById('about-preview');
  if (target) target.scrollIntoView({ behavior: 'smooth' });
});

/* ---- SPICE COLLECTION VISUAL FIX ---- */
// Build the dot row for the collection gallery item
document.querySelectorAll('.spice-collection-visual').forEach(el => {
  el.innerHTML = `
    <div class="sc-dots-row" style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-bottom:12px">
      <div class="sc-dot sc-red" style="width:50px;height:50px;border-radius:50%;background:radial-gradient(circle,#E74C3C,#8B1A1A);box-shadow:0 4px 12px rgba(0,0,0,0.3)"></div>
      <div class="sc-dot sc-yellow" style="width:50px;height:50px;border-radius:50%;background:radial-gradient(circle,#F5C842,#E8950A);box-shadow:0 4px 12px rgba(0,0,0,0.3)"></div>
      <div class="sc-dot sc-green" style="width:50px;height:50px;border-radius:50%;background:radial-gradient(circle,#52B788,#1A4A2E);box-shadow:0 4px 12px rgba(0,0,0,0.3)"></div>
      <div class="sc-dot sc-orange" style="width:50px;height:50px;border-radius:50%;background:radial-gradient(circle,#E67E22,#8B3A00);box-shadow:0 4px 12px rgba(0,0,0,0.3)"></div>
      <div class="sc-dot sc-brown" style="width:50px;height:50px;border-radius:50%;background:radial-gradient(circle,#A0672A,#4A2C0A);box-shadow:0 4px 12px rgba(0,0,0,0.3)"></div>
    </div>
    <span class="sc-label" style="color:rgba(255,255,255,0.7);font-size:0.85rem;font-weight:600;letter-spacing:0.08em">Pareta's Full Spice Range</span>
  `;
});

/* ---- PARALLAX HERO ---- */
let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      const hero = document.querySelector('.hero');
      if (hero && document.getElementById('page-home').classList.contains('active')) {
        const scrolled = window.scrollY;
        hero.style.backgroundPositionY = `${scrolled * 0.3}px`;
      }
      ticking = false;
    });
    ticking = true;
  }
}, { passive: true });

/* ---- INIT ON LOAD ---- */
document.addEventListener('DOMContentLoaded', () => {
  // Start on home page
  navigateTo('home');
});
