// poem tabs
const tabs = document.querySelectorAll('.poem-tab');
const contents = document.querySelectorAll('.poem-content');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const idx = tab.dataset.poem;
    tabs.forEach(t => t.classList.remove('active'));
    contents.forEach(c => c.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById(`poem-${idx}`).classList.add('active');
  });
});

// nav shrink on scroll
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.style.padding = window.scrollY > 60 ? '0.7rem 3rem' : '1.2rem 3rem';
}, { passive: true });

// scroll reveal
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.project-card, .paint-item, .about-text p, .insta-text p').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// duplicate photo strip for seamless loop
const strip = document.querySelector('.photo-strip');
if (strip) {
  const clone = strip.innerHTML;
  strip.innerHTML += clone;
}
