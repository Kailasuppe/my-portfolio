/* ════════════════════════════════════════
   KAILAS UPPE PORTFOLIO — script.js
════════════════════════════════════════ */

/* ──────────────────────────────────────
   1. DARK / LIGHT MODE
──────────────────────────────────────── */
const html = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');
const themeIcon   = document.getElementById('theme-icon');

const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
html.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('portfolio-theme', next);
  updateThemeIcon(next);
});

function updateThemeIcon(theme) {
  themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

/* ──────────────────────────────────────
   2. HAMBURGER MENU
──────────────────────────────────────── */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

/* ──────────────────────────────────────
   3. NAVBAR SCROLL EFFECT
──────────────────────────────────────── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.style.background = html.dataset.theme === 'dark'
      ? 'rgba(5,8,16,0.9)'
      : 'rgba(240,244,255,0.92)';
  } else {
    navbar.style.background = '';
  }
}, { passive: true });

/* ──────────────────────────────────────
   4. TYPING ANIMATION
──────────────────────────────────────── */
const phrases = [
  'Passionate Programmer',
  'Tech Learner',
  'Web Developer',
  'Problem Solver',
  'B.Tech CSE Student',
];

let phraseIdx = 0;
let charIdx   = 0;
let isDeleting = false;
const typedEl  = document.getElementById('typed-text');

function typeLoop() {
  const current = phrases[phraseIdx];

  if (isDeleting) {
    typedEl.textContent = current.slice(0, charIdx - 1);
    charIdx--;
  } else {
    typedEl.textContent = current.slice(0, charIdx + 1);
    charIdx++;
  }

  let delay = isDeleting ? 55 : 95;

  if (!isDeleting && charIdx === current.length) {
    delay = 1800;
    isDeleting = true;
  } else if (isDeleting && charIdx === 0) {
    isDeleting = false;
    phraseIdx = (phraseIdx + 1) % phrases.length;
    delay = 400;
  }

  setTimeout(typeLoop, delay);
}

typeLoop();

/* ──────────────────────────────────────
   5. SCROLL REVEAL
──────────────────────────────────────── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ──────────────────────────────────────
   6. SKILL BAR ANIMATION
──────────────────────────────────────── */
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bar = entry.target;
      const width = bar.dataset.width;
      // Slight delay so CSS reveal finishes first
      setTimeout(() => { bar.style.width = width + '%'; }, 300);
      skillObserver.unobserve(bar);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-bar-fill').forEach(bar => skillObserver.observe(bar));

/* ──────────────────────────────────────
   7. CERTIFICATE MODAL
──────────────────────────────────────── */
const modal     = document.getElementById('cert-modal');
const modalImg  = document.getElementById('modal-img');
const modalClose= document.getElementById('modal-close');

document.querySelectorAll('.cert-card').forEach(card => {
  card.addEventListener('click', () => {
    const src = card.dataset.src;
    if (src) {
      modalImg.src = src;
      modalImg.alt = 'Certificate';
    } else {
      // Placeholder: show a simple message when no real image
      modalImg.src = '';
      modalImg.alt = '';
    }
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});

function closeModal() {
  modal.classList.remove('open');
  document.body.style.overflow = '';
  modalImg.src = '';
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* ──────────────────────────────────────
   8. 3D INTERACTIVE CANVAS BACKGROUND
──────────────────────────────────────── */
(function () {
  const canvas = document.getElementById('bg-canvas');
  const ctx    = canvas.getContext('2d');

  let W, H, particles = [], mouse = { x: W / 2, y: H / 2 };
  const PARTICLE_COUNT = 110;
  const MAX_DIST       = 130;
  const MOUSE_RADIUS   = 180;

  // ── Resize
  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
    mouse.x = W / 2;
    mouse.y = H / 2;
  }

  window.addEventListener('resize', resize, { passive: true });
  resize();

  // ── Mouse / touch tracking
  window.addEventListener('mousemove', e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  }, { passive: true });

  window.addEventListener('touchmove', e => {
    if (e.touches.length) {
      mouse.x = e.touches[0].clientX;
      mouse.y = e.touches[0].clientY;
    }
  }, { passive: true });

  // ── Particle class
  class Particle {
    constructor() { this.reset(true); }

    reset(initial = false) {
      this.x  = Math.random() * W;
      this.y  = initial ? Math.random() * H : (Math.random() > 0.5 ? -10 : H + 10);
      this.z  = Math.random() * 1.5 + 0.4;   // "depth"
      this.vx = (Math.random() - 0.5) * 0.35 * this.z;
      this.vy = (Math.random() - 0.5) * 0.35 * this.z;
      this.r  = (Math.random() * 1.8 + 0.6) * this.z;
      this.baseAlpha = Math.random() * 0.55 + 0.15;
      this.alpha = this.baseAlpha;
      // Tint: bias towards accent colours
      const palette = ['56,217,245', '124,107,245', '245,107,188', '56,217,245'];
      this.color = palette[Math.floor(Math.random() * palette.length)];
    }

    update() {
      // Mouse repulsion
      const dx = this.x - mouse.x;
      const dy = this.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < MOUSE_RADIUS) {
        const force = (MOUSE_RADIUS - dist) / MOUSE_RADIUS;
        this.vx += (dx / dist) * force * 0.8;
        this.vy += (dy / dist) * force * 0.8;
      }

      // Velocity damping
      this.vx *= 0.985;
      this.vy *= 0.985;

      this.x += this.vx;
      this.y += this.vy;

      // Wrap
      if (this.x < -20) this.x = W + 20;
      if (this.x > W + 20) this.x = -20;
      if (this.y < -20) this.y = H + 20;
      if (this.y > H + 20) this.y = -20;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color},${this.alpha})`;
      ctx.fill();
    }
  }

  // ── Init
  for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

  // ── Get accent colour for lines based on theme
  function lineColor(alpha) {
    return html.dataset.theme === 'dark'
      ? `rgba(56,217,245,${alpha})`
      : `rgba(56,100,245,${alpha})`;
  }

  // ── Draw connections
  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d  = Math.sqrt(dx * dx + dy * dy);

        if (d < MAX_DIST) {
          const alpha = (1 - d / MAX_DIST) * 0.18;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = lineColor(alpha);
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }

      // Connect to mouse
      const mdx = particles[i].x - mouse.x;
      const mdy = particles[i].y - mouse.y;
      const md  = Math.sqrt(mdx * mdx + mdy * mdy);
      if (md < MOUSE_RADIUS * 1.1) {
        const alpha = (1 - md / (MOUSE_RADIUS * 1.1)) * 0.35;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = lineColor(alpha);
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  }

  // ── Floating geometric shapes (subtle)
  const shapes = Array.from({ length: 5 }, () => ({
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 60 + 30,
    rot: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.003,
    vx: (Math.random() - 0.5) * 0.06,
    vy: (Math.random() - 0.5) * 0.06,
    type: Math.random() > 0.5 ? 'triangle' : 'diamond',
    color: ['56,217,245', '124,107,245', '245,107,188'][Math.floor(Math.random() * 3)],
  }));

  function drawShape(s) {
    const px = (s.x / 100) * W;
    const py = (s.y / 100) * H;

    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(s.rot);
    ctx.strokeStyle = `rgba(${s.color},0.08)`;
    ctx.lineWidth = 1.2;

    if (s.type === 'triangle') {
      ctx.beginPath();
      ctx.moveTo(0, -s.size);
      ctx.lineTo(s.size * 0.866, s.size * 0.5);
      ctx.lineTo(-s.size * 0.866, s.size * 0.5);
      ctx.closePath();
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(0, -s.size * 0.7);
      ctx.lineTo(s.size * 0.5, 0);
      ctx.lineTo(0, s.size * 0.7);
      ctx.lineTo(-s.size * 0.5, 0);
      ctx.closePath();
      ctx.stroke();
    }

    ctx.restore();
  }

  function updateShapes() {
    shapes.forEach(s => {
      s.x += s.vx;
      s.y += s.vy;
      s.rot += s.rotSpeed;
      if (s.x < -5) s.x = 105;
      if (s.x > 105) s.x = -5;
      if (s.y < -5) s.y = 105;
      if (s.y > 105) s.y = -5;
    });
  }

  // ── Animation loop
  function loop() {
    ctx.clearRect(0, 0, W, H);

    // Background gradient overlay (very subtle)
    const grd = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 400);
    if (html.dataset.theme === 'dark') {
      grd.addColorStop(0, 'rgba(56,217,245,0.025)');
      grd.addColorStop(1, 'rgba(0,0,0,0)');
    } else {
      grd.addColorStop(0, 'rgba(56,100,245,0.04)');
      grd.addColorStop(1, 'rgba(0,0,0,0)');
    }
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, W, H);

    updateShapes();
    shapes.forEach(drawShape);

    particles.forEach(p => { p.update(); p.draw(); });
    drawConnections();

    requestAnimationFrame(loop);
  }

  loop();
})();

/* ──────────────────────────────────────
   9. SMOOTH SCROLL for nav links
──────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = document.getElementById('navbar').offsetHeight;
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ──────────────────────────────────────
   10. ACTIVE NAV LINK HIGHLIGHT
──────────────────────────────────────── */
const sections  = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => a.style.color = '');
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.style.color = 'var(--accent)';
    }
  });
}, { threshold: 0.45 });

sections.forEach(s => navObserver.observe(s));
