// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Navbar scroll
const navbar = document.getElementById('navbar');
const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 24);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Mobile menu
const toggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
toggle.addEventListener('click', () => mobileMenu.classList.toggle('open'));
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.remove('open')));

// Hero parallax
const heroBg = document.getElementById('hero-bg');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (y < window.innerHeight) {
    heroBg.style.transform = `translateY(${y * 0.4}px) scale(${1 + y * 0.0005})`;
  }
}, { passive: true });

// Reveal on load (hero) and on scroll (other)
document.querySelectorAll('.hero .reveal').forEach(el => requestAnimationFrame(() => el.classList.add('in')));

const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.section .reveal, .section-title, .eyebrow, .service-card, .g-item, .stats > div').forEach(el => {
  el.classList.add('reveal');
  io.observe(el);
});

// Showcase slideshow (manual)
const slides = document.querySelectorAll('#slides .slide');
const labels = document.querySelectorAll('#slide-labels button');
const current = document.getElementById('slide-current');
document.getElementById('slide-total').textContent = String(slides.length).padStart(2, '0');
let index = 0;

function goTo(next) {
  if (next === index) return;
  const dir = next > index ? 1 : -1;
  const prev = slides[index];
  const nextEl = slides[next];
  // position incoming
  nextEl.classList.remove('is-active', 'is-exit-up');
  nextEl.classList.toggle('is-enter-from-top', dir === -1);
  // force reflow
  void nextEl.offsetWidth;
  nextEl.classList.remove('is-enter-from-top');
  nextEl.classList.add('is-active');
  // exit current
  prev.classList.remove('is-active');
  if (dir === 1) prev.classList.add('is-exit-up');

  labels[index].classList.remove('is-active');
  labels[next].classList.add('is-active');
  index = next;
  current.textContent = String(index + 1).padStart(2, '0');
}

document.getElementById('next-slide').addEventListener('click', () => goTo((index + 1) % slides.length));
document.getElementById('prev-slide').addEventListener('click', () => goTo((index - 1 + slides.length) % slides.length));
labels.forEach(btn => btn.addEventListener('click', () => goTo(parseInt(btn.dataset.i, 10))));
