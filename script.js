/* ============================================
   CIT — Club Informatique & Télécom
   Main JavaScript
   ============================================ */

/* ── Particle Canvas ── */
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let W, H, pts = [];

function resizeCanvas() {
  W = canvas.width = canvas.offsetWidth;
  H = canvas.height = canvas.offsetHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Generate particles
for (let i = 0; i < 90; i++) {
  pts.push({
    x: Math.random() * 2000,
    y: Math.random() * 900,
    vx: (Math.random() - 0.5) * 0.25,
    vy: (Math.random() - 0.5) * 0.25,
    r: Math.random() * 1.5 + 0.3,
    a: Math.random()
  });
}

function drawParticles() {
  ctx.clearRect(0, 0, W, H);

  // Draw dots
  pts.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0) p.x = W;
    if (p.x > W) p.x = 0;
    if (p.y < 0) p.y = H;
    if (p.y > H) p.y = 0;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(0,245,255,${p.a * 0.4})`;
    ctx.fill();
  });

  // Draw connecting lines
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const dx = pts[i].x - pts[j].x;
      const dy = pts[i].y - pts[j].y;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d < 130) {
        ctx.beginPath();
        ctx.moveTo(pts[i].x, pts[i].y);
        ctx.lineTo(pts[j].x, pts[j].y);
        ctx.strokeStyle = `rgba(0,245,255,${(1 - d / 130) * 0.08})`;
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
    }
  }

  requestAnimationFrame(drawParticles);
}
drawParticles();

/* ── Animated Counter ── */
function animCount(el, target, suffix) {
  suffix = suffix || '';
  let startTime = null;
  const dur = 1800;

  function step(ts) {
    if (!startTime) startTime = ts;
    const progress = Math.min((ts - startTime) / dur, 1);
    const ease = 1 - Math.pow(1 - progress, 3);  // ease-out cubic

    el.textContent = Math.floor(ease * target) + (progress < 1 ? '' : suffix);

    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target + suffix;
  }
  requestAnimationFrame(step);
}

// Trigger counters when stats bar enters viewport
let counted = false;
const statsEl = document.querySelector('.stats');
const statsObs = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting && !counted) {
    counted = true;
    animCount(document.getElementById('s1'), 200, '+');
    animCount(document.getElementById('s2'), 5, '');
    animCount(document.getElementById('s3'), 30, '+');
  }
}, { threshold: 0.4 });
statsObs.observe(statsEl);

/* ── Scroll Reveal ── */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('revealed');
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

/* ── Active Nav Highlight ── */
const sections = document.querySelectorAll('[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current
      ? 'var(--accent)'
      : '';
  });
}, { passive: true });

// Initialize Lucide Icons
lucide.createIcons();
