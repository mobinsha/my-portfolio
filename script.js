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

  const COUNT = prefersReducedMotion ? 0 : Math.min(70, Math.floor(w / 22));
  for (let i = 0; i < COUNT; i++){
    particles.push({
      x: Math.random()*w, y: Math.random()*h,
      r: Math.random()*1.6 + 0.4,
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
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
      ctx.fillStyle = `rgba(${ACCENT_RGB},${p.a})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  document.addEventListener('visibilitychange', () => { running = !document.hidden; });
  requestAnimationFrame(draw);
}

/* ==========================================================================
   8. HERO — CODE AS CRAFT ROOM
   A warm 3D workshop: wooden desk, CRT monitor, books, papers, coffee mug.
   Metaphor: code is a craft, not a tool for rapid production.
   ========================================================================== */
function initHeroScene(){
  const canvas = document.getElementById('hero-canvas');
  if (!canvas || !window.THREE) return;
  const isMobile = window.innerWidth < 900;

  /* ---- setup ---- */
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0d0a07);
  scene.fog = new THREE.Fog(0x1a1410, 4, 18);

  const DESK_X = isMobile ? 1.5 : 3.5; // desk shifts right on desktop
  const DESK_W = isMobile ? 6 : 8;
  const DESK_D = isMobile ? 3.2 : 4;

  const camera = new THREE.PerspectiveCamera(isMobile ? 55 : 45, canvas.clientWidth/canvas.clientHeight, 0.1, 30);
  camera.position.set(DESK_X - 1, 1.6, isMobile ? 8 : 7.5);
  camera.lookAt(DESK_X, -0.4, 0);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !isMobile, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
  renderer.shadowMap.enabled = !isMobile;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  /* ---- warm workshop lighting ---- */
  scene.add(new THREE.AmbientLight(0x3a2818, 0.55));

  const lampLight = new THREE.PointLight(0xffc97a, 1.6, 10, 1.5);
  lampLight.position.set(DESK_X + 3.5, 0.5, 0.1);
  lampLight.castShadow = !isMobile;
  if (!isMobile){ lampLight.shadow.mapSize.set(512,512); lampLight.shadow.bias = -0.002; }
  scene.add(lampLight);

  const fillLight = new THREE.PointLight(0xffb866, 0.7, 7, 2);
  fillLight.position.set(DESK_X - 2.5, 3, 2.5);
  scene.add(fillLight);

  const rimLight = new THREE.PointLight(0xffcc88, 0.45, 6, 2);
  rimLight.position.set(DESK_X + 0.5, 0.8, 3);
  scene.add(rimLight);

  /* ---- materials ---- */
  const matWood    = new THREE.MeshStandardMaterial({ color: 0x4a3222, roughness: 0.85, metalness: 0.05 });
  var deskSurfCanvas = document.createElement('canvas');
  deskSurfCanvas.width = 512; deskSurfCanvas.height = 512;
  var dctx = deskSurfCanvas.getContext('2d');
  dctx.fillStyle = '#5c3d2a'; dctx.fillRect(0,0,512,512);
  dctx.fillStyle = '#4a3222';
  for(var si = 0; si < 500; si++){
    dctx.fillRect(Math.random()*512, Math.random()*512, Math.random()*60+10, 1);
  }
  dctx.fillStyle = '#3a2518';
  for(var si = 0; si < 100; si++){
    dctx.fillRect(Math.random()*512, Math.random()*512, Math.random()*30+5, 0.5);
  }
  var deskTex = new THREE.CanvasTexture(deskSurfCanvas);
  deskTex.wrapS = deskTex.wrapT = THREE.RepeatWrapping;
  deskTex.repeat.set(4, 2);
  const matWoodTop = new THREE.MeshStandardMaterial({ map: deskTex, roughness: 0.75, metalness: 0.05 });
  const matBeige   = new THREE.MeshStandardMaterial({ color: 0xd4c8b0, roughness: 0.55, metalness: 0.02 });
  const matDark    = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.5,  metalness: 0.1 });
  const matScreen  = new THREE.MeshStandardMaterial({ color: 0x1a2a1a, roughness: 0.3,  metalness: 0.2, emissive: 0x0a1a0a, emissiveIntensity: 0.5 });
  const matPaper   = new THREE.MeshStandardMaterial({ color: 0xf5f0e8, roughness: 0.9,  metalness: 0 });
  const matMug     = new THREE.MeshStandardMaterial({ color: 0x3d3025, roughness: 0.55, metalness: 0.05 });
  const matLamp    = new THREE.MeshStandardMaterial({ color: 0x8a7a60, roughness: 0.5,  metalness: 0.4 });
  const matBookR   = new THREE.MeshStandardMaterial({ color: 0x6b2d2d, roughness: 0.6,  metalness: 0.02 });
  const matBookB   = new THREE.MeshStandardMaterial({ color: 0x1e3a5c, roughness: 0.6,  metalness: 0.02 });
  const matBookG   = new THREE.MeshStandardMaterial({ color: 0x2d5230, roughness: 0.6,  metalness: 0.02 });
  const matPages   = new THREE.MeshStandardMaterial({ color: 0xfaf5e8, roughness: 0.8,  metalness: 0 });

  /* ---- helper to create box ---- */
  function box(w, h, d, material, x, y, z){
    const geo = new THREE.BoxGeometry(w, h, d);
    const mesh = new THREE.Mesh(geo, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true; mesh.receiveShadow = true;
    scene.add(mesh);
    return mesh;
  }

  /* ---- desk ---- */
  // legs
  var legGeo = new THREE.BoxGeometry(0.2, 1.6, 0.2);
  var legPositions = [
    [DESK_X - DESK_W/2 + 0.3, -2.3, -DESK_D/2 + 0.3],
    [DESK_X + DESK_W/2 - 0.3, -2.3, -DESK_D/2 + 0.3],
    [DESK_X - DESK_W/2 + 0.3, -2.3,  DESK_D/2 - 0.3],
    [DESK_X + DESK_W/2 - 0.3, -2.3,  DESK_D/2 - 0.3],
  ];
  legPositions.forEach(function(p){
    var leg = new THREE.Mesh(legGeo, matWood);
    leg.position.set(p[0], p[1], p[2]);
    leg.castShadow = true; leg.receiveShadow = true;
    scene.add(leg);
  });
  // top
  box(DESK_W + 0.4, 0.22, DESK_D + 0.3, matWoodTop, DESK_X, -1.4, 0);

  /* ---- CRT monitor ---- */
  var crtGroup = new THREE.Group();
  crtGroup.position.set(DESK_X - 0.3, -0.55, -1.2);
  // casing
  var casingGeo = new THREE.BoxGeometry(1.6, 1.2, 1.35);
  var casing = new THREE.Mesh(casingGeo, matBeige);
  casing.castShadow = true; casing.receiveShadow = true;
  crtGroup.add(casing);
  // back bulge (tube)
  var tubeGeo = new THREE.SphereGeometry(0.7, 16, 12, 0, Math.PI*2, 0, Math.PI/2.5);
  var tube = new THREE.Mesh(tubeGeo, matBeige);
  tube.position.z = 0.75;
  tube.rotation.x = Math.PI;
  tube.scale.set(1, 0.7, 0.8);
  tube.castShadow = true;
  crtGroup.add(tube);
  // screen bezel
  box(1.25, 1.0, 0.06, matDark, 0, 0.02, -0.68);
  // screen background (behind the CRT texture)
  var screenGeo = new THREE.PlaneGeometry(1.05, 0.82);
  var screen = new THREE.Mesh(screenGeo, matScreen);
  screen.position.set(0, 0.02, -0.7);
  crtGroup.add(screen);
  scene.add(crtGroup);

  // CRT screen text canvas (for typing animation)
  var crtCanvas = document.createElement('canvas');
  crtCanvas.width = 256; crtCanvas.height = 192;
  var crtCtx = crtCanvas.getContext('2d');
  var crtTex = new THREE.CanvasTexture(crtCanvas);
  crtTex.minFilter = THREE.LinearFilter;
  var crtScreenMat = new THREE.MeshBasicMaterial({ map: crtTex });
  var crtScreenPlane = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 0.82), crtScreenMat);
  crtScreenPlane.position.set(0, 0.02, -0.705);
  crtGroup.add(crtScreenPlane);

  function updateCrtText(elapsed){
    crtCtx.fillStyle = '#0a1a0a'; crtCtx.fillRect(0,0,256,192);
    crtCtx.fillStyle = '#33cc33'; crtCtx.font = '14px "JetBrains Mono", monospace';
    var lines = [
      '~/workspace $ whoami',
      'mobin.shakeri',
      '',
      '~/workspace $ cat craft.txt',
      '',
      '"I see code as a craft,',
      'not just a tool for',
      'rapid production."',
      '',
      '~/workspace $ _'
    ];
    var visLines = Math.min(lines.length, Math.floor(elapsed * 0.4) + 1);
    for (var li = 0; li < visLines; li++){
      var ly = 24 + li * 16;
      var ltxt = lines[li];
      if (li === visLines - 1 && li === lines.length - 1){
        var blink = Math.floor(elapsed * 2) % 2 === 0;
        ltxt = blink ? '~/workspace $ _' : '~/workspace $';
      }
      crtCtx.fillText(ltxt, 14, ly);
    }
    crtTex.needsUpdate = true;
  }

  /* ---- keyboard ---- */
  var kbGroup = new THREE.Group();
  kbGroup.position.set(DESK_X + 0.6, -1.28, -0.2);
  box(1.7, 0.1, 0.65, matDark, 0, 0, 0);
  // key rows
  var keyW = 0.11, keyH = 0.04, keyD = 0.08, keyGap = 0.13;
  for (var row = 0; row < 4; row++){
    var rowZ = -0.2 + row * 0.12;
    var rowCount = row === 3 ? 9 : 12;
    for (var k = 0; k < rowCount; k++){
      var kx = -0.75 + k * keyGap + (row * 0.03);
      var keyGeo = new THREE.BoxGeometry(keyW, keyH, keyD);
      var key = new THREE.Mesh(keyGeo, matDark);
      key.position.set(kx, 0.07, rowZ);
      key.castShadow = true;
      kbGroup.add(key);
    }
  }
  scene.add(kbGroup);

  /* ---- books on desk (with spine titles) ---- */
  function makeBookSpine(color, title){
    var c = document.createElement('canvas');
    c.width = 64; c.height = 256;
    var ctx = c.getContext('2d');
    ctx.fillStyle = color; ctx.fillRect(0,0,64,256);
    ctx.fillStyle = '#f0e8d0'; ctx.font = 'bold 11px "Inter", sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.translate(32, 130);
    ctx.rotate(-Math.PI/2);
    ctx.fillText(title, 0, 0);
    ctx.setTransform(1,0,0,1,0,0);
    var tex = new THREE.CanvasTexture(c);
    tex.minFilter = THREE.LinearFilter;
    return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6, metalness: 0.02 });
  }
  var matSpineR = makeBookSpine('#6b2d2d', 'ALGORITHMS');
  var matSpineB = makeBookSpine('#1e3a5c', 'OPERATING');
  var matSpineG = makeBookSpine('#2d5230', 'NETWORKS');

  var bookGroup = new THREE.Group();
  bookGroup.position.set(DESK_X + 2.5, -1.28, 1);
  var bk1 = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.1, 0.65), [matSpineR, matSpineR, matSpineR, matBookR, matSpineR, matBookR]);
  bk1.position.set(0, 0.05, 0);
  bk1.rotation.z = 0.15;
  bookGroup.add(bk1);
  var bk2 = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.08, 0.62), [matSpineB, matSpineB, matSpineB, matBookB, matSpineB, matBookB]);
  bk2.position.set(0.48, 0.04, 0.05);
  bookGroup.add(bk2);
  var bk3 = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.07, 0.58), [matSpineG, matSpineG, matSpineG, matBookG, matSpineG, matBookG]);
  bk3.position.set(0.92, 0.035, 0.08);
  bookGroup.add(bk3);
  // open book (V-shape)
  var opGroup = new THREE.Group();
  opGroup.position.set(-0.7, 0.12, -0.3);
  var pgGeo = new THREE.BoxGeometry(0.32, 0.02, 0.5);
  var leftPage = new THREE.Mesh(pgGeo, matPages);
  leftPage.position.set(0.08, 0.04, 0);
  leftPage.rotation.z = -0.35;
  opGroup.add(leftPage);
  var rightPage = new THREE.Mesh(pgGeo, matPages);
  rightPage.position.set(-0.08, 0.04, 0);
  rightPage.rotation.z = 0.35;
  opGroup.add(rightPage);
  bookGroup.add(opGroup);
  bookGroup.userData = { name: 'books' };
  scene.add(bookGroup);

  /* ---- papers on desk (enhanced with diagrams) ---- */
  var paperCanvas = document.createElement('canvas');
  paperCanvas.width = 256; paperCanvas.height = 128;
  var pctx = paperCanvas.getContext('2d');
  pctx.fillStyle = '#f5f0e8'; pctx.fillRect(0,0,256,128);
  pctx.fillStyle = '#2a2a3a'; pctx.font = '9px "JetBrains Mono", monospace';
  // left column: code
  [
    'function buildTree(n){',
    '  if(!n) return null;',
    '  let node = new Node(n);',
    '  return node;',
    '}'
  ].forEach(function(l, i){ pctx.save(); pctx.translate(8, 18 + i*14); pctx.rotate((Math.random()-0.5)*0.02); pctx.fillText(l, 0, 0); pctx.restore(); });
  // right column: ASCII tree diagram
  [
    '    (root)    ',
    '    /    \\   ',
    '  (a)    (b)  ',
    '  / \\    / \\  ',
    '(c)(d) (e)(f) '
  ].forEach(function(l, i){ pctx.save(); pctx.translate(132, 18 + i*14); pctx.rotate((Math.random()-0.5)*0.02); pctx.fillText(l, 0, 0); pctx.restore(); });
  var paperTex = new THREE.CanvasTexture(paperCanvas);
  paperTex.minFilter = THREE.LinearFilter;
  var paperMat = new THREE.MeshStandardMaterial({ map: paperTex, roughness: 0.9, metalness: 0 });
  var paper1 = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.45), paperMat);
  paper1.position.set(DESK_X + 1.5, -1.28, 0.8);
  paper1.rotation.set(-Math.PI/2, 0, 0.2);
  paper1.receiveShadow = true;
  scene.add(paper1);

  var paper2Geo = new THREE.PlaneGeometry(0.5, 0.38);
  var paper2 = new THREE.Mesh(paper2Geo, paperMat);
  paper2.position.set(DESK_X - 1.8, -1.28, -0.9);
  paper2.rotation.set(-Math.PI/2, 0, -0.15);
  paper2.receiveShadow = true;
  scene.add(paper2);

  /* ---- coffee mug ---- */
  var mugGroup = new THREE.Group();
  mugGroup.position.set(DESK_X + 3.2, -1.28, -1.3);
  var mugCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.14, 0.36, 20), matMug);
  mugCyl.position.y = 0.18;
  mugCyl.castShadow = true;
  mugGroup.add(mugCyl);
  var handleGeo = new THREE.TorusGeometry(0.1, 0.035, 8, 12, Math.PI);
  var handle = new THREE.Mesh(handleGeo, matMug);
  handle.position.set(0.16, 0.22, 0);
  handle.rotation.set(0, 0, Math.PI/2);
  mugGroup.add(handle);
  scene.add(mugGroup);

  /* ---- desk lamp ---- */
  var lampGroup = new THREE.Group();
  lampGroup.position.set(DESK_X + 3.5, -1.28, 0.1);
  var stemGeo = new THREE.CylinderGeometry(0.06, 0.08, 1.6, 12);
  var stem = new THREE.Mesh(stemGeo, matLamp);
  stem.position.y = 0.8;
  stem.castShadow = true;
  lampGroup.add(stem);
  var shadeGeo = new THREE.ConeGeometry(0.4, 0.55, 16);
  var shade = new THREE.Mesh(shadeGeo, matLamp);
  shade.position.y = 1.75;
  shade.castShadow = true;
  lampGroup.add(shade);
  scene.add(lampGroup);

  /* ---- pen ---- */
  var penGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.6, 8);
  var pen = new THREE.Mesh(penGeo, matDark);
  pen.position.set(DESK_X + 1.8, -1.27, 0.5);
  pen.rotation.z = Math.PI/2 + 0.3;
  pen.rotation.y = 0.4;
  scene.add(pen);

  /* ---- physical mouse on desk ---- */
  var mouseGroup = new THREE.Group();
  mouseGroup.position.set(DESK_X + 2.0, -1.27, -0.15);
  mouseGroup.rotation.y = -0.2;
  var mouseBody = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.06, 0.22), matDark);
  mouseGroup.add(mouseBody);
  var mWheel = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.02, 8), matLamp);
  mWheel.rotation.z = Math.PI/2;
  mWheel.position.set(0, 0.035, -0.06);
  mouseGroup.add(mWheel);
  scene.add(mouseGroup);

  /* ---- PS5 controller easter egg (under desk) ---- */
  var ps5Group = new THREE.Group();
  ps5Group.position.set(DESK_X - 1.5, -2.2, 0.5);
  ps5Group.rotation.y = -0.4;
  var matWhite = new THREE.MeshStandardMaterial({ color: 0xeeeeee, roughness: 0.65 });
  var ctrlBody = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.07, 0.18), matWhite);
  ps5Group.add(ctrlBody);
  var gripGeo = new THREE.CylinderGeometry(0.07, 0.045, 0.26, 10);
  [
    { x: -0.14, z: 0.08, ry: Math.PI/2+0.35, rz: 0.35 },
    { x: 0.14, z: 0.08, ry: Math.PI/2+0.35, rz: -0.35 }
  ].forEach(function(g){
    var grip = new THREE.Mesh(gripGeo, matWhite);
    grip.position.set(g.x, 0, g.z);
    grip.rotation.set(0, g.ry, g.rz);
    ps5Group.add(grip);
  });
  var pad = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.08, 0.11), matDark);
  pad.position.y = 0.01;
  ps5Group.add(pad);
  scene.add(ps5Group);

  /* ---- dust particles in lamp light ---- */
  var dustCount = isMobile ? 20 : 40;
  var dustGeo = new THREE.BufferGeometry();
  var dustPos = new Float32Array(dustCount * 3);
  for(var di = 0; di < dustCount; di++){
    dustPos[di*3]   = DESK_X + 2.5 + Math.random() * 2;
    dustPos[di*3+1] = 0.5 + Math.random() * 2;
    dustPos[di*3+2] = -0.3 + Math.random() * 1.2;
  }
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  var dustMat = new THREE.PointsMaterial({ color: 0xffd700, size: 0.025, transparent: true, opacity: 0.35, depthWrite: false });
  var dustPoints = new THREE.Points(dustGeo, dustMat);
  scene.add(dustPoints);

  /* ---- wall / ambient elements ---- */
  // subtle back wall texture (procedural)
  var wallCanvas = document.createElement('canvas');
  wallCanvas.width = 128; wallCanvas.height = 128;
  var wctx = wallCanvas.getContext('2d');
  wctx.fillStyle = '#1a1612';
  wctx.fillRect(0,0,128,128);
  for (var wi = 0; wi < 80; wi++){
    wctx.fillStyle = 'rgba(255,255,255,' + (Math.random() * 0.02) + ')';
    wctx.fillRect(Math.random()*128, Math.random()*128, 1, 1);
  }
  var wallTex = new THREE.CanvasTexture(wallCanvas);
  wallTex.wrapS = THREE.RepeatWrapping;
  wallTex.wrapT = THREE.RepeatWrapping;
  wallTex.repeat.set(4, 3);
  var wallMat = new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.95, metalness: 0 });
  var wall = new THREE.Mesh(new THREE.PlaneGeometry(14, 8), wallMat);
  wall.position.set(0, 0.8, -4);
  wall.receiveShadow = true;
  scene.add(wall);

  /* ---- mouse parallax ---- */
  var targetMX = 0, targetMY = 0;
  window.addEventListener('mousemove', function(e){
    targetMX = (e.clientX / window.innerWidth - 0.5) * 1.4;
    targetMY = -(e.clientY / window.innerHeight - 0.5) * 0.9;
  });

  /* ---- tag CRT for raycaster ---- */
  crtGroup.traverse(function(child){ if(child.isMesh) child.userData.isCRT = true; });

  /* ---- terminal overlay ---- */
  function showTerminalOverlay(){
    if (document.getElementById('crt-terminal-overlay')) return;
    var overlay = document.createElement('div');
    overlay.id = 'crt-terminal-overlay';
    overlay.innerHTML = [
      '<div style="max-width:600px;padding:40px;border:1px solid #33cc33;box-shadow:0 0 20px rgba(51,204,51,.15);">',
      '<div style="font-size:0.75em;opacity:0.5;margin-bottom:8px;">~/workspace $ cat whoami.txt</div>',
      '<div style="font-size:1.1em;margin-bottom:6px;">> <strong>Mobin Shakeri</strong></div>',
      '<div style="margin-bottom:6px;">> Backend Developer</div>',
      '<div style="margin-bottom:20px;opacity:0.7;">> Specializing in APIs, Distributed Systems &amp; Infrastructure</div>',
      '<div style="font-size:0.75em;opacity:0.5;margin-bottom:8px;">~/workspace $ cat philosophy.txt</div>',
      '<div style="font-style:italic;margin-bottom:20px;font-size:1.05em;">"I see code as a craft,<br/>not just a tool for rapid production."</div>',
      '<div style="font-size:0.75em;opacity:0.5;margin-bottom:8px;">~/workspace $ ls -la stack/</div>',
      '<div style="display:flex;flex-wrap:wrap;gap:10px;"><span>.py</span><span>.js</span><span>.cs</span><span>.sql</span><span>Docker</span><span>Redis</span><span>RabbitMQ</span><span>Linux</span></div>',
      '<div style="text-align:center;margin-top:30px;font-size:0.7em;opacity:0.4;">[ Click anywhere to close ]</div>',
      '</div>'
    ].join('');
    overlay.style.cssText = 'position:fixed;top:0;left:0;width:100vw;height:100vh;background:rgba(6,20,6,.94);color:#33cc33;font-family:"JetBrains Mono",monospace;z-index:10000;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:0.95rem;line-height:1.7;';
    overlay.onclick = function(){ overlay.remove(); };
    document.body.appendChild(overlay);
  }

  /* ---- raycaster: CRT → terminal, books → projects ---- */
  var raycaster = new THREE.Raycaster();
  var mouse = new THREE.Vector2();
  canvas.addEventListener('click', function(e){
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(mouse, camera);
    var intersects = raycaster.intersectObjects([bookGroup, crtGroup], true);
    if (intersects.length > 0){
      if (intersects[0].object.userData.isCRT){
        showTerminalOverlay();
      } else {
        var projectSection = document.getElementById('projects');
        if (projectSection) projectSection.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
    }
  });
  canvas.style.cursor = 'pointer';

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
    var dt = Math.min(clock.getDelta(), 0.05);

    smX += (targetMX - smX) * 0.025;
    smY += (targetMY - smY) * 0.025;
    camera.position.x = (DESK_X - 1) + smX * 0.5;
    camera.position.y = 1.6 + smY * 0.6;
    camera.lookAt(DESK_X + smX * 0.2, -0.4 + smY * 0.15, 0);

    // screen typing animation
    if (!prefersReducedMotion){
      updateCrtText(t);
      // animate dust particles
      var posAttr = dustPoints.geometry.attributes.position;
      var arr = posAttr.array;
      for (var di = 0; di < dustCount; di++){
        arr[di*3+1] += Math.sin(t * 1.8 + di) * 0.0005;
        arr[di*3]   += Math.cos(t * 1.3 + di) * 0.0003;
        // keep particles in range
        if (arr[di*3+1] > 2.5) arr[di*3+1] = 0.5;
        if (arr[di*3+1] < 0.3) arr[di*3+1] = 2.0;
      }
      posAttr.needsUpdate = true;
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

  function updateProgress(){
    var rect = section.getBoundingClientRect();
    var vh = window.innerHeight;
    var raw = (vh - rect.top) / (vh + rect.height);
    progress = Math.max(0, Math.min(1, raw));

    chars.forEach(function(ch, i){
      var threshold = 0.04 + i * 0.03; // 0.04, 0.07, 0.10, 0.13, 0.16 — all in place early
      if (progress > threshold){
        ch.classList.add('in-place');
      } else {
        ch.classList.remove('in-place');
      }
    });
  }

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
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
  { name: 'C#', icon: 'csharp' },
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
  { name: 'CSS3', icon: 'css3' },
  { name: 'WordPress', icon: 'wordpress' },
  { name: 'Socket.IO', icon: 'socketdotio' }
];

const SKILLS = [
  { title: 'Languages', icon: '⌘', items: ['Python','JavaScript','TypeScript','C#','Java'] },
  { title: 'Backend Frameworks', icon: '⚙', items: ['Django','Django REST Framework','Express.js','NestJS','Node.js'] },
  { title: 'Frontend', icon: '▣', items: ['HTML5','CSS3'] },
  { title: 'Databases', icon: '◈', items: ['PostgreSQL','MongoDB','MySQL','Redis','Elasticsearch'] },
  { title: 'DevOps & Infrastructure', icon: '⌬', items: ['Docker','Linux','RabbitMQ'] },
  { title: 'System Design & Architecture', icon: '⬡', items: ['Microservices','Monolithic','Event-Driven','Serverless','Hexagonal Architecture','CQRS & Event Sourcing','RESTful API Design','GraphQL','Message Queues (Pub/Sub)','Load Balancing','Database Sharding','Caching Strategies','Domain-Driven Design','Circuit Breaker Pattern'] },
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
  grid.innerHTML = SKILLS.map(cat => `
    <div class="skill-card reveal-up">
      <div class="skill-card-head">
        <div class="skill-card-icon">${cat.icon}</div>
        <div class="skill-card-title">${cat.title}</div>
      </div>
      <div class="skill-tags">
        ${cat.items.map(i => `<span class="skill-tag">${i}</span>`).join('')}
      </div>
    </div>
  `).join('');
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
