/* =====================================================================
   Portfolio interactions — vanilla JavaScript, no dependencies.
   Content lives in data.js.
   ===================================================================== */
(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- Icons (inline SVG) ---------- */
  const ICONS = {
    code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20"/>',
    database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5M3 12c0 1.7 4 3 9 3s9-1.3 9-3"/>',
    phone: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7l10-5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    terminal: '<path d="m4 17 6-5-6-5M12 19h8"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
    call: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    external: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    cap: '<path d="M22 10 12 5 2 10l10 5 10-5zM6 12v5c3 2.5 9 2.5 12 0v-5"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M8.5 13 7 22l5-3 5 3-1.5-9"/>',
    up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  };
  const GITHUB_PATH = 'M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2 0 1.9 1.2 1.9 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.6.3 2.8.2 3.2.8.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1.2.9 2.3v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3';
  const icon = (name) => name === 'github'
    ? `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${GITHUB_PATH}"/></svg>`
    : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
  const hydrateIcons = (root = document) => $$('[data-icon]', root).forEach((el) => { if (!el.firstChild) el.innerHTML = icon(el.dataset.icon); });

  const chips = (items, cls = '') => items.map((t) => `<span class="chip ${cls}">${esc(t)}</span>`).join('');

  /* ---------- Links from data.js ---------- */
  function hydrateLinks() {
    const map = {
      email: { href: `mailto:${SITE.email}`, text: SITE.email },
      phone: { href: `tel:${SITE.phone.replace(/[^+\d]/g, '')}`, text: SITE.phone },
      linkedin: { href: SITE.linkedin },
      github: { href: SITE.github },
      repos: { href: `${SITE.github}?tab=repositories` },
    };
    $$('[data-link]').forEach((a) => {
      const item = map[a.dataset.link];
      if (!item) return;
      a.href = item.href;
      if (item.text && !a.childNodes.length) a.textContent = item.text;
    });
    $$('[data-resume]').forEach((a) => { a.href = SITE.resume; });
    $('#extra-socials').innerHTML = SITE.socials.map((s) => `<a class="chip" href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join('');
    $('#year').textContent = new Date().getFullYear();
  }

  /* ---------- Renderers ---------- */
  function renderSkills() {
    $('#skills-grid').innerHTML = SKILLS.map((s, i) => `
      <article class="skill-card reveal${s.wide ? ' wide' : ''}" style="--d:${i % 3}">
        <div class="skill-head"><span class="skill-icon" data-icon="${s.icon}"></span><h3>${esc(s.title)}</h3></div>
        <div class="chips">${chips(s.items)}</div>
      </article>`).join('');
    $('#soft-skills').innerHTML = chips(SITE.softSkills);
    $$('.skill-card').forEach((card) => card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    }));
  }

  function projectVisual(kind) {
    if (kind === 'nlp') {
      const rows = [['[CLS]', 'the', 'review', 'was', 'clear'], ['and', 'really', 'helpful', 'overall', '[SEP]'], ['tokens', '→', 'BERT', '→', 'insight']];
      let i = 0;
      return `<div class="viz viz-nlp" role="img" aria-label="Illustration of text being split into tokens and analysed">
        ${rows.map((r) => `<div class="tok-row">${r.map((t) => `<span class="tok${i % 4 === 2 ? ' c' : i % 5 === 3 ? ' v' : ''}" style="--i:${i++}">${esc(t)}</span>`).join('')}</div>`).join('')}
        <div class="nlp-out"><span>sentiment</span><span>classification</span><span>summary</span></div></div>`;
    }
    return `<div class="viz viz-gan" role="img" aria-label="Illustration of a blurred low-resolution image being enhanced">
      <div class="low"></div><span class="viz-label l1">LOW-RES</span><span class="viz-label l2">ENHANCED</span></div>`;
  }

  function projectLinks(p) {
    const repo = p.repo
      ? `<a class="btn btn-outline btn-sm" href="${esc(p.repo)}" target="_blank" rel="noopener">GitHub <span data-icon="external"></span></a>`
      : '<span class="pending">Repository link: coming soon</span>';
    const demo = p.demo ? `<a class="btn btn-outline btn-sm" href="${esc(p.demo)}" target="_blank" rel="noopener">Live Demo <span data-icon="external"></span></a>` : '';
    return repo + demo;
  }

  function renderProjects() {
    const tags = ['All', ...new Set(PROJECTS.flatMap((p) => p.tags))];
    $('#project-filters').innerHTML = tags.map((t, i) => `<button class="filter" type="button" aria-pressed="${i === 0}" data-filter="${esc(t)}">${esc(t)}</button>`).join('');
    $('#project-list').innerHTML = PROJECTS.map((p, i) => `
      <article class="project reveal" data-tags="${esc(p.tags.join('|'))}">
        ${projectVisual(p.visual)}
        <div class="project-body">
          <p class="project-meta">PROJECT ${String(i + 1).padStart(2, '0')} <i>/ ${esc(p.year)}</i></p>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.summary)}</p>
          <div class="chips">${chips(p.stack, 'mono')}</div>
          <div class="cta"><button class="btn btn-primary btn-sm" type="button" data-project="${esc(p.id)}">View Project Details <span data-icon="arrow"></span></button></div>
        </div>
      </article>`).join('');

    $('#project-filters').addEventListener('click', (e) => {
      const btn = e.target.closest('.filter');
      if (!btn) return;
      $$('.filter', e.currentTarget).forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      let shown = 0;
      $$('.project').forEach((card) => {
        const show = btn.dataset.filter === 'All' || card.dataset.tags.split('|').includes(btn.dataset.filter);
        card.hidden = !show;
        if (show) { shown++; card.classList.add('in'); }
      });
      $('#project-empty').hidden = shown > 0;
    });

    $('#project-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-project]');
      if (!btn) return;
      const p = PROJECTS.find((x) => x.id === btn.dataset.project);
      openModal(`
        ${projectVisual(p.visual)}
        <p class="project-meta">${esc(p.year)} <i>/ ${esc(p.tags.join(' · '))}</i></p>
        <h2 id="modal-title">${esc(p.title)}</h2>
        <p>${esc(p.summary)}</p>
        <h3>Problem</h3><p>${esc(p.problem)}</p>
        <h3>Solution</h3><p>${esc(p.solution)}</p>
        <h3>Key features</h3><ul class="ticks">${p.features.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
        <h3>Technology stack</h3><div class="chips">${chips(p.stack, 'mono')}</div>
        <div class="cta">${projectLinks(p)}</div>`);
    });
  }

  function renderEducation() {
    $('#edu-list').innerHTML = EDUCATION.map((e) => `
      <article class="edu-row reveal">
        <p class="edu-years">${esc(e.years)}</p>
        <div><h3>${esc(e.degree)}</h3><p>${esc(e.field)}</p><p>${esc(e.school)}</p></div>
        <p class="edu-score">${esc(e.score)}<small>Percentage</small></p>
      </article>`).join('');
    $('#cert-list').innerHTML = CERTS.map((c, i) => `
      <article class="cert reveal" style="--d:${i}">
        <span class="cert-badge" data-icon="award"></span>
        <div>
          ${c.image ? `<img src="${esc(c.image)}" alt="${esc(c.title)} certificate" loading="lazy">` : ''}
          <h3>${esc(c.title)}</h3><p>${esc(c.text)}</p>
          ${c.url ? `<a class="link" href="${esc(c.url)}" target="_blank" rel="noopener">View certificate <span data-icon="external"></span></a>` : '<span class="pending">Certificate link: to be added</span>'}
        </div>
      </article>`).join('');
  }

  /* ---------- Modal ---------- */
  const modal = $('#modal');
  function openModal(html) {
    $('#modal-body').innerHTML = html;
    hydrateIcons(modal);
    modal.showModal();
    modal.scrollTop = 0;
  }
  $('#modal-close').addEventListener('click', () => modal.close());
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });

  /* ---------- Navigation ---------- */
  function initNav() {
    const nav = $('#nav');
    const toggle = $('#nav-toggle');
    const links = $$('#nav-links a');
    links.forEach((a, i) => a.style.setProperty('--i', i));
    const setOpen = (open) => {
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    toggle.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
    links.forEach((a) => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });

    // Active section tracking
    const byId = Object.fromEntries(links.filter((a) => !a.classList.contains('btn')).map((a) => [a.getAttribute('href').slice(1), a]));
    const spy = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting || !byId[en.target.id]) return;
      links.forEach((a) => a.classList.remove('active'));
      byId[en.target.id].classList.add('active');
    }), { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach((s) => spy.observe(s));
  }

  /* ---------- Scroll: progress, navbar, back-to-top, parallax ---------- */
  function initScroll() {
    const bar = $('#progress-bar');
    const nav = $('#nav');
    const toTop = $('#to-top');
    const floats = $$('[data-parallax]');
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = scrollY;
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      nav.classList.toggle('scrolled', y > 20);
      toTop.classList.toggle('show', y > 600);
      if (!reduceMotion && y < innerHeight) floats.forEach((el) => { el.style.transform = `translateY(${y * Number(el.dataset.parallax)}px)`; });
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener('resize', update, { passive: true });
    update();
    toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));
  }

  function initReveal() {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    $$('.reveal').forEach((el) => io.observe(el));
  }

  /* ---------- Hero: rotating roles ---------- */
  function initTyped() {
    const el = $('#typed');
    const roles = SITE.roles;
    if (reduceMotion) { el.textContent = roles[0]; return; }
    let r = 0, c = 0, deleting = false;
    const tick = () => {
      const word = roles[r];
      c += deleting ? -1 : 1;
      el.textContent = word.slice(0, c);
      let delay = deleting ? 38 : 75;
      if (!deleting && c === word.length) { deleting = true; delay = 1600; }
      else if (deleting && c === 0) { deleting = false; r = (r + 1) % roles.length; delay = 350; }
      setTimeout(tick, delay);
    };
    tick();
  }

  /* ---------- Hero: interactive terminal ---------- */
  function initTerminal() {
    const out = $('#term-out');
    const body = $('#term-body');
    const input = $('#term-in');
    const print = (html, cls = 'out') => {
      const p = document.createElement('p');
      p.className = cls;
      p.innerHTML = html;
      out.appendChild(p);
      body.scrollTop = body.scrollHeight;
    };
    const COMMANDS = {
      help: () => 'Commands: <span class="hl">whoami</span>, <span class="hl">skills</span>, <span class="hl">projects</span>, <span class="hl">education</span>, <span class="hl">contact</span>, <span class="hl">resume</span>, <span class="hl">clear</span>',
      whoami: () => 'Shanthan Goud Gaddamidi\nComputer Science and Engineering graduate (2026)\nAspiring Software Engineer, Hyderabad, India',
      skills: () => SKILLS.map((s) => `<span class="vi">${esc(s.title)}:</span> ${esc(s.items.join(', '))}`).join('\n'),
      projects: () => PROJECTS.map((p) => `<span class="hl">${esc(p.year)}</span>  ${esc(p.title)}`).join('\n'),
      education: () => EDUCATION.map((e) => `<span class="hl">${esc(e.years)}</span>  ${esc(e.degree)}, ${esc(e.school)}`).join('\n'),
      contact: () => `${esc(SITE.email)}\n${esc(SITE.phone)}\n${esc(SITE.github)}`,
      resume: () => { window.open(SITE.resume, '_blank', 'noopener'); return 'Opening resume…'; },
      clear: () => { out.innerHTML = ''; return ''; },
    };
    $('#term-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const cmd = input.value.trim().toLowerCase();
      input.value = '';
      if (!cmd) return;
      print(`<span class="prompt">$</span> ${esc(cmd)}`, 'cmd');
      const fn = COMMANDS[cmd];
      const res = fn ? fn() : `command not found: ${esc(cmd)}. Try <span class="hl">help</span>.`;
      if (res) print(res);
    });
    body.addEventListener('click', (e) => { if (!getSelection().toString() && e.target !== input) input.focus({ preventScroll: true }); });

    const intro = [
      ['cmd', '<span class="prompt">$</span> whoami'],
      ['out', 'Shanthan Goud Gaddamidi, CSE graduate 2026'],
      ['cmd', '<span class="prompt">$</span> cat focus.txt'],
      ['out', '<span class="vi">languages</span>  Java, C++\n<span class="vi">core</span>       DSA, OOP, DBMS, OS\n<span class="vi">exploring</span>  Android Framework, code analysis, web'],
      ['cmd', '<span class="prompt">$</span> echo $STATUS'],
      ['out', '<span class="hl">Open to work</span>'],
      ['out', "Type 'help' to explore."],
    ];
    if (reduceMotion) { intro.forEach(([cls, html]) => print(html, cls)); return; }
    let i = 0;
    const next = () => {
      if (i >= intro.length) return;
      const [cls, html] = intro[i++];
      print(html, cls);
      setTimeout(next, cls === 'cmd' ? 380 : 620);
    };
    setTimeout(next, 500);
  }

  /* ---------- Background particles ---------- */
  function initParticles() {
    const canvas = $('#particles');
    if (reduceMotion || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');
    let w, h, dots, raf;
    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = innerWidth; h = innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(60, Math.round((w * h) / 26000));
      dots = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.4 + 0.4,
        vx: (Math.random() - 0.5) * 0.18, vy: (Math.random() - 0.5) * 0.18,
        c: i % 3 ? '85,214,255' : '139,124,255', a: Math.random() * 0.5 + 0.15,
      }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        d.x = (d.x + d.vx + w) % w; d.y = (d.y + d.vy + h) % h;
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.283);
        ctx.fillStyle = `rgba(${d.c},${d.a})`; ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    resize(); draw();
    addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', () => { cancelAnimationFrame(raf); if (!document.hidden) draw(); });
  }

  /* ---------- Cursor ring (desktop only, native cursor stays visible) ---------- */
  function initCursor() {
    const ring = $('.cursor-ring');
    if (reduceMotion || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let x = 0, y = 0, tx = 0, ty = 0, running = false;
    const loop = () => {
      x += (tx - x) * 0.2; y += (ty - y) * 0.2;
      ring.style.transform = `translate(${x}px, ${y}px)`;
      if (Math.abs(tx - x) + Math.abs(ty - y) > 0.3) requestAnimationFrame(loop); else running = false;
    };
    addEventListener('pointermove', (e) => {
      tx = e.clientX; ty = e.clientY;
      if (!ring.classList.contains('on')) { x = tx; y = ty; ring.classList.add('on'); }
      ring.classList.toggle('big', Boolean(e.target.closest && e.target.closest('a, button, .skill-card, .filter')));
      if (!running) { running = true; requestAnimationFrame(loop); }
    }, { passive: true });
    document.addEventListener('pointerleave', () => ring.classList.remove('on'));
  }

  /* ---------- Contact form ---------- */
  function initContact() {
    const form = $('#contact-form');
    const status = $('#form-status');
    $('#form-hint').textContent = SITE.formEndpoint
      ? ''
      : 'Sending opens your email app with this message filled in.';
    const rules = {
      name: (v) => (v.length < 2 ? 'Please enter your name.' : ''),
      email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Please enter a valid email address.'),
      subject: (v) => (v.length < 3 ? 'Please add a subject.' : ''),
      message: (v) => (v.length < 10 ? 'Please write a message of at least 10 characters.' : ''),
    };
    const check = (name) => {
      const field = form.elements[name];
      const msg = rules[name](field.value.trim());
      field.closest('.field').classList.toggle('bad', Boolean(msg));
      field.setAttribute('aria-invalid', String(Boolean(msg)));
      $(`#e-${name}`).textContent = msg;
      return !msg;
    };
    Object.keys(rules).forEach((name) => form.elements[name].addEventListener('blur', () => check(name)));

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const valid = Object.keys(rules).map(check);
      status.className = 'form-status full';
      if (valid.includes(false)) {
        status.classList.add('bad');
        status.textContent = 'Please fix the highlighted fields.';
        form.elements[Object.keys(rules)[valid.indexOf(false)]].focus();
        return;
      }
      const data = Object.fromEntries(Object.keys(rules).map((k) => [k, form.elements[k].value.trim()]));

      if (SITE.formEndpoint) {
        status.textContent = 'Sending…';
        try {
          const res = await fetch(SITE.formEndpoint, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
          if (!res.ok) throw new Error(String(res.status));
          status.classList.add('ok');
          status.textContent = 'Thanks! Your message has been sent.';
          form.reset();
        } catch {
          status.classList.add('bad');
          status.textContent = `The message could not be sent. Please email ${SITE.email} directly.`;
        }
        return;
      }

      const body = `${data.message}\n\nFrom: ${data.name} <${data.email}>`;
      location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`;
      status.classList.add('ok');
      status.textContent = `Your email app should now open with the message ready. Press send there to deliver it. If nothing opened, write to ${SITE.email}.`;
    });
  }

  /* ---------- Start ---------- */
  hydrateLinks();
  renderSkills();
  renderProjects();
  renderEducation();
  hydrateIcons();
  initNav();
  initReveal();
  initScroll();
  initTyped();
  initTerminal();
  initParticles();
  initCursor();
  initContact();
})();
