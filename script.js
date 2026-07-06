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
   1. LOADING SCREEN
   ========================================================================== */
function runLoader(onDone){
  const loader = document.getElementById('loader');
  const bar = document.getElementById('loaderBarFill');
  const percentEl = document.getElementById('loaderPercent');
  const lines = Array.from(document.querySelectorAll('.loader-line'));
  const totalDuration = 2000;
  const stepCount = lines.length;
  const stepDuration = totalDuration / stepCount;

  let currentStep = -1;
  const startTime = performance.now();

  function activateStep(i){
    lines.forEach((l, idx) => {
      if (idx < i) l.classList.add('done');
      if (idx === i) l.classList.add('active');
    });
  }

  function tick(now){
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / totalDuration, 1);
    bar.style.width = (progress * 100).toFixed(0) + '%';
    percentEl.textContent = Math.round(progress * 100) + '%';

    const step = Math.min(Math.floor(elapsed / stepDuration), stepCount - 1);
    if (step !== currentStep){
      currentStep = step;
      activateStep(step);
    }

    if (progress < 1){
      requestAnimationFrame(tick);
    } else {
      lines.forEach(l => l.classList.add('done'));
      setTimeout(() => {
        loader.classList.add('loader-hidden');
        onDone();
      }, 260);
    }
  }
  requestAnimationFrame(tick);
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
  const items = document.querySelectorAll('.reveal-up');
  if (prefersReducedMotion){
    items.forEach(i => i.classList.add('in-view'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting){
        setTimeout(() => entry.target.classList.add('in-view'), (idx % 6) * 70);
        io.unobserve(entry.target);
      }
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
   8. HERO — GLOBAL REQUEST NETWORK
   A wireframe globe with high-speed request beams flying between
   distributed points — the backend that connects the world.
   ========================================================================== */
function initHeroScene(){
  const canvas = document.getElementById('hero-canvas');
  if (!canvas || !window.THREE) return;
  const isMobile = window.innerWidth < 900;

  const accentC = new THREE.Color(COLORS.accent);

  /* ---- setup ---- */
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#09090B');
  scene.fog = new THREE.Fog(0x09090B, 6, 30);

  const GLOBE_R = isMobile ? 2.2 : 2.8;
  const GLOBE_X = isMobile ? 2.5 : 4.5;
  const GLOBE_Y = 0.15;

  const camera = new THREE.PerspectiveCamera(45, canvas.clientWidth/canvas.clientHeight, 0.1, 50);
  camera.position.set(GLOBE_X - 1, GLOBE_Y + 0.8, isMobile ? 10 : 9);
  camera.lookAt(GLOBE_X, GLOBE_Y, 0);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !isMobile, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);

  /* ---- lighting ---- */
  scene.add(new THREE.AmbientLight(0x1a1612, 0.5));

  var keyLight = new THREE.PointLight(0xffc97a, 1.6, 18, 1.5);
  keyLight.position.set(GLOBE_X + 3, 3, 4);
  scene.add(keyLight);

  var fillLight = new THREE.PointLight(0xffb866, 0.4, 14, 2);
  fillLight.position.set(GLOBE_X - 4, 2, 5);
  scene.add(fillLight);

  var rimLight = new THREE.PointLight(0xD4AF37, 0.45, 10, 2);
  rimLight.position.set(GLOBE_X, -2, -4);
  scene.add(rimLight);

  /* ---- background stars ---- */
  var starCount = isMobile ? 120 : 300;
  var starGeo = new THREE.BufferGeometry();
  var starPos = new Float32Array(starCount * 3);
  for (var si = 0; si < starCount; si++){
    starPos[si*3]   = GLOBE_X - 8 + Math.random() * 16;
    starPos[si*3+1] = -5 + Math.random() * 10;
    starPos[si*3+2] = -7 + Math.random() * 14;
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  var starMat = new THREE.PointsMaterial({ color: 0xcccccc, size: 0.04, transparent: true, opacity: 0.4, depthWrite: false });
  var stars = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  /* ---- globe group ---- */
  var globeGroup = new THREE.Group();
  globeGroup.position.set(GLOBE_X, GLOBE_Y, 0);
  scene.add(globeGroup);

  /* ---- globe wireframe: horizontal + vertical rings ---- */
  var ringMat = new THREE.MeshBasicMaterial({ color: 0x2a2a35, wireframe: false, transparent: true, opacity: 0.15 });
  var ringMatAccent = new THREE.MeshBasicMaterial({ color: accentC, wireframe: false, transparent: true, opacity: 0.06 });

  // horizontal parallels
  var ringCount = 8;
  for (var ri = 0; ri < ringCount; ri++){
    var lat = (ri / (ringCount-1) - 0.5) * Math.PI;
    var r = GLOBE_R * Math.cos(lat);
    var y = GLOBE_R * Math.sin(lat);
    var ringGeo = new THREE.TorusGeometry(r, 0.015, 8, 64);
    var ring = new THREE.Mesh(ringGeo, ri === 0 || ri === ringCount-1 ? ringMat : (ri % 3 === 0 ? ringMatAccent : ringMat));
    ring.position.y = y;
    ring.rotation.x = Math.PI / 2;
    globeGroup.add(ring);
  }

  // vertical meridians
  var merCount = 10;
  for (var mi = 0; mi < merCount; mi++){
    var angle = (mi / merCount) * Math.PI * 2;
    var merGeo = new THREE.TorusGeometry(GLOBE_R, 0.012, 6, 64);
    var mer = new THREE.Mesh(merGeo, mi % 2 === 0 ? ringMat : ringMatAccent);
    mer.position.set(Math.cos(angle) * GLOBE_R, 0, Math.sin(angle) * GLOBE_R);
    mer.rotation.y = -angle;
    mer.rotation.z = Math.PI / 2;
    globeGroup.add(mer);
  }

  /* ---- surface points (distributed globally) ---- */
  var POINT_COUNT = isMobile ? 12 : 20;
  var surfacePoints = [];
  for (var pi = 0; pi < POINT_COUNT; pi++){
    // fibonacci sphere distribution
    var phi = Math.acos(1 - 2 * (pi + 0.5) / POINT_COUNT);
    var theta = Math.PI * (1 + Math.sqrt(5)) * pi;
    var sx = GLOBE_R * Math.sin(phi) * Math.cos(theta);
    var sy = GLOBE_R * Math.cos(phi);
    var sz = GLOBE_R * Math.sin(phi) * Math.sin(theta);

    var dotGeo = new THREE.SphereGeometry(0.06, 8, 8);
    var dotMat = new THREE.MeshBasicMaterial({ color: accentC, transparent: true, opacity: 0.7 });
    var dot = new THREE.Mesh(dotGeo, dotMat);
    dot.position.set(sx, sy, sz);
    globeGroup.add(dot);

    // small glow ring around point
    var glowGeo = new THREE.RingGeometry(0.1, 0.15, 16);
    var glowMat = new THREE.MeshBasicMaterial({ color: accentC, side: THREE.DoubleSide, transparent: true, opacity: 0.3, depthWrite: false });
    var glow = new THREE.Mesh(glowGeo, glowMat);
    glow.position.copy(dot.position);
    glow.lookAt(new THREE.Vector3(0, 0, 0));
    globeGroup.add(glow);

    surfacePoints.push({ x: sx, y: sy, z: sz, dot: dot, glow: glow });
  }

  /* ---- request beams (arcs between surface points) ---- */
  var BEAM_COUNT = isMobile ? 8 : 16;
  var beams = [];
  var beamMat = new THREE.LineBasicMaterial({ color: accentC, transparent: true, opacity: 0.22 });

  function makeArc(a, b, arcHeight){
    var midX = (a.x + b.x) / 2;
    var midY = (a.y + b.y) / 2;
    var midZ = (a.z + b.z) / 2;
    var dist = Math.sqrt((midX*midX + midY*midY + midZ*midZ));
    if (dist < 0.01) { dist = 0.01; midX = 0; midY = 1; midZ = 0; }
    var normX = midX / dist, normY = midY / dist, normZ = midZ / dist;
    var ctrlX = midX + normX * arcHeight;
    var ctrlY = midY + normY * arcHeight;
    var ctrlZ = midZ + normZ * arcHeight;

    var segments = 30;
    var pts = [];
    for (var s = 0; s <= segments; s++){
      var t = s / segments;
      var ix = (1-t)*(1-t)*a.x + 2*(1-t)*t*ctrlX + t*t*b.x;
      var iy = (1-t)*(1-t)*a.y + 2*(1-t)*t*ctrlY + t*t*b.y;
      var iz = (1-t)*(1-t)*a.z + 2*(1-t)*t*ctrlZ + t*t*b.z;
      pts.push(ix, iy, iz);
    }
    return pts;
  }

  for (var bi = 0; bi < BEAM_COUNT; bi++){
    var ai = Math.floor(Math.random() * POINT_COUNT);
    var bj = Math.floor(Math.random() * POINT_COUNT);
    if (ai === bj) { bj = (ai + 1) % POINT_COUNT; }
    var arcPts = makeArc(surfacePoints[ai], surfacePoints[bj], 1.0 + Math.random() * 1.5);
    var beamGeo = new THREE.BufferGeometry();
    beamGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(arcPts), 3));
    var beamLine = new THREE.Line(beamGeo, beamMat);
    globeGroup.add(beamLine);
    beams.push({ line: beamLine, a: ai, b: bj });
  }

  /* ---- request particles flying along beams at high speed ---- */
  var PKT_COUNT = isMobile ? 18 : 35;
  var packets = [];
  var pktGeo = new THREE.SphereGeometry(0.04, 4, 4);
  var pktMat = new THREE.MeshBasicMaterial({ color: accentC });

  for (var ki = 0; ki < PKT_COUNT; ki++){
    var beamIdx = Math.floor(Math.random() * beams.length);
    var mesh = new THREE.Mesh(pktGeo, pktMat);
    globeGroup.add(mesh);
    packets.push({
      mesh: mesh,
      beamIdx: beamIdx,
      progress: Math.random(),
      speed: 0.008 + Math.random() * 0.03,
      dir: Math.random() < 0.5 ? 1 : -1
    });
  }

  /* ---- PS5 easter egg ---- */
  var ps5Group = new THREE.Group();
  ps5Group.position.set(GLOBE_X - 4, -3.5, -2);
  ps5Group.rotation.y = -0.25;
  var matWhite = new THREE.MeshStandardMaterial({ color: 0xeeeeee, roughness: 0.65 });
  ps5Group.add(new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.08, 0.2), matWhite));
  var gGeo = new THREE.CylinderGeometry(0.08, 0.05, 0.3, 10);
  [-0.16, 0.16].forEach(function(gx){
    var g = new THREE.Mesh(gGeo, matWhite);
    g.position.set(gx, 0.01, 0.09);
    g.rotation.set(0, Math.PI/2 + 0.35, gx < 0 ? 0.35 : -0.35);
    ps5Group.add(g);
  });
  var dpad = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.09, 0.12), new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.5 }));
  dpad.position.y = 0.02;
  ps5Group.add(dpad);
  scene.add(ps5Group);

  /* ---- mouse parallax ---- */
  var targetMX = 0, targetMY = 0;
  window.addEventListener('mousemove', function(e){
    targetMX = (e.clientX / window.innerWidth - 0.5) * 0.8;
    targetMY = -(e.clientY / window.innerHeight - 0.5) * 0.5;
  });

  function resize(){
    var w = canvas.clientWidth, h = canvas.clientHeight;
    camera.aspect = w / h; camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  window.addEventListener('resize', resize);
  resize();

  var running = true;
  document.addEventListener('visibilitychange', function(){ running = !document.hidden; });

  var clock = new THREE.Clock();
  var smX = 0, smY = 0;

  function animate(){
    requestAnimationFrame(animate);
    if (!running) return;
    var t = clock.getElapsedTime();

    smX += (targetMX - smX) * 0.025;
    smY += (targetMY - smY) * 0.025;
    camera.position.x = (GLOBE_X - 1) + smX * 2;
    camera.position.y = (GLOBE_Y + 0.8) + smY * 1.4;
    camera.lookAt(GLOBE_X + smX * 0.3, GLOBE_Y + smY * 0.2, 0);

    if (!prefersReducedMotion){
      // globe rotation
      globeGroup.rotation.y += 0.0018;
      globeGroup.rotation.x = Math.sin(t * 0.2) * 0.08;

      // surface point pulsing
      for (var pi = 0; pi < surfacePoints.length; pi++){
        var s = 1 + Math.sin(t * 3 + pi) * 0.2;
        surfacePoints[pi].dot.scale.setScalar(s);
        surfacePoints[pi].glow.material.opacity = 0.2 + Math.sin(t * 2.5 + pi) * 0.15;
      }

      // request particles zipping along beams
      for (var ki = 0; ki < packets.length; ki++){
        var pkt = packets[ki];
        pkt.progress += pkt.speed * pkt.dir;
        if (pkt.progress > 1) { pkt.progress = 1; pkt.dir = -1; }
        if (pkt.progress < 0) { pkt.progress = 0; pkt.dir = 1; }

        var beam = beams[pkt.beamIdx];
        var arr = beam.line.geometry.attributes.position.array;
        var segCount = (arr.length / 3) - 1;
        var idx = pkt.progress * segCount;
        var i0 = Math.floor(idx);
        var frac = idx - i0;
        if (i0 >= segCount) { i0 = segCount - 1; frac = 1; }

        pkt.mesh.position.set(
          arr[i0*3]     + (arr[(i0+1)*3]     - arr[i0*3])     * frac,
          arr[i0*3+1]   + (arr[(i0+1)*3+1]   - arr[i0*3+1])   * frac,
          arr[i0*3+2]   + (arr[(i0+1)*3+2]   - arr[i0*3+2])   * frac
        );
      }

      // stars rotation
      stars.rotation.y += 0.0002;

      // PS5 float
      ps5Group.position.y = -3.5 + Math.sin(t * 0.4) * 0.08;
    }

    renderer.render(scene, camera);
  }

  animate();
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

    // smooth lerp toward target — bidirectional, no snapping
    progress += (targetProgress - progress) * 0.12;
    if (Math.abs(targetProgress - progress) < 0.0005) progress = targetProgress;

    chars.forEach(function(ch, i){
      var threshold = 0.04 + i * 0.03;
      if (progress > threshold){
        ch.classList.add('in-place');
      } else {
        ch.classList.remove('in-place');
      }
    });

    // pause RAF when settled at boundaries to save CPU
    var settled = Math.abs(targetProgress - progress) < 0.0005 && (targetProgress < 0.001 || targetProgress > 0.999);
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
  { name: 'WordPress', icon: 'wordpress' },
  { name: 'Socket.IO', icon: 'socketdotio' }
];

const SKILLS = [
  { title: 'English', icon: '🌐', items: ['B2 — Upper Intermediate'], lang: true, scores: [
    { label: 'Reading', value: 4.0 },
    { label: 'Writing', value: 3.5 },
    { label: 'Speaking', value: 3.5 },
    { label: 'Listening', value: 4.0 },
    { label: 'Grammar', value: 3.5 },
  ]},
  { title: 'Languages', icon: '⌘', items: ['Python','JavaScript','TypeScript','C#','Java'] },
  { title: 'Backend Frameworks', icon: '⚙', items: ['Django','Django REST Framework','Express.js','NestJS','Node.js'] },
  { title: 'Frontend', icon: '▣', items: ['HTML5','CSS3'] },
  { title: 'Databases', icon: '◈', items: ['PostgreSQL','MongoDB','MySQL','Redis','Elasticsearch'] },
  { title: 'DevOps & Infrastructure', icon: '⌬', items: ['Docker','Linux','RabbitMQ'] },
  { title: 'System Design', icon: '⬡', items: ['Microservices','Event-Driven','CQRS & Event Sourcing','RESTful API Design','Domain-Driven Design','Message Queues'] },
  { title: 'Version Control', icon: '⎇', items: ['Git','GitHub','GitLab'] },
  { title: 'Tools', icon: '✦', items: ['npm','Yarn','Socket.IO','WordPress'] },
  { title: 'Design', icon: '◐', items: ['Adobe Photoshop','Adobe Illustrator','Adobe Premiere Pro'] },
];

const PROJECTS = [
  {
    title: 'Distributed Task Queue Platform',
    desc: 'A horizontally-scalable job processing system built on RabbitMQ and Redis, handling asynchronous workloads with retries, dead-letter queues and real-time monitoring dashboards.',
    tech: ['Node.js','NestJS','RabbitMQ','Redis','Docker'],
    github: '#', demo: '#',
  },
  {
    title: 'Multi-Tenant SaaS API',
    desc: 'REST + WebSocket API serving isolated tenant data at scale, with row-level security, rate limiting, and an authentication layer supporting SSO and API keys.',
    tech: ['Django','Django REST Framework','PostgreSQL','Socket.IO'],
    github: '#', demo: '#',
  },
  {
    title: 'Real-Time Analytics Pipeline',
    desc: 'Event ingestion service processing millions of events per day into Elasticsearch, with a caching layer that keeps dashboard queries under 50ms.',
    tech: ['Express.js','Elasticsearch','Redis','Docker','Linux'],
    github: '#', demo: '#',
  },
];

const EXPERIENCE = [
  { date: '2023 — Present', role: 'Senior Backend Developer', company: 'Independent / Freelance', desc: 'Designing and shipping backend architecture for startups — API design, database modeling, and infrastructure decisions from day one.' },
  { date: '2021 — 2023', role: 'Backend Developer', company: 'Product Team, Remote', desc: 'Owned core services for a growing platform: authentication, payments integration, and a queue-based notification system handling spikes in traffic.' },
  { date: '2020 — 2021', role: 'Junior Full-Stack Developer', company: 'Early-Stage Startup', desc: 'Built REST APIs and internal tools, then moved deeper into backend work as the team specialized — the point where infrastructure became my focus.' },
];

const CERTIFICATES = [
  { title: 'Backend Development Specialization', issuer: 'Self-Directed / Coursework', date: '2023' },
  { title: 'Database Design & Optimization', issuer: 'Professional Training', date: '2022' },
  { title: 'Docker & Container Orchestration', issuer: 'Professional Training', date: '2022' },
  { title: 'System Design Fundamentals', issuer: 'Self-Directed Study', date: '2021' },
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
        var stars = '';
        for (var st = 0; st < 5; st++){
          stars += '<span class="lang-star' + (st < Math.round(s.value) ? ' filled' : '') + '">★</span>';
        }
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
        <div class="project-index">0${idx+1} / Featured Project</div>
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

function injectCertificates(){
  const grid = document.getElementById('certGrid');
  grid.innerHTML = CERTIFICATES.map(c => `
    <div class="cert-card reveal-up" data-cursor="hover">
      <div class="cert-icon">◆</div>
      <div class="cert-title">${c.title}</div>
      <div class="cert-issuer">${c.issuer}</div>
      <div class="cert-date">${c.date}</div>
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
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    status.textContent = 'Sending…';
    status.style.color = getVar('--text-muted');
    setTimeout(() => {
      status.textContent = 'Message sent — I\'ll get back to you soon.';
      status.style.color = getVar('--success');
      form.reset();
    }, 900);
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
  injectCertificates();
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
  });
});
