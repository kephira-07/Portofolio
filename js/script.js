/* ==================== LOADER ==================== */
/* Don't block on window 'load' alone: a slow/unreachable CDN (fonts, three.js)
   would otherwise leave this overlay stuck forever, hiding all page content. */
(function initLoader() {
  const loaderFill = document.getElementById('loaderFill');
  const loader = document.getElementById('loader');
  let done = false;

  function finish() {
    if (done) return;
    done = true;
    loaderFill.style.transition = 'width 0.7s ease';
    requestAnimationFrame(() => { loaderFill.style.width = '100%'; });
    setTimeout(() => loader.classList.add('done'), 700);
  }

  window.addEventListener('load', finish);
  setTimeout(finish, 2500);
})();

/* ==================== CUSTOM CURSOR: MAGNETIC LINE ==================== */
const cursorLine = document.getElementById('cursorLine');
let mouseX = 0, mouseY = 0, lx = 0, ly = 0;
let lastX = 0, lastY = 0;
let angle = 0, targetAngle = 0;
let isLocked = false;

window.addEventListener('mousemove', (e) => {
  mouseX = e.clientX; mouseY = e.clientY;
});

function animateCursor() {
  lx += (mouseX - lx) * 0.18;
  ly += (mouseY - ly) * 0.18;

  const dx = mouseX - lastX;
  const dy = mouseY - lastY;
  if (Math.hypot(dx, dy) > 1.5) {
    targetAngle = Math.atan2(dy, dx) * (180 / Math.PI);
    lastX = mouseX; lastY = mouseY;
  }
  if (isLocked) targetAngle = 0;

  let diff = targetAngle - angle;
  diff = ((diff + 180) % 360 + 360) % 360 - 180;
  angle += diff * 0.15;

  cursorLine.style.left = lx + 'px';
  cursorLine.style.top = ly + 'px';
  cursorLine.style.transform = `translate(-50%, -50%) rotate(${angle}deg)`;

  requestAnimationFrame(animateCursor);
}
animateCursor();

document.querySelectorAll('a, button, .skill-card, .project-card, .cert-card, input, textarea').forEach(el => {
  el.addEventListener('mouseenter', () => { cursorLine.classList.add('locked'); isLocked = true; });
  el.addEventListener('mouseleave', () => { cursorLine.classList.remove('locked'); isLocked = false; });
});

/* ==================== MAGNETIC BUTTONS ==================== */
document.querySelectorAll('.magnetic').forEach(el => {
  const strength = 0.35;
  el.addEventListener('mousemove', (e) => {
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${relX * strength}px, ${relY * strength}px)`;
  });
  el.addEventListener('mouseleave', () => {
    el.style.transform = 'translate(0, 0)';
  });
});

/* ==================== PROGRESS BAR ==================== */
const progressBar = document.getElementById('progressBar');
function updateProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.height = (scrollTop / docHeight) * 100 + '%';
}

/* ==================== NAVBAR ==================== */
const navbar = document.getElementById('navbar');
const navLinks = document.getElementById('navLinks');
const navToggle = document.getElementById('navToggle');
const navPill = document.getElementById('navPill');
const backToTop = document.getElementById('backToTop');
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-link');
let navPillHovering = false;

function movePillTo(link) {
  if (!link || !navPill) return;
  navPill.style.width = link.offsetWidth + 'px';
  navPill.style.height = link.offsetHeight + 'px';
  navPill.style.left = link.offsetLeft + 'px';
  navPill.style.top = link.offsetTop + 'px';
}

function getActiveLink() {
  return document.querySelector('.nav-link.active') || navLinkEls[0];
}

let lastScrollY = window.scrollY;
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  backToTop.classList.toggle('visible', window.scrollY > 500);
  updateProgress();

  const scrollingDown = window.scrollY > lastScrollY;
  navbar.classList.toggle('nav-hidden', scrollingDown && window.scrollY > 120 && !navLinks.classList.contains('open'));
  lastScrollY = window.scrollY;

  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 140;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });
  navLinkEls.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
  if (!navPillHovering) movePillTo(getActiveLink());
});

navLinkEls.forEach(link => {
  link.addEventListener('mouseenter', () => { navPillHovering = true; movePillTo(link); });
});
navLinks.addEventListener('mouseleave', () => {
  navPillHovering = false;
  movePillTo(getActiveLink());
});

window.addEventListener('resize', () => movePillTo(getActiveLink()));
window.addEventListener('load', () => movePillTo(getActiveLink()));

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('active');
  navLinks.classList.toggle('open');
});
navLinkEls.forEach(link => link.addEventListener('click', () => {
  navToggle.classList.remove('active');
  navLinks.classList.remove('open');
}));

backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ==================== TYPED TEXT ==================== */
const roles = [
  'Data Analyst Junior',
  'Étudiante en L3 IA & Big Data',
  'Visualisation, KPIs & Suivi Territorial',
  'Développeuse Web & Analytique'
];
const typedEl = document.getElementById('typedText');
let roleIndex = 0, charIndex = 0, deleting = false;

function typeLoop() {
  const current = roles[roleIndex];
  if (!deleting) {
    charIndex++;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1600);
      return;
    }
  } else {
    charIndex--;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(typeLoop, deleting ? 35 : 65);
}
typeLoop();

/* ==================== SCROLL REVEAL (Intersection Observer) ==================== */
const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => revealObserver.observe(el));

/* Safety net: these elements start invisible (opacity/blur/clip-path) until JS
   flips them to .in-view. If the observer is ever slow or doesn't fire for a
   given element (odd viewport, throttled tab, etc.), force it after a beat
   rather than leaving the page permanently blank. */
setTimeout(() => {
  revealEls.forEach(el => el.classList.add('in-view'));
}, 2000);

/* ==================== COUNTER ANIMATION ==================== */
const counters = document.querySelectorAll('.stat-number');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 40));
      const tick = () => {
        current += step;
        if (current >= target) { el.textContent = target; return; }
        el.textContent = current;
        requestAnimationFrame(tick);
      };
      tick();
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObserver.observe(c));

/* ==================== ABOUT CARD 3D TILT ==================== */
const aboutCard = document.getElementById('aboutCard');
if (aboutCard) {
  const inner = aboutCard.querySelector('.about-card-inner');
  aboutCard.addEventListener('mousemove', (e) => {
    const rect = aboutCard.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    inner.style.transform = `rotateY(${x * 24}deg) rotateX(${-y * 24}deg)`;
  });
  aboutCard.addEventListener('mouseleave', () => {
    inner.style.transform = 'rotateY(0deg) rotateX(0deg)';
  });
}

/* ==================== PROJECT CARDS 3D TILT ==================== */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y / rect.height) - 0.5) * -12;
    const rotateY = ((x / rect.width) - 0.5) * 12;
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    card.style.setProperty('--mx', x + 'px');
    card.style.setProperty('--my', y + 'px');
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(900px) rotateX(0) rotateY(0) translateY(0)';
  });
});

/* ==================== CONTACT FORM (mailto) ==================== */
const contactForm = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    const body = `Nom: ${name}\nEmail: ${email}\n\n${message}`;
    window.location.href = `mailto:arielleahlonkoba@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    formNote.textContent = 'Votre client mail va s\'ouvrir pour envoyer le message. Merci !';
    contactForm.reset();
  });
}

/* ==================== FOOTER YEAR ==================== */
document.getElementById('year').textContent = new Date().getFullYear();

/* ==================== THREE.JS HERO BACKGROUND ==================== */
(function initHero3D() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const hero = document.querySelector('.hero');
  let width = hero.clientWidth, height = hero.clientHeight;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
  camera.position.z = 12;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width, height);

  /* --- Particle field --- */
  const particleCount = window.innerWidth < 768 ? 500 : 1200;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 30;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
  }
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particleMat = new THREE.PointsMaterial({
    color: 0x6b4327, size: 0.05, transparent: true, opacity: 0.55
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  /* --- Rotating geometric shapes --- */
  const group = new THREE.Group();
  const geometries = [
    new THREE.IcosahedronGeometry(1.4, 0),
    new THREE.OctahedronGeometry(1.1, 0),
    new THREE.TorusGeometry(0.9, 0.28, 16, 60),
    new THREE.TetrahedronGeometry(1.2, 0)
  ];
  const colors = [0x6b4327, 0xa9744d, 0x8a5232, 0xc99a54];
  const shapes = [];

  geometries.forEach((geo, i) => {
    const mat = new THREE.MeshBasicMaterial({
      color: colors[i], wireframe: true, transparent: true, opacity: 0.55
    });
    const mesh = new THREE.Mesh(geo, mat);
    const angle = (i / geometries.length) * Math.PI * 2;
    mesh.position.set(Math.cos(angle) * 4.6, Math.sin(angle) * 2.6, (Math.random() - 0.5) * 4);
    mesh.userData.speed = 0.15 + Math.random() * 0.25;
    group.add(mesh);
    shapes.push(mesh);
  });
  scene.add(group);

  /* --- Mouse parallax --- */
  let targetX = 0, targetY = 0;
  window.addEventListener('mousemove', (e) => {
    targetX = (e.clientX / window.innerWidth - 0.5) * 2;
    targetY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  const clock = new THREE.Clock();
  function animate() {
    const t = clock.getElapsedTime();

    shapes.forEach((mesh) => {
      mesh.rotation.x = t * mesh.userData.speed;
      mesh.rotation.y = t * mesh.userData.speed * 0.8;
    });

    group.rotation.y += (targetX * 0.4 - group.rotation.y) * 0.02;
    group.rotation.x += (-targetY * 0.3 - group.rotation.x) * 0.02;

    particles.rotation.y = t * 0.02;

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }
  animate();

  window.addEventListener('resize', () => {
    width = hero.clientWidth;
    height = hero.clientHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  });
})();
