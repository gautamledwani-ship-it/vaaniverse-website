(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  var body = document.body;
  var nav = document.getElementById('nav');
  var menuToggle = document.getElementById('menuToggle');
  var navLinks = document.getElementById('navLinks');
  var progress = document.getElementById('progress');

  if (!hasGSAP || reduce) body.classList.add('no-motion');

  /* ---------- Page transition curtain ---------- */
  var curtain = document.createElement('div');
  curtain.className = 'page-curtain';
  curtain.setAttribute('aria-hidden', 'true');
  curtain.innerHTML = '<span>Vaaniverse</span>';
  body.appendChild(curtain);

  if (hasGSAP && !reduce) {
    gsap.fromTo(curtain, { scaleY: 1, transformOrigin: 'top center' }, { scaleY: 0, duration: 1.05, ease: 'expo.inOut', delay: 0.04 });
    var leaving = false;
    document.addEventListener('click', function (e) {
      if (leaving || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target.closest('a[href]');
      if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
      var href = a.getAttribute('href');
      if (!href || /^(#|https?:|mailto:|tel:|data:)/i.test(href)) return;
      var dest = new URL(href, location.href);
      if (dest.href === location.href) return;
      e.preventDefault();
      leaving = true;
      gsap.fromTo(curtain, { scaleY: 0, transformOrigin: 'bottom center' }, {
        scaleY: 1, duration: 0.55, ease: 'expo.inOut',
        onComplete: function () { location.href = dest.href; }
      });
    });
  }

  /* ---------- Smooth scroll ---------- */
  if (typeof Lenis !== 'undefined' && !reduce) {
    var lenis = new Lenis({
      duration: 1.35,
      easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
      smoothWheel: true,
      wheelMultiplier: 0.85,
      touchMultiplier: 1.2
    });
    (function raf(t) {
      lenis.raf(t);
      requestAnimationFrame(raf);
    })(0);
    lenis.on('scroll', function () {
      if (hasGSAP) ScrollTrigger.update();
    });
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href');
        if (id && id.length > 1 && document.querySelector(id)) {
          e.preventDefault();
          var target = document.querySelector(id);
          if (lenis) lenis.scrollTo(target, { offset: -70 });
        }
      });
    });
  }

  /* ---------- Navigation ---------- */
  function closeMenu() {
    if (!navLinks || !menuToggle) return;
    navLinks.classList.remove('open');
    menuToggle.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
  }
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function () {
      var open = navLinks.classList.toggle('open');
      menuToggle.classList.toggle('open', open);
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    navLinks.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });
    document.addEventListener('click', function (e) { if (nav && !e.target.closest('.nav')) closeMenu(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
    window.addEventListener('resize', function () { if (innerWidth > 900) closeMenu(); });
  }

  var currentPage = location.pathname.split('/').pop() || 'index.html';
  var activeMap = {
    'fractional-cmo.html': 'what-we-do.html',
    'performance-marketing.html': 'what-we-do.html',
    'ai-marketing.html': 'what-we-do.html'
  };
  var activeHref = activeMap[currentPage] || currentPage;
  document.querySelectorAll('.nav-menu a[href]').forEach(function (a) {
    var href = a.getAttribute('href').split('#')[0];
    if (href === activeHref) {
      var li = a.closest('li');
      if (li) li.classList.add('active');
    }
  });

  /* ---------- Cursor ---------- */
  if (window.matchMedia('(pointer: fine)').matches && !reduce) {
    var ring = document.querySelector('.cursor-ring');
    var dot = document.querySelector('.cursor-dot');
    if (ring && dot) {
      var mx = -100, my = -100, rx = -100, ry = -100;
      document.addEventListener('mousemove', function (e) {
        mx = e.clientX; my = e.clientY;
        dot.style.transform = 'translate(' + mx + 'px,' + my + 'px) translate(-50%,-50%)';
        ring.style.opacity = '1'; dot.style.opacity = '1';
      });
      (function loop() {
        rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
        ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px) translate(-50%,-50%)';
        requestAnimationFrame(loop);
      })();
      document.querySelectorAll('a,button,.editorial-row,.adv,.audience-card,.team-card,.faq-q').forEach(function (el) {
        el.addEventListener('mouseenter', function () { body.classList.add('cursor-active'); });
        el.addEventListener('mouseleave', function () { body.classList.remove('cursor-active'); });
      });
      document.addEventListener('mouseleave', function () { body.classList.add('cursor-hidden'); });
      document.addEventListener('mouseenter', function () { body.classList.remove('cursor-hidden'); });
    }
  }

  /* ---------- Scroll progress + nav state ---------- */
  var lastY = window.scrollY;
  function lightAtNav() {
    var nodes = document.querySelectorAll('#statement,#typeSection,#approach,#services,#audience,#stories,#contact,.page-hero,.pricing,.insights,.team,.contact-page,.story-page');
    var line = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 78;
    for (var i = 0; i < nodes.length; i++) {
      var r = nodes[i].getBoundingClientRect();
      var isLight = nodes[i].id === 'statement' || nodes[i].id === 'typeSection' ||
        nodes[i].id === 'approach' || nodes[i].id === 'services' ||
        nodes[i].id === 'stories' || nodes[i].id === 'contact' ||
        nodes[i].classList.contains('pricing') || nodes[i].classList.contains('insights') ||
        nodes[i].classList.contains('team') || nodes[i].classList.contains('contact-page') ||
        nodes[i].classList.contains('story-page');
      if (isLight && r.top <= line && r.bottom > line) return true;
    }
    return false;
  }
  function onScroll() {
    var y = window.scrollY;
    var max = document.documentElement.scrollHeight - innerHeight;
    if (progress) progress.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';
    if (nav) {
      nav.classList.toggle('solid', y > 40);
      nav.classList.toggle('hidden', y > 300 && y > lastY && !(navLinks && navLinks.classList.contains('open')));
      nav.classList.toggle('on-light', y < 40 ? false : lightAtNav());
    }
    lastY = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Split typography utility ---------- */
  function splitText() {
    document.querySelectorAll('[data-split]').forEach(function (el) {
      if (el.dataset.splitDone) return;
      var text = el.textContent.replace(/\s+/g, ' ').trim();
      if (!text) return;
      el.setAttribute('aria-label', text);
      el.textContent = '';
      var words = text.split(' ');
      words.forEach(function (word, i) {
        var mask = document.createElement('span');
        mask.className = 'word-mask';
        var inner = document.createElement('span');
        inner.textContent = word;
        inner.setAttribute('aria-hidden', 'true');
        mask.appendChild(inner);
        el.appendChild(mask);
        if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
      });
      el.dataset.splitDone = '1';
    });
  }
  splitText();

  /* ---------- Testimonials ---------- */
  var quotes = Array.prototype.slice.call(document.querySelectorAll('.q'));
  var dots = Array.prototype.slice.call(document.querySelectorAll('.quote-dot'));
  var qi = 0;
  function goQuote(i) {
    if (!quotes.length) return;
    qi = (i + quotes.length) % quotes.length;
    quotes.forEach(function (q, j) { q.classList.toggle('active', j === qi); });
    dots.forEach(function (d, j) { d.classList.toggle('active', j === qi); });
  }
  var prevQ = document.getElementById('prevQ');
  var nextQ = document.getElementById('nextQ');
  if (prevQ) prevQ.addEventListener('click', function () { goQuote(qi - 1); });
  if (nextQ) nextQ.addEventListener('click', function () { goQuote(qi + 1); });
  dots.forEach(function (d, i) { d.addEventListener('click', function () { goQuote(i); }); });

  /* ---------- FAQ ---------- */
  document.querySelectorAll('.faq-q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      var willOpen = !item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function (openItem) { openItem.classList.remove('open'); });
      if (willOpen) item.classList.add('open');
      btn.setAttribute('aria-expanded', String(willOpen));
    });
  });

  /* ---------- Pricing toggle ---------- */
  document.querySelectorAll('[data-currency]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cur = btn.getAttribute('data-currency');
      document.querySelectorAll('[data-currency]').forEach(function (b) { b.classList.toggle('active', b === btn); });
      document.querySelectorAll('[data-price]').forEach(function (p) {
        p.textContent = p.getAttribute(cur === 'inr' ? 'data-inr' : 'data-usd');
      });
    });
  });

  /* ---------- Blog filters ---------- */
  document.querySelectorAll('[data-filter]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cat = btn.getAttribute('data-filter');
      document.querySelectorAll('[data-filter]').forEach(function (b) { b.classList.toggle('active', b === btn); });
      document.querySelectorAll('.insight-item').forEach(function (item) {
        var show = cat === 'all' || item.getAttribute('data-category') === cat;
        item.hidden = !show;
      });
    });
  });

  /* ---------- Newsletter + contact forms ---------- */
  document.querySelectorAll('[data-newsletter]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = form.querySelector('input[type="email"]');
      if (!input || !input.value) return;
      input.value = '';
      input.placeholder = 'You’re on the list.';
      var status = form.parentElement.querySelector('.form-status');
      if (status) status.textContent = 'Subscribed. Watch your inbox.';
    });
  });
  document.querySelectorAll('[data-contact-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var status = form.querySelector('.form-status');
      if (status) status.textContent = 'Thanks — we’ll be in touch shortly.';
      form.reset();
    });
  });

  /* ---------- Clickable editorial rows ---------- */
  document.querySelectorAll('[data-href]').forEach(function (el) {
    el.setAttribute('tabindex', '0');
    el.setAttribute('role', 'link');
    function go() { window.location.href = el.getAttribute('data-href'); }
    el.addEventListener('click', function (e) { if (!e.target.closest('a')) go(); });
    el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  });

  /* ---------- Stack tabs ---------- */
  document.querySelectorAll('[data-tab]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var group = btn.getAttribute('data-tab');
      var target = btn.getAttribute('data-panel');
      document.querySelectorAll('[data-tab="' + group + '"]').forEach(function (b) { b.classList.toggle('active', b === btn); });
      document.querySelectorAll('[data-panel-group="' + group + '"]').forEach(function (p) { p.classList.toggle('active', p.id === target); });
    });
  });

  /* ---------- Segment hover visual ---------- */
  var segmentItems = Array.prototype.slice.call(document.querySelectorAll('[data-segment]'));
  var segmentImg = document.querySelector('.segment-visual img');
  var segmentLabel = document.querySelector('.segment-visual .label');
  function setSegment(item) {
    segmentItems.forEach(function (i) { i.classList.toggle('active', i === item); });
    if (segmentImg && item.getAttribute('data-img')) segmentImg.src = item.getAttribute('data-img');
    if (segmentLabel) segmentLabel.textContent = item.getAttribute('data-label') || '';
  }
  segmentItems.forEach(function (item) {
    item.addEventListener('mouseenter', function () { setSegment(item); });
    item.addEventListener('focus', function () { setSegment(item); });
    item.addEventListener('click', function () { setSegment(item); });
  });

  /* ---------- Audience drag ---------- */
  var trackDrag = document.getElementById('audienceTrack');
  if (trackDrag) {
    var down = false, startX = 0, startScroll = 0;
    trackDrag.addEventListener('mousedown', function (e) { down = true; startX = e.pageX; startScroll = trackDrag.scrollLeft; });
    window.addEventListener('mouseup', function () { down = false; });
    trackDrag.addEventListener('mousemove', function (e) { if (down) trackDrag.scrollLeft = startScroll - (e.pageX - startX) * 1.4; });
  }

  /* ---------- GSAP choreography ---------- */
  if (!hasGSAP || reduce) {
    document.querySelectorAll('.mask').forEach(function (m) { m.style.transform = 'scaleY(0)'; });
    document.querySelectorAll('.framework,.final').forEach(function (el) { el.classList.add('in'); });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  /* Hero entrance + parallax */
  var heroTl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  heroTl.from('.hero-topline', { y: 20, duration: 1 }, 0.1)
         .from('.hero-line', { yPercent: 118, duration: 1.55, stagger: 0.12 }, 0.18)
         .from('.hero-display .serif', { letterSpacing: '-.16em', duration: 1.6 }, 0.28)
         .from('.hero-lead,.hero-actions', { y: 30, duration: 1.1, stagger: 0.12 }, 0.72)
         .from('.hero-foot,.hero-marquee', { y: 16, duration: 1, ease: 'power3.out' }, 0.9);
  gsap.from('.page-hero .kicker', { y: 18, duration: 0.9, ease: 'power3.out', delay: 0.15 });
  gsap.from('.page-hero h1', { y: 46, duration: 1.2, ease: 'expo.out', delay: 0.22 });
  gsap.from('.page-hero .lead,.page-hero-bottom', { y: 22, duration: 1, stagger: 0.12, ease: 'power3.out', delay: 0.55 });

  var heroMedia = document.querySelector('#heroMedia,.hero-media');
  if (heroMedia) {
    gsap.to(heroMedia, { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero-content', { yPercent: -10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero-marquee-track', { xPercent: -8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  }

  /* Hero/page hero split headings */
  document.querySelectorAll('[data-split]').forEach(function (el) {
    gsap.from(el.querySelectorAll('.word-mask>span'), {
      yPercent: 110, duration: 1.05, stagger: 0.075, ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 82%', once: true }
    });
  });
  document.querySelectorAll('.line-mask>span').forEach(function (el) {
    gsap.from(el, { yPercent: 110, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });

  /* Generic reveals */
  document.querySelectorAll('[data-reveal]').forEach(function (el) {
    var dir = el.getAttribute('data-reveal') || 'up';
    var from = { duration: 1, ease: 'power3.out' };
    if (dir === 'left') from.x = -46;
    else if (dir === 'right') from.x = 46;
    else if (dir === 'scale') from.scale = 0.94;
    else from.y = 34;
    from.scrollTrigger = { trigger: el, start: 'top 86%', once: true };
    gsap.from(el, from);
  });

  /* Section exits — subtle, scrubbed */
  document.querySelectorAll('[data-exit]').forEach(function (el) {
    gsap.to(el.children, {
      yPercent: -6, ease: 'none',
      scrollTrigger: { trigger: el, start: 'bottom 75%', end: 'bottom top', scrub: true }
    });
  });

  /* Image masks + parallax */
  document.querySelectorAll('.story,.media-frame,.insights-feature,.team-card').forEach(function (el) {
    ScrollTrigger.create({ trigger: el, start: 'top 84%', onEnter: function () { el.classList.add('in'); } });
  });
  document.querySelectorAll('[data-parallax] img,.story-media img,.insights-feature .media img').forEach(function (img) {
    gsap.fromTo(img, { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  /* Signature pinned typography */
  var typeSection = document.getElementById('typeSection');
  var typePin = document.getElementById('typePin');
  var typeTrack = document.getElementById('typeTrack');
  if (typeSection && typePin && typeTrack) {
    var typeWords = Array.prototype.slice.call(typeTrack.querySelectorAll('.type-word'));
    var typeCount = document.getElementById('typeCount');
    var typeRule = document.getElementById('typeRule');
    var travel = function () {
      var gutter = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--gutter')) || 48;
      return Math.max(0, typeTrack.scrollWidth - innerWidth + gutter);
    };
    gsap.to(typeTrack, {
      x: function () { return -travel(); },
      ease: 'none',
      scrollTrigger: {
        trigger: typeSection,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.45,
        pin: typePin,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: function (self) {
          var x = -travel() * self.progress;
          var center = innerWidth / 2;
          var best = 0, bestDist = Infinity;
          typeWords.forEach(function (w, i) {
            var wc = w.offsetLeft + w.offsetWidth / 2 + x;
            var d = Math.abs(wc - center);
            if (d < bestDist) { bestDist = d; best = i; }
          });
          typeWords.forEach(function (w, i) {
            gsap.set(w, { scale: i === best ? 1.045 : 0.965 });
            w.classList.toggle('is-active', i === best);
          });
          if (typeCount) typeCount.textContent = String(best + 1).padStart(2, '0') + ' / ' + String(typeWords.length).padStart(2, '0');
          if (typeRule) typeRule.style.width = (self.progress * 100) + '%';
        }
      }
    });
  }

  /* Advantages / services / steps */
  document.querySelectorAll('.adv').forEach(function (el, i) {
    ScrollTrigger.create({ trigger: el, start: 'top 88%', onEnter: function () { el.classList.add('in'); } });
    gsap.from(el.children, { x: i % 2 ? -26 : 26, duration: 0.9, stagger: 0.06, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 86%', once: true } });
  });
  document.querySelectorAll('.editorial-row,.feature-item').forEach(function (el) {
    gsap.from(el.children, { y: 24, duration: 0.85, stagger: 0.055, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });

  /* Framework diagram */
  var framework = document.querySelector('.framework');
  if (framework) {
    ScrollTrigger.create({ trigger: framework, start: 'top 70%', onEnter: function () { framework.classList.add('in'); } });
    gsap.from('.framework h2,.framework .meta', { y: 36, duration: 1, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: framework, start: 'top 78%', once: true } });
  }

  /* Sticky chapter storytelling */
  document.querySelectorAll('.story-page').forEach(function (section) {
    var aside = section.querySelector('.sticky-aside');
    var chapters = Array.prototype.slice.call(section.querySelectorAll('.chapter'));
    if (!aside || !chapters.length) return;
    var countEl = aside.querySelector('.count');
    var titleEl = aside.querySelector('h3');
    chapters.forEach(function (ch, i) {
      ScrollTrigger.create({
        trigger: ch,
        start: 'top 55%',
        end: 'bottom 55%',
        onToggle: function (self) {
          if (!self.isActive) return;
          chapters.forEach(function (c) { c.classList.remove('active'); });
          ch.classList.add('active');
          if (countEl) countEl.textContent = String(i + 1).padStart(2, '0');
          if (titleEl && ch.querySelector('h4')) titleEl.textContent = ch.querySelector('h4').textContent;
          gsap.fromTo(ch.querySelector('.chapter-line'), { width: 0 }, { width: '100%', duration: 0.8, ease: 'power3.out' });
        }
      });
    });
  });

  /* Final CTA */
  var final = document.querySelector('.final');
  if (final) {
    ScrollTrigger.create({ trigger: final, start: 'top 76%', onEnter: function () { final.classList.add('in'); } });
    gsap.from('.final h2', { y: 44, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: final, start: 'top 80%', once: true } });
    gsap.from('.final-side', { y: 26, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: final, start: 'top 72%', once: true } });
  }

  /* Magnetic hover */
  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('[data-magnetic]').forEach(function (el) {
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * 0.18, y: (e.clientY - r.top - r.height / 2) * 0.24, duration: 0.4, ease: 'power3.out' });
      });
      el.addEventListener('mouseleave', function () { gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1,.4)' }); });
    });
  }

  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
