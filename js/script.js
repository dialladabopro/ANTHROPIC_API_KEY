/* ══════════════════════════════════════════════
   WOLF SPORT MANAGEMENT — Scripts
   ══════════════════════════════════════════════ */

// ── Sticky nav ──────────────────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

// ── Scroll-triggered fade-in ─────────────────────
const fadeEls = document.querySelectorAll(
  '.hero__left, .hero__card, .section-title, .agence__text, ' +
  '.service-card, .gallery__item, .stats__item, .faq__item, .footer__title'
);
fadeEls.forEach(el => el.classList.add('fade-in'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, 80 * (entry.target.dataset.delay || 0));
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

fadeEls.forEach((el, i) => {
  el.dataset.delay = i % 4;
  observer.observe(el);
});

// ── Smooth active nav link highlight ────────────
const sections = document.querySelectorAll('section[id], footer');
const navLinks = document.querySelectorAll('.nav__links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinks.forEach(link => {
        link.style.color = link.getAttribute('href') === `#${id}`
          ? 'var(--gold)'
          : '';
        link.style.opacity = link.getAttribute('href') === `#${id}`
          ? '1'
          : '';
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

// ── Stats counter animation ──────────────────────
const statsNumbers = document.querySelectorAll('.stats__number');

const countUp = (el) => {
  const target = parseInt(el.textContent.replace('+', ''), 10);
  const prefix = el.textContent.startsWith('+') ? '+' : '';
  let current = 0;
  const step = Math.ceil(target / 60);
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = prefix + current;
    if (current >= target) clearInterval(timer);
  }, 20);
};

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      countUp(entry.target);
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

statsNumbers.forEach(n => statsObserver.observe(n));
