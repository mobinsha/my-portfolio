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
    nav: { about:'About', stack:'Stack', skills:'Skills', projects:'Projects', experience:'Experience', contact:'Contact', cta:"Let's talk", role:'Full-Stack Developer · AI Engineering' },
    contact_links: { mail:'Email', linkedin:'LinkedIn', gitlab:'GitLab', telegram:'Telegram', discord:'Discord', instagram:'Instagram', facebook:'Facebook' },
    hero: { eyebrow:'FULL-STACK DEVELOPER · AI ENGINEER',
      tagline:'interfaces, APIs,<br/>and models —<br/>end to end.',
      sub:'I build web products across the whole stack — React and Next.js front ends, Django, FastAPI and Node back ends, and LLM features wired in with retrieval and evaluation.',
      btn_projects:'View Projects', btn_cv:'Download CV',
      stat_exp:'Years Experience', stat_proj:'Featured Projects', stat_stack:'Technologies in Stack', scroll:'Scroll' },
    about: { title:'I build the whole product.',
      p1:"I'm Mobin Shakeri — a full-stack developer in Mashhad, Iran. I started out writing Django back ends for school platforms and admin panels, and the work kept pulling me toward the front end and, later, toward putting language models inside products people actually use.",
      p2:"Most of what I build has real users: a high-school portal with a full Persian admin, a teacher's site with events and downloadable booklets, a payroll tool that issues PDF slips, an internal channel for anonymous feedback, and a retrieval service for Persian documents. The framework is rarely the hard part — permissions, upload limits, Jalali dates, caching, SEO, and a deployment that holds up under real traffic are.",
      p3:"The AI side is where I put the extra hours: hybrid retrieval over Persian documents, embeddings, Elasticsearch kNN next to BM25, OCR for scanned pages, and tool-using agents. I care about the part most demos skip — evaluation, prompt versioning, latency budgets. A feature that works on a clean PDF and collapses on a scanned one isn't finished.",
      quote:'Programming is understanding.',
      meta_based:'Based in', meta_focus:'Focus', meta_status:'Status',
      meta_loc:'Mashhad, Iran', meta_focus_val:'Full-Stack · AI Engineering', meta_status_val:'Open to work',
      tag:'system.online',
      bg_words:['A','B','O','U','T'] },
    stack: { eyebrow:'TECH STACK', title:'The tools I actually reach for.' },
    skills: { eyebrow:'SKILLS', title:'Grouped by layer, not by hype.',
      english:'English', eng_sub:'Upper Intermediate — CEFR', eng_items:['B2 — Upper Intermediate'],
      cat_lang:'Programming Languages', cat_fe:'Front-End', cat_be:'Back-End & APIs', cat_db:'Data Stores',
      cat_ai:'AI & LLM Engineering', cat_bot:'Chatbots & Agents', cat_devops:'DevOps & Infrastructure',
      cat_qa:'Testing & Quality',
      cat_sys:'Architecture', cat_vc:'Version Control', cat_tools:'Tooling', cat_design:'Design',
      reading:'Reading', writing:'Writing', speaking:'Speaking', listening:'Listening', grammar:'Grammar' },
    projects: { eyebrow:'PROJECTS', title:'Products that are live.',
      idx_fmt:'0{idx} / 0{total}', github_btn:'Source code →', demo_btn:'Visit site',
      p1_title:'Shokooh Family — Payroll & Feedback',
      p1_desc:"Two internal tools for a manufacturing company: a payroll-slip system that issues PDF payslips with JWT auth, rate limiting and audit-safe uploads, plus an anonymous channel for sending suggestions straight to the CEO.",
      p2_title:'Armine Mosalanejad — School Platform',
      p2_desc:"A girls' high-school platform built for NouraTec: news, events, gallery, staff and alumni, a Persian admin with drag-and-drop ordering, auto-generated English slugs, Open Graph and Schema.org markup, and a custom 404.",
      p3_title:'Hamed Amiri — Teacher Platform',
      p3_desc:"A personal platform for an English teacher — event archive, searchable booklets with PDF downloads, photo gallery, student testimonials, FAQ, and an admin that reorders content by drag and drop.",
      p4_title:'Hamavard Innovation Center',
      p4_desc:"A marketing site for an innovation centre — courses, products, services, news and events as a multi-page front end with smooth scrolling and carousels, built to load fast and stay editable without a CMS.",
      p5_title:'Sampad Amirkabir — School Portal',
      p5_desc:"Official site of the independent Sampad Amirkabir technical school in Mashhad — news, events, gallery, staff and graduate directories, with a full Persian admin panel, Jalali calendar and built-in SEO.",
      p6_title:'Ragfa — Persian Retrieval Platform',
      p6_desc:"Retrieval-augmented Q&A over Persian documents. PDF, DOCX and scanned images are extracted (OCR fallback), chunked, embedded and indexed in Elasticsearch, then answered with hybrid kNN + BM25 retrieval and an LLM that cites its sources." },
    experience: { eyebrow:'EXPERIENCE', title:'Where the work happened.',
      e1_date:'Oct 2026 — Present', e1_role:'Backend Developer & AI Engineering', e1_company:'VsVesam — IT Company',
      e1_desc:'Hybrid role on the back end and the AI side of VsVesam products: a Persian RTL medical platform (NestJS, Prisma, PostgreSQL) and a retrieval service for Persian documents (FastAPI, Elasticsearch, LangChain) — with OpenAPI contracts between services, Docker-based infrastructure, and LLM features inside real user flows.',
      e2_date:'Mar 2026', e2_role:'1st Place — Hamtatec Exhibition', e2_company:'Sampad Amirkabir Technical School',
      e2_desc:'Built a complete product with my team from scratch and took first place at the school-wide technology exhibition.',
      e3_date:'Aug — Dec 2025', e3_role:'Backend Developer (Remote)', e3_company:'Arico B2B — Trading Platform',
      e3_desc:'Four months on the back end of a B2B trading platform with a professional remote team — NestJS, TypeORM and Elasticsearch against code that was already running in production.',
      e4_date:'Sep 2024 — Present', e4_role:'CS Student & Team Lead', e4_company:'Sampad Amirkabir Technical School',
      e4_desc:'Where I started leading my own teams — running group projects, reviewing code, and turning what we covered in class into software that actually ships.',
      e5_date:'Mar 2023 — Mar 2024', e5_role:'Intern', e5_company:'Lotus Technology',
      e5_desc:'Where it started. A year learning web fundamentals, databases and core development concepts next to a supportive engineering team — the base everything else was built on.' },
    contact: { eyebrow:'CONTACT', title:"Let's build something that works.",
      desc:"Need both sides of the stack — a React interface, a Django or FastAPI service, a Persian admin panel, or an LLM feature that has to hold up on real documents? Tell me what you are building and where it is stuck. A quick consultation and a long build are both fine.",
      note:"I usually reply within 24 hours. If it is urgent, say so in the subject line and I will get to it first.",
      term_title:'contact.sh',      term_line1:'<span class="term-prompt">$</span> ssh mobin@mobin.dev', term_line2:'<span class="term-prompt">$</span> echo <span class="term-cmd">"Let\'s build it"</span> &gt; proposal.md', term_line3:'<span class="term-prompt">$</span> <span class="term-cmd">./ship.sh --production</span>', term_line4:'<span class="term-blink">▌</span> Ready when you are...',
      term_tag:'inbox.open',
      copy:'Copy', copied:'Copied!' },
    footer: { copy:'© {year} Mobin Shakeri. All systems operational.', built:'Designed &amp; built by <strong>Mobin</strong>',
      role:'Full-Stack Developer · AI Engineering', nav_title:'Sections', elsewhere_title:'Elsewhere', status:'Open to work' },
    loader: { l1:'<span class="term-prompt">$</span> <span class="term-ltr">ssh mobin@resume.shakeri.dev</span>', l2:'Connecting...', l3:'Access granted.', l4:'All systems operational. Welcome, Mobin Shakeri.' },
    lang_toggle:'FA'
  },

  fa: {
    nav: { about:'درباره من', stack:'تکنولوژی‌ها', skills:'مهارت‌ها', projects:'پروژه‌ها', experience:'سوابق', contact:'تماس', cta:'ارتباط با من', role:'توسعه‌دهنده فول‌استک · مهندس هوش مصنوعی' },
    contact_links: { mail:'ایمیل', linkedin:'لینکدین', gitlab:'گیت‌لب', telegram:'تلگرام', discord:'دیسکورد', instagram:'اینستاگرام', facebook:'فیسبوک' },
    hero: { eyebrow:'توسعه‌دهنده فول‌استک · مهندس هوش مصنوعی',
      tagline:'رابط، API و مدل؛<br/>از سر تا ته محصول.',
      sub:'محصولات وب را از رابط کاربری تا بک‌اند می‌سازم — فرانت‌اند با React و Next.js، بک‌اند با Django و FastAPI و Node، و قابلیت‌های مبتنی بر مدل زبانی با بازیابی و ارزیابی.',
      btn_projects:'دیدن پروژه‌ها', btn_cv:'دانلود رزومه',
      stat_exp:'سال سابقه', stat_proj:'پروژه‌های منتخب', stat_stack:'تکنولوژی در استک', scroll:'اسکرول' },
    about: { title:'کل محصول را می‌سازم.',
      p1:'من مبین شاکری هستم، توسعه‌دهنده فول‌استک در مشهد. کارم را با نوشتن بک‌اندهای Django برای سایت مدرسه‌ها و پنل‌های مدیریتی شروع کردم و پروژه‌ها به‌مرور من را به سمت فرانت‌اند و بعد به سمت قرار دادن مدل‌های زبانی داخل محصولاتی که واقعاً استفاده می‌شوند کشاند.',
      p2:'بیشتر چیزهایی که می‌سازم کاربر واقعی دارد: پنل یک دبیرستان با مدیریت کامل فارسی، سایت یک مدرس با رویداد و جزوه‌های قابل دانلود، سامانه فیش حقوقی با خروجی PDF، کانال ارتباط ناشناس با مدیرعامل و یک سرویس بازیابی برای اسناد فارسی. بخش سخت کار معمولاً فریم‌ورک نیست؛ دسترسی‌ها، محدودیت آپلود، تاریخ جلالی، کش، سئو و دیپلویی است که زیر بار واقعی دوام بیاورد.',
      p3:'در بخش هوش مصنوعی وقت اضافه‌ام را می‌گذرانم: بازیابی ترکیبی روی اسناد فارسی، امبدینگ، kNN کنار BM25 در Elasticsearch، OCR برای صفحات اسکن‌شده و ایجنت‌های ابزارمحور. برایم بخشی مهم است که بیشتر دموها از رویش رد می‌شوند — ارزیابی، نسخه‌بندی پرامپت و بودجه تاخیر. قابلیتی که روی PDF تمیز کار می‌کند و روی فایل اسکن‌شده می‌شکند، هنوز تمام نشده است.',
      quote:'برنامه‌نویسی یعنی واقعاً بفهمی.',
      meta_based:'سکونت', meta_focus:'تمرکز', meta_status:'وضعیت',
      meta_loc:'مشهد، ایران', meta_focus_val:'فول‌استک · مهندسی هوش مصنوعی', meta_status_val:'آماده همکاری',
      tag:'system.online',
      bg_words:['درباره','من'] },
    stack: { eyebrow:'تکنولوژی‌ها', title:'ابزارهایی که واقعاً با آن‌ها کار کرده‌ام.' },
    skills: { eyebrow:'مهارت‌ها', title:'بر اساس لایه، نه بر اساس ترند.',
      english:'زبان انگلیسی', eng_sub:'سطح Upper Intermediate — CEFR', eng_items:['B2 — Upper Intermediate'],
      cat_lang:'زبان‌های برنامه‌نویسی', cat_fe:'فرانت‌اند', cat_be:'بک‌اند و API', cat_db:'پایگاه داده',
      cat_ai:'مهندسی هوش مصنوعی و LLM', cat_bot:'چت‌بات و ایجنت', cat_devops:'زیرساخت و DevOps',
      cat_qa:'تست و کیفیت',
      cat_sys:'معماری', cat_vc:'کنترل نسخه', cat_tools:'ابزار', cat_design:'طراحی',
      reading:'درک مطلب', writing:'نوشتن', speaking:'مکالمه', listening:'شنیداری', grammar:'گرامر' },
    projects: { eyebrow:'پروژه‌ها', title:'محصولاتی که در پروداکشن هستند.',
      idx_fmt:'0{idx} / 0{total}', github_btn:'کد منبع →', demo_btn:'مشاهده سایت',
      p1_title:'سامانه فیش حقوقی و ارتباط شکوه',
      p1_desc:'دو ابزار داخلی برای یک شرکت تولیدی: سامانه فیش حقوقی با خروجی PDF، ورود با JWT، محدودیت درخواست و آپلود امن، به‌علاوه کانالی ناشناس برای رساندن پیشنهاد مستقیم به مدیرعامل.',
      p2_title:'پلتفرم دبیرستان آرمینه مصلی‌نژاد',
      p2_desc:'پلتفرم دبیرستان دخترانه برای شرکت نورا‌تک: اخبار، رویدادها، گالری، کادر آموزشی و فارغ‌التحصیلان، پنل فارسی با مرتب‌سازی کشیدنی، اسلاگ انگلیسی خودکار، داده‌های ساخت‌یافته برای گوگل و صفحه ۴۰۴ اختصاصی.',
      p3_title:'پلتفرم مدرس — حامد امیری',
      p3_desc:'پلتفرم شخصی یک مدرس زبان — آرشیو رویداد، جزوه‌های قابل جست‌وجو با دانلود PDF، گالری تصاویر، نظر دانش‌آموزان، سوالات متداول و پنل مدیریتی که محتوا را با کشیدن و رها کردن مرتب می‌کند.',
      p4_title:'مرکز نوآوری همآورد',
      p4_desc:'سایت معرفی یک مرکز نوآوری — دوره‌ها، محصولات، خدمات، اخبار و رویدادها در قالب یک فرانت‌اند چندصفحه‌ای با اسکرول نرم و اسلایدر، سبک و قابل ویرایش بدون نیاز به CMS.',
      p5_title:'پرتال هنرستان سمپاد امیرکبیر',
      p5_desc:'سایت رسمی هنرستان مستقل سمپاد امیرکبیر مشهد — اخبار، رویدادها، گالری، کادر آموزشی و فارغ‌التحصیلان، با پنل مدیریت کامل فارسی، تقویم جلالی و سئوی داخلی.',
      p6_title:'رگفا — پلتفرم بازیابی اسناد فارسی',
      p6_desc:'پاسخ‌گویی مبتنی بر بازیابی روی اسناد فارسی. فایل‌های PDF، DOCX و تصاویر اسکن‌شده استخراج، تکه‌بندی، امبد و در Elasticsearch ایندکس می‌شوند و پاسخ با بازیابی ترکیبی kNN و BM25 داده می‌شود؛ همراه با ذکر منبع.' },
    experience: { eyebrow:'سوابق', title:'مسیر کاری من.',
      e1_date:'آبان ۱۴۰۵ تا الان', e1_role:'توسعه‌دهنده بک‌اند و مهندس هوش مصنوعی', e1_company:'VsVesam — شرکت فناوری اطلاعات',
      e1_desc:'حضوری و دورکار، روی بک‌اند و بخش هوش مصنوعی محصولات VsVesam کار می‌کنم: یک پلتفرم درمانی فارسی و راست‌چین با NestJS، Prisma و PostgreSQL، و یک سرویس بازیابی برای اسناد فارسی با FastAPI، Elasticsearch و LangChain. قرارداد OpenAPI بین سرویس‌ها، زیرساخت داکری و قابلیت‌های مدل زبانی در جریان واقعی کاربر.',
      e2_date:'اسفند ۱۴۰۴', e2_role:'مقام اول — نمایشگاه همتاتک', e2_company:'هنرستان فنی سمپاد امیرکبیر',
      e2_desc:'با تیم خودمان یک محصول کامل را از صفر ساختیم و در نمایشگاه فناوری مدرسه مقام اول را گرفتیم.',
      e3_date:'مرداد تا آذر ۱۴۰۴', e3_role:'توسعه‌دهنده بک‌اند (دورکار)', e3_company:'پلتفرم معاملاتی Arico B2B',
      e3_desc:'چهار ماه روی بک‌اند یک پلتفرم معاملاتی B2B با یک تیم حرفه‌ای و به‌صورت دورکار — با NestJS و TypeORM و Elasticsearch، روی کدی که همین حالا در پروداکشن اجرا می‌شد.',
      e4_date:'مهر ۱۴۰۳ تا الان', e4_role:'دانشجوی CS و رهبر تیم', e4_company:'هنرستان فنی سمپاد امیرکبیر',
      e4_desc:'اینجا یاد گرفتم چطور تیم ببرم؛ پروژه‌های گروهی را رهبری کردم، کدها را بازبینی کردم و چیزهایی که در کلاس یاد می‌گرفتیم را به نرم‌افزارِ در حال اجرا تبدیل کردم.',
      e5_date:'اسفند ۱۴۰۱ تا اسفند ۱۴۰۲', e5_role:'کارآموز', e5_company:'شرکت لوتوس تکنولوژی',
      e5_desc:'همه‌چیز از اینجا شروع شد؛ یک سال کنار یک تیم مهندسی، مبانی وب، دیتابیس و مفاهیم پایه را یاد گرفتم — پایه‌ای که بقیه کارها روی آن ساخته شد.' },
    contact: { eyebrow:'تماس', title:'بیایید چیزی بسازیم که کار کند.',
      desc:'به هر دو طرف محصول نیاز دارید؟ یک رابط کاربری با React، یک سرویس با Django یا FastAPI، یک پنل مدیریت فارسی، یا یک قابلیت مبتنی بر مدل زبانی که باید روی اسناد واقعی جواب بدهد؟ بنویسید چه چیزی می‌سازید و کجا گیر کرده‌اید. مشاوره کوتاه و همکاری بلندمدت، هر دو خوب است.',
      note:'معمولاً ظرف ۲۴ ساعت جواب می‌دهم. اگر کار فوری است، در موضوع پیام بنویسید تا زودتر برسم.',
      term_title:'contact.sh',      term_line1:'<span class="term-prompt">$</span> ssh mobin@mobin.dev', term_line2:'<span class="term-prompt">$</span> echo <span class="term-cmd">"بیا بسازیم"</span> &gt; proposal.md', term_line3:'<span class="term-prompt">$</span> <span class="term-cmd">./ship.sh --production</span>', term_line4:'<span class="term-blink">▌</span> هر وقت آماده‌اید...',
      term_tag:'inbox.open',
      copy:'کپی', copied:'کپی شد!' },
    footer: { copy:'© {year} مبین شاکری. همه‌چیز آماده است.', built:'طراحی و توسعه: <strong>مبین</strong>',
      role:'توسعه‌دهنده فول‌استک · مهندس هوش مصنوعی', nav_title:'بخش‌ها', elsewhere_title:'در جاهای دیگر', status:'آماده همکاری' },
    loader: { l1:'<span class="term-prompt">$</span> <span class="term-ltr">ssh mobin@resume.shakeri.dev</span>', l2:'در حال اتصال...', l3:'دسترسی مجاز.', l4:'همه‌چیز آماده است. خوش آمدید.' },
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

/* Persian digits for the Farsi build — the font already renders them,
   but the counters and indexes are written in latin digits in the DOM. */
var FA_DIGITS = ['۰','۱','۲','۳','۴','۵','۶','۷','۸','۹'];
function localizeDigits(str){
  if (LANG !== 'fa') return str;
  return String(str).replace(/\d/g, function(d){ return FA_DIGITS[+d]; });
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
    document.title = 'مبین شاکری — توسعه‌دهنده فول‌استک | مهندسی هوش مصنوعی';
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', 'مبین شاکری — توسعه‌دهنده فول‌استک. محصولات وب از رابط کاربری تا API، همراه با قابلیت‌های مبتنی بر مدل زبانی. ساکن مشهد.');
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
      // cascade the batch, but never wait long for the last card in a long list
      var delay = Math.min(staggerIdx++, 7) * 80;
      entry.target.style.transitionDelay = delay + 'ms';
      requestAnimationFrame(function(){
        entry.target.classList.add('in-view');
      });
      io.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
  items.forEach(i => io.observe(i));
}

/* ==========================================================================
   6. STAT COUNTERS
   ========================================================================== */
/* counts that must stay true: how many projects are listed, how many
   technologies are in the stack — read from the data, never hard-coded */
function initStatCounts(){
  var stats = document.querySelectorAll('[data-stat]');
  var values = { projects: PROJECTS.length, stack: TECH_STACK.length };
  for (var i = 0; i < stats.length; i++){
    var key = stats[i].getAttribute('data-stat');
    if (values[key] !== undefined) stats[i].setAttribute('data-count', values[key]);
  }
}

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
        el.textContent = localizeDigits(Math.round(eased * target));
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
   Large semi-transparent text in the background. Each piece flies in from
   alternating top/bottom directions on scroll, and flies out on exit.

   Persian is split by WORD, never by letter: every character of a Persian
   word has to stay in the same shaping context or the browser renders it in
   its isolated form and the word falls apart.
   ========================================================================== */
function initAboutBgText(){
  const section = document.getElementById('about');
  const container = document.getElementById('aboutBgText');
  if (!section || !container) return;

  var pieces = t('about.bg_words');
  if (!pieces || !pieces.length) return;

  var row = document.getElementById('aboutBgTop');
  if (row) row.innerHTML = pieces.map(function(piece, i){
    var dir = (i % 2 === 0) ? 'top' : 'bot';
    return '<span class="abt-char" data-dir="' + dir + '">' + piece + '</span>';
  }).join('');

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
  // languages
  { name: 'Python', icon: 'python' },
  { name: 'JavaScript', icon: 'javascript' },
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'C#', icon: 'dotnet' },
  // front-end
  { name: 'React', icon: 'react' },
  { name: 'Next.js', icon: 'nextdotjs' },
  { name: 'Tailwind CSS', icon: 'tailwindcss' },
  { name: 'Vite', icon: 'vite' },
  { name: 'HTML5', icon: 'html5' },
  { name: 'CSS3', icon: 'css' },
  { name: 'jQuery', icon: 'jquery' },
  { name: 'Three.js', icon: 'threedotjs' },
  // back-end
  { name: 'Django', icon: 'django' },
  { name: 'FastAPI', icon: 'fastapi' },
  { name: 'Node.js', icon: 'nodedotjs' },
  { name: 'NestJS', icon: 'nestjs' },
  { name: 'Express', icon: 'express' },
  // data
  { name: 'PostgreSQL', icon: 'postgresql' },
  { name: 'MySQL', icon: 'mysql' },
  { name: 'SQLite', icon: 'sqlite' },
  { name: 'MongoDB', icon: 'mongodb' },
  { name: 'Redis', icon: 'redis' },
  { name: 'Elasticsearch', icon: 'elasticsearch' },
  { name: 'Qdrant', icon: 'qdrant' },
  // ai
  { name: 'LangChain', icon: 'langchain' },
  { name: 'RAG', icon: 'pytorch' },
  // infra
  { name: 'Docker', icon: 'docker' },
  { name: 'Linux', icon: 'linux' },
  { name: 'Nginx', icon: 'nginx' },
  { name: 'RabbitMQ', icon: 'rabbitmq' },
  { name: 'Celery', icon: 'celery' },
  // vcs & tooling
  { name: 'Git', icon: 'git' },
  { name: 'GitHub', icon: 'github' },
  { name: 'GitLab', icon: 'gitlab' },
  { name: 'npm', icon: 'npm' },
  { name: 'Yarn', icon: 'yarn' },
  { name: 'n8n', icon: 'n8n' },
  { name: 'Swagger', icon: 'swagger' },
  { name: 'Postman', icon: 'postman' },
  { name: 'Socket.IO', icon: 'socketdotio' }
];

/* skill groups — technology names stay latin in both languages */
const SKILL_ITEMS = {
  lang:   ['Python','JavaScript','TypeScript','C#','Java','SQL'],
  fe:     ['React','Next.js','Tailwind CSS','Vite','HTML5','CSS3','jQuery','Three.js'],
  be:     ['Django','Django REST Framework','FastAPI','Node.js','Express.js','NestJS'],
  db:     ['PostgreSQL','MySQL','SQLite','MongoDB','Redis','Elasticsearch'],
  ai:     ['RAG','Hybrid Retrieval','Embeddings','Vector Search','LangChain','Prompt Engineering','LLM Evaluation','OCR & Parsing'],
  bot:    ['Chatbot Architecture','Multi-turn Memory','Tool Calling','Streaming Responses','MCP','Guardrails'],
  devops: ['Docker','Linux','Nginx','RabbitMQ','Celery','Gunicorn'],
  qa:     ['Vitest','Playwright','Jest','Testing Library','axe-core','ESLint'],
  sys:    ['REST API Design','Event-Driven Architecture','Async Job Queues','Microservices','Domain-Driven Design','Caching & Rate Limiting'],
  vc:     ['Git','GitHub','GitLab'],
  tools:  ['npm','Yarn','n8n','Swagger / OpenAPI','Postman','Socket.IO'],
  design: ['Adobe Photoshop','Adobe Illustrator','Figma']
};

function getSkillsData(){
  return [
    { title: t('skills.english'), icon: '🌐', items: [t('skills.eng_items')[0] || 'B2 — Upper Intermediate'], lang: true, scores: [
      { label: t('skills.reading'), value: 4.0 },
      { label: t('skills.writing'), value: 3.5 },
      { label: t('skills.speaking'), value: 4.0 },
      { label: t('skills.listening'), value: 4.0 },
      { label: t('skills.grammar'), value: 3.5 },
    ]},
    { title: t('skills.cat_lang'),   icon: '⌘', items: SKILL_ITEMS.lang },
    { title: t('skills.cat_fe'),     icon: '◐', items: SKILL_ITEMS.fe },
    { title: t('skills.cat_be'),     icon: '⚙', items: SKILL_ITEMS.be },
    { title: t('skills.cat_db'),     icon: '◈', items: SKILL_ITEMS.db },
    { title: t('skills.cat_ai'),     icon: '✧', items: SKILL_ITEMS.ai },
    { title: t('skills.cat_bot'),    icon: '⌬', items: SKILL_ITEMS.bot },
    { title: t('skills.cat_devops'), icon: '⛭', items: SKILL_ITEMS.devops },
    { title: t('skills.cat_qa'),     icon: '✓', items: SKILL_ITEMS.qa },
    { title: t('skills.cat_sys'),    icon: '⬡', items: SKILL_ITEMS.sys },
    { title: t('skills.cat_vc'),     icon: '⎇', items: SKILL_ITEMS.vc },
    { title: t('skills.cat_tools'),  icon: '✦', items: SKILL_ITEMS.tools },
    { title: t('skills.cat_design'), icon: '❖', items: SKILL_ITEMS.design }
  ];
}

/* live, shipped work — every entry points at something that actually runs */
const PROJECTS = [
  { key:'p1', tech:['Express.js','MySQL','JWT','PDF','Helmet'], demo:'https://shokoohfamily.ir/' },
  { key:'p2', tech:['Django','CKEditor','Jalali','SEO','WhiteNoise'], demo:'https://arminemossalanejad.ir/' },
  { key:'p3', tech:['Django','SQLite','CKEditor','Gunicorn','SEO'], demo:'https://hamed-amiri.ir/' },
  { key:'p4', tech:['HTML5','CSS3','JavaScript','jQuery','Slick'], demo:'http://haamavard.ir/' },
  { key:'p5', tech:['Django','SQLite','CKEditor','Jalali','Docker'], demo:'https://amirkabirvtsch.ir/' },
  { key:'p6', tech:['FastAPI','LangChain','Elasticsearch','Celery','RabbitMQ','React'], demo:'' }
];

function getProjectsData(){
  return PROJECTS.map(function(p){
    return {
      title: t('projects.' + p.key + '_title'),
      desc: t('projects.' + p.key + '_desc'),
      tech: p.tech,
      demo: p.demo
    };
  });
}

function getExperienceData(){
  return [
    { date: t('experience.e1_date'), role: t('experience.e1_role'), company: t('experience.e1_company'), desc: t('experience.e1_desc') },
    { date: t('experience.e2_date'), role: t('experience.e2_role'), company: t('experience.e2_company'), desc: t('experience.e2_desc') },
    { date: t('experience.e3_date'), role: t('experience.e3_role'), company: t('experience.e3_company'), desc: t('experience.e3_desc') },
    { date: t('experience.e4_date'), role: t('experience.e4_role'), company: t('experience.e4_company'), desc: t('experience.e4_desc') },
    { date: t('experience.e5_date'), role: t('experience.e5_role'), company: t('experience.e5_company'), desc: t('experience.e5_desc') },
  ];
}


const CONTACT_EMAIL = 'mobinshakeri.dev@gmail.com';

const CONTACT_LINKS = [
  { label: 'Email', value: CONTACT_EMAIL, href: 'mailto:' + CONTACT_EMAIL, icon: 'mail' },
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
    <div class="stack-card reveal-up" data-cursor="hover">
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
          '<span class="lang-bar-score">' + localizeDigits(s.value.toFixed(1)) + '/5</span>' +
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
    idxStr = localizeDigits(idxStr);
    // preview line: the live domain, or the leading technology when there is no domain yet
    var preview = p.demo
      ? p.demo.replace(/^https?:\/\//, '').replace(/\/$/, '')
      : String(p.tech[0]).toLowerCase();
    var links = '';
    if (p.demo){
      links += '<a href="' + p.demo + '" class="demo" data-cursor="hover" target="_blank" rel="noopener">' + t('projects.demo_btn') + '</a>';
    }
    return '<div class="project-card reveal-up">' +
      '<div class="project-media">' +
        '<div class="project-media-inner">// ' + preview + '</div>' +
      '</div>' +
      '<div class="project-body">' +
        '<div class="project-index">' + idxStr + '</div>' +
        '<h3 class="project-title">' + p.title + '</h3>' +
        '<p class="project-desc">' + p.desc + '</p>' +
        '<div class="project-tech">' + p.tech.map(function(t){ return '<span>' + t + '</span>'; }).join('') + '</div>' +
        (links ? '<div class="project-links">' + links + '</div>' : '') +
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


function injectContactChannels(){
  var el = document.getElementById('contactChannels');
  if (!el) return;
  el.innerHTML = CONTACT_LINKS.map(function(c){
    var labelKey = 'contact_links.' + c.icon;
    var arrow = '<span class="channel-arrow"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8"/></svg></span>';
    var inner =
      '<span class="channel-icon"><svg viewBox="0 0 24 24">' + CONTACT_ICONS[c.icon] + '</svg></span>' +
      '<span class="channel-text">' +
        '<span class="channel-label">' + t(labelKey) + '</span>' +
        '<span class="channel-value">' + c.value + '</span>' +
      '</span>';
    if (c.icon === 'mail'){
      // primary tile: the address itself is the link, plus a copy button
      return '<div class="channel-card is-primary">' +
        '<a class="channel-hit" href="' + c.href + '" data-cursor="hover">' + inner + '</a>' +
        '<button class="channel-copy" type="button" id="copyEmail" data-cursor="hover">' + t('contact.copy') + '</button>' +
      '</div>';
    }
    return '<a class="channel-card" href="' + c.href + '" target="_blank" rel="noopener" data-cursor="hover">' + inner + arrow + '</a>';
  }).join('');
}

/* copy the address to the clipboard — no backend needed for a static site */
function initCopyEmail(){
  var btn = document.getElementById('copyEmail');
  if (!btn) return;
  if (!navigator.clipboard || !window.isSecureContext){ initCopyEmailFallback(); return; }
  btn.addEventListener('click', function(){
    navigator.clipboard.writeText(CONTACT_EMAIL).then(function(){
      btn.classList.add('copied');
      btn.textContent = t('contact.copied');
      setTimeout(function(){
        btn.classList.remove('copied');
        btn.textContent = t('contact.copy');
      }, 1800);
    }).catch(function(){ initCopyEmailFallback(); });
  });
}

function injectFooterSocial(){
  var el = document.getElementById('footerSocial');
  if (!el) return;
  var keys = ['mail','linkedin','gitlab','telegram','instagram'];
  var items = CONTACT_LINKS.filter(function(c){ return keys.indexOf(c.icon) !== -1; });
  el.innerHTML = items.map(function(c){
    return '<a href="' + c.href + '" target="_blank" rel="noopener" data-cursor="hover" aria-label="' + c.value + '" title="' + c.value + '">' +
      '<svg viewBox="0 0 24 24">' + CONTACT_ICONS[c.icon] + '</svg>' +
    '</a>';
  }).join('');
}

function initCopyEmailFallback(){
  // no clipboard API (older browsers / http): fall back to selecting the address
  var btn = document.getElementById('copyEmail');
  if (!btn) return;
  btn.addEventListener('click', function(){
    var tmp = document.createElement('textarea');
    tmp.value = CONTACT_EMAIL;
    tmp.setAttribute('readonly', '');
    tmp.style.position = 'fixed';
    tmp.style.opacity = '0';
    document.body.appendChild(tmp);
    tmp.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(tmp);
    btn.classList.add('copied');
    btn.textContent = t('contact.copied');
    setTimeout(function(){
      btn.classList.remove('copied');
      btn.textContent = t('contact.copy');
    }, 1800);
  });
}

/* ==========================================================================
   12. FOOTER YEAR
   ========================================================================== */
function initFooterYear(){
  var el = document.getElementById('footerCopy');
  if (!el) return;
  el.innerHTML = el.innerHTML.replace('{year}', localizeDigits(String(new Date().getFullYear())));
}

/* ==========================================================================
   13. NAV LOGO FLY-IN FROM LOADER
   ========================================================================== */
function flyLoaderLogoIntoNav(){
  const loaderLogo = document.getElementById('loaderLogo');
  const navLogo = document.getElementById('navLogo');
  if (!loaderLogo || !navLogo || prefersReducedMotion) return;
  // measure the image inside the anchor — the anchor also carries the brand text
  const navImg = navLogo.querySelector('img') || navLogo;
  const loaderRect = loaderLogo.getBoundingClientRect();
  const navRect = navImg.getBoundingClientRect();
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
  initStatCounts();
  injectStack();
  injectSkills();
  injectProjects();
  injectTimeline();
  injectContactChannels();
  initCopyEmail();
  injectFooterSocial();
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
