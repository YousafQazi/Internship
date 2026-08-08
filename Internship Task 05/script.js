// Header scroll state
const header = document.getElementById('siteHeader');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
});

// Mobile menu
const burger = document.getElementById('burgerBtn');
const menu = document.getElementById('mobileMenu');
const closeBtn = document.getElementById('closeMenu');
burger.addEventListener('click', () => menu.classList.add('open'));
closeBtn.addEventListener('click', () => menu.classList.remove('open'));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));

// Skill bars animate on scroll into view
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-fill').forEach(fill => {
        fill.style.width = fill.dataset.value + '%';
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });
const skillsWrap = document.getElementById('skillsWrap');
if (skillsWrap) skillObserver.observe(skillsWrap);

// Stat counters
const counters = document.querySelectorAll('.stat b[data-count]');
const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      let current = 0;
      const step = Math.max(1, Math.round(target / 60));
      const tick = () => {
        current += step;
        if (current >= target) { el.textContent = target; return; }
        el.textContent = current;
        requestAnimationFrame(tick);
      };
      tick();
      countObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => countObserver.observe(c));

// Testimonial slider
const slidesWrap = document.getElementById('tSlides');
const slides = slidesWrap.children.length;
let tIndex = 0;
function updateSlide() {
  slidesWrap.style.transform = `translateX(-${tIndex * 100}%)`;
}
document.getElementById('tNext').addEventListener('click', () => {
  tIndex = (tIndex + 1) % slides;
  updateSlide();
});
document.getElementById('tPrev').addEventListener('click', () => {
  tIndex = (tIndex - 1 + slides) % slides;
  updateSlide();
});
let autoSlide = setInterval(() => {
  tIndex = (tIndex + 1) % slides;
  updateSlide();
}, 5500);

// Service thumbnail follows the cursor on hover
document.querySelectorAll('.service-item').forEach(item => {
  const thumb = item.querySelector('.service-thumb');
  item.addEventListener('mousemove', (e) => {
    const rect = item.getBoundingClientRect();
    thumb.style.left = (e.clientX - rect.left) + 'px';
    thumb.style.top = (e.clientY - rect.top) + 'px';
  });
});