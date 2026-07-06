/* ==========================================================================
   MOBIN SHAKERI — BACKEND DEVELOPER PORTFOLIO
   script.js — vanilla ES6+, Three.js r128
   ========================================================================== */

'use strict';

/* ==========================================================================
   0. i18n — BILINGUAL SUPPORT (English + Farsi)
   ========================================================================== */
var LANG = localStorage.getItem('lang') || 'en';
if (LANG === 'fa') {
  document.documentElement.setAttribute('dir', 'rtl');
  document.documentElement.setAttribute('lang', 'fa');
}

var T = {
  en: {
    nav: { about:'About', stack:'Stack', skills:'Skills', projects:'Projects', experience:'Experience', contact:'Contact', cta:"Let's talk" },
    contact_links: { mail:'Email', linkedin:'LinkedIn', gitlab:'GitLab', telegram:'Telegram', discord:'Discord', instagram:'Instagram', facebook:'Facebook' },
    hero: { eyebrow:'SENIOR BACKEND ENGINEER', tagline:'architecting resilient<br/>backend infrastructure.', sub:'Backend Engineer specializing in distributed systems, high-throughput APIs,<br/>and event-driven architectures — the quiet infrastructure that powers products at scale.', btn_projects:'View Projects', btn_cv:'Download CV', stat_exp:'Years Experience', stat_proj:'Projects Shipped', stat_uptime:'% Uptime Mindset', scroll:'Scroll' },
    about: { title:'The engine behind the interface.',
      p1:"I'm Mobin Shakeri — a 17-year-old backend developer and CS student at Sampad Amirkabir High School in Mashhad, Iran. For over three years I've worked deep in the backend stack, shipping production systems across remote and in-person teams — designing APIs, modeling databases, and debugging race conditions at 2am.",
      p2:"Beyond writing code, I'm obsessed with understanding how things actually work under the hood — the computer science fundamentals, the software architecture decisions, and the internals of the tools I use every day. I believe the best developer isn't the one who memorizes the most frameworks, but the one who knows why a database chooses one index over another, why a message queue beats a cron job, and when not to microservice.",
      p3:"I love building. Taking a raw idea and turning it into something real — something that runs, scales, and solves a problem — that's what gets me excited. Every project is a chance to learn something new, break something old, and build it back better.",
      quote:'My philosophy — "Programming is understanding."',
      meta_based:'Based in', meta_focus:'Focus', meta_status:'Status',
      meta_loc:'Mashhad, Iran', meta_focus_val:'APIs · Databases · Infra', meta_status_val:'Open to work',
      tag:'system.online',
      bg_text:'<span class="abt-char" data-dir="top">A</span><span class="abt-char" data-dir="bot">B</span><span class="abt-char" data-dir="top">O</span><span class="abt-char" data-dir="bot">U</span><span class="abt-char" data-dir="top">T</span>' },
    stack: { eyebrow:'TECH STACK', title:'Tools that run in production.' },
    skills: { eyebrow:'SKILLS', title:'Organized by layer, not by hype.',
      english:'English', eng_sub:'Upper Intermediate — CEFR', eng_items:['B2 — Upper Intermediate'],
      cat_lang:'Languages', cat_be:'Backend Frameworks', cat_db:'Databases', cat_devops:'DevOps & Infrastructure', cat_sys:'System Design', cat_vc:'Version Control', cat_tools:'Tools', cat_design:'Design',
      lang_items:['Python','JavaScript','TypeScript','C#','Java'],
      be_items:['Django','Django REST Framework','Express.js','NestJS','Node.js'],
      db_items:['PostgreSQL','MongoDB','MySQL','Redis','Elasticsearch'],
      devops_items:['Docker','Linux','RabbitMQ'],
      sys_items:['Microservices','Event-Driven','CQRS & Event Sourcing','RESTful API Design','Domain-Driven Design','Message Queues'],
      vc_items:['Git','GitHub','GitLab'],
      tools_items:['npm','Yarn','Socket.IO','n8n'],
      design_items:['Adobe Photoshop','Adobe Illustrator','Adobe Premiere Pro'],
      reading:'Reading', writing:'Writing', speaking:'Speaking', listening:'Listening', grammar:'Grammar' },
    projects: { eyebrow:'FEATURED PROJECTS', title:'Systems, not just screens.',
      idx_fmt:'0{idx} / 0{total}', github_btn:'GitHub →', demo_btn:'Live Demo',
      p1_title:'Sampad Amirkabir — School Portal', p1_desc:"Official website for Iran's first independent Sampad vocational school, featuring news, events, galleries, and an admin dashboard — deployed with Docker on a production VPS.",
      p2_title:'Distributed Task Queue Platform', p2_desc:'Production-grade job processing platform leveraging RabbitMQ for message brokering and Redis for caching — with automatic retries, dead-letter queues, and real-time monitoring.',
      p3_title:'Multi-Tenant SaaS API', p3_desc:'Multi-tenant REST and WebSocket API with row-level security, per-tenant rate limiting, and unified authentication supporting both SSO and API key access patterns.',
      p4_title:'Real-Time Analytics Pipeline', p4_desc:'High-throughput event ingestion pipeline processing millions of daily events into Elasticsearch, backed by a Redis caching layer that keeps dashboard queries under 50ms.' },
    experience: { eyebrow:'EXPERIENCE', title:'A timeline of shipped systems.',
      e1_date:'Mar 2026', e1_role:'1st Place — Hamtatec Exhibition', e1_company:'Sampad Amirkabir Technical School', e1_desc:'Won first place at the school-wide tech exhibition with my team, showcasing a full-stack project built from the ground up.',
      e2_date:'Aug — Dec 2025', e2_role:'Backend Developer (Remote)', e2_company:'Arico B2B — Trading Platform', e2_desc:'Worked remotely with an experienced professional team on a B2B trading platform for 4 months. Contributed to real production features before the collaboration window closed.',
      e3_date:'Sep 2024 — Present', e3_role:'CS Student & Team Lead', e3_company:'Sampad Amirkabir Technical School', e3_desc:'Where I started building my own teams. Led my first group projects, gained hands-on experience, and turned classroom concepts into working software.',
      e4_date:'Mar 2023 — Mar 2024', e4_role:'Intern', e4_company:'Lotus Technology', e4_desc:'Where it all started. Spent a year learning web fundamentals, databases, and core development concepts alongside a supportive engineering team — the foundation everything else was built on.' },
    contact: { eyebrow:'CONTACT', title:"Let's build something that scales.",
      desc:"Got a backend challenge, an API that needs rescuing, or a system waiting to be designed from scratch? I'm always open to interesting problems and collaborative projects — whether it's a quick consultation or a long-term build, I'll bring the same energy to both.",
      note:"I typically respond within 24 hours. If your message is urgent, mention it in the subject — I'll prioritize it.",
      term_title:'contact.sh',      term_line1:'<span class="term-prompt">$</span> ssh mobin@backend.dev', term_line2:'<span class="term-prompt">$</span> echo <span class="term-cmd">"Let\'s collaborate"</span> &gt; proposal.md', term_line3:'<span class="term-prompt">$</span> <span class="term-cmd">./ship.sh --production</span>', term_line4:'<span class="term-blink">▌</span> Ready for your message...',
      term_tag:'inbox.open',
      form_name:'Name', form_email:'Email', form_subject:'Subject', form_message:'Message',
      ph_name:'Your name', ph_email:'you@email.com', ph_subject:"What's this about?", ph_message:'Tell me about your project...',
      btn_send:'Send Message', form_sending:'Opening your email client…' },
    footer: { copy:'© {year} Mobin Shakeri. All systems operational.', built:'Designed & Built by <strong>Mobin</strong>' },
    loader: { l1:'<span class="term-prompt">$</span> ssh mobin@resume.shakeri.dev', l2:'Connecting...', l3:'Access granted.', l4:'All systems operational. Welcome, Mobin Shakeri.' },
    lang_toggle:'FA'
  },

  fa: {
    nav: { about:'درباره من', stack:'تکنولوژی‌ها', skills:'مهارت‌ها', projects:'پروژه‌ها', experience:'تجربیات', contact:'تماس', cta:'ارتباط با من' },
    contact_links: { mail:'ایمیل', linkedin:'لینکدین', gitlab:'گیت‌لب', telegram:'تلگرام', discord:'دیسکورد', instagram:'اینستاگرام', facebook:'فیسبوک' },
    hero: { eyebrow:'توسعه‌دهنده بک‌اند', tagline:'زیرساختی که روش حساب کنی<br/>حتی ساعت ۳ نصف شب.', sub:'عاشق سیستم‌های توزیع‌شده و APIهای پرترافیکم —<br/>همون چیزایی که کاربر نمی‌بینه ولی بدون اونا همه چی می‌خوابه.', btn_projects:'پروژه‌ها', btn_cv:'دانلود رزومه', stat_exp:'سال سابقه', stat_proj:'پروژه ساخته‌شده', stat_uptime:'٪ وسواس آپتایم', scroll:'برو پایین' },
    about: { title:'چیزی که کاربر نمی‌بینه.',
      p1:'مبین شاکری هستم، ۱۷ سالمه و تو هنرستان سمپاد امیرکبیر مشهد درس می‌خونم. سه ساله که عاشق بک‌اندم — از طراحی API و مدل‌سازی دیتابیس گرفته تا دیباگ ریس‌کاندیشن ساعت ۲ نصف شب. با تیم‌های دورکار و حضوری کار کردم و چیزایی ساختم که الان رو سرور واقعی دارن کار می‌کنن.',
      p2:'ولی فقط کد زدن نیست که منو روشن می‌کنه — عاشق اینم که بفهمم زیر کاپوت واقعاً چه خبره. مبانی علوم کامپیوتر، معماری نرم‌افزار، internals ابزارایی که هر روز استفاده می‌کنم... به نظرم بهترین برنامه‌نویس اون نیست که صد تا فریم‌ورک حفظ کرده، اونیه که می‌دونه چرا یه دیتابیس فلان ایندکس رو انتخاب می‌کنه، کی message queue از cron job بهتر جواب می‌ده، و کجا نباید میکروسرویس ساخت.',
      p3:'راستش من عاشق ساختنم. اینکه یه ایده خام رو بگیری و تبدیلش کنی به یه چیزی که واقعاً کار می‌کنه، scale می‌گیره و یه مشکلی رو حل می‌کنه — اینو هیچی برام عوض نمی‌کنه. هر پروژه یه بهونه‌ست واسه یاد گرفتن یه چیز تازه، خراب کردن یه چیز کهنه و ساختن یه نسخه بهتر.',
      quote:'خلاصه حرفم — "برنامه‌نویسی یعنی واقعاً بفهمی."',
      meta_based:'ساکن', meta_focus:'تمرکزم', meta_status:'وضعیت',
      meta_loc:'مشهد، ایران', meta_focus_val:'APIها · دیتابیس‌ها · زیرساخت', meta_status_val:'باز به همکاری',
      tag:'system.online',
      bg_text:'<span class="abt-char" data-dir="top">د</span><span class="abt-char" data-dir="bot">ر</span><span class="abt-char" data-dir="top">ب</span><span class="abt-char" data-dir="bot">ا</span><span class="abt-char" data-dir="top">ر</span><span class="abt-char" data-dir="bot">ه</span><span class="abt-char" data-dir="top"> </span><span class="abt-char" data-dir="bot">م</span><span class="abt-char" data-dir="top">ن</span>' },
    stack: { eyebrow:'تکنولوژی‌ها', title:'چیزایی که توی جنگ واقعی جواب دادن.' },
    skills: { eyebrow:'مهارت‌ها', title:'بر اساس لایه، نه ترند روز.',
      english:'زبان انگلیسی', eng_sub:'سطح Upper Intermediate — CEFR', eng_items:['B2 — Upper Intermediate'],
      cat_lang:'زبان‌های برنامه‌نویسی', cat_be:'فریم‌ورک‌های بک‌اند', cat_db:'دیتابیس‌ها', cat_devops:'دواپس و زیرساخت', cat_sys:'طراحی سیستم', cat_vc:'کنترل نسخه', cat_tools:'ابزارها', cat_design:'طراحی',
      lang_items:['Python','JavaScript','TypeScript','C#','Java'],
      be_items:['Django','Django REST Framework','Express.js','NestJS','Node.js'],
      db_items:['PostgreSQL','MongoDB','MySQL','Redis','Elasticsearch'],
      devops_items:['Docker','Linux','RabbitMQ'],
      sys_items:['Microservices','Event-Driven','CQRS & Event Sourcing','RESTful API Design','Domain-Driven Design','Message Queues'],
      vc_items:['Git','GitHub','GitLab'],
      tools_items:['npm','Yarn','Socket.IO','n8n'],
      design_items:['Adobe Photoshop','Adobe Illustrator','Adobe Premiere Pro'],
      reading:'درک مطلب', writing:'نوشتن', speaking:'مکالمه', listening:'شنیداری', grammar:'گرامر' },
    projects: { eyebrow:'پروژه‌ها', title:'سیستم‌هایی که واقعاً کار می‌کنن.',
      idx_fmt:'0{idx} / 0{total}', github_btn:'گیت‌هاب →', demo_btn:'مشاهده آنلاین',
      p1_title:'پرتال هنرستان سمپاد امیرکبیر', p1_desc:'سایت رسمی اولین هنرستان سمپاد مستقل کشور — اخبار، رویدادها، گالری و پنل ادمین، همه با داکر روی VPS بالا اومده.',
      p2_title:'پلتفرم صف وظایف توزیع‌شده', p2_desc:'یه سیستم پردازش job با RabbitMQ و Redis که خودش retry می‌کنه، صف dead-letter داره و می‌تونی real-time ببینی چه خبره.',
      p3_title:'API چندمستاجری SaaS', p3_desc:'یه API با REST و WebSocket که داده هر مشتری رو جدا نگه می‌داره، rate limit داره، و هم SSO پشتیبانی می‌کنه هم API key.',
      p4_title:'پایپلاین آنالیتیکس real-time', p4_desc:'سیستمی که روزی میلیون‌ها event رو می‌گیره، می‌ریزه تو Elasticsearch و با کش Redis کاری می‌کنه که کوئری‌ها زیر ۵۰ میلی‌ثانیه جواب بدن.' },
    experience: { eyebrow:'تجربیات', title:'مسیری که تا اینجا اومدم.',
      e1_date:'اسفند ۱۴۰۴', e1_role:'مقام اول — نمایشگاه همتاتک', e1_company:'هنرستان فنی سمپاد امیرکبیر', e1_desc:'با تیمم توی نمایشگاه فناوری مدرسه اول شدیم. یه پروژه فول‌استک که از صفر خودمون ساخته بودیم رو بردیم رو استیج.',
      e2_date:'مرداد تا آذر ۱۴۰۴', e2_role:'توسعه‌دهنده بک‌اند (دورکار)', e2_company:'پلتفرم معاملاتی Arico B2B', e2_desc:'۴ ماه با یه تیم حرفه‌ای دورکار کار کردم روی یه پلتفرم معاملاتی B2B. تجربه کار رو فیچرهای واقعی و پروداکشن رو توی این مدت به دست آوردم.',
      e3_date:'مهر ۱۴۰۳ تا الان', e3_role:'دانشجوی CS و Team Lead', e3_company:'هنرستان فنی سمپاد امیرکبیر', e3_desc:'اینجا یاد گرفتم چطور تیم بسازم. اولین پروژه‌های گروهی رو رهبری کردم، دستم حسابی توی کد رفت، و چیزایی که سر کلاس یاد گرفتم رو کردم نرم‌افزار واقعی.',
      e4_date:'اسفند ۱۴۰۱ تا اسفند ۱۴۰۲', e4_role:'کارآموز', e4_company:'شرکت لوتوس تکنولوژی', e4_desc:'همه چی از اینجا شروع شد. یه سال کنار یه تیم مهندسی خوب، مبانی وب و دیتابیس و مفاهیم پایه رو یاد گرفتم — همون زیربنایی که بعداً همه چی روش سوار شد.' },
    contact: { eyebrow:'تماس', title:'یه چیزی بسازیم با هم.',
      desc:'یه چالش بک‌اند داری؟ یه API که دردسر شده؟ یا یه سیستمی که هنوز فقط تو کله‌ته؟ من عاشق مسئله‌های سخت و پروژه‌های مشارکتی‌ام — فرقی نداره یه مشورت نیم‌ساعته باشه یا یه همکاری بلندمدت، پای کارم.',
      note:'معمولاً زیر ۲۴ ساعت جواب می‌دم. اگه کارت فوریه، تو موضوع اشاره کن تا زودتر برسم.',
      term_title:'contact.sh',      term_line1:'<span class="term-prompt">$</span> ssh mobin@backend.dev', term_line2:'<span class="term-prompt">$</span> echo <span class="term-cmd">"بیا یه کاری بکنیم"</span> &gt; proposal.md', term_line3:'<span class="term-prompt">$</span> <span class="term-cmd">./ship.sh --production</span>', term_line4:'<span class="term-blink">▌</span> منتظر پیامت هستم...',
      term_tag:'inbox.open',
      form_name:'اسم', form_email:'ایمیل', form_subject:'موضوع', form_message:'پیامت',
      ph_name:'اسمت چیه؟', ph_email:'you@email.com', ph_subject:'راجع به چی می‌خوای حرف بزنی؟', ph_message:'درباره پروژه‌ات بگو...',
      btn_send:'ارسال پیام', form_sending:'در حال باز کردن ایمیل…' },
    footer: { copy:'© {year} مبین شاکری. همه چی آماده‌ست.', built:'ساخته شده با ❤️ توسط <strong>مبین</strong>' },
    loader: { l1:'<span class="term-prompt">$</span> ssh mobin@resume.shakeri.dev', l2:'در حال اتصال...', l3:'دسترسی granted.', l4:'همه چی آماده‌ست. خوش اومدی مبین جان! :)' },
    lang_toggle:'EN'
  }
};

function t(key) {
  var keys = key.split('.');
  var val = T[LANG];
  for (var i = 0; i < keys.length; i++) {
    if (!val) return key;
    val = val[keys[i]];
  }
  return val !== undefined ? val : key;
}

function i18nPage() {
  // static elements with data-i18n
  var els = document.querySelectorAll('[data-i18n]');
  for (var i = 0; i < els.length; i++) {
    var el = els[i];
    var key = el.getAttribute('data-i18n');
    var translated = t(key);
    if (translated !== key) el.innerHTML = translated;
  }
  // placeholders
  var phs = document.querySelectorAll('[data-i18n-ph]');
  for (var i = 0; i < phs.length; i++) {
    var el = phs[i];
    var key = el.getAttribute('data-i18n-ph');
    var translated = t(key);
    if (translated !== key) el.setAttribute('placeholder', translated);
  }
  // page title + meta
  if (LANG === 'fa') {
    document.title = 'مبین شاکری — بک‌اند دولوپر | سیستم‌های توزیع‌شده و API';
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', 'مبین شاکری — توسعه‌دهنده بک‌اند. عاشق APIهای مقیاس‌پذیر، سیستم‌های توزیع‌شده، و معماری‌های رویدادمحور. ساکن مشهد، ایران.');
  }
}

function switchLang() {
  var next = LANG === 'en' ? 'fa' : 'en';
  localStorage.setItem('lang', next);
  location.reload();
}

var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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
   1. LOADING SCREEN — Minimal terminal + progress bar
   ========================================================================== */
function runLoader(onDone){
  var loader = document.getElementById('loader');
  var terminal = document.getElementById('loaderTerminal');
  var bar = document.getElementById('loaderBarFill');
  var percentEl = document.getElementById('loaderPercent');

  var lines = [
    t('loader.l1'),
    '<span class="term-dim">' + t('loader.l2') + '</span>',
    '<span class="term-ok">' + t('loader.l3') + '</span>',
    '<span class="term-header-box">' + t('loader.l4') + '</span>',
  ];

  // ── Show terminal lines with simple stagger ──
  if (prefersReducedMotion) {
    terminal.innerHTML = lines.map(function(l){ return '<div class="term-line">' + l + '</div>'; }).join('');
  } else {
    var shown = 0;
    function showNext(){
      if (shown >= lines.length) return;
      var div = document.createElement('div');
      div.className = 'term-line';
      div.innerHTML = lines[shown];
      terminal.appendChild(div);
      terminal.scrollTop = terminal.scrollHeight;
      shown++;
      setTimeout(showNext, 280);
    }
    setTimeout(showNext, 180);
  }

  // ── Simple progress bar over 1.2s ──
  var duration = 1200;
  var start = performance.now();
  function tick(now){
    var p = Math.min((now - start) / duration, 1);
    bar.style.width = Math.round(p * 100) + '%';
    percentEl.textContent = Math.round(p * 100) + '%';
    if (p < 1) {
      requestAnimationFrame(tick);
    } else {
      setTimeout(function(){
        loader.classList.add('loader-hidden');
        onDone();
      }, 200);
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
  let inView = false;
  document.addEventListener('visibilitychange', () => { running = !document.hidden; });
  
  // Pause rendering when footer is offscreen
  var footerEl = document.querySelector('.footer');
  if (footerEl) {
    if (window.IntersectionObserver) {
      var footerIO = new IntersectionObserver(function(entries){
        inView = entries[0].isIntersecting;
      }, { threshold: 0 });
      footerIO.observe(footerEl);
    } else {
      inView = true; // fallback for old browsers
    }
  }

  function animate(){
    requestAnimationFrame(animate);
    if (!running || prefersReducedMotion || !inView) return;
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

var SKILL_CATEGORIES = ['lang','lang_items','be_items','db_items','devops_items','sys_items','vc_items','tools_items','design_items'];

function getSkillsData(){
  return [
    { title: t('skills.english'), icon: '🌐', items: [t('skills.eng_items')[0] || 'B2 — Upper Intermediate'], lang: true, scores: [
      { label: t('skills.reading'), value: 4.0 },
      { label: t('skills.writing'), value: 3.5 },
      { label: t('skills.speaking'), value: 4.0 },
      { label: t('skills.listening'), value: 4.0 },
      { label: t('skills.grammar'), value: 3.5 },
    ]},
    { title: t('skills.cat_lang'), icon: '⌘', items: ['Python','JavaScript','TypeScript','C#','Java'] },
    { title: t('skills.cat_be'), icon: '⚙', items: ['Django','Django REST Framework','Express.js','NestJS','Node.js'] },
    { title: t('skills.cat_db'), icon: '◈', items: ['PostgreSQL','MongoDB','MySQL','Redis','Elasticsearch'] },
    { title: t('skills.cat_devops'), icon: '⌬', items: ['Docker','Linux','RabbitMQ'] },
    { title: t('skills.cat_sys'), icon: '⬡', items: ['Microservices','Event-Driven','CQRS & Event Sourcing','RESTful API Design','Domain-Driven Design','Message Queues'] },
    { title: t('skills.cat_vc'), icon: '⎇', items: ['Git','GitHub','GitLab'] },
    { title: t('skills.cat_tools'), icon: '✦', items: ['npm','Yarn','Socket.IO','n8n'] },
    { title: t('skills.cat_design'), icon: '◐', items: ['Adobe Photoshop','Adobe Illustrator','Adobe Premiere Pro'] },
  ];
}

var PROJECT_URLS = [
  { tech: ['Django','PostgreSQL','Docker'], github: '#', demo: 'https://amirkabirvtsch.ir/' },
  { tech: ['Node.js','NestJS','RabbitMQ','Redis','Docker'], github: '#', demo: '#' },
  { tech: ['Django','Django REST Framework','PostgreSQL','Socket.IO'], github: '#', demo: '#' },
  { tech: ['Express.js','Elasticsearch','Redis','Docker','Linux'], github: '#', demo: '#' },
];

function getProjectsData(){
  return [
    { title: t('projects.p1_title'), desc: t('projects.p1_desc'), tech: PROJECT_URLS[0].tech, github: PROJECT_URLS[0].github, demo: PROJECT_URLS[0].demo },
    { title: t('projects.p2_title'), desc: t('projects.p2_desc'), tech: PROJECT_URLS[1].tech, github: PROJECT_URLS[1].github, demo: PROJECT_URLS[1].demo },
    { title: t('projects.p3_title'), desc: t('projects.p3_desc'), tech: PROJECT_URLS[2].tech, github: PROJECT_URLS[2].github, demo: PROJECT_URLS[2].demo },
    { title: t('projects.p4_title'), desc: t('projects.p4_desc'), tech: PROJECT_URLS[3].tech, github: PROJECT_URLS[3].github, demo: PROJECT_URLS[3].demo },
  ];
}

function getExperienceData(){
  return [
    { date: t('experience.e1_date'), role: t('experience.e1_role'), company: t('experience.e1_company'), desc: t('experience.e1_desc') },
    { date: t('experience.e2_date'), role: t('experience.e2_role'), company: t('experience.e2_company'), desc: t('experience.e2_desc') },
    { date: t('experience.e3_date'), role: t('experience.e3_role'), company: t('experience.e3_company'), desc: t('experience.e3_desc') },
    { date: t('experience.e4_date'), role: t('experience.e4_role'), company: t('experience.e4_company'), desc: t('experience.e4_desc') },
  ];
}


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
  var grid = document.getElementById('skillsGrid');
  var skills = getSkillsData();
  grid.innerHTML = skills.map(function(cat){
    if (cat.lang && cat.scores){
      var scoreBars = cat.scores.map(function(s){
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
        '<p class="lang-subtitle">' + t('skills.eng_sub') + '</p>' +
        '<div class="lang-bars">' + scoreBars + '</div>' +
      '</div>';
    }
    return '<div class="skill-card reveal-up">' +
      '<div class="skill-card-top">' +
        '<span class="skill-icon">' + cat.icon + '</span>' +
        '<span class="skill-title">' + cat.title + '</span>' +
      '</div>' +
      '<div class="skill-tags">' +
        cat.items.map(function(i){ return '<span class="skill-tag">' + i + '</span>'; }).join('') +
      '</div>' +
    '</div>';
  }).join('');
}

function injectProjects(){
  var list = document.getElementById('projectsList');
  var projects = getProjectsData();
  var total = projects.length;
  list.innerHTML = projects.map(function(p, idx){
    var idxStr = t('projects.idx_fmt').replace('{idx}', idx+1).replace('{total}', total);
    return '<div class="project-card reveal-up">' +
      '<div class="project-media">' +
        '<div class="project-media-inner">// ' + p.title.toLowerCase().replace(/\s+/g,'_') + '.preview</div>' +
      '</div>' +
      '<div class="project-body">' +
        '<div class="project-index">' + idxStr + '</div>' +
        '<h3 class="project-title">' + p.title + '</h3>' +
        '<p class="project-desc">' + p.desc + '</p>' +
        '<div class="project-tech">' + p.tech.map(function(t){ return '<span>' + t + '</span>'; }).join('') + '</div>' +
        '<div class="project-links">' +
          '<a href="' + p.github + '" data-cursor="hover" target="_blank" rel="noopener">' + t('projects.github_btn') + '</a>' +
          (p.demo && p.demo !== '#' ? '<a href="' + p.demo + '" class="demo" data-cursor="hover" target="_blank" rel="noopener">' + t('projects.demo_btn') + '</a>' : '') +
        '</div>' +
      '</div>' +
    '</div>';
  }).join('');
}

function injectTimeline(){
  var el = document.getElementById('timeline');
  var exp = getExperienceData();
  el.innerHTML = exp.map(function(e){
    return '<div class="timeline-item reveal-up">' +
      '<div class="timeline-dot"></div>' +
      '<div class="timeline-date">' + e.date + '</div>' +
      '<div class="timeline-role">' + e.role + '</div>' +
      '<div class="timeline-company">' + e.company + '</div>' +
      '<p class="timeline-desc">' + e.desc + '</p>' +
    '</div>';
  }).join('');
}


function injectContactLinks(){
  var el = document.getElementById('contactLinks');
  el.innerHTML = CONTACT_LINKS.map(function(c){
    var labelKey = 'contact_links.' + c.icon;
    return '<a class="contact-link-card reveal-up" href="' + c.href + '" target="_blank" rel="noopener" data-cursor="hover">' +
      '<div class="contact-link-icon"><svg viewBox="0 0 24 24">' + CONTACT_ICONS[c.icon] + '</svg></div>' +
      '<div class="contact-link-text">' +
        '<span class="contact-link-label">' + t(labelKey) + '</span>' +
        '<span class="contact-link-value">' + c.value + '</span>' +
      '</div>' +
    '</a>';
  }).join('');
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

    status.textContent = t('contact.form_sending');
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
  var el = document.getElementById('footerCopy');
  if (!el) return;
  el.innerHTML = el.innerHTML.replace('{year}', new Date().getFullYear());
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
document.addEventListener('DOMContentLoaded', function(){
  i18nPage();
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

  runLoader(function(){
    flyLoaderLogoIntoNav();
    document.getElementById('app').classList.add('app-visible');
    initScrollReveal();
    initCounters();
    initHeroTextEntrance();
  });
});
