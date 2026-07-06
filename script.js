/* ==========================================================================
   MOBIN SHAKERI — BACKEND DEVELOPER PORTFOLIO
   script.js — vanilla ES6+, Three.js r128
   ========================================================================== */

'use strict';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const CSS_VARS = getComputedStyle(document.documentElement);
const getVar = (name) => CSS_VARS.getPropertyValue(name).trim();

const COLORS = {
  accent: getVar('--accent') || '#D4AF37',
  accentHover: getVar('--accent-hover') || '#F5D76E',
  accentPressed: getVar('--accent-pressed') || '#B8952E',
  info: getVar('--info') || '#F5D76E',
  border: getVar('--border') || '#3F3F46',
};
const ACCENT_RGB = getVar('--accent-rgb') || '212,175,55';

/* ==========================================================================
   1. LOADING SCREEN — Terminal SSH Edition
      Types commands like a real SSH session. Progress bar tracks actual
      resource loading, not a fake timer. Adapts speed to connection.
   ========================================================================== */
function runLoader(onDone){
  const loader = document.getElementById('loader');
  const terminal = document.getElementById('loaderTerminal');
  const bar = document.getElementById('loaderBarFill');
  const percentEl = document.getElementById('loaderPercent');

  // ── Track REAL resource loading ──
  const tracked = Array.from(document.querySelectorAll('img, script[src], link[rel="stylesheet"]'));
  const totalRes = tracked.length + 1; // +1 for fonts
  var loadedRes = 0;
  var loadComplete = document.readyState === 'complete';

  tracked.forEach(function(el){
    if (el.complete || el.readyState === 'complete' || el.readyState === 4) loadedRes++;
    else {
      el.addEventListener('load', function(){ loadedRes++; });
      el.addEventListener('error', function(){ loadedRes++; }); // don't stall on broken assets
    }
  });
  document.fonts.ready.then(function(){ loadedRes++; });
  window.addEventListener('load', function(){ loadComplete = true; loadedRes = totalRes; });
  if (loadComplete) loadedRes = totalRes;

  var currentProgress = 0;

  // ── Smooth progress bar (driven by real resources) ──
  function updateProgress(){
    var clamped = Math.min(loadedRes, totalRes);
    var target = loadComplete ? 100 : Math.min(99, (clamped / totalRes) * 100);
    currentProgress += (target - currentProgress) * 0.15;
    if (loadComplete && currentProgress > 99.5) currentProgress = 100;
    var val = Math.floor(currentProgress);
    bar.style.width = val + '%';
    percentEl.textContent = val + '%';
    if (currentProgress < 100 || !loadComplete) requestAnimationFrame(updateProgress);
  }

  // ── Terminal SSH sequence ──
  function termLine(html){ var d = document.createElement('div'); d.className = 'term-line'; d.innerHTML = html; return d; }

  function autoScroll(){ terminal.scrollTop = terminal.scrollHeight; }

  function sleep(ms){ return new Promise(function(r){ setTimeout(r, ms); }); }

  async function typeLine(el, text, speed){
    var content = el.innerHTML;
    for (var i = 0; i < text.length; i++){
      el.innerHTML = content + text.substring(0, i + 1) + '<span class="term-cursor">_</span>';
      autoScroll();
      await sleep(speed);
    }
    el.innerHTML = content + text;
  }

  async function playTerminal(){
    if (prefersReducedMotion) {
      // Instant — no typing animation
      terminal.innerHTML = [
        '<span class="term-prompt">$</span> ssh mobin@resume.shakeri.dev',
        '<span class="term-dim">Connecting to resume.shakeri.dev...</span>',
        '<span class="term-dim">Authenticating using public key...</span>',
        '<span class="term-ok">Access granted.</span>',
        '<span class="term-header-box">Welcome, Mobin Shakeri. System operational.</span>',
        '<span class="term-prompt">$</span> cat /etc/motd',
        '<span class="term-accent">╔══════════════════════════════════╗</span>',
        '<span class="term-accent">║</span>   Mobin Shakeri — Backend Engineer   <span class="term-accent">║</span>',
        '<span class="term-accent">╚══════════════════════════════════╝</span>',
        '<span class="term-prompt">$</span> loading modules...',
        '  <span class="term-ok">[OK]</span> About',
        '  <span class="term-ok">[OK]</span> Tech Stack',
        '  <span class="term-ok">[OK]</span> Skills',
        '  <span class="term-ok">[OK]</span> Projects',
        '  <span class="term-ok">[OK]</span> Experience',
        '  <span class="term-ok">[OK]</span> Contact',
      ].map(function(l){ return '<div class="term-line">' + l + '</div>'; }).join('');
      autoScroll();
      while (currentProgress < 100 || !loadComplete) await sleep(50);
      terminal.innerHTML += '<div class="term-line"><span class="term-prompt">$</span> <span class="term-ok">All systems operational. Welcome.</span></div>';
      autoScroll();
      await sleep(300);
      loader.classList.add('loader-hidden');
      onDone();
      return;
    }

    terminal.innerHTML = '';
    var fast = loadComplete;

    function isFast(){ return loadComplete || currentProgress > 90; }

    // ── SSH connection ──
    var line1 = termLine('<span class="term-prompt">$</span> ');
    terminal.appendChild(line1);
    await typeLine(line1, 'ssh mobin@resume.shakeri.dev', isFast() ? 2 : 20);
    await sleep(isFast() ? 10 : 160);

    terminal.appendChild(termLine('<span class="term-dim">Connecting to resume.shakeri.dev...</span>'));
    autoScroll(); await sleep(isFast() ? 5 : 200);

    terminal.appendChild(termLine('<span class="term-dim">Authenticating using public key...</span>'));
    autoScroll(); await sleep(isFast() ? 5 : 140);

    terminal.appendChild(termLine('<span class="term-ok">Access granted.</span>'));
    autoScroll(); await sleep(isFast() ? 5 : 100);

    terminal.appendChild(termLine('<span class="term-header-box">Welcome, Mobin Shakeri. System operational.</span>'));
    autoScroll(); await sleep(isFast() ? 10 : 200);

    // ── MOTD (message of the day) ──
    var lineMotd = termLine('<span class="term-prompt">$</span> ');
    terminal.appendChild(lineMotd);
    await typeLine(lineMotd, 'cat /etc/motd', isFast() ? 1 : 18);
    await sleep(isFast() ? 5 : 120);

    terminal.appendChild(termLine('<span class="term-accent">╔══════════════════════════════════╗</span>'));
    autoScroll(); await sleep(isFast() ? 2 : 40);
    terminal.appendChild(termLine('<span class="term-accent">║</span>   Mobin Shakeri — Backend Dev   <span class="term-accent">║</span>'));
    autoScroll(); await sleep(isFast() ? 2 : 40);
    terminal.appendChild(termLine('<span class="term-accent">╚══════════════════════════════════╝</span>'));
    autoScroll(); await sleep(isFast() ? 8 : 160);

    // ── Loading modules ──
    var lineLoad = termLine('<span class="term-prompt">$</span> ');
    terminal.appendChild(lineLoad);
    await typeLine(lineLoad, 'loading modules...', isFast() ? 1 : 18);
    await sleep(isFast() ? 3 : 100);

    var modules = ['About', 'Tech Stack', 'Skills', 'Projects', 'Experience', 'Contact'];
    for (var m = 0; m < modules.length; m++){
      terminal.appendChild(termLine('  <span class="term-ok">[OK]</span> ' + modules[m]));
      autoScroll();
      await sleep(isFast() ? 2 : (60 + Math.random() * 80));
    }

    // ── Final blinking prompt ──
    var finalLine = termLine('<span class="term-prompt">$</span> <span class="term-cursor">_</span>');
    terminal.appendChild(finalLine);
    autoScroll();

    // ── Wait for REAL page load to complete ──
    while (currentProgress < 100 || !loadComplete){
      await sleep(50);
    }

    // ── Grand finale ──
    finalLine.innerHTML = '<span class="term-prompt">$</span> <span class="term-ok">All systems operational. Welcome.</span>';
    autoScroll();
    await sleep(400);

    loader.classList.add('loader-hidden');
    onDone();
  }

  requestAnimationFrame(updateProgress);
  playTerminal();
}

/* ==========================================================================
   2. CUSTOM CURSOR
   ========================================================================== */
function initCursor(){
  if (window.matchMedia('(hover: none)').matches) return;
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  let mx = window.innerWidth/2, my = window.innerHeight/2;
  let rx = mx, ry = my;

  window.addEventListener('mousemove', (e) => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px'; dot.style.top = my + 'px';
  });

  function raf(){
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
    requestAnimationFrame(raf);
  }
  raf();

  document.addEventListener('mouseover', (e) => {
    if (e.target.closest('[data-cursor="hover"]')) ring.classList.add('hover');
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest('[data-cursor="hover"]')) ring.classList.remove('hover');
  });
}

/* ==========================================================================
   3. NAVBAR
   ========================================================================== */
function initNavbar(){
  const navbar = document.getElementById('navbar');
  const burger = document.getElementById('navBurger');
  const mobileMenu = document.getElementById('mobileMenu');
  const backToTop = document.getElementById('backToTop');

  function onScroll(){
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 40);
    backToTop.classList.toggle('visible', y > 800);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  burger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => mobileMenu.classList.remove('open'));
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });

  // active section indicator
  const navLinks = document.querySelectorAll('.nav-links a[data-nav]');
  const sections = Array.from(navLinks).map(a => document.getElementById(a.dataset.nav)).filter(Boolean);
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const id = entry.target.id;
      const link = document.querySelector(`.nav-links a[data-nav="${id}"]`);
      if (!link) return;
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    });
  }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });
  sections.forEach(s => io.observe(s));
}

/* ==========================================================================
   4. MAGNETIC BUTTONS
   ========================================================================== */
function initMagneticButtons(){
  if (prefersReducedMotion) return;
  document.querySelectorAll('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width/2;
      const y = e.clientY - rect.top - rect.height/2;
      btn.style.transform = `translate(${x*0.18}px, ${y*0.35}px)`;
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
  });
}

/* ==========================================================================
   5. SCROLL REVEAL
   ========================================================================== */
function initScrollReveal(){
  const items = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  if (prefersReducedMotion){
    items.forEach(i => i.classList.add('in-view'));
    return;
  }

  const io = new IntersectionObserver((entries) => {
    var staggerIdx = 0;
    entries.forEach(function(entry){
      if (!entry.isIntersecting) return;
      var delay = staggerIdx++ * 150;
      setTimeout(function(){
        entry.target.classList.add('in-view');
      }, delay);
      io.unobserve(entry.target);
    });
  }, { threshold: 0.15 });
  items.forEach(i => io.observe(i));
}

/* ==========================================================================
   6. STAT COUNTERS
   ========================================================================== */
function initCounters(){
  const nums = document.querySelectorAll('.stat-num');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const duration = 1400;
      const start = performance.now();
      function step(now){
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(eased * target);
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      io.unobserve(el);
    });
  }, { threshold: 0.6 });
  nums.forEach(n => io.observe(n));
}

/* ==========================================================================
   7. AMBIENT BACKGROUND PARTICLES (2D canvas, whole page)
   ========================================================================== */
function initBackgroundParticles(){
  const canvas = document.getElementById('bg-particles');
  const ctx = canvas.getContext('2d');
  let w, h, particles = [];
  let running = true;

  function resize(){
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  ctx.font = '14px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const COUNT = prefersReducedMotion ? 0 : Math.min(70, Math.floor(w / 22));
  for (let i = 0; i < COUNT; i++){
    particles.push({
      x: Math.random()*w, y: Math.random()*h,
      ch: Math.random() < 0.5 ? '0' : '1',
      vx: (Math.random()-0.5)*0.15,
      vy: (Math.random()-0.5)*0.15,
      a: Math.random()*0.5 + 0.15,
    });
  }

  function draw(){
    if (!running) { requestAnimationFrame(draw); return; }
    ctx.clearRect(0,0,w,h);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
      if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
      ctx.fillStyle = `rgba(${ACCENT_RGB},${p.a})`;
      ctx.fillText(p.ch, p.x, p.y);
    });
    requestAnimationFrame(draw);
  }
  document.addEventListener('visibilitychange', () => { running = !document.hidden; });
  requestAnimationFrame(draw);
}

/* ==========================================================================
   8. HERO — SPARSE BINARY CANVAS WITH MOUSE WAVE
   A light scattering of 0 and 1 characters that gently part when the
   mouse passes through — like a subtle ripple in calm water.
   ========================================================================== */
function initHeroScene(){
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const isMobile = window.innerWidth < 900;
  const CHAR_COUNT = isMobile ? 45 : 80;
  const REPEL_RADIUS = isMobile ? 100 : 160;
  const REPEL_FORCE = isMobile ? 2.5 : 3.5;
  const SPRING = 0.015;
  const DAMPING = 0.92;

  var w, h;
  var chars = [];
  var mouseX = -999, mouseY = -999;
  var running = true;
  var time = 0;

  function resize(){
    w = canvas.width = canvas.clientWidth;
    h = canvas.height = canvas.clientHeight;
    for (var i = 0; i < chars.length; i++){
      var c = chars[i];
      if (c.baseX > w || c.baseY > h){
        c.baseX = Math.random() * w * 0.9 + w * 0.05;
        c.baseY = Math.random() * h * 0.85 + h * 0.08;
        c.x = c.baseX; c.y = c.baseY;
      }
    }
  }

  for (var i = 0; i < CHAR_COUNT; i++){
    chars.push({
      baseX: 0, baseY: 0,
      x: 0, y: 0,
      vx: 0, vy: 0,
      ch: Math.random() < 0.5 ? '0' : '1',
      size: 13 + Math.random() * 10,
      opacity: 0.08 + Math.random() * 0.12,
      // slow autonomous drift — each char gently floats
      phaseX: Math.random() * Math.PI * 2,
      phaseY: Math.random() * Math.PI * 2,
      driftSpeed: 0.0003 + Math.random() * 0.0007,
      driftAmp: 2 + Math.random() * 5
    });
  }
  resize();
  for (var i = 0; i < chars.length; i++){
    chars[i].baseX = Math.random() * w * 0.9 + w * 0.05;
    chars[i].baseY = Math.random() * h * 0.85 + h * 0.08;
    chars[i].x = chars[i].baseX;
    chars[i].y = chars[i].baseY;
  }

  window.addEventListener('resize', resize);

  var heroEl = document.getElementById('hero');
  heroEl.addEventListener('mousemove', function(e){
    mouseX = e.clientX;
    mouseY = e.clientY;
  });
  heroEl.addEventListener('mouseleave', function(){
    mouseX = -999; mouseY = -999;
  });

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  function draw(){
    if (!running) { requestAnimationFrame(draw); return; }

    // transparent background — no black fill, let site bg show through
    ctx.clearRect(0, 0, w, h);
    time++;

    for (var i = 0; i < chars.length; i++){
      var c = chars[i];

      // gentle autonomous drift via sine wave on base position
      var driftX = Math.sin(time * c.driftSpeed + c.phaseX) * c.driftAmp;
      var driftY = Math.cos(time * c.driftSpeed + c.phaseY) * c.driftAmp;

      // spring force toward drifting base
      c.vx += (c.baseX + driftX - c.x) * SPRING;
      c.vy += (c.baseY + driftY - c.y) * SPRING;

      // mouse repulsion
      var dx = c.x - mouseX;
      var dy = c.y - mouseY;
      var dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < REPEL_RADIUS && dist > 0.5){
        var force = (REPEL_RADIUS - dist) / REPEL_RADIUS * REPEL_FORCE;
        c.vx += (dx / dist) * force;
        c.vy += (dy / dist) * force;
      }

      c.vx *= DAMPING;
      c.vy *= DAMPING;
      c.x += c.vx;
      c.y += c.vy;

      ctx.font = c.size + 'px "JetBrains Mono", monospace';
      ctx.fillStyle = 'rgba(' + ACCENT_RGB + ',' + c.opacity.toFixed(2) + ')';
      ctx.fillText(c.ch, c.x, c.y);
    }

    requestAnimationFrame(draw);
  }

  document.addEventListener('visibilitychange', function(){ running = !document.hidden; });
  requestAnimationFrame(draw);
}

/* ---- hero text stagger entrance ---- */
function initHeroTextEntrance(){
  // name + tagline + eyebrow + subtitle + buttons + stats — cinematic entrance
  var groups = [
    { sel: '.hero-title .line:first-child', y: 40, blur: 8, delay: 0.15 },
    { sel: '.hero-title-accent',            y: 30, blur: 4, delay: 0.40 },
    { sel: '.hero-content .eyebrow',        y: 20, blur: 0, delay: 0.65 },
    { sel: '.hero-content .hero-sub',       y: 24, blur: 0, delay: 0.80 },
    { sel: '.hero-content .hero-cta',       y: 24, blur: 0, delay: 0.95 },
    { sel: '.hero-content .hero-stats',     y: 20, blur: 0, delay: 1.10 },
  ];
  groups.forEach(function(g){
    var el = document.querySelector(g.sel);
    if (!el) return;
    el.style.opacity = '0';
    el.style.transform = 'translateY(' + g.y + 'px)';
    if (g.blur > 0) el.style.filter = 'blur(' + g.blur + 'px)';
    el.style.transition = 'opacity 1s var(--ease-out) ' + g.delay + 's, transform 1s var(--ease-out) ' + g.delay + 's' + (g.blur > 0 ? ', filter 1s var(--ease-out) ' + g.delay + 's' : '');
    setTimeout(function(){
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
      if (g.blur > 0) el.style.filter = 'blur(0)';
    }, 80);
  });
}

/* ==========================================================================
   9. ABOUT — BACKGROUND "ABOUT ME" TEXT ANIMATION
   Large semi-transparent text in the background. Each letter flies in
   from alternating top/bottom directions on scroll, and flies out on exit.
   ========================================================================== */
function initAboutBgText(){
  const section = document.getElementById('about');
  const container = document.getElementById('aboutBgText');
  if (!section || !container) return;

  var chars = container.querySelectorAll('.abt-char');
  if (!chars.length) return;

  chars.forEach(function(ch){
    var dir = ch.getAttribute('data-dir') || 'top';
    ch.classList.add(dir);
  });

  var progress = 0;
  var targetProgress = 0;
  var rafId = null;
  var needsUpdate = true;

  function updateProgress(){
    needsUpdate = true;
    // restart RAF if it was paused at a boundary
    if (!rafId) rafId = requestAnimationFrame(applyProgress);
  }

  function computeTarget(){
    var rect = section.getBoundingClientRect();
    var vh = window.innerHeight;
    var raw = (vh - rect.top) / (vh + rect.height);
    targetProgress = Math.max(0, Math.min(1, raw));
  }

  function applyProgress(){
    if (needsUpdate){
      computeTarget();
      needsUpdate = false;
    }

    // smooth lerp toward target — one-shot: progress only goes up, never down
    progress += (targetProgress - progress) * 0.12;
    if (Math.abs(targetProgress - progress) < 0.0005) progress = targetProgress;

    chars.forEach(function(ch, i){
      var threshold = 0.04 + i * 0.03;
      if (progress > threshold || ch.classList.contains('in-place')){
        ch.classList.add('in-place');
      }
    });

    // pause RAF when all chars are placed or settled at zero
    var allPlaced = Array.from(chars).every(function(ch){ return ch.classList.contains('in-place'); });
    var settled = Math.abs(targetProgress - progress) < 0.0005 && (targetProgress < 0.001 || allPlaced);
    if (settled){
      rafId = null;
      return;
    }

    rafId = requestAnimationFrame(applyProgress);
  }

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
  rafId = requestAnimationFrame(applyProgress);
}

/* ==========================================================================
   10. FOOTER — subtle particle field
   ========================================================================== */
function initFooterScene(){
  const canvas = document.getElementById('footer-canvas');
  if (!window.THREE || !canvas) return;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, canvas.clientWidth/canvas.clientHeight, 0.1, 50);
  camera.position.z = 8;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);

  const COUNT = 90;
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(COUNT*3);
  for (let i=0;i<COUNT;i++){
    pos[i*3] = (Math.random()-0.5)*14;
    pos[i*3+1] = (Math.random()-0.5)*5;
    pos[i*3+2] = (Math.random()-0.5)*4;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos,3));
  const mat = new THREE.PointsMaterial({ color: new THREE.Color(COLORS.accent), size: 0.03, transparent:true, opacity:0.35 });
  const points = new THREE.Points(geo, mat);
  scene.add(points);

  function resize(){
    const w = canvas.clientWidth, h = canvas.clientHeight;
    camera.aspect = w/h; camera.updateProjectionMatrix();
    renderer.setSize(w,h,false);
  }
  window.addEventListener('resize', resize);
  resize();

  let running = true;
  document.addEventListener('visibilitychange', () => { running = !document.hidden; });
  function animate(){
    requestAnimationFrame(animate);
    if (!running || prefersReducedMotion) return;
    points.rotation.y += 0.0006;
    renderer.render(scene, camera);
  }
  animate();
}

/* ==========================================================================
   11. CONTENT DATA + INJECTION
   ========================================================================== */
const SI = (name) => `https://cdn.simpleicons.org/${name}/${COLORS.accent.replace('#','')}`;

const TECH_STACK = [
  { name: 'Python', icon: 'python' },
  { name: 'JavaScript', icon: 'javascript' },
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'C#', icon: 'dotnet' },
  { name: 'Java', icon: 'openjdk' },
  { name: 'Django', icon: 'django' },
  { name: 'Node.js', icon: 'nodedotjs' },
  { name: 'NestJS', icon: 'nestjs' },
  { name: 'Express', icon: 'express' },
  { name: 'PostgreSQL', icon: 'postgresql' },
  { name: 'MongoDB', icon: 'mongodb' },
  { name: 'MySQL', icon: 'mysql' },
  { name: 'Redis', icon: 'redis' },
  { name: 'Elasticsearch', icon: 'elasticsearch' },
  { name: 'Docker', icon: 'docker' },
  { name: 'Linux', icon: 'linux' },
  { name: 'RabbitMQ', icon: 'rabbitmq' },
  { name: 'Git', icon: 'git' },
  { name: 'GitHub', icon: 'github' },
  { name: 'GitLab', icon: 'gitlab' },
  { name: 'HTML5', icon: 'html5' },
  { name: 'CSS3', icon: 'css' },
  { name: 'n8n', icon: 'n8n' },
  { name: 'Socket.IO', icon: 'socketdotio' }
];

const SKILLS = [
  { title: 'English', icon: '🌐', items: ['B2 — Upper Intermediate'], lang: true, scores: [
    { label: 'Reading', value: 4.0 },
    { label: 'Writing', value: 3.5 },
    { label: 'Speaking', value: 4.0 },
    { label: 'Listening', value: 4.0 },
    { label: 'Grammar', value: 3.5 },
  ]},
  { title: 'Languages', icon: '⌘', items: ['Python','JavaScript','TypeScript','C#','Java'] },
  { title: 'Backend Frameworks', icon: '⚙', items: ['Django','Django REST Framework','Express.js','NestJS','Node.js'] },
  { title: 'Databases', icon: '◈', items: ['PostgreSQL','MongoDB','MySQL','Redis','Elasticsearch'] },
  { title: 'DevOps & Infrastructure', icon: '⌬', items: ['Docker','Linux','RabbitMQ'] },
  { title: 'System Design', icon: '⬡', items: ['Microservices','Event-Driven','CQRS & Event Sourcing','RESTful API Design','Domain-Driven Design','Message Queues'] },
  { title: 'Version Control', icon: '⎇', items: ['Git','GitHub','GitLab'] },
  { title: 'Tools', icon: '✦', items: ['npm','Yarn','Socket.IO','n8n'] },
  { title: 'Design', icon: '◐', items: ['Adobe Photoshop','Adobe Illustrator','Adobe Premiere Pro'] },
];

const PROJECTS = [
  {
    title: 'Sampad Amirkabir — School Portal',
    desc: 'Official website for Iran\'s first independent Sampad vocational school, featuring news, events, galleries, and an admin dashboard — deployed with Docker on a production VPS.',
    tech: ['Django','PostgreSQL','Docker'],
    github: '#', demo: 'https://amirkabirvtsch.ir/',
  },
  {
    title: 'Distributed Task Queue Platform',
    desc: 'Production-grade job processing platform leveraging RabbitMQ for message brokering and Redis for caching — with automatic retries, dead-letter queues, and real-time monitoring.',
    tech: ['Node.js','NestJS','RabbitMQ','Redis','Docker'],
    github: '#', demo: '#',
  },
  {
    title: 'Multi-Tenant SaaS API',
    desc: 'Multi-tenant REST and WebSocket API with row-level security, per-tenant rate limiting, and unified authentication supporting both SSO and API key access patterns.',
    tech: ['Django','Django REST Framework','PostgreSQL','Socket.IO'],
    github: '#', demo: '#',
  },
  {
    title: 'Real-Time Analytics Pipeline',
    desc: 'High-throughput event ingestion pipeline processing millions of daily events into Elasticsearch, backed by a Redis caching layer that keeps dashboard queries under 50ms.',
    tech: ['Express.js','Elasticsearch','Redis','Docker','Linux'],
    github: '#', demo: '#',
  },
];

const EXPERIENCE = [
  { date: 'Mar 2026', role: '1st Place — Hamtatec Exhibition', company: 'Sampad Amirkabir Technical School', desc: 'Won first place at the school-wide tech exhibition with my team, showcasing a full-stack project built from the ground up.' },
  { date: 'Aug — Dec 2025', role: 'Backend Developer (Remote)', company: 'Arico B2B — Trading Platform', desc: 'Worked remotely with an experienced professional team on a B2B trading platform for 4 months. Contributed to real production features before the collaboration window closed.' },
  { date: 'Sep 2024 — Present', role: 'CS Student & Team Lead', company: 'Sampad Amirkabir Technical School', desc: 'Where I started building my own teams. Led my first group projects, gained hands-on experience, and turned classroom concepts into working software.' },
  { date: 'Mar 2023 — Mar 2024', role: 'Intern', company: 'Lotus Technology', desc: 'Where it all started. Spent a year learning web fundamentals, databases, and core development concepts alongside a supportive engineering team — the foundation everything else was built on.' },
];


const CONTACT_LINKS = [
  { label: 'Email', value: 'mobinshakeri.dev@gmail.com', href: 'mailto:mobinshakeri.dev@gmail.com', icon: 'mail' },
  { label: 'LinkedIn', value: 'linkedin.com/in/mobinshakeri', href: 'https://www.linkedin.com/in/mobinshakeri', icon: 'linkedin' },
  { label: 'GitLab', value: 'gitlab.com/mobin.skr', href: 'https://gitlab.com/mobin.skr', icon: 'gitlab' },
  { label: 'Telegram', value: 't.me/Onelittleboy', href: 'https://t.me/Onelittleboy', icon: 'telegram' },
  { label: 'Discord', value: 'discord.gg/mMCy8yVz', href: 'https://discord.gg/mMCy8yVz', icon: 'discord' },
  { label: 'Instagram', value: 'instagram.com/mobin.skr', href: 'https://www.instagram.com/mobin.skr', icon: 'instagram' },
  { label: 'Facebook', value: 'facebook.com/mobin.skr', href: 'https://www.facebook.com/mobin.skr', icon: 'facebook' },
];

const CONTACT_ICONS = {
  mail: '<path d="M2 5.5A1.5 1.5 0 013.5 4h17A1.5 1.5 0 0122 5.5v13a1.5 1.5 0 01-1.5 1.5h-17A1.5 1.5 0 012 18.5v-13zm2.2.5l7.8 5.6L19.8 6H4.2zM20 8.2l-7.4 5.3a1 1 0 01-1.2 0L4 8.2V18h16V8.2z"/>',
  linkedin: '<path d="M6.5 8.5H3V21h3.5V8.5zM4.75 3A2 2 0 103 5a2 2 0 001.75-2zM21 21h-3.5v-6.2c0-1.5-.55-2.5-1.9-2.5-1 0-1.6.68-1.87 1.34-.1.23-.12.55-.12.87V21H10.1s.05-11.3 0-12.5h3.5v1.77c.47-.72 1.3-1.75 3.16-1.75 2.3 0 4.03 1.5 4.03 4.73V21z"/>',
  gitlab: '<path d="M12 21.5l3.6-11.1H8.4L12 21.5zM4.3 10.4L2.5 15.9a.9.9 0 00.32 1L12 21.5l-7.7-11.1zm0 0h4.1L6 3.6a.42.42 0 00-.8 0L4.3 10.4zm15.4 0L21.5 15.9a.9.9 0 01-.33 1L12 21.5l7.7-11.1zm0 0h-4.1L18 3.6a.42.42 0 01.8 0l1.9 6.8z"/>',
  telegram: '<path d="M21.5 4.5L2.7 11.9c-1.2.5-1.2 1.2-.2 1.5l4.8 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.5l2.2-2.1 4.6 3.4c.8.5 1.4.2 1.6-.8l3-14c.3-1.2-.5-1.8-1.4-1.4zM8.7 14.4l9.6-6c.5-.3.9-.1.5.2l-8 7.6-.3 3.3-1.8-5.1z"/>',
  discord: '<path d="M20.3 5.4A17.5 17.5 0 0015.7 4l-.3.5c1.9.5 2.9 1.2 3.9 1.9-1.7-.8-3.4-1.5-6.3-1.5s-4.6.7-6.3 1.5c1-.7 2.2-1.5 3.9-1.9L10 4a17.5 17.5 0 00-4.6 1.4C3 9.6 2.3 13.6 2.6 17.6c1.9 1.4 3.8 2.2 5.6 2.8l.7-1.3c-1-.4-1.9-.9-2.7-1.4l.5-.4c2.3 1 4.8 1.6 7.3 1.6s5-.6 7.3-1.6l.5.4c-.8.5-1.7 1-2.7 1.4l.7 1.3c1.8-.6 3.7-1.4 5.6-2.8.4-4.7-.8-8.6-2.1-12.2zM9.3 15.3c-.9 0-1.6-.9-1.6-1.9s.7-1.9 1.6-1.9 1.6.9 1.6 1.9-.7 1.9-1.6 1.9zm5.4 0c-.9 0-1.6-.9-1.6-1.9s.7-1.9 1.6-1.9 1.6.9 1.6 1.9-.7 1.9-1.6 1.9z"/>',
  instagram: '<path d="M12 2.2c3.2 0 3.6 0 4.9.07 1.2.06 2 .25 2.6.5.7.28 1.2.6 1.7 1.15.5.5.85 1 1.13 1.7.25.6.44 1.4.5 2.6.06 1.3.07 1.7.07 4.9s0 3.6-.07 4.9c-.06 1.2-.25 2-.5 2.6a4.6 4.6 0 01-1.14 1.7 4.6 4.6 0 01-1.7 1.13c-.6.25-1.4.44-2.6.5-1.3.06-1.7.07-4.9.07s-3.6 0-4.9-.07c-1.2-.06-2-.25-2.6-.5a4.6 4.6 0 01-1.7-1.14 4.6 4.6 0 01-1.13-1.7c-.25-.6-.44-1.4-.5-2.6C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.9c.06-1.2.25-2 .5-2.6.27-.7.6-1.2 1.14-1.7A4.6 4.6 0 015.6 1.67c.6-.25 1.4-.44 2.6-.5C9.4 1.1 9.8 1.1 12 1.1zm0 1.8c-3.15 0-3.5 0-4.75.07-1.02.05-1.6.22-1.97.37-.5.19-.85.42-1.22.79-.37.37-.6.72-.79 1.22-.15.37-.32.95-.37 1.97C2.8 9.4 2.8 9.75 2.8 12.9s0 3.5.07 4.75c.05 1.02.22 1.6.37 1.97.19.5.42.85.79 1.22.37.37.72.6 1.22.79.37.15.95.32 1.97.37 1.25.06 1.6.07 4.75.07s3.5 0 4.75-.07c1.02-.05 1.6-.22 1.97-.37.5-.19.85-.42 1.22-.79.37-.37.6-.72.79-1.22.15-.37.32-.95.37-1.97.06-1.25.07-1.6.07-4.75s0-3.5-.07-4.75c-.05-1.02-.22-1.6-.37-1.97a3.4 3.4 0 00-.79-1.22 3.4 3.4 0 00-1.22-.79c-.37-.15-.95-.32-1.97-.37C15.5 3.8 15.15 3.8 12 3.8zm0 4.1a4.1 4.1 0 110 8.2 4.1 4.1 0 010-8.2zm0 1.8a2.3 2.3 0 100 4.6 2.3 2.3 0 000-4.6zm5.2-2a1 1 0 110 2 1 1 0 010-2z"/>',
  facebook: '<path d="M13.5 21v-8.1h2.7l.4-3.1h-3.1V7.8c0-.9.25-1.5 1.55-1.5H16.7V3.5c-.27-.04-1.2-.12-2.28-.12-2.26 0-3.8 1.38-3.8 3.9v2.5H8v3.1h2.62V21h2.88z"/>',
};

function injectStack(){
  const grid = document.getElementById('tech-grid');
  if (!grid) return;
  grid.innerHTML = TECH_STACK.map(t => `
    <div class="stack-card" data-cursor="hover">
      <div class="stack-icon"><img src="${SI(t.icon)}" alt="${t.name}" loading="lazy" /></div>
      <div class="stack-name">${t.name}</div>
    </div>
  `).join('');
}

function injectSkills(){
  const grid = document.getElementById('skillsGrid');
  grid.innerHTML = SKILLS.map(cat => {
    if (cat.lang && cat.scores){
      // English — large feature card with score bars
      var scoreBars = cat.scores.map(s => {
        var pct = (s.value / 5) * 100;
        return '<div class="lang-bar-row">' +
          '<span class="lang-bar-label">' + s.label + '</span>' +
          '<div class="lang-bar-track"><div class="lang-bar-fill" style="width:' + pct + '%"></div></div>' +
          '<span class="lang-bar-score">' + s.value.toFixed(1) + '/5</span>' +
          '</div>';
      }).join('');
      return '<div class="skill-card skill-lang reveal-up">' +
        '<div class="skill-card-top">' +
          '<span class="skill-icon">' + cat.icon + '</span>' +
          '<span class="skill-title">' + cat.title + '</span>' +
          '<span class="lang-badge">B2</span>' +
        '</div>' +
        '<p class="lang-subtitle">Upper Intermediate — CEFR</p>' +
        '<div class="lang-bars">' + scoreBars + '</div>' +
      '</div>';
    }
    return '<div class="skill-card reveal-up">' +
      '<div class="skill-card-top">' +
        '<span class="skill-icon">' + cat.icon + '</span>' +
        '<span class="skill-title">' + cat.title + '</span>' +
      '</div>' +
      '<div class="skill-tags">' +
        cat.items.map(i => '<span class="skill-tag">' + i + '</span>').join('') +
      '</div>' +
    '</div>';
  }).join('');
}

function injectProjects(){
  const list = document.getElementById('projectsList');
  list.innerHTML = PROJECTS.map((p, idx) => `
    <div class="project-card reveal-up">
      <div class="project-media">
        <div class="project-media-inner">// ${p.title.toLowerCase().replace(/\s+/g,'_')}.preview</div>
      </div>
      <div class="project-body">
        <div class="project-index">0${idx+1} / 0${PROJECTS.length}</div>
        <h3 class="project-title">${p.title}</h3>
        <p class="project-desc">${p.desc}</p>
        <div class="project-tech">${p.tech.map(t => `<span>${t}</span>`).join('')}</div>
        <div class="project-links">
          <a href="${p.github}" data-cursor="hover" target="_blank" rel="noopener">GitHub →</a>
          ${p.demo ? `<a href="${p.demo}" class="demo" data-cursor="hover" target="_blank" rel="noopener">Live Demo</a>` : ''}
        </div>
      </div>
    </div>
  `).join('');
}

function injectTimeline(){
  const el = document.getElementById('timeline');
  el.innerHTML = EXPERIENCE.map(e => `
    <div class="timeline-item reveal-up">
      <div class="timeline-dot"></div>
      <div class="timeline-date">${e.date}</div>
      <div class="timeline-role">${e.role}</div>
      <div class="timeline-company">${e.company}</div>
      <p class="timeline-desc">${e.desc}</p>
    </div>
  `).join('');
}


function injectContactLinks(){
  const el = document.getElementById('contactLinks');
  el.innerHTML = CONTACT_LINKS.map(c => `
    <a class="contact-link-card reveal-up" href="${c.href}" target="_blank" rel="noopener" data-cursor="hover">
      <div class="contact-link-icon"><svg viewBox="0 0 24 24">${CONTACT_ICONS[c.icon]}</svg></div>
      <div class="contact-link-text">
        <span class="contact-link-label">${c.label}</span>
        <span class="contact-link-value">${c.value}</span>
      </div>
    </a>
  `).join('');
}

function initContactForm(){
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    var name = encodeURIComponent(form.querySelector('[name="name"]').value.trim());
    var email = encodeURIComponent(form.querySelector('[name="email"]').value.trim());
    var subject = encodeURIComponent(form.querySelector('[name="subject"]').value.trim());
    var message = encodeURIComponent(form.querySelector('[name="message"]').value.trim());

    var body = 'From: ' + name + '%0D%0A' +
               'Email: ' + email + '%0D%0A%0D%0A' +
               message;

    var mailto = 'mailto:mobinshakeri.dev@gmail.com' +
                 '?subject=' + subject +
                 '&body=' + body;

    status.textContent = 'Opening your email client…';
    status.style.color = getVar('--text-muted');
    window.location.href = mailto;

    setTimeout(function() {
      status.textContent = '';
    }, 2000);
  });
}

/* ==========================================================================
   12. FOOTER YEAR
   ========================================================================== */
function initFooterYear(){
  document.getElementById('footerYear').textContent = new Date().getFullYear();
}

/* ==========================================================================
   13. NAV LOGO FLY-IN FROM LOADER
   ========================================================================== */
function flyLoaderLogoIntoNav(){
  const loaderLogo = document.getElementById('loaderLogo');
  const navLogo = document.getElementById('navLogo');
  if (!loaderLogo || !navLogo || prefersReducedMotion) return;
  const loaderRect = loaderLogo.getBoundingClientRect();
  const navRect = navLogo.getBoundingClientRect();
  const dx = navRect.left - loaderRect.left;
  const dy = navRect.top - loaderRect.top;
  const scale = navRect.width / loaderRect.width;
  loaderLogo.style.transform = `translate(${dx}px, ${dy}px) scale(${scale})`;
  loaderLogo.style.opacity = '0';
}

/* ==========================================================================
   INIT
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initFooterYear();
  injectStack();
  injectSkills();
  injectProjects();
  injectTimeline();
  injectContactLinks();
  initContactForm();
  initCursor();
  initNavbar();
  initMagneticButtons();
  initBackgroundParticles();
  initHeroScene();
  initAboutBgText();
  initFooterScene();

  runLoader(() => {
    flyLoaderLogoIntoNav();
    document.getElementById('app').classList.add('app-visible');
    initScrollReveal();
    initCounters();
    initHeroTextEntrance();
  });
});
