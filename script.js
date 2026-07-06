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
   8. HERO — BINARY GLOBE
   A sphere of 0s and 1s gently rotating. Tech words periodically emerge
   from different points on the sphere surface, hold, then dissolve back.
   Metaphor: the digital world is a living globe of binary code.
   ========================================================================== */
function initHeroScene(){
  const canvas = document.getElementById('hero-canvas');
  if (!canvas || !window.THREE) return;
  const isMobile = window.innerWidth < 900;

  /* ---- setup ---- */
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x09090B, 0.00025);

  const camera = new THREE.PerspectiveCamera(50, canvas.clientWidth/canvas.clientHeight, 0.1, 60);
  const GLOBE_X = isMobile ? 1.2 : 3.8; // shift globe to right side
  camera.position.set(0, 0, 15);
  camera.lookAt(GLOBE_X * 0.5, 0, 0);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !isMobile, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);

  const accentC = new THREE.Color(COLORS.accent);
  const dimC = new THREE.Color('#52525B');

  /* ---- sphere radius ---- */
  const SPHERE_R = isMobile ? 2.8 : 3.2;

  /* ---- texture atlas: "0" (left half) and "1" (right half) ---- */
  function makeBinaryAtlas(){
    const c = document.createElement('canvas');
    c.width = 256; c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#09090B'; ctx.fillRect(0,0,256,128);
    ctx.font = 'bold 80px "JetBrains Mono", monospace';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#D4AF37';
    ctx.fillText('0', 64, 64);
    ctx.fillText('1', 192, 64);
    const tex = new THREE.CanvasTexture(c);
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    return tex;
  }

  /* ---- single-character sprite texture ---- */
  function makeCharTex(ch){
    const c = document.createElement('canvas');
    c.width = 64; c.height = 64;
    const ctx = c.getContext('2d');
    ctx.clearRect(0,0,64,64);
    ctx.font = 'bold 48px "JetBrains Mono", monospace';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = '#D4AF37';
    ctx.fillText(ch, 32, 34);
    const tex = new THREE.CanvasTexture(c);
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.premultiplyAlpha = true;
    return tex;
  }

  /* ---- Earth land/ocean mask (procedural, equirectangular 256x128) ---- */
  function makeEarthMask(){
    var c = document.createElement('canvas');
    c.width = 256; c.height = 128;
    var ctx = c.getContext('2d');
    ctx.fillStyle = '#000000'; // ocean = no particles
    ctx.fillRect(0, 0, 256, 128);
    ctx.fillStyle = '#FFFFFF'; // land = particles

    // North America
    ctx.beginPath(); ctx.ellipse(56, 34, 26, 22, -0.1, 0, Math.PI*2); ctx.fill();
    // Central America
    ctx.beginPath(); ctx.ellipse(54, 54, 6, 8, 0.1, 0, Math.PI*2); ctx.fill();
    // South America
    ctx.beginPath(); ctx.ellipse(62, 68, 10, 20, 0.05, 0, Math.PI*2); ctx.fill();
    // Europe
    ctx.beginPath(); ctx.ellipse(126, 32, 16, 12, 0, 0, Math.PI*2); ctx.fill();
    // Africa (tall ellipse)
    ctx.beginPath(); ctx.ellipse(128, 64, 16, 34, 0, 0, Math.PI*2); ctx.fill();
    // Asia (large)
    ctx.beginPath(); ctx.ellipse(170, 34, 38, 18, 0, 0, Math.PI*2); ctx.fill();
    // India subcontinent
    ctx.beginPath(); ctx.ellipse(166, 50, 8, 10, 0, 0, Math.PI*2); ctx.fill();
    // Southeast Asia / Indonesia
    ctx.beginPath(); ctx.ellipse(190, 56, 10, 6, 0.5, 0, Math.PI*2); ctx.fill();
    // Australia
    ctx.beginPath(); ctx.ellipse(200, 82, 12, 10, 0, 0, Math.PI*2); ctx.fill();
    // Greenland
    ctx.beginPath(); ctx.ellipse(86, 14, 10, 8, 0, 0, Math.PI*2); ctx.fill();
    // Antarctica (bottom strip)
    ctx.fillRect(0, 114, 256, 14);
    // UK/Ireland
    ctx.beginPath(); ctx.ellipse(116, 28, 4, 5, 0, 0, Math.PI*2); ctx.fill();
    // Japan
    ctx.beginPath(); ctx.ellipse(212, 36, 4, 8, 0.3, 0, Math.PI*2); ctx.fill();
    // Madagascar
    ctx.beginPath(); ctx.ellipse(142, 80, 3, 6, 0.2, 0, Math.PI*2); ctx.fill();
    // New Zealand
    ctx.beginPath(); ctx.ellipse(228, 90, 3, 5, -0.3, 0, Math.PI*2); ctx.fill();

    return c;
  }

  var earthMaskCanvas = makeEarthMask();
  var earthMaskCtx = earthMaskCanvas.getContext('2d');
  var earthMaskData = earthMaskCtx.getImageData(0, 0, 256, 128).data;

  // convert sphere point to equirectangular UV, sample earth mask
  function isLand(x, y, z, radius){
    var lat = Math.asin(y / radius); // -PI/2 to PI/2
    var lon = Math.atan2(z, x);     // -PI to PI
    var u = Math.round(((lon / Math.PI + 1) / 2) * 255);
    var v = Math.round(((0.5 - lat / Math.PI)) * 127);
    u = Math.max(0, Math.min(255, u));
    v = Math.max(0, Math.min(127, v));
    var idx = (v * 256 + u) * 4;
    return earthMaskData[idx] > 100; // white=land
  }

  /* ---- fibonacci sphere: uniformly distributed points on sphere surface ---- */
  function fibonacciSphere(n, radius, jitter, landOnly){
    const pts = new Float32Array(n * 3);
    const phi = Math.PI * (3 - Math.sqrt(5)); // golden angle
    for (let i = 0; i < n; i++){
      const y = 1 - (i / (n - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = phi * i;
      var r = radius + (Math.random() - 0.5) * (jitter || 0);
      var px = Math.cos(theta) * radiusAtY * r;
      var py = y * r;
      var pz = Math.sin(theta) * radiusAtY * r;
      // if land-only mode, skip ocean points and retry
      if (landOnly && !isLand(px, py, pz, radius)){
        var retries = 0;
        while (retries < 12){
          r = radius + (Math.random() - 0.5) * (jitter * 3);
          var rt = theta + (Math.random() - 0.5) * 0.6;
          py = (y + (Math.random() - 0.5) * 0.3) * r;
          var ryAt = Math.sqrt(Math.max(0, 1 - (py/r) * (py/r)));
          px = Math.cos(rt) * ryAt * r;
          pz = Math.sin(rt) * ryAt * r;
          if (isLand(px, py, pz, radius)) break;
          retries++;
        }
        // fallback: if still ocean, pick a known land direction
        if (retries >= 12 && !isLand(px, py, pz, radius)){
          var landDirs = [
            [0.53,0.38],[0.48,0.5],[0.65,0.3],[-0.2,-0.7],[0.22,0.28],[0.24,0.53]
          ];
          var ld = landDirs[Math.floor(Math.random() * landDirs.length)];
          var plat = ld[1] * Math.PI, plon = ld[0] * Math.PI * 2;
          px = Math.cos(plat) * Math.cos(plon) * radius;
          py = Math.sin(plat) * radius;
          pz = Math.cos(plat) * Math.sin(plon) * radius;
        }
      }
      pts[i*3]   = px;
      pts[i*3+1] = py;
      pts[i*3+2] = pz;
    }
    return pts;
  }

  /* ---- binary globe: Points on sphere + ShaderMaterial ---- */
  const BG_COUNT = isMobile ? 1000 : 2600;
  const atlasTex = makeBinaryAtlas();

  const bgGeo = new THREE.BufferGeometry();
  const bgPos = fibonacciSphere(BG_COUNT, SPHERE_R, 0.12, true); // landOnly=true
  const bgFlag = new Float32Array(BG_COUNT);
  const bgSizes = new Float32Array(BG_COUNT);

  for (let i = 0; i < BG_COUNT; i++){
    bgFlag[i]  = Math.random() < 0.5 ? 0 : 1;
    bgSizes[i] = 0.18 + Math.random() * 0.45;
  }

  bgGeo.setAttribute('position', new THREE.BufferAttribute(bgPos, 3));
  bgGeo.setAttribute('binaryFlag', new THREE.BufferAttribute(bgFlag, 1));
  bgGeo.setAttribute('size', new THREE.BufferAttribute(bgSizes, 1));

  const bgMat = new THREE.ShaderMaterial({
    uniforms: {
      uAtlas: { value: atlasTex },
      uAccent: { value: accentC },
      uDim: { value: dimC },
      uFogDensity: { value: 0.00025 },
    },
    vertexShader: [
      'attribute float binaryFlag;',
      'attribute float size;',
      'varying float vFlag;',
      'varying float vDepth;',
      'void main() {',
      '  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);',
      '  vFlag = binaryFlag;',
      '  vDepth = -mvPosition.z;',
      '  gl_PointSize = size * (260.0 / -mvPosition.z);',
      '  gl_Position = projectionMatrix * mvPosition;',
      '}'
    ].join('\n'),
    fragmentShader: [
      'varying float vFlag;',
      'varying float vDepth;',
      'uniform sampler2D uAtlas;',
      'uniform vec3 uAccent;',
      'uniform vec3 uDim;',
      'uniform float uFogDensity;',
      'void main() {',
      '  vec2 uv = gl_PointCoord;',
      '  uv.x = uv.x * 0.5 + (vFlag < 0.5 ? 0.0 : 0.5);',
      '  float alpha = texture2D(uAtlas, uv).r;',
      '  if (alpha < 0.1) discard;',
      '  float fog = exp(-uFogDensity * vDepth * vDepth);',
      '  vec3 color = mix(uDim, uAccent, alpha);',
      '  gl_FragColor = vec4(color, alpha * fog * 0.85);',
      '}'
    ].join('\n'),
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const bgPoints = new THREE.Points(bgGeo, bgMat);
  bgPoints.position.x = GLOBE_X;
  scene.add(bgPoints);

  /* ---- word data & sprite pool ---- */
  const WORDS = [
    { text: 'JavaScript',    chars: 'JavaScript'.split('') },
    { text: 'Python',        chars: 'Python'.split('') },
    { text: 'Node.js',       chars: 'Node.js'.split('') },
    { text: 'NestJS',        chars: 'NestJS'.split('') },
    { text: 'Django',        chars: 'Django'.split('') },
    { text: 'Elasticsearch', chars: 'Elasticsearch'.split('') },
    { text: 'PostgreSQL',    chars: 'PostgreSQL'.split('') },
    { text: 'MySQL',         chars: 'MySQL'.split('') },
  ];

  const MAX_LEN = 14;
  const charTexCache = {};
  function getCharTex(ch){
    if (!charTexCache[ch]) charTexCache[ch] = makeCharTex(ch);
    return charTexCache[ch];
  }
  WORDS.forEach(function(w){ w.chars.forEach(function(c){ getCharTex(c); }); });
  getCharTex('0'); getCharTex('1'); // sprite pool placeholders

  const sprites = [];
  const spriteMats = [];
  for (let i = 0; i < MAX_LEN; i++){
    const mat = new THREE.SpriteMaterial({
      map: getCharTex('0'),
      transparent: true,
      opacity: 0,
      blending: THREE.NormalBlending,
      depthTest: false,
      depthWrite: false,
    });
    const sprite = new THREE.Sprite(mat);
    sprite.scale.set(0.7, 0.7, 1);
    sprite.visible = false;
    scene.add(sprite);
    sprites.push(sprite);
    spriteMats.push(mat);
  }

  /* ---- emerge points: only from right/front-facing sphere surface ---- */
  var emergeDirs = [];
  var phi = Math.PI * (3 - Math.sqrt(5));
  var totalGenerated = 0;
  for (var ew = 0; emergeDirs.length < WORDS.length && totalGenerated < 64; ew++, totalGenerated++){
    var ey = 1 - (ew / 63) * 2;
    var eRadiusAtY = Math.sqrt(1 - ey * ey);
    var eTheta = phi * ew;
    var dir = new THREE.Vector3(
      Math.cos(eTheta) * eRadiusAtY,
      ey,
      Math.sin(eTheta) * eRadiusAtY
    ).normalize();
    // only keep directions facing right and forward (not hidden behind globe or facing left)
    if (dir.z > 0.15 && dir.x > -0.3){
      emergeDirs.push(dir);
    }
  }

  /* ---- timing ---- */
  const CYCLE_TOTAL   = 32;
  const WORD_DURATION = CYCLE_TOTAL / WORDS.length;
  const GATHER_DUR    = 1.2;
  const HOLD_DUR      = 1.6;
  const DISSOLVE_DUR  = 1.2;

  function easeInOutCubic(t){
    return t < 0.5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3) / 2;
  }

  /* ---- mouse parallax ---- */
  let targetMX = 0, targetMY = 0;
  window.addEventListener('mousemove', function(e){
    targetMX = (e.clientX / window.innerWidth - 0.5) * 1.5;
    targetMY = -(e.clientY / window.innerHeight - 0.5) * 1.2;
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
    smX += (targetMX - smX) * 0.02;
    smY += (targetMY - smY) * 0.02;
    camera.position.x = smX * 2;
    camera.position.y = smY * 1.5;
    camera.lookAt(GLOBE_X * 0.5 + smX * 0.4, smY * 0.4, 0);

    // gentle globe rotation
    bgPoints.rotation.y += dt * 0.12;
    bgPoints.rotation.x += dt * 0.04;

    if (prefersReducedMotion){ renderer.render(scene, camera); return; }

    /* ---- word cycle ---- */
    var cycleT = t % CYCLE_TOTAL;

    for (var w = 0; w < WORDS.length; w++){
      var word      = WORDS[w];
      var wordStart = w * WORD_DURATION;
      var localT    = cycleT - wordStart;
      var dir       = emergeDirs[w];
      var len       = word.chars.length;

      if (localT < 0 || localT >= WORD_DURATION) continue;

      var gatherP = 0, holdP = 0;
      if (localT < GATHER_DUR){
        gatherP = easeInOutCubic(localT / GATHER_DUR);
      } else if (localT < GATHER_DUR + HOLD_DUR){
        gatherP = 1;
        holdP = (localT - GATHER_DUR) / HOLD_DUR;
      } else if (localT < GATHER_DUR + HOLD_DUR + DISSOLVE_DUR){
        gatherP = 1 - easeInOutCubic((localT - GATHER_DUR - HOLD_DUR) / DISSOLVE_DUR);
      }

      // emergence target: fixed distance just outside the sphere surface
      var emergeDist = SPHERE_R + 1.3;
      var targetCenter = dir.clone().multiplyScalar(emergeDist);
      targetCenter.x += GLOBE_X; // offset for right-side globe

      // perpendicular vector for laying out chars horizontally
      var right = new THREE.Vector3(0, 1, 0).cross(dir).normalize();
      if (right.length() < 0.1) right.set(1, 0, 0);

      for (var i = 0; i < MAX_LEN; i++){
        var sprite = sprites[i];
        var mat    = spriteMats[i];

        if (i < len){
          mat.map = getCharTex(word.chars[i]);
          mat.needsUpdate = true;

          var charWidth = 0.7;
          var tx = targetCenter.x + (i - (len-1)/2) * charWidth * right.x;
          var ty = targetCenter.y + (i - (len-1)/2) * charWidth * right.y;
          var tz = targetCenter.z + (i - (len-1)/2) * charWidth * right.z;

          // scattered origin — further out from sphere, offset to match
          var seed = w * 113 + i * 37;
          var scatterDist = SPHERE_R + 2 + Math.sin(seed) * 1.5;
          var sx = dir.x * scatterDist + Math.cos(seed * 2.1) * 2 + GLOBE_X;
          var sy = dir.y * scatterDist + Math.sin(seed * 1.7) * 1.8;
          var sz = dir.z * scatterDist + Math.cos(seed * 0.9) * 2;

          sprite.position.set(
            sx + (tx - sx) * gatherP,
            sy + (ty - sy) * gatherP,
            sz + (tz - sz) * gatherP
          );

          var glowAlpha = gatherP * (0.75 + holdP * 0.25);
          mat.opacity = glowAlpha;
          sprite.visible = glowAlpha > 0.02;
          sprite.scale.setScalar(0.5 + gatherP * 0.3 + holdP * 0.1);
        } else {
          mat.opacity = 0;
          sprite.visible = false;
        }
      }
    }

    renderer.render(scene, camera);
  }

  animate();
}

/* ==========================================================================
   9. ABOUT — PARTICLE MORPH (engine particles -> photo portrait)
   Particles scatter as an abstract cloud, then morph into the user's photo
   as the user scrolls into the About section.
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

  // Shape A: scattered "engine" cloud
  const engine = new Float32Array(COUNT * 3);
  for (let i = 0; i < COUNT; i++){
    const angle = Math.random() * Math.PI * 2;
    const radius = 2.5 + Math.random() * 4.5;
    engine[i*3] = Math.cos(angle) * radius;
    engine[i*3+1] = (Math.random() - 0.5) * 7;
    engine[i*3+2] = (Math.random() - 0.5) * 3;
  }

  // Shape B: positions sampled from user's photo (filled async)
  // target coordinate space: x∈[-2.2, 2.2], y∈[-2.8, 3.2] — matches 3:4 aspect
  const portrait = new Float32Array(COUNT * 3);
  for (let i = 0; i < COUNT; i++){
    portrait[i*3]   = engine[i*3];   // fallback: stay scattered until photo loads
    portrait[i*3+1] = engine[i*3+1];
    portrait[i*3+2] = engine[i*3+2];
  }

  var photoLoaded = false;

  function loadPhotoAndFillPortrait(){
    const img = new Image();
    img.onload = function(){
      // draw to small canvas to sample pixels
      const sampleW = 110, sampleH = 147; // ~3:4
      const c = document.createElement('canvas');
      c.width = sampleW; c.height = sampleH;
      const ctx = c.getContext('2d');
      // crop-fill image into sample canvas (cover, not fit) so no letterboxing
      var iw = img.width, ih = img.height;
      var scale = Math.max(sampleW / iw, sampleH / ih);
      var sw = iw * scale, sh = ih * scale;
      var sx = (sampleW - sw) / 2, sy = (sampleH - sh) / 2;
      ctx.drawImage(img, sx, sy, sw, sh);
      var imgData = ctx.getImageData(0, 0, sampleW, sampleH);
      var pixels = imgData.data;

      // rejection sampling: only place particles on bright pixels (face/skin)
      var placed = 0;
      var maxAttempts = COUNT * 6;
      var attempts = 0;
      while (placed < COUNT && attempts < maxAttempts){
        var px = Math.floor(Math.random() * sampleW);
        var py = Math.floor(Math.random() * sampleH);
        var idx = (py * sampleW + px) * 4;
        var r = pixels[idx], g = pixels[idx+1], b = pixels[idx+2];
        var brightness = (r + g + b) / 3;
        // dynamic threshold based on overall image brightness
        if (brightness > 55){
          // map pixel coords to portrait coordinate space
          portrait[placed*3]   = (px / sampleW - 0.5) * 4.4;
          portrait[placed*3+1] = (0.5 - py / sampleH) * 6 + 0.2;
          portrait[placed*3+2] = (Math.random() - 0.5) * 0.4;
          placed++;
        }
        attempts++;
      }
      // fill remaining with noise near the photo area
      while (placed < COUNT){
        portrait[placed*3]   = (Math.random() - 0.5) * 4.4;
        portrait[placed*3+1] = (Math.random() - 0.5) * 6 + 0.2;
        portrait[placed*3+2] = (Math.random() - 0.5) * 0.4;
        placed++;
      }
      photoLoaded = true;
    };
    img.onerror = function(){
      // fallback: use the old bust silhouette
      function inBust(x, y){
        var headX = x / 1.15, headY = (y - 1.55) / 1.35;
        if (headX*headX + headY*headY <= 1) return true;
        if (y < 0.45 && y > -2.6){
          var w = 1.6 + (0.45 - y) * 0.55;
          if (Math.abs(x) <= w) return true;
        }
        return false;
      }
      for (var i = 0; i < COUNT; i++){
        var x, y, tries = 0;
        do {
          x = (Math.random() - 0.5) * 4.4;
          y = (Math.random() - 0.5) * 6 + 0.2;
          tries++;
        } while (!inBust(x, y) && tries < 30);
        portrait[i*3] = x;
        portrait[i*3+1] = y;
        portrait[i*3+2] = (Math.random() - 0.5) * 0.6;
      }
      photoLoaded = true;
    };
    img.src = 'img/me.jpg';
  }
  loadPhotoAndFillPortrait();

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

  // scroll-driven morph progress
  let morphProgress = 0;
  function updateProgress(){
    const rect = section.getBoundingClientRect();
    const vh = window.innerHeight;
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
    // don't morph until photo has loaded (or fallback is ready)
    const ease = (!photoLoaded || prefersReducedMotion) ? 0 : (morphProgress * morphProgress * (3 - 2 * morphProgress));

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
  initMorphScene();
  initFooterScene();

  runLoader(() => {
    flyLoaderLogoIntoNav();
    document.getElementById('app').classList.add('app-visible');
    initScrollReveal();
    initCounters();
  });
});
