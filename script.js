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
   8. HERO — CODE → ARCHITECTURE
   A cinematic left-to-right pipeline: code lines transform into server blocks,
   cloud infrastructure, and a system architecture diagram.
   Metaphor: "From code to scalable systems"
   ========================================================================== */
function initHeroScene(){
  const canvas = document.getElementById('hero-canvas');
  if (!canvas || !window.THREE) return;
  const isMobile = window.innerWidth < 900;

  /* ---- setup ---- */
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x09090B, 0.00018);

  const camera = new THREE.PerspectiveCamera(50, canvas.clientWidth/canvas.clientHeight, 0.1, 60);
  camera.position.set(isMobile ? 2 : 4, 0.3, 16);
  camera.lookAt(-2, 0, 0);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !isMobile, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);

  /* ---- lights ---- */
  scene.add(new THREE.AmbientLight(0x1a2744, 0.45));
  const dir = new THREE.DirectionalLight(0x4488cc, 0.7);
  dir.position.set(5, 5, 5);
  scene.add(dir);

  /* ---- palette ---- */
  const cyan    = new THREE.Color('#06B6D4');
  const blue    = new THREE.Color('#3B82F6');
  const indigo  = new THREE.Color('#6366F1');
  const sky     = new THREE.Color('#22D3EE');
  const accentG = new THREE.Color(COLORS.accent);

  /* ---- make code-line sprite texture ---- */
  function makeCodeTex(text){
    const c = document.createElement('canvas');
    c.width = 512; c.height = 64;
    const ctx = c.getContext('2d');
    ctx.clearRect(0,0,512,64);
    ctx.font = '20px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#06B6D4';
    ctx.fillText(text, 16, 32);
    const tex = new THREE.CanvasTexture(c);
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.premultiplyAlpha = true;
    return tex;
  }

  /* ---- code-line sprites (5) ---- */
  const codeData = [
    { text: 'const app = express()',            codePos: [-5,  3.2, 0], archPos: [-2,  3.6, 0] },
    { text: 'app.get("/api/users",',            codePos: [-5,  1.8, 0], archPos: [-4.5, 1.1, 1] },
    { text: '  async (req, res) => {',           codePos: [-5,  0.4, 0], archPos: [ 0.5, 1.1, 1] },
    { text: '  const rows = await db',           codePos: [-5, -1.0, 0], archPos: [-3,  -2.8, 0.3] },
    { text: '    .find({ active: true })',       codePos: [-5, -2.4, 0], archPos: [-1,  -2.8, 0.3] },
  ];

  const codeSprites = [];
  codeData.forEach(function(d){
    const tex = makeCodeTex(d.text);
    const mat = new THREE.SpriteMaterial({
      map: tex,
      transparent: true,
      opacity: 0.9,
      depthTest: false,
      depthWrite: false,
    });
    const sprite = new THREE.Sprite(mat);
    sprite.position.set(d.codePos[0], d.codePos[1], d.codePos[2]);
    sprite.scale.set(4.5, 0.56, 1);
    scene.add(sprite);
    codeSprites.push({
      sprite: sprite,
      mat: mat,
      codePos: new THREE.Vector3(d.codePos[0], d.codePos[1], d.codePos[2]),
      archPos: new THREE.Vector3(d.archPos[0], d.archPos[1], d.archPos[2]),
    });
  });

  /* ---- helper: wireframe box with emissive fill ---- */
  function makeBlock(w, h, d, color, pos, emissiveIntensity){
    const geo = new THREE.BoxGeometry(w, h, d);
    const mat = new THREE.MeshPhongMaterial({
      color: color,
      emissive: color,
      emissiveIntensity: emissiveIntensity || 0.25,
      specular: 0x222222,
      shininess: 30,
      transparent: true,
      opacity: 0,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(pos[0], pos[1], pos[2]);
    mesh.userData = { targetOpacity: 0, basePos: new THREE.Vector3(pos[0], pos[1], pos[2]) };

    // wireframe edges
    const edges = new THREE.EdgesGeometry(geo);
    const lineMat = new THREE.LineBasicMaterial({ color: color, transparent: true, opacity: 0 });
    const wire = new THREE.LineSegments(edges, lineMat);
    mesh.add(wire);
    mesh.userData.wireMat = lineMat;

    scene.add(mesh);
    return mesh;
  }

  function makeCylinder(rTop, rBot, h, color, pos, emissiveIntensity){
    const geo = new THREE.CylinderGeometry(rTop, rBot, h, 20);
    const mat = new THREE.MeshPhongMaterial({
      color: color,
      emissive: color,
      emissiveIntensity: emissiveIntensity || 0.25,
      specular: 0x222222,
      shininess: 30,
      transparent: true,
      opacity: 0,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(pos[0], pos[1], pos[2]);
    mesh.userData = { targetOpacity: 0, basePos: new THREE.Vector3(pos[0], pos[1], pos[2]) };

    const edges = new THREE.EdgesGeometry(geo);
    const lineMat = new THREE.LineBasicMaterial({ color: color, transparent: true, opacity: 0 });
    const wire = new THREE.LineSegments(edges, lineMat);
    mesh.add(wire);
    mesh.userData.wireMat = lineMat;

    scene.add(mesh);
    return mesh;
  }

  function makeSphere(r, color, pos, emissiveIntensity){
    const geo = new THREE.SphereGeometry(r, 20, 14);
    const mat = new THREE.MeshPhongMaterial({
      color: color,
      emissive: color,
      emissiveIntensity: emissiveIntensity || 0.25,
      specular: 0x222222,
      shininess: 30,
      transparent: true,
      opacity: 0,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(pos[0], pos[1], pos[2]);
    mesh.userData = { targetOpacity: 0, basePos: new THREE.Vector3(pos[0], pos[1], pos[2]) };

    const edges = new THREE.EdgesGeometry(geo);
    const lineMat = new THREE.LineBasicMaterial({ color: color, transparent: true, opacity: 0 });
    const wire = new THREE.LineSegments(edges, lineMat);
    mesh.add(wire);
    mesh.userData.wireMat = lineMat;

    scene.add(mesh);
    return mesh;
  }

  /* ---- architecture blocks (6) ---- */
  var archMeshes = [
    makeBlock(1.5, 0.7, 1.1, cyan,   [-2,  3.6, 0], 0.35),   // API Gateway
    makeBlock(1.1, 0.8, 0.9, blue,   [-4.5, 1.1, 1], 0.25),   // Server A
    makeBlock(1.1, 0.8, 0.9, blue,   [ 0.5, 1.1, 1], 0.25),   // Server B
    makeSphere(0.65, sky,            [-2, -0.3, -2.2], 0.3),   // Cloud
    makeCylinder(0.42, 0.42, 1.0, indigo, [-3, -2.8, 0.3], 0.25), // DB 1
    makeCylinder(0.35, 0.35, 0.75, indigo,[-1, -2.8, 0.3], 0.3),  // Cache
  ];

  /* ---- connection lines (link mesh indices) ---- */
  function makeLine(fromIdx, toIdx, color){
    var geo = new THREE.BufferGeometry();
    var pts = new Float32Array(6); // will be updated each frame
    geo.setAttribute('position', new THREE.BufferAttribute(pts, 3));
    var mat = new THREE.LineBasicMaterial({ color: color, transparent: true, opacity: 0 });
    var line = new THREE.Line(geo, mat);
    scene.add(line);
    line.userData = { mat: mat, targetOpacity: 0, fromIdx: fromIdx, toIdx: toIdx };
    return line;
  }

  var lines = [
    makeLine(0, 1, cyan),   // Gateway → Server A
    makeLine(0, 2, cyan),   // Gateway → Server B
    makeLine(1, 4, indigo), // Server A → DB 1
    makeLine(2, 5, indigo), // Server B → Cache
  ];

  /* ---- ambient particles (subtle floating dots around the diagram) ---- */
  var dotCount = isMobile ? 60 : 120;
  var dotGeo = new THREE.BufferGeometry();
  var dotPos = new Float32Array(dotCount * 3);
  for (var i = 0; i < dotCount; i++){
    dotPos[i*3]   = (Math.random() - 0.5) * 8 - 1;
    dotPos[i*3+1] = (Math.random() - 0.5) * 8;
    dotPos[i*3+2] = (Math.random() - 0.5) * 5;
  }
  dotGeo.setAttribute('position', new THREE.BufferAttribute(dotPos, 3));
  var dotMat = new THREE.PointsMaterial({ color: cyan, size: 0.04, transparent: true, opacity: 0.3, depthWrite: false });
  var dots = new THREE.Points(dotGeo, dotMat);
  scene.add(dots);

  /* ---- timing constants ---- */
  var CYCLE = 19;
  var CODE_HOLD = 4;
  var TRANSFORM_DUR = 4;
  var ARCH_HOLD = 7;
  var REVERSE_DUR = 4;
  // 4 + 4 + 7 + 4 = 19 ✓

  function easeInOutCubic(t){ return t < 0.5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3) / 2; }

  /* ---- mouse parallax (subtle) ---- */
  var targetMX = 0, targetMY = 0;
  window.addEventListener('mousemove', function(e){
    targetMX = (e.clientX / window.innerWidth - 0.5) * 1.2;
    targetMY = -(e.clientY / window.innerHeight - 0.5) * 0.8;
  });

  /* ---- resize ---- */
  function resize(){
    var w = canvas.clientWidth, h = canvas.clientHeight;
    camera.aspect = w / h; camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  window.addEventListener('resize', resize);
  resize();

  /* ---- visibility ---- */
  var running = true;
  document.addEventListener('visibilitychange', function(){ running = !document.hidden; });

  /* ---- animate ---- */
  var clock = new THREE.Clock();
  var smX = 0, smY = 0;

  function animate(){
    requestAnimationFrame(animate);
    if (!running) return;
    var t = clock.getElapsedTime();
    var dt = Math.min(clock.getDelta(), 0.05);

    // smooth parallax
    smX += (targetMX - smX) * 0.025;
    smY += (targetMY - smY) * 0.025;
    camera.position.x = (isMobile ? 2 : 4) + smX * 1.5;
    camera.position.y = 0.3 + smY * 1.2;
    camera.lookAt(-2, 0, 0);

    /* ---- morph progress (0 = code, 1 = architecture) ---- */
    var cycleT = t % CYCLE;
    var morph = 0;

    if (cycleT < CODE_HOLD){
      morph = 0;
    } else if (cycleT < CODE_HOLD + TRANSFORM_DUR){
      morph = easeInOutCubic((cycleT - CODE_HOLD) / TRANSFORM_DUR);
    } else if (cycleT < CODE_HOLD + TRANSFORM_DUR + ARCH_HOLD){
      morph = 1;
    } else {
      morph = 1 - easeInOutCubic((cycleT - CODE_HOLD - TRANSFORM_DUR - ARCH_HOLD) / REVERSE_DUR);
    }

    if (prefersReducedMotion) morph = 0;

    /* ---- update code sprites ---- */
    codeSprites.forEach(function(cs, i){
      var x = cs.codePos.x + (cs.archPos.x - cs.codePos.x) * morph;
      var y = cs.codePos.y + (cs.archPos.y - cs.codePos.y) * morph;
      var z = cs.codePos.z + (cs.archPos.z - cs.codePos.z) * morph;
      cs.sprite.position.set(x, y, z);

      // scale: code sprites are wide, shrink slightly in architecture mode
      var s = 1 - morph * 0.35;
      cs.sprite.scale.set(4.5 * s, 0.56 * s, 1);

      // opacity: fade code text slightly as architecture appears
      cs.mat.opacity = 0.9 - morph * 0.5;
    });

    /* ---- update architecture meshes ---- */
    var staggerDelays = [0, 0.1, 0.2, 0.15, 0.1, 0.05];
    archMeshes.forEach(function(m, i){
      var delay = staggerDelays[i];
      var localMorph = Math.max(0, Math.min(1, (morph - delay) / (1 - delay)));
      m.userData.targetOpacity = localMorph;

      // smooth opacity
      m.material.opacity += (m.userData.targetOpacity - m.material.opacity) * 0.12;
      m.userData.wireMat.opacity += (m.userData.targetOpacity * 0.7 - m.userData.wireMat.opacity) * 0.12;

      // floating
      var fp = m.userData.basePos;
      m.position.y = fp.y + Math.sin(t * 0.6 + i * 1.3) * 0.2;
      m.position.x = fp.x + Math.cos(t * 0.5 + i * 0.9) * 0.15;

      // slight scale pulse when visible
      var pulse = 1 + Math.sin(t * 1.5 + i) * 0.04 * localMorph;
      m.scale.setScalar(pulse);
    });

    /* ---- update connection lines ---- */
    lines.forEach(function(l, i){
      var delay = 0.3 + i * 0.08;
      var localMorph = Math.max(0, Math.min(1, (morph - delay) / (1 - delay)));
      l.userData.targetOpacity = localMorph * 0.6;
      l.userData.mat.opacity += (l.userData.targetOpacity - l.userData.mat.opacity) * 0.1;

      // follow the connected meshes as they float
      var fromMesh = archMeshes[l.userData.fromIdx];
      var toMesh   = archMeshes[l.userData.toIdx];
      var fp = fromMesh.position, tp = toMesh.position;
      // offset endpoints to mesh edges (half-extents)
      var arr = l.geometry.attributes.position.array;
      arr[0] = fp.x; arr[1] = fp.y - 0.15; arr[2] = fp.z + 0.45;
      arr[3] = tp.x; arr[4] = tp.y + 0.15; arr[5] = tp.z - 0.45;
      l.geometry.attributes.position.needsUpdate = true;
    });

    /* ---- ambient dots ---- */
    dots.rotation.y += dt * 0.04;
    dots.rotation.x += dt * 0.02;
    dotMat.opacity = 0.15 + morph * 0.25;

    renderer.render(scene, camera);
  }

  animate();
}

/* ==========================================================================
   9. ABOUT — PARTICLE MORPH (engine particles -> portrait silhouette)
   ========================================================================== */
function initMorphScene(){
  const canvas = document.getElementById('morph-canvas');
  const section = document.getElementById('about');
  if (!window.THREE || !canvas || !section) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, canvas.clientWidth/canvas.clientHeight, 0.1, 100);
  camera.position.z = 10;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);

  const COUNT = window.innerWidth < 900 ? 700 : 1400;

  // Shape A: scattered "engine" cloud (echoes the hero's diagram energy)
  const engine = new Float32Array(COUNT * 3);
  for (let i = 0; i < COUNT; i++){
    const angle = Math.random() * Math.PI * 2;
    const radius = 2.5 + Math.random() * 4.5;
    engine[i*3] = Math.cos(angle) * radius;
    engine[i*3+1] = (Math.random() - 0.5) * 7;
    engine[i*3+2] = (Math.random() - 0.5) * 3;
  }

  // Shape B: a bust silhouette (head + shoulders) built via rejection sampling
  function inBust(x, y){
    // head: ellipse centered (0, 1.5)
    const headX = x / 1.15, headY = (y - 1.55) / 1.35;
    if (headX*headX + headY*headY <= 1) return true;
    // shoulders: trapezoid below y ~ 0.4
    if (y < 0.45 && y > -2.6){
      const widthAtY = 1.6 + (0.45 - y) * 0.55;
      if (Math.abs(x) <= widthAtY) return true;
    }
    return false;
  }
  const portrait = new Float32Array(COUNT * 3);
  for (let i = 0; i < COUNT; i++){
    let x, y, tries = 0;
    do {
      x = (Math.random() - 0.5) * 4.4;
      y = (Math.random() - 0.5) * 6 + 0.2;
      tries++;
    } while (!inBust(x, y) && tries < 30);
    portrait[i*3] = x;
    portrait[i*3+1] = y;
    portrait[i*3+2] = (Math.random() - 0.5) * 0.6;
  }

  const geo = new THREE.BufferGeometry();
  const current = new Float32Array(engine); // start at engine shape
  geo.setAttribute('position', new THREE.BufferAttribute(current, 3));

  const accentColor = new THREE.Color(COLORS.accent);
  const mat = new THREE.PointsMaterial({ color: accentColor, size: 0.045, transparent: true, opacity: 0.75 });
  const points = new THREE.Points(geo, mat);
  scene.add(points);

  function resize(){
    const w = canvas.clientWidth, h = canvas.clientHeight;
    camera.aspect = w/h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  window.addEventListener('resize', resize);
  resize();

  let running = true;
  document.addEventListener('visibilitychange', () => { running = !document.hidden; });

  // scroll-driven morph progress: 0 at section top entering, 1 once well into view
  let morphProgress = 0;
  function updateProgress(){
    const rect = section.getBoundingClientRect();
    const vh = window.innerHeight;
    // progress 0 when section top at bottom of viewport, 1 when section top reaches 25% viewport height
    const raw = (vh - rect.top) / (vh * 0.9);
    morphProgress = Math.max(0, Math.min(1, raw));
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  const posAttr = geo.attributes.position;
  const clock = new THREE.Clock();
  function animate(){
    requestAnimationFrame(animate);
    if (!running) return;
    const t = clock.getElapsedTime();
    const ease = prefersReducedMotion ? morphProgress : (morphProgress * morphProgress * (3 - 2 * morphProgress));

    for (let i = 0; i < COUNT; i++){
      const ix = i*3, iy = i*3+1, iz = i*3+2;
      const ex = engine[ix] + Math.sin(t*0.6 + i) * 0.05;
      const ey = engine[iy] + Math.cos(t*0.5 + i) * 0.05;
      const ez = engine[iz];
      const px = portrait[ix], py = portrait[iy], pz = portrait[iz];
      posAttr.array[ix] = ex + (px - ex) * ease;
      posAttr.array[iy] = ey + (py - ey) * ease;
      posAttr.array[iz] = ez + (pz - ez) * ease;
    }
    posAttr.needsUpdate = true;
    points.rotation.y = (1 - ease) * 0.3 + Math.sin(t*0.2) * 0.05;

    renderer.render(scene, camera);
  }
  animate();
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
  { name: "Python", icon: "python" },
  { name: "JavaScript", icon: "javascript" },
  { name: "TypeScript", icon: "typescript" },
  { name: "C#", icon: "dotnet" },
  { name: "Java", icon: "openjdk" },
  { name: "Django", icon: "django" },
  { name: "Node.js", icon: "nodedotjs" },
  { name: "NestJS", icon: "nestjs" },
  { name: "Express", icon: "express" },
  { name: "PostgreSQL", icon: "postgresql" },
  { name: "MongoDB", icon: "mongodb" },
  { name: "MySQL", icon: "mysql" },
  { name: "Redis", icon: "redis" },
  { name: "Elasticsearch", icon: "elasticsearch" },
  { name: "Docker", icon: "docker" },
  { name: "Linux", icon: "linux" },
  { name: "RabbitMQ", icon: "rabbitmq" },
  { name: "Git", icon: "git" },
  { name: "GitHub", icon: "github" },
  { name: "GitLab", icon: "gitlab" },
  { name: "HTML5", icon: "html5" },
  { name: "CSS3", icon: "css3" },
  { name: "WordPress", icon: "wordpress" },
  { name: "Socket.IO", icon: "socketdotio" },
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
  initMorphScene();
  initFooterScene();

  runLoader(() => {
    flyLoaderLogoIntoNav();
    document.getElementById('app').classList.add('app-visible');
    initScrollReveal();
    initCounters();
  });
});
