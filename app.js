/* Page renderer: builds every section from window.SITE (content.js). Kept in its own file (not inline)
   so the Content-Security-Policy in netlify.toml can allow scripts from this site only. */
(function () {
  var S = window.SITE, P = S.person;

  /* tiny DOM helper: el('div', {class:'x', href:'#'}, child, 'text', ...) */
  function el(tag, attrs) {
    var n = document.createElement(tag);
    for (var k in (attrs || {})) n.setAttribute(k, attrs[k]);
    (function add(list) {
      list.forEach(function (c) {
        if (c == null || c === false) return;
        if (Array.isArray(c)) return add(c);
        n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
      });
    })(Array.prototype.slice.call(arguments, 2));
    return n;
  }

  /* code panel: lines use {k|text} markup for colour */
  function code(lines, extraClass) {
    var pre = el('pre');
    pre.appendChild(document.createTextNode(''));
    lines.forEach(function (line, idx) {
      var re = /\{(\w)\|([^}]*)\}/g, last = 0, m;
      while ((m = re.exec(line))) {
        if (m.index > last) pre.appendChild(document.createTextNode(line.slice(last, m.index)));
        pre.appendChild(el('span', { class: m[1] }, m[2]));
        last = re.lastIndex;
      }
      pre.appendChild(document.createTextNode(line.slice(last) + (idx < lines.length - 1 ? '\n' : '')));
    });
    return el('div', { class: 'code ' + (extraClass || ''), 'aria-hidden': 'true' },
      el('div', { class: 'bar' }, el('i'), el('i'), el('i')), pre);
  }

  function heading(title, sub, id) {
    return [el('h2', id ? { class: 'rv', id: id } : { class: 'rv' }, title),
            sub ? el('p', { class: 'sub rv' }, sub) : null];
  }
  function section(id, cls, kids, extra) {
    var attrs = { class: cls || '' };
    if (id) attrs.id = id;
    for (var k in (extra || {})) attrs[k] = extra[k];
    var s = el('section', attrs), w = el('div', { class: 'wrap' });
    kids.flat().forEach(function (k) { if (k) w.appendChild(k); });
    s.appendChild(w);
    return s;
  }

  /* a row of small technology chips (projects and jobs) */
  function stackChips(list) {
    /* spans, not list items, so timeline and card list styles never reach them */
    return list && list.length ? el('div', { class: 'stack', role: 'list', 'aria-label': 'Tools' },
      list.map(function (t) { return el('span', { role: 'listitem' }, t); })) : null;
  }

  /* meta */
  document.title = S.meta.title;
  var md = document.querySelector('meta[name="description"]');
  if (md) md.setAttribute('content', S.meta.description);

  /* nav */
  var nav = document.getElementById('nav');
  /* one simple line icon per section (24x24, drawn with the text colour) */
  var ICONS = {
    person: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
    thumbsup: '<path d="M7 11v9H4v-9z"/><path d="M7 11l4-8c1.7 0 2.5 1.2 2.2 2.8L12.6 9H19a2 2 0 0 1 2 2.3l-1.3 7A2 2 0 0 1 17.7 20H7"/>',
    send: '<path d="M21 3L10 14"/><path d="M21 3l-7 18-4-7-7-4z"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
    projects: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    approach: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
    experience: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/>',
    badge: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14l-1.5 7 5-3 5 3-1.5-7"/>',
    cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/><path d="M22 9v6"/>',
    skills: '<path d="M8 7l-5 5 5 5"/><path d="M16 7l5 5-5 5"/><path d="M14 4l-4 16"/>',
    reviews: '<path d="M4 5h16v11H9l-5 4z"/>',
    contact: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v6"/><path d="M8 7.5v.01"/><path d="M12 16v-6"/><path d="M12 12.5c0-1.5 1-2.5 2.5-2.5S17 11 17 12.5V16"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/>',
    flow: '<rect x="3" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="16" width="7" height="5" rx="1.5"/><path d="M6.5 8v4.5a2 2 0 0 0 2 2H14"/><path d="M12 12.5l2 2-2 2"/>',
    close: '<path d="M6 6l12 12"/><path d="M18 6L6 18"/>',
    doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6"/><path d="M9 17h6"/>',
    download: '<path d="M12 4v11"/><path d="M7 11l5 5 5-5"/><path d="M5 20h14"/>',
    monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8"/><path d="M12 16v4"/>',
    plug: '<circle cx="5" cy="12" r="2.5"/><circle cx="19" cy="6" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M7.3 11l9.4-4"/><path d="M7.3 13l9.4 4"/>',
    gauge: '<path d="M4 17a8 8 0 1 1 16 0"/><path d="M12 17l4-5"/><path d="M4 17h2"/><path d="M18 17h2"/>',
    db: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/>',
    ci: '<path d="M20 12a8 8 0 0 1-14 5.3"/><path d="M4 12A8 8 0 0 1 18 6.7"/><path d="M18 3v4h-4"/><path d="M6 21v-4h4"/>',
    logs: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8"/><path d="M8 12h8"/><path d="M8 16h5"/>',
    team: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7"/><path d="M18 14.5c2.2.6 3.5 2.6 3.5 5.5"/>'
  };
  function icon(name) {
    var s = el('span', { class: 'ico', 'aria-hidden': 'true' });
    s.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[name] || '') + '</svg>';
    return s;
  }
  var ul = el('ul');
  S.nav.forEach(function (n) {
    ul.appendChild(el('li', null, el('a', { href: n.href, 'aria-label': n.label }, icon(n.icon), el('span', { class: 'lbl' }, n.label))));
  });
  nav.appendChild(ul);

  /* Resume: the PDF is served from this site, so the download attribute saves it directly */
  var resumeName = decodeURIComponent(P.resume.split('/').pop().split('?')[0]) || 'resume.pdf';
  var resumeLink = el('a', { class: 'btn primary sm nav-resume', href: P.resume, download: resumeName,
    'aria-label': 'Download resume (PDF)' }, icon('download'), el('span', { class: 'lbl' }, 'Resume'));
  nav.appendChild(resumeLink);

  var main = document.getElementById('main');

  /* hero */
  var H = S.hero;
  main.appendChild(el('div', { class: 'hero', id: 'top' },
    el('div', { class: 'wrap hero-grid' },
      el('div', null,
        H.availability ? el('p', { class: 'avail hero-in', style: '--i:0' },
          el('span', { class: 'dot', 'aria-hidden': 'true' }), H.availability,
          P.location ? el('span', { class: 'loc' }, P.location.split(',')[0]) : null) : null,
        el('p', { class: 'eyebrow hero-in', style: '--i:0' }, H.eyebrow),
        el('h1', { class: 'hero-in', style: '--i:1' }, H.titleStart, el('em', null, H.titleHighlight)),
        H.subtitle ? el('p', { class: 'subtitle hero-in', style: '--i:1' }, H.subtitle) : null,
        el('p', { class: 'lead hero-in', style: '--i:2' }, H.lead),
        el('div', { class: 'cta hero-in', style: '--i:3' },
          el('a', { class: 'btn primary', href: H.primaryButton.href }, H.primaryButton.label),
          el('a', { class: 'btn ghost', href: H.secondaryButton.href }, H.secondaryButton.label)),
        H.stats ? el('dl', { class: 'stats hero-in', style: '--i:4' }, H.stats.map(function (st) {
          /* count: fills the number from the lists below, so it never goes stale */
          var v = st.count === 'certifications' ? S.certifications.items.length
                : st.count === 'recommendations' ? S.testimonials.items.length : st.value;
          /* screen readers get the final figure; the visible copy counts up to it (see "stats count-up" below) */
          return el('div', null, el('dt', null,
            el('span', { class: 'sr' }, String(v)),
            el('span', { class: 'num', 'aria-hidden': 'true', 'data-to': String(v) }, String(v))),
            el('dd', null, st.label));
        })) : null),
      el('div', { class: 'hero-visual hero-in', style: '--i:2' },
        code(H.code),
        el('span', { class: 'orb orb-a', 'aria-hidden': 'true', 'data-glass': 'circle' }),
        el('span', { class: 'orb orb-b', 'aria-hidden': 'true', 'data-glass': 'circle' })))));

  /* core expertise: compact tiles right under the intro */
  if (S.expertise) {
    var xg = el('ul', { class: 'xgrid stagger' });
    S.expertise.items.forEach(function (x) {
      xg.appendChild(el('li', null, icon(x.icon),
        el('h3', null, x.title), el('p', { class: 'xtools' }, x.tools), el('p', null, x.text)));
    });
    main.appendChild(section('expertise', 'xp', [heading(S.expertise.title, S.expertise.sub), xg]));
  }

  /* experience */
  var tl = el('ol', { class: 'tl stagger' });
  S.experience.jobs.forEach(function (j) {
    tl.appendChild(el('li', null,
      el('h3', null, j.role + ' · ' + j.company),
      el('p', { class: 'when' }, j.period),
      el('p', null, j.text),
      stackChips(j.stack)));
  });
  var E = S.experience.education;
  var edu = E ? el('div', { class: 'edu rv' }, icon('cap'),
    el('div', null, el('span', { class: 'plabel' }, 'Education'),
      el('h3', null, E.degree), el('p', null, E.school + ' · ' + E.period))) : null;
  main.appendChild(section('experience', 'alt', [heading(S.experience.title, S.experience.sub), tl, edu]));

  /* approach */
  var steps = el('ol', { class: 'steps stagger' });
  S.approach.steps.forEach(function (s) { steps.appendChild(el('li', null, el('h3', null, s.title), el('p', null, s.text))); });
  main.appendChild(section('approach', '', [heading(S.approach.title, S.approach.sub), steps]));

  /* project workflow: a diagram card stacked behind the project card; click to bring it forward, click again to hide */
  var wfCount = 0;
  function workflowStack(p, card, links) {
    var id = 'wf-' + (++wfCount);
    var openB = el('button', { type: 'button', class: 'wf-open', 'aria-expanded': 'false', 'aria-controls': id }, icon('flow'), 'View workflow');
    var closeB = el('button', { type: 'button', class: 'wf-close', 'aria-label': 'Hide workflow' }, icon('close'));
    var body = el('div', { class: 'wc-body' });
    var wcard = el('div', { class: 'wcard', id: id, role: 'region', 'aria-label': p.title + ': workflow' },
      el('div', { class: 'wc-head' }, el('span', { class: 'tag' }, 'Workflow'), el('span', { class: 'wc-hint' }, 'Click to hide'), closeB),
      body);
    var stack = el('div', { class: 'pstack' }, wcard, card);
    links.appendChild(openB);
    wcard.inert = true;
    card.setAttribute('title', 'Click to see the workflow');
    var loaded = false, busy;

    function load() {
      if (loaded) return;
      loaded = true;
      /* phones get the taller layout with bigger text (<name>-narrow.svg), falling back to the wide one */
      var narrow = stack.clientWidth < 420 ? p.workflow.replace(/\.svg$/, '-narrow.svg') : null;
      function get(u) { return fetch(u).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }); }
      (narrow ? get(narrow).catch(function () { return get(p.workflow); }) : get(p.workflow))
        .then(function (svg) {
          body.innerHTML = svg;
          var g = body.querySelector('svg');
          if (g && window.matchMedia('(prefers-reduced-motion: reduce)').matches && g.pauseAnimations) g.pauseAnimations();
        })
        .catch(function () { loaded = false; body.textContent = 'The workflow diagram could not be loaded.'; });
    }
    function set(open, keyboard) {
      if (open === stack.classList.contains('open')) return;
      if (open) load();
      clearTimeout(busy);
      stack.classList.remove('opening', 'closing');
      void stack.offsetWidth;                                /* restart the shuffle animation */
      stack.classList.toggle('open', open);
      stack.classList.add(open ? 'opening' : 'closing');
      busy = setTimeout(function () { stack.classList.remove('opening', 'closing'); }, 650);
      wcard.inert = !open; card.inert = open;
      openB.setAttribute('aria-expanded', String(open));
      if (keyboard) (open ? closeB : openB).focus({ preventScroll: true });   /* keep keyboard users in place */
    }
    card.addEventListener('click', function (e) {
      if (e.target.closest('a, button') && !e.target.closest('.wf-open')) return;   /* links keep working */
      if (String(window.getSelection && window.getSelection())) return;            /* selecting text */
      set(true, e.detail === 0);
    });
    wcard.addEventListener('click', function (e) { set(false, e.detail === 0); });
    wcard.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false, true); });
    openB.addEventListener('mouseenter', load, { once: true });
    return stack;
  }

  /* projects */
  main.appendChild(section('projects', 'alt', [
    heading(S.projects.title, S.projects.sub),
    S.projects.items.filter(function (p) { return !p.hidden; }).map(function (p) {
      var links = el('p', { class: 'links' });
      p.links.forEach(function (l) {
        if (l.hidden) return;                       /* hidden: true keeps a link in content.js without showing it */
        links.appendChild(l.pending ? el('span', { class: 'pending' }, l.pending)
                                    : el('a', { href: l.href }, l.label));
      });
      /* text = Scope, bullets = Testing, impact = Impact (labels only when impact is set) */
      var lab = p.impact ? function (t) { return el('span', { class: 'plabel' }, t); } : function () { return null; };
      var card = el('div', { class: 'pcard' },
        el('span', { class: 'tag' }, p.tag),
        el('h3', null, p.title),
        lab('Scope'), el('p', null, p.text),
        p.bullets.length ? lab('Testing') : null,
        p.bullets.length ? el('ul', null, p.bullets.map(function (b) { return el('li', null, b); })) : null,
        p.impact ? lab('Impact') : null, p.impact ? el('p', { class: 'impact' }, p.impact) : null,
        stackChips(p.stack),
        links);
      return el('article', { class: 'project rv' }, code(p.code, 'visual'), p.workflow ? workflowStack(p, card, links) : card);
    })
  ]));

  /* certifications: a wall of badges (official badge picture, or the issuer's logo on a glass medallion) */
  var C = S.certifications;
  if (C && C.items.length) {
    var wall = el('ul', { class: 'badges stagger' });
    C.items.forEach(function (c) {
      var face = c.image
        ? el('img', { class: 'bface pic' + (c.shaped ? ' shaped' : ''), src: c.image, alt: '', width: '480', height: '480', loading: 'lazy' })
        : el('span', { class: 'bface logo', style: c.color ? '--brand:' + c.color : '' },
            el('img', { src: c.logo, alt: '', width: '64', height: '64', loading: 'lazy' }));
      var body = [el('span', { class: 'medal' }, face),
                  el('strong', { class: 'bt' }, c.title),
                  el('span', { class: 'bi' }, c.issuer)];
      if (c.issued && C.showIssued) body.push(el('span', { class: 'bi when' }, 'Issued ' + c.issued));
      if (c.href) body.push(el('span', { class: 'bv' }, 'Verify badge ↗'));
      var card = c.href
        ? el('a', { class: 'badge', href: c.href, target: '_blank', rel: 'noopener', 'aria-label': c.title + ', ' + c.issuer + ' (opens verification page)' }, body)
        : el('div', { class: 'badge' }, body);
      wall.appendChild(el('li', null, card));
    });
    main.appendChild(section('certifications', 'alt', [heading(C.title, C.sub), wall]));
  }

  /* skills: one panel, a row per group (label left, logo chips right) */
  var sk = el('div', { class: 'skillbox rv' });
  S.skills.groups.forEach(function (g) {
    var chips = el('ul', { class: 'chips' });
    g.items.forEach(function (i) {
      var name = typeof i === 'string' ? i : i.name;
      chips.appendChild(el('li', null,
        i.logo ? el('img', { src: 'assets/logos/skills/' + i.logo + '.svg', alt: '', width: '14', height: '14', loading: 'lazy' }) : null,
        name));
    });
    sk.appendChild(el('div', { class: 'srow' }, el('h3', null, g.title), chips));
  });
  main.appendChild(section('skills', '', [heading(S.skills.title, S.skills.sub), sk]));

  /* testimonials: one row scrolling right to left. It keeps moving while the mouse is over it (a tap pauses it on phones),
     and can be moved by hand: trackpad swipe, Shift + mouse wheel, dragging with the mouse, or touch. While the visitor
     moves it, the auto-scroll lets go, then carries on from where they left it about a second later.
     The cards are drawn twice so the loop is seamless; the copy is hidden from screen readers and the keyboard. */
  var T = S.testimonials.items;
  var track = el('div', { class: 'mq-track' });
  function quoteCard(t, copy) {
    var q = el('blockquote', copy ? { class: 'mq-copy', 'aria-hidden': 'true' } : null,
      el('p', null, '\u201C' + (t.summary || t.quote) + '\u201D'),   /* the approved summary; the original quote stays in content.js */
      el('footer', null, el('strong', null, t.name), el('span', { class: 'role' }, t.jobTitle)));
    if (copy) q.inert = true;
    return q;
  }
  T.forEach(function (t) { track.appendChild(quoteCard(t)); });
  T.forEach(function (t) { track.appendChild(quoteCard(t, true)); });
  var mq = el('div', { class: 'marquee rv', role: 'region', 'aria-label': 'Recommendations' }, track);
  main.appendChild(section('testimonials', 'alt', [heading(S.testimonials.title, S.testimonials.sub, 't-h'), mq], { 'aria-labelledby': 't-h' }));
  (function () {
    var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;   /* no auto-scroll, no copies: a plain scroller */
    var kbFocus = false, tapPaused = false, dragging = false, touching = false, onScreen = true;
    var handUntil = 0;                                                    /* auto-scroll waits until this time after a manual move */
    var RESUME_MS = 1000;
    function byHand() { handUntil = performance.now() + RESUME_MS; }
    var pos = 0, last = 0, setByUs = -1;
    function half() { return track.scrollWidth / 2; }                     /* width of one full set of cards (incl. gap) */
    function speed() { return half() / (T.length * 7); }                  /* about 7 seconds per card, in px per second */
    function wrap() {                                                     /* keep the position inside the first set */
      if (still) return;
      var h = half();
      if (mq.scrollLeft >= h) mq.scrollLeft -= h;
      else if (mq.scrollLeft <= 0 && h) mq.scrollLeft += h;
    }
    mq.addEventListener('scroll', function () {
      if (Math.abs(mq.scrollLeft - setByUs) > 1) { wrap(); pos = mq.scrollLeft; byHand(); }   /* moved by the visitor: follow them */
    }, { passive: true });
    function tick(t) {
      var dt = last ? Math.min(t - last, 64) / 1000 : 0;
      last = t;
      if (!kbFocus && !tapPaused && !dragging && !touching && t > handUntil && onScreen && !document.hidden) {
        pos += speed() * dt;
        var h = half();
        if (pos >= h) pos -= h;
        mq.scrollLeft = pos;
        setByUs = mq.scrollLeft;
      }
      requestAnimationFrame(tick);
    }
    if (!still) requestAnimationFrame(tick);
    /* keyboard users who tab to the row get it held still so they can read and arrow through it */
    mq.addEventListener('focusin', function () { kbFocus = mq.matches(':focus-visible'); });
    mq.addEventListener('focusout', function () { kbFocus = false; });
    /* touch: let the finger (and the glide after it) move the row without the auto-scroll pulling against it */
    mq.addEventListener('touchstart', function () { touching = true; }, { passive: true });
    function endTouch() { touching = false; byHand(); }
    mq.addEventListener('touchend', endTouch, { passive: true });
    mq.addEventListener('touchcancel', endTouch, { passive: true });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { onScreen = en[0].isIntersecting; }).observe(mq);
    }
    /* drag with the mouse (touch already swipes natively) */
    var startX = 0, startLeft = 0, moved = false;
    mq.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      dragging = true; moved = false; startX = e.clientX; startLeft = mq.scrollLeft;
      mq.setPointerCapture(e.pointerId);
    });
    mq.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 3) { moved = true; mq.classList.add('dragging'); }
      if (moved) { mq.scrollLeft = startLeft - dx; wrap(); startLeft = mq.scrollLeft + dx; pos = mq.scrollLeft; }
    });
    function endDrag() { if (dragging && moved) byHand(); dragging = false; mq.classList.remove('dragging'); }
    mq.addEventListener('pointerup', endDrag);
    mq.addEventListener('pointercancel', endDrag);
    mq.addEventListener('click', function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    /* phones: a tap pauses or resumes */
    if (window.matchMedia('(hover: none)').matches) {
      mq.addEventListener('click', function () { tapPaused = !tapPaused; });
    }
    /* Shift + mouse wheel scrolls sideways in every browser */
    mq.addEventListener('wheel', function (e) {
      if (e.shiftKey && !e.deltaX && e.deltaY) { e.preventDefault(); byHand(); mq.scrollLeft += e.deltaY; }
    }, { passive: false });
  })();

  /* contact rows: icon + label on the left, value on the right (email also has a Copy button) */
  function contactRow(ic, label, href, text, copy) {
    var link = el('a', { class: 'crow-link', href: href }, el('span', { class: 'crow-label' }, icon(ic), label),
                  el('span', { class: 'crow-value' }, text));
    if (/^https?:/.test(href)) { link.target = '_blank'; link.rel = 'noopener'; }   /* web links (LinkedIn) open in a new tab */
    var row = el('div', { class: 'crow' }, link);
    if (copy) {
      var b = el('button', { type: 'button', class: 'crow-copy', 'aria-label': 'Copy email address' }, icon('copy'), el('span', { class: 'tip', 'aria-hidden': 'true' }, 'Copy'));
      b.addEventListener('click', function () {
        function done(ok) {
          b.lastChild.textContent = ok ? 'Copied' : 'Copy failed';
          b.classList.add('show-tip');
          setTimeout(function () { b.lastChild.textContent = 'Copy'; b.classList.remove('show-tip'); }, 1800);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
        else done(false);
      });
      row.appendChild(b);
    }
    return row;
  }

  /* resume row: the row opens the PDF in a new tab, the side button downloads it */
  function resumeRow() {
    var view = el('a', { class: 'crow-link', href: P.resume, target: '_blank', rel: 'noopener', 'aria-label': 'View resume (PDF, opens in a new tab)' },
      el('span', { class: 'crow-label' }, icon('doc'), 'Resume'), el('span', { class: 'crow-value' }, 'View PDF \u2197'));
    var dl = el('a', { class: 'crow-copy', href: P.resume, download: resumeName, 'aria-label': 'Download resume (PDF)' },
      icon('download'), el('span', { class: 'tip', 'aria-hidden': 'true' }, 'Download'));
    return el('div', { class: 'crow' }, view, dl);
  }

  /* final call to action */
  main.appendChild(section('contact', 'final', [
    heading(S.contact.title, S.contact.sub),
    el('div', { class: 'contact rv' }, contactRow('mail', 'Email', 'mailto:' + P.email, P.email, true),
      contactRow('linkedin', 'LinkedIn', P.linkedin, P.linkedin.replace(/^https?:\/\/(www\.)?/, '')),
      resumeRow())
  ]));

  /* in-page links (menu, hero buttons, skip link) scroll to their section without adding #section to the address bar.
     Shared links such as /#projects still land on the section; modified clicks (new tab etc.) behave as normal. */
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute('href').slice(1);
    var target = id && document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');   /* keyboard and screen-reader focus follows */
    target.focus({ preventScroll: true });
  });

  /* footer: copyright on the left, icon links on the right (label shows on hover) */
  function footLink(ic, label, href, ext) {
    var a = el('a', { class: 'ficon', href: href, 'aria-label': label }, icon(ic), el('span', { class: 'tip', 'aria-hidden': 'true' }, label));
    if (ext) { a.target = '_blank'; a.rel = 'noopener'; }
    return a;
  }
  document.getElementById('footer').appendChild(el('div', { class: 'wrap' },
    el('div', { class: 'frow' },
      el('p', { class: 'fcopy' }, '\u00A9 ' + new Date().getFullYear() + ' ' + P.name + '. All rights reserved.'),
      el('div', { class: 'ficons' },
        footLink('mail', 'Email', 'mailto:' + P.email),
        footLink('linkedin', 'LinkedIn', P.linkedin, true)))));

  /* back-to-top button, bottom right, shown once the page is scrolled */
  var toTop = el('button', { class: 'totop', type: 'button', 'aria-label': 'Back to top', title: 'Back to top' });
  toTop.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="M5 12l7-7 7 7"/></svg>';
  toTop.addEventListener('click', function () { window.scrollTo({ top: 0 }); toTop.blur(); });
  document.body.appendChild(toTop);
  var progress = el('div', { class: 'progress', 'aria-hidden': 'true' });
  document.body.appendChild(progress);

  /* scroll spy: highlight the nav item for the section currently in view */
  var links = [].slice.call(nav.querySelectorAll('ul a'));
  var spy = links.map(function (a) { return { a: a, s: document.getElementById(a.getAttribute('href').slice(1)) }; })
                 .filter(function (x) { return x.s; });
  var spyQueued = false;
  function updateSpy() {
    spyQueued = false;
    var line = window.innerHeight * 0.35, cur = spy[0];
    spy.forEach(function (x) { if (x.s.getBoundingClientRect().top <= line) cur = x; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = spy[spy.length - 1];
    toTop.classList.toggle('show', window.scrollY > 500);
    var maxY = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = 'scaleX(' + (maxY > 0 ? Math.min(1, window.scrollY / maxY) : 0) + ')';
    spy.forEach(function (x) {
      var on = x === cur;
      x.a.classList.toggle('active', on);
      if (on) x.a.setAttribute('aria-current', 'true'); else x.a.removeAttribute('aria-current');
    });
  }
  /* the section name shows only while the page is scrolling; at rest the rail is icons only */
  var hideTimer;
  function queueSpy() {
    nav.classList.add('scrolling');
    clearTimeout(hideTimer);
    hideTimer = setTimeout(function () { nav.classList.remove('scrolling'); }, 1100);
    if (!spyQueued) { spyQueued = true; requestAnimationFrame(updateSpy); }
  }
  window.addEventListener('scroll', queueSpy, { passive: true });
  window.addEventListener('resize', updateSpy);
  updateSpy();

  /* motion: skipped entirely for visitors who asked for reduced motion */
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  /* stats count-up: each figure climbs from its own low starting point, at its own pace, a beat apart */
  if (!calm) {
    var figs = [], used = {};
    document.querySelectorAll('.stats .num').forEach(function (n, i) {
      var m = /^(\d+)(.*)$/.exec(n.getAttribute('data-to'));
      if (m && +m[1] >= 5) figs.push({ n: n, i: i, to: +m[1], rest: m[2] });   /* smaller figures just show */
    });
    /* starting points: smallest figure picks first, so every figure gets its own number */
    figs.slice().sort(function (a, b) { return a.to - b.to; }).forEach(function (f) {
      /* start low but leave at least 3 numbers to show before the final one (never 0 or 1) */
      var top = f.to - 3, from = Math.max(2, Math.min(top, Math.round(f.to * (0.25 + Math.random() * 0.3))));
      while (used[from] && from < top) from++;
      while (used[from] && from > 2) from--;
      used[from] = true;
      f.from = from;
    });
    function run() {
      figs.forEach(function (f) {
        /* a beat apart, each at its own pace; the last one lands about 0.85 s after the strip starts to appear */
        var wait = 150 + f.i * 50 + Math.random() * 30, dur = 480 + Math.random() * 60, steps = f.to - f.from;
        for (var k = 1; k <= steps; k++) {                         /* every number is shown; the last steps linger a little */
          (function (v, at) { setTimeout(function () { f.n.textContent = v + f.rest; }, at); })(f.from + k, wait + dur * Math.pow(k / steps, 1.15));
        }
      });
    }
    figs.forEach(function (f) { f.n.textContent = f.from + f.rest; });
    /* count only once the strip is fading in, so the first numbers are actually seen */
    var strip = document.querySelector('.stats'), started = false;
    function go() { if (!started) { started = true; run(); } }
    if (strip && figs.length) {
      strip.addEventListener('animationstart', function (e) { if (e.target === strip) go(); });
      setTimeout(go, 1000);                                        /* fallback if the fade-in never runs */
    }
  }

  var TILT = '.xgrid > li, .steps li, .skill, blockquote, .tl li, .badges > li, .project > .pcard, .project > .pstack';

  /* scroll reveal: grid children appear one after another */
  document.querySelectorAll('.stagger').forEach(function (c) {
    [].forEach.call(c.children, function (k, i) { k.classList.add('rv'); k.style.setProperty('--d', (i * 90) + 'ms'); });
  });
  var els = document.querySelectorAll('.rv');
  function settle(n) {                                   /* after the reveal: drop the delay, allow tilt */
    var d = parseInt(n.style.getPropertyValue('--d'), 10) || 0;
    setTimeout(function () {
      n.style.removeProperty('--d');
      if (fine && !calm && n.matches(TILT)) n.classList.add('tilt');
    }, d + 800);
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); settle(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    els.forEach(function (n) { io.observe(n); });
  } else {
    els.forEach(function (n) { n.classList.add('in'); });
  }
  if (fine && !calm) {
    document.querySelectorAll('.project > .pcard, .project > .pstack').forEach(function (n) { n.classList.add('tilt'); });

    /* cards: a light follows the pointer and the card tilts a few degrees toward it */
    var cur = null, pending = null, queued = false;
    function clear(n) { ['--mx', '--my', '--rx', '--ry', '--lift'].forEach(function (p) { n.style.removeProperty(p); }); }
    document.addEventListener('pointermove', function (e) {
      pending = e;
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () {
        queued = false;
        var t = pending.target.closest && pending.target.closest('.tilt');
        if (cur && cur !== t) { clear(cur); cur = null; }
        if (!t) return;
        var r = t.getBoundingClientRect(), x = pending.clientX - r.left, y = pending.clientY - r.top;
        t.style.setProperty('--mx', x + 'px'); t.style.setProperty('--my', y + 'px');
        t.style.setProperty('--ry', ((x / r.width - .5) * 5).toFixed(2) + 'deg');
        t.style.setProperty('--rx', ((.5 - y / r.height) * 5).toFixed(2) + 'deg');
        t.style.setProperty('--lift', '-4px');
        cur = t;
      });
    }, { passive: true });
    document.addEventListener('pointerleave', function () { if (cur) { clear(cur); cur = null; } });
  }

  /* hero depth: code panel and orbs drift with the pointer and the scroll, eased each frame */
  var hv = document.querySelector('.hero-visual');
  if (hv && !calm) {
    var tx = 0, ty = 0, sx = 0, sy = 0, tsy = 0, running = false;
    function heroScroll() { tsy = Math.max(0, Math.min(1, window.scrollY / (window.innerHeight * 0.9))); }
    function step() {
      sx += (tx - sx) * .08; sy += (ty - sy) * .08; scy += (tsy - scy) * .12;
      hv.style.setProperty('--dx', sx.toFixed(3)); hv.style.setProperty('--dy', sy.toFixed(3));
      hv.style.setProperty('--sy', scy.toFixed(3));
      if (Math.abs(tx - sx) + Math.abs(ty - sy) + Math.abs(tsy - scy) > .002) requestAnimationFrame(step); else running = false;
    }
    var scy = 0;
    function kick() { if (!running) { running = true; requestAnimationFrame(step); } }
    window.addEventListener('scroll', function () { heroScroll(); kick(); }, { passive: true });
    if (fine) window.addEventListener('pointermove', function (e) {
      if (window.scrollY > window.innerHeight) return;
      tx = (e.clientX / window.innerWidth - .5) * 2; ty = (e.clientY / window.innerHeight - .5) * 2; kick();
    }, { passive: true });
  }
})();
