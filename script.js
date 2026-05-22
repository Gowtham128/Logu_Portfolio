// THEME TOGGLE
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('ph-theme');
if (savedTheme === 'dark') document.body.classList.add('dark');
themeToggle?.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark');
  localStorage.setItem('ph-theme', isDark ? 'dark' : 'light');
});

// SPLASH
const splash = document.getElementById('splash');
window.addEventListener('load', () => { setTimeout(() => splash.classList.add('hide'), 900); });

// SCROLL PROGRESS & PARALLAX EFFECT
const progress = document.getElementById('progress');
const heroImage = document.querySelector('.hero-image');
const parallaxSpeed = 0.3; // Adjust this value (0 to 1) for the desired speed

window.addEventListener('scroll', () => {
  // Scroll Progress
  const h = document.documentElement;
  const sc = h.scrollTop;
  const max = h.scrollHeight - h.clientHeight;
  progress.style.width = (sc / max) * 100 + '%';

  // Parallax Effect
  if (heroImage) {
    const yOffset = window.pageYOffset;
    const parallaxY = yOffset * parallaxSpeed;
    heroImage.style.transform = `translateY(${parallaxY}px)`;
  }
});

// =============================================
// CAMERA SHUTTER SCROLL NAVIGATION
// =============================================
const shutterTop = document.getElementById('shutterTop');
const shutterBottom = document.getElementById('shutterBottom');

document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (!id || id === '#') return;
    const targetSection = document.querySelector(id);
    if (!targetSection) return;
    
    e.preventDefault(); // Stop default scroll

    // 1. Close the Shutter
    shutterTop.classList.add('close-top');
    shutterBottom.classList.add('close-bottom');

    // 2. Wait for shutter to close (350ms), then snap to section
    setTimeout(() => {
      // Jump to the section instantly while screen is black
      targetSection.scrollIntoView({ behavior: 'auto', block: 'start' });
      
      // 3. Open the Shutter after a tiny delay
      setTimeout(() => {
        shutterTop.classList.remove('close-top');
        shutterBottom.classList.remove('close-bottom');
      }, 150); // Pause in the dark for cinematic effect
      
    }, 350); 
  });
});

// REVEAL ON SCROLL
const io = new IntersectionObserver((entries) => entries.forEach((en) => en.isIntersecting && en.target.classList.add('show')), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// HERO SHINE PARALLAX
const hero = document.getElementById('heroPhoto');
hero?.addEventListener('pointermove', (e) => {
  const r = hero.getBoundingClientRect();
  const mx = ((e.clientX - r.left) / r.width) * 100;
  const my = ((e.clientY - r.top) / r.height) * 100;
  hero.style.setProperty('--mx', mx + '%');
  hero.style.setProperty('--my', my + '%');
});

// FILTERABLE GALLERY
const filters = document.getElementById('filters');
const shots = [...document.querySelectorAll('.shot')];
filters?.addEventListener('click', (e) => {
  const btn = e.target.closest('.filter');
  if (!btn) return;
  filters.querySelectorAll('.filter').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const f = btn.dataset.filter;
  shots.forEach(s => {
    s.style.display = (f === 'all' || s.dataset.cat === f) ? '' : 'none';
  });
});

// LIGHTBOX (uses <img> tags)
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
document.getElementById('galleryGrid')?.addEventListener('click', (e) => {
  const shot = e.target.closest('.shot');
  if (!shot) return;
  const image = shot.querySelector('img');
  if (image) {
    lightboxImg.src = image.src;
    lightboxImg.alt = image.alt;
    lightbox.classList.add('open');
  }
});
lightbox?.addEventListener('click', () => {
  lightbox.classList.remove('open');
});

// CONTACT FORM (demo)
const form = document.getElementById('contactForm');
const msg = document.getElementById('formMsg');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  const ok = data.name && /.+@.+\..+/.test(data.email) && data.message?.length > 4;
  if (!ok) {
    msg.textContent = 'Please fill all fields correctly.';
    msg.style.color = '#e16464';
    return;
  }
  msg.textContent = 'Message sent — thank you!';
  msg.style.color = 'var(--sage)';
  form.reset();
});

// YEAR
document.getElementById('year').textContent = new Date().getFullYear();

// =============================================
// CUSTOM TRAILING CURSOR LOGIC
// =============================================
const cursorDot = document.getElementById('cursorDot');
const cursorOutline = document.getElementById('cursorOutline');

window.addEventListener('mousemove', (e) => {
  const posX = e.clientX;
  const posY = e.clientY;

  // The dot follows the mouse instantly
  cursorDot.style.left = `${posX}px`;
  cursorDot.style.top = `${posY}px`;

  // The outline follows with a smooth trailing animation
  cursorOutline.animate({
    left: `${posX}px`,
    top: `${posY}px`
  }, { duration: 500, fill: "forwards" });
});

// Add hover effect for clickable elements (buttons, links, gallery items)
const hoverables = document.querySelectorAll('a, button, .shot, .filter, input, textarea');
hoverables.forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursorOutline.style.width = '60px';
    cursorOutline.style.height = '60px';
    cursorOutline.style.backgroundColor = 'rgba(212, 163, 115, 0.15)'; // Light gold fill
  });
  
  el.addEventListener('mouseleave', () => {
    cursorOutline.style.width = '40px';
    cursorOutline.style.height = '40px';
    cursorOutline.style.backgroundColor = 'transparent';
  });
});