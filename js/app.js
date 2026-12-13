/* =========================================================
   Arvind Interior Works — interactions
   ========================================================= */
(function () {
  const D = window.AIW, SC = window.AIW_SCENES;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const wa = (msg) => `https://wa.me/${D.whatsapp}?text=${encodeURIComponent(msg)}`;
  const tel = (n) => `tel:+91${n}`;
  const arrow = '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  /* ---------- contact info ---------- */
  $('#call1').href = tel(D.phones[0]); $('#call1t').textContent = D.phones[0];
  $('#call2').href = tel(D.phones[1]); $('#call2t').textContent = D.phones[1];
  $('#dockCall').href = tel(D.phones[0]);
  $('#fPhones').textContent = D.phones.join(' / ');
  $('#fWeb').textContent = D.website;
  $('#year').textContent = new Date().getFullYear();

  document.addEventListener('click', (e) => {
    const a = e.target.closest('.js-wa');
    if (!a) return;
    e.preventDefault();
    window.open(wa(a.dataset.msg || 'Hi Arvind Interior Works!'), '_blank', 'noopener');
  });

  /* ---------- marquee ---------- */
  const words = D.services.map(s => s.title).concat(D.categories.map(c => c.short + ' Interiors'));
  const half = words.map(w => `<span>${w}</span>`).join('');
  $('#marquee').innerHTML = half + half;

  /* ---------- services ---------- */
  const ICONS = {
    roller: 'M4 4h13v5H4zM17 6.5h3v6h-8.5v3M10 15.5h3v6h-3z',
    sofa: 'M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3M3 12a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3zM5 17v2M19 17v2',
    wardrobe: 'M5 3h14v18H5zM12 3v18M9.5 10v2.5M14.5 10v2.5M5 17h14',
    home: 'M3 11l9-7 9 7M5 9.5V20h14V9.5M10 20v-6h4v6',
    kitchen: 'M3 10h18v10H3zM3 14h18M7 5h10v5H7zM8 17h2M14 17h2',
    ceiling: 'M3 5h18M6 5v3h12V5M12 8v3M9 14a3 3 0 0 1 6 0M6 20c2-2.5 4-3.5 6-3.5s4 1 6 3.5',
    office: 'M4 21V7l8-4 8 4v14M9 9h1M14 9h1M9 13h1M14 13h1M10 21v-4h4v4',
    tools: 'M14.7 6.3a4 4 0 0 0 5 5L21 13l-8 8-3-3 6-6zM3 21l6-6M8 3l3 3-2 2-3-3z'
  };
  $('#svcGrid').innerHTML = D.services.map((s, i) =>
    `<article class="svc reveal" style="--d:${(i % 4) * .08}s"><div class="ic"><svg viewBox="0 0 24 24"><path d="${ICONS[s.icon]}"/></svg></div><h3>${s.title}</h3><p>${s.text}</p></article>`).join('');

  /* ---------- form ---------- */
  $('#spaceSelect').innerHTML = D.categories.map(c => `<option>${c.name}</option>`).join('') + '<option>Other</option>';
  $('#leadForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const msg = `Hi Arvind Interior Works! I'd like to book a FREE site visit.\n\nName: ${f.get('name')}\nPhone: ${f.get('phone')}\nCity: ${f.get('city')}\nSpace: ${f.get('space')}\nRequirement: ${f.get('need') || '-'}`;
    window.open(wa(msg), '_blank', 'noopener');
  });

  /* =========================================================
     3D ROOM VIEWER
     ========================================================= */
  const views = [];
  class View3D {
    constructor(stage, scene, o = {}) {
      this.stage = stage; this.o = Object.assign({ base: -16, sway: 9, drag: true, onSwipe: null }, o);
      this.wrap = document.createElement('div'); this.wrap.className = 'room-wrap';
      stage.appendChild(this.wrap);
      // remove finished animation classes, otherwise browsers can flatten the 3D room
      this.wrap.addEventListener('animationend', (e) => { if (e.target === this.wrap && !/out-/.test(this.wrap.className)) this.wrap.className = 'room-wrap'; });
      stage.addEventListener('animationend', (e) => { if (e.target === stage) stage.classList.remove('fadein'); });
      this.ry = this.tRy = this.o.base; this.rx = this.tRx = -4; this.extra = 0;
      this.visible = true; this.dragging = false; this.lastDrag = 0;
      this.set(scene);
      if (this.o.drag) this.bindDrag();
      new IntersectionObserver(([en]) => { this.visible = en.isIntersecting; }).observe(stage);
      views.push(this);
    }
    set(scene, dir) {
      const swap = () => { this.wrap.innerHTML = ''; this.room = SC.buildRoom(scene); this.wrap.appendChild(this.room); this.apply(); };
      const play = (cls) => { this.wrap.className = 'room-wrap'; void this.wrap.offsetWidth; this.wrap.classList.add(cls); };
      if (!dir || reduce) {
        swap();
        if (dir === 0 && !reduce) { play('enter'); this.stage.classList.remove('fadein'); void this.stage.offsetWidth; this.stage.classList.add('fadein'); }
        return;
      }
      play(dir > 0 ? 'out-l' : 'out-r'); this.stage.classList.add('fading');
      clearTimeout(this.t1);
      this.t1 = setTimeout(() => { swap(); play(dir > 0 ? 'in-r' : 'in-l'); this.stage.classList.remove('fading'); }, 380);
    }
    apply() { if (this.room) { this.room.style.setProperty('--ry', this.ry.toFixed(2) + 'deg'); this.room.style.setProperty('--rx', this.rx.toFixed(2) + 'deg'); } }
    bindDrag() {
      let sx, sy, sRy, sRx, st;
      this.stage.addEventListener('pointerdown', (e) => {
        this.dragging = true; sx = e.clientX; sy = e.clientY; sRy = this.tRy; sRx = this.tRx; st = performance.now();
      });
      window.addEventListener('pointermove', (e) => {
        if (!this.dragging) return;
        this.tRy = clamp(sRy + (e.clientX - sx) * .22, -42, 42);
        this.tRx = clamp(sRx - (e.clientY - sy) * .06, -14, 6);
      });
      const end = (e) => {
        if (!this.dragging) return;
        this.dragging = false; this.lastDrag = performance.now();
        const dx = (e.clientX || sx) - sx, dt = performance.now() - st;
        if (this.o.onSwipe && Math.abs(dx) > 70 && dt < 380) { this.tRy = this.o.base; this.o.onSwipe(dx < 0 ? 1 : -1); }
      };
      window.addEventListener('pointerup', end);
      window.addEventListener('pointercancel', () => { this.dragging = false; this.lastDrag = performance.now(); });
    }
    tick(t) {
      if (!this.visible) return;
      if (!this.dragging && t - this.lastDrag > 2200 && !reduce) {
        this.tRy = this.o.base + Math.sin(t / 2600) * this.o.sway + this.extra;
        this.tRx += (-4 + Math.sin(t / 3700) * 2 - this.tRx) * .05;
      }
      this.ry += (this.tRy - this.ry) * .08; this.rx += (this.tRx - this.rx) * .08;
      this.apply();
    }
  }
  const loop = (t) => { views.forEach(v => v.tick(t)); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);

  /* hero + before/after rooms */
  const hero = new View3D($('#heroStage'), 'living', { base: -18, sway: 10 });
  const baB = new View3D($('#baBefore'), 'empty', { base: -14, sway: 8, drag: false });
  const baA = new View3D($('#baAfterStage'), 'living', { base: -14, sway: 8, drag: false });
  const ba = $('#ba');
  const setBA = (v) => ba.style.setProperty('--p', v + '%');
  $('#baRange').addEventListener('input', (e) => setBA(e.target.value));

  /* ---------- process ---------- */
  $('#timeline').insertAdjacentHTML('beforeend', D.steps.map((s, i) =>
    `<div class="step reveal" style="--d:${i * .05}s"><span class="num">${i + 1}</span><h3>${s.t}</h3><p>${s.d}</p></div>`).join(''));

  /* =========================================================
     DOORS
     ========================================================= */
  const plantSVG = '<svg class="door-plant" viewBox="0 0 30 50"><path d="M15 30C2 18 6 4 15 30M15 30C28 16 24 2 15 30M15 30C12 8 20 6 15 30" fill="#3f7d4f"/><rect x="8" y="30" width="14" height="20" rx="2" fill="#c8a27a"/></svg>';
  function doorHTML(c) {
    const two = ['double', 'gold', 'slide', 'white'].includes(c.door);
    const inner = {
      wood: '<i class="pn a"></i><i class="pn b"></i><i class="hd"></i>',
      teak: `<i class="peep"></i><i class="tag">${c.plate}</i><i class="hd"></i>`,
      glass: '<i class="tag">PUSH</i><i class="hd"></i>',
      double: '<i class="pn a"></i><i class="pn b"></i><i class="hd"></i>',
      gold: '<i class="pn a"></i><i class="pn b"></i><i class="hd"></i>',
      shutter: '<i class="hd"></i>',
      slide: '<i class="hd"></i>',
      white: '<i class="hd"></i>',
      green: '<i class="pn a"></i><i class="pn b"></i><i class="hd"></i>'
    }[c.door];
    const leaves = two ? `<div class="leaf l">${inner}</div><div class="leaf r">${inner}</div>` : `<div class="leaf">${inner}</div>`;
    const plate = c.door === 'white' ? '✚ ' + c.plate : c.plate;
    const extra =
      (['wood', 'teak', 'green'].includes(c.door) ? '<i class="door-mat"></i>' + plantSVG : '') +
      (c.door === 'double' ? '<i class="pillar l"></i><i class="pillar r"></i>' : '') +
      (c.door === 'gold' ? '<i class="door-mat" style="background:#8b1a22;left:20%;right:20%"></i>' : '');
    return `<div class="door-wall">
        <span class="door-plate">${c.door === 'teak' ? c.short.toUpperCase() : plate}</span>
        <div class="door-frame">
          <div class="door-inside">${SC.peek(c.rooms[0].scene)}</div>
          ${c.door === 'slide' ? '<span class="open-sign">OPEN</span>' : ''}
          ${leaves}
        </div>${extra}
      </div>
      <div class="door-label"><span><b>${c.name}</b><small>${c.rooms.length} spaces inside • tap to enter</small></span><i>${arrow}</i></div>`;
  }
  const doorsEl = $('#doors');
  D.categories.forEach((c, i) => {
    const el = document.createElement('div');
    el.className = `door-card d-${c.door} reveal`;
    el.style.setProperty('--d', (i % 3) * .1 + 's');
    el.tabIndex = 0; el.setAttribute('role', 'button'); el.setAttribute('aria-label', `Open ${c.name}`);
    el.dataset.id = c.id;
    el.innerHTML = doorHTML(c);
    el.addEventListener('click', () => openCat(c, el));
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openCat(c, el); } });
    doorsEl.appendChild(el);
  });
  // doors "peek" open a little when they scroll into view
  const peekIO = new IntersectionObserver((ents) => ents.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target, i = [...doorsEl.children].indexOf(el);
    peekIO.unobserve(el);
    setTimeout(() => { el.classList.add('peek'); setTimeout(() => el.classList.remove('peek'), 1700); }, 500 + (i % 3) * 220);
  }), { threshold: .6 });
  $$('.door-card').forEach(d => peekIO.observe(d));

  /* =========================================================
     INSIDE A SPACE
     ========================================================= */
  const inside = $('#inside'), portal = $('#portal');
  let cat = null, cur = 0, card = null, busy = false, pushed = false, inView = null;

  function frameRect(el) { return el.querySelector('.door-frame').getBoundingClientRect(); }
  function portalTo(r) { portal.style.transform = `translate(${r.left}px, ${r.top}px) scale(${r.width / innerWidth}, ${r.height / innerHeight})`; }

  function openCat(c, el, push = true) {
    if (busy || cat) return;
    busy = true; cat = c; card = el; cur = 0;
    el.classList.remove('peek'); el.classList.add('open');
    setTimeout(() => {
      portal.style.setProperty('--pc', c.color);
      portal.style.transition = 'none'; portalTo(frameRect(el)); portal.style.visibility = 'visible';
      void portal.offsetWidth;
      portal.style.transition = 'transform .7s cubic-bezier(.6,.05,.25,1)';
      portal.style.transform = 'none';
      setTimeout(() => {
        renderInside();
        inside.classList.add('show'); inside.setAttribute('aria-hidden', 'false');
        document.body.classList.add('lock', 'hide-dock');
        if (push) { history.pushState({ space: c.id }, '', '#space-' + c.id); pushed = true; } else pushed = false;
        setTimeout(() => { portal.style.visibility = 'hidden'; busy = false; $('#backBtn').focus({ preventScroll: true }); }, 450);
      }, reduce ? 50 : 650);
    }, reduce ? 50 : 750);
  }

  function closeCat() {
    if (!cat || busy) return;
    busy = true;
    portal.style.transition = 'none'; portal.style.transform = 'none'; portal.style.visibility = 'visible';
    inside.classList.remove('show'); inside.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lock', 'hide-dock');
    setTimeout(() => {
      portal.style.transition = 'transform .65s cubic-bezier(.6,.05,.25,1)';
      portalTo(frameRect(card));
      setTimeout(() => {
        portal.style.visibility = 'hidden';
        card.classList.remove('open'); card.focus({ preventScroll: true });
        cat = null; busy = false;
      }, 650);
    }, 250);
  }

  function renderInside() {
    inside.style.setProperty('--cat', cat.color);
    $('#inEyebrow').textContent = cat.short + ' interiors';
    $('#inTitle').textContent = cat.name;
    $('#inWa').dataset.msg = `Hi Arvind Interior Works, I'm interested in interiors for my ${cat.name.toLowerCase()} space. Please share details.`;
    $('#chips').innerHTML = cat.rooms.map((r, i) => `<button class="chip" data-i="${i}">${r.name}</button>`).join('');
    if (!inView) inView = new View3D($('#inStage'), cat.rooms[0].scene, { base: -20, sway: 14, onSwipe: (d) => step(d) });
    showRoom(0, 0);
  }

  function showRoom(i, dir) {
    const n = cat.rooms.length; cur = (i + n) % n;
    const r = cat.rooms[cur];
    inView.set(r.scene, dir);
    $$('.chip').forEach((ch, k) => ch.classList.toggle('on', k === cur));
    const on = $('.chip.on'); if (on) on.parentElement.scrollTo({ left: on.offsetLeft - on.parentElement.clientWidth / 2 + on.clientWidth / 2, behavior: 'smooth' });
    const info = $('#roomInfo');
    info.innerHTML = `<span class="cnt">SPACE ${String(cur + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}</span>
      <h3>${r.name}</h3><p>${r.text}</p>
      <ul>${r.items.map(x => `<li>${x}</li>`).join('')}</ul>
      <div class="acts">
        <a class="btn btn-red js-wa" href="#" data-msg="Hi Arvind Interior Works, I'm interested in ${r.name} interiors for my ${cat.short.toLowerCase()} (${cat.name}). Please share details and book a free site visit.">Get Quote for ${r.name}</a>
        <a class="btn btn-ghost" href="${tel(D.phones[0])}">Call ${D.phones[0]}</a>
      </div>`;
    info.classList.remove('swap'); void info.offsetWidth; info.classList.add('swap');
  }
  const step = (d) => showRoom(cur + d, d);

  $('#chips').addEventListener('click', (e) => { const b = e.target.closest('.chip'); if (b) { const i = +b.dataset.i; if (i !== cur) showRoom(i, i > cur ? 1 : -1); } });
  $('#prevRoom').addEventListener('click', () => step(-1));
  $('#nextRoom').addEventListener('click', () => step(1));
  $('#backBtn').addEventListener('click', () => { if (pushed) history.back(); else closeCat(); });
  addEventListener('popstate', () => { if (cat) closeCat(); });
  addEventListener('keydown', (e) => {
    if (!cat) return;
    if (e.key === 'Escape') $('#backBtn').click();
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  });

  /* =========================================================
     SCROLL EFFECTS
     ========================================================= */
  const io = new IntersectionObserver((ents) => ents.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: .15, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach(el => io.observe(el));

  const header = $('#header'), prog = $('#progress'), tl = $('#timeline'), tlFill = $('#tlFill'), poster = $('.why-poster img');
  let ticking = false;
  function onScroll() {
    ticking = false;
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    header.classList.toggle('scrolled', y > 20);
    prog.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
    hero.extra = clamp(y / innerHeight, 0, 1.2) * 28;
    const tr = tl.getBoundingClientRect();
    tlFill.style.transform = `scaleY(${clamp((innerHeight * .6 - tr.top) / tr.height, 0, 1)})`;
    const pr = poster.getBoundingClientRect(), p = clamp((pr.top + pr.height / 2 - innerHeight / 2) / innerHeight, -1, 1);
    poster.style.setProperty('--ty', (p * -16).toFixed(2) + 'deg');
    poster.style.setProperty('--tx', (p * 8).toFixed(2) + 'deg');
    // before/after auto-slides once while scrolling on phones until touched
    if (!ba.dataset.touched) {
      const br = ba.getBoundingClientRect(), q = clamp(1 - (br.top + br.height / 2) / innerHeight, 0, 1);
      const v = Math.round(20 + q * 60); setBA(v); $('#baRange').value = v;
    }
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  ['pointerdown', 'touchstart'].forEach(ev => $('#baRange').addEventListener(ev, () => { ba.dataset.touched = 1; }, { passive: true }));
  onScroll();

  // service cards tilt on desktop
  if (matchMedia('(hover: hover)').matches && !reduce) {
    $$('.svc').forEach(card => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        card.style.transform = `perspective(700px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg) translateY(-4px)`;
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
  }

  /* ---------- menu ---------- */
  const burger = $('#burger');
  burger.addEventListener('click', () => { const o = document.body.classList.toggle('menu-open'); burger.setAttribute('aria-expanded', o); });
  $$('#nav a').forEach(a => a.addEventListener('click', () => { document.body.classList.remove('menu-open'); burger.setAttribute('aria-expanded', false); }));

  /* ---------- loader ---------- */
  let started = false;
  function start() {
    if (started) return; started = true;
    document.body.classList.add('loaded');
    setTimeout(() => {
      document.body.classList.add('done', 'ready'); document.body.classList.remove('is-loading');
      const m = location.hash.match(/^#space-(\w+)/);
      if (m) {
        const c = D.categories.find(x => x.id === m[1]), el = $(`.door-card[data-id="${m[1]}"]`);
        if (c && el) { history.replaceState(null, '', location.pathname); el.scrollIntoView({ block: 'center' }); setTimeout(() => openCat(c, el, false), 400); }
      }
    }, reduce ? 50 : 1000);
  }
  if (document.readyState === 'complete') setTimeout(start, 300); else addEventListener('load', () => setTimeout(start, 300));
  setTimeout(start, 2600);
})();
