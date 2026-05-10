/* ============================
   ISABELLE BROISE — script.js
   ============================ */

// ---- HEADER SCROLL ----
const header = document.getElementById('header');
if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  });
}

// ---- BURGER MENU ----
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
if (burger && nav) {
  burger.addEventListener('click', () => {
    nav.classList.toggle('open');
    const isOpen = nav.classList.contains('open');
    burger.querySelectorAll('span')[0].style.transform = isOpen ? 'rotate(45deg) translate(5px,5px)' : '';
    burger.querySelectorAll('span')[1].style.opacity = isOpen ? '0' : '';
    burger.querySelectorAll('span')[2].style.transform = isOpen ? 'rotate(-45deg) translate(5px,-5px)' : '';
  });
}

// ---- HERO IMAGE CLICK ----
document.querySelectorAll('.hero-img[data-href]').forEach(el => {
  el.addEventListener('click', () => {
    window.location.href = el.dataset.href;
  });
});

// ---- FADE IN OBSERVER ----
const fadeEls = document.querySelectorAll('.fade-in');
if (fadeEls.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  fadeEls.forEach(el => observer.observe(el));
}

// ---- ACTIVE NAV LINK ----
const currentPage = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-link').forEach(link => {
  const href = link.getAttribute('href');
  if (href && href.includes(currentPage) && currentPage !== '') {
    link.classList.add('active');
  }
});

// ---- LIGHTBOX ----
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-img');
const lbTitle = document.getElementById('lb-title');
const lbTech = document.getElementById('lb-tech');

let currentLbIndex = 0;
let currentItems = [];

function openLightbox(items, index) {
  currentItems = items;
  currentLbIndex = index;
  showLbItem(index);
  if (lightbox) lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function showLbItem(idx) {
  const item = currentItems[idx];
  if (!item || !lbImg) return;
  lbImg.src = item.src;
  lbImg.alt = item.title;
  if (lbTitle) lbTitle.textContent = item.title;
  if (lbTech) lbTech.textContent = item.tech;
}

function closeLightbox() {
  if (lightbox) lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

window.openLightbox = openLightbox;
window.closeLightbox = closeLightbox;

if (lightbox) {
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  const lbPrev = document.getElementById('lb-prev');
  const lbNext = document.getElementById('lb-next');
  if (lbPrev) lbPrev.addEventListener('click', () => {
    currentLbIndex = (currentLbIndex - 1 + currentItems.length) % currentItems.length;
    showLbItem(currentLbIndex);
  });
  if (lbNext) lbNext.addEventListener('click', () => {
    currentLbIndex = (currentLbIndex + 1) % currentItems.length;
    showLbItem(currentLbIndex);
  });
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') { currentLbIndex = (currentLbIndex - 1 + currentItems.length) % currentItems.length; showLbItem(currentLbIndex); }
    if (e.key === 'ArrowRight') { currentLbIndex = (currentLbIndex + 1) % currentItems.length; showLbItem(currentLbIndex); }
  });
}

// ---- GALLERY FILTER ----
const filterBtns = document.querySelectorAll('.filter-btn');
const gItems = document.querySelectorAll('.g-item[data-collection]');

function applyFilter(collection) {
  filterBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.collection === collection || (collection === 'all' && btn.dataset.collection === 'all'));
  });
  gItems.forEach(item => {
    const show = collection === 'all' || item.dataset.collection === collection;
    item.style.display = show ? '' : 'none';
  });
}

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => applyFilter(btn.dataset.collection));
});

// Auto-filter from URL param
if (filterBtns.length) {
  const params = new URLSearchParams(location.search);
  const coll = params.get('collection') || 'all';
  applyFilter(coll);
}
