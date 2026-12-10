// SPS Engineering Solutions: progressive enhancement only. Every page works without JS.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ── Legacy anchors from the old single Services page → new service pages ──
  if (location.pathname === '/services/' && location.hash) {
    const map = {
      '#relay': 'protection-relay-testing', '#sales-relay': 'protection-relay-testing', '#retrofit': 'protection-relay-testing',
      '#relay-test-kits': 'protection-relay-testing', '#test-kits': 'protection-relay-testing',
      '#sas': 'substation-automation-scada', '#sas-software': 'substation-automation-scada',
      '#substation': 'substation-generator-equipment-testing', '#substation-activity': 'substation-generator-equipment-testing',
      '#breaker-service': 'circuit-breaker-testing', '#studies': 'power-system-studies',
      '#calibration-meters': 'electrical-measurement-diagnostics', '#thermography': 'electrical-measurement-diagnostics',
      '#training': 'customer-training', '#annual-contract': '', '#rental': '',
    };
    const to = map[location.hash];
    if (to) location.replace(`/services/${to}/`);
  }

  // ── Mega menu (desktop) ──
  const megaBtn = $('[data-mega-toggle]');
  const mega = $('[data-mega]');
  const megaItem = $('[data-mega-item]');
  if (megaBtn && mega) {
    let closeTimer;
    const set = (open) => {
      megaBtn.setAttribute('aria-expanded', String(open));
      mega.classList.toggle('is-open', open);
    };
    let hoverOpenedAt = 0;
    // A click right after hover opened the menu should not immediately close it.
    megaBtn.addEventListener('click', () => {
      const open = megaBtn.getAttribute('aria-expanded') === 'true';
      if (open && performance.now() - hoverOpenedAt < 600) return;
      set(!open);
    });
    const fine = matchMedia('(hover: hover) and (pointer: fine)');
    const enter = () => {
      if (!fine.matches) return;
      clearTimeout(closeTimer);
      if (megaBtn.getAttribute('aria-expanded') !== 'true') hoverOpenedAt = performance.now();
      set(true);
    };
    const leave = () => { if (fine.matches) closeTimer = setTimeout(() => set(false), 180); };
    [megaItem, mega].forEach((el) => { el.addEventListener('mouseenter', enter); el.addEventListener('mouseleave', leave); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mega.classList.contains('is-open')) { set(false); megaBtn.focus(); }
    });
    document.addEventListener('click', (e) => {
      if (!mega.contains(e.target) && !megaItem.contains(e.target)) set(false);
    });
    mega.addEventListener('focusout', (e) => {
      if (!mega.contains(e.relatedTarget) && !megaItem.contains(e.relatedTarget)) set(false);
    });
  }

  // ── Mobile sheet ──
  const navBtn = $('[data-nav-toggle]');
  const sheet = $('[data-msheet]');
  if (navBtn && sheet) {
    const focusables = () => $$('a, button, summary', sheet).concat(navBtn);
    const set = (open) => {
      navBtn.setAttribute('aria-expanded', String(open));
      sheet.classList.toggle('is-open', open);
      document.documentElement.style.overflow = open ? 'hidden' : '';
      if (open) $('summary, a', sheet)?.focus();
    };
    navBtn.addEventListener('click', () => set(navBtn.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', (e) => {
      if (!sheet.classList.contains('is-open')) return;
      if (e.key === 'Escape') { set(false); navBtn.focus(); }
      if (e.key === 'Tab') {
        const f = focusables().filter((el) => el.offsetParent !== null);
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    sheet.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
    matchMedia('(min-width: 1024px)').addEventListener('change', (m) => { if (m.matches) set(false); });
  }

  // ── Reveal on scroll ──
  const reveals = $$('.reveal');
  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    reveals.forEach((el) => io.observe(el));
  } else reveals.forEach((el) => el.classList.add('is-in'));

  // ── Service page table of contents: active section ──
  const tocLinks = $$('.svc-toc a');
  if (tocLinks.length && 'IntersectionObserver' in window) {
    const byId = new Map(tocLinks.map((a) => [a.hash.slice(1), a]));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        const id = en.target.getAttribute('aria-labelledby');
        if (en.isIntersecting && byId.has(id)) { tocLinks.forEach((a) => a.classList.remove('is-active')); byId.get(id).classList.add('is-active'); }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    $$('.svc-block[aria-labelledby]').forEach((s) => io.observe(s));
  }

  // ── Enquiry form ──
  const form = $('[data-enquiry]');
  if (form) {
    const params = new URLSearchParams(location.search);
    const svc = params.get('service');
    const select = $('#f-service', form);
    if (svc && select && [...select.options].some((o) => o.value === svc)) select.value = svc;
    $('[name="t"]', form).value = String(Date.now());

    const status = $('[data-form-status]', form);
    const btn = $('button[type="submit"]', form);
    const rules = {
      name: (v) => (v.trim().length >= 2 ? '' : 'Please enter your name.'),
      email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Please enter a valid email address, for example name@company.com.'),
      phone: (v) => (!v.trim() || /^[0-9+()\-\s]{7,20}$/.test(v.trim()) ? '' : 'Please enter a valid phone number, or leave it blank.'),
      message: (v) => (v.trim().length >= 10 ? '' : 'Please describe your requirement (at least 10 characters).'),
    };
    const showError = (field, msg) => {
      const el = form.elements[field];
      const err = $(`#f-${field}-err`, form);
      el.setAttribute('aria-invalid', msg ? 'true' : 'false');
      err.textContent = msg;
      err.hidden = !msg;
    };
    // Errors appear on blur and clear while typing. Clearing on input (not blur) keeps the
    // layout still when the user moves from a corrected field to the Send button.
    Object.keys(rules).forEach((f) => {
      const el = form.elements[f];
      el.addEventListener('blur', () => { if (el.value && el.getAttribute('aria-invalid') !== 'true') { const m = rules[f](el.value); if (m) showError(f, m); } });
      el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true' && !rules[f](el.value)) showError(f, ''); });
    });

    const say = (html, isError) => {
      status.hidden = false;
      status.classList.toggle('is-error', !!isError);
      status.innerHTML = html;
      status.focus();
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      let firstBad = null;
      Object.keys(rules).forEach((f) => {
        const msg = rules[f](form.elements[f].value);
        showError(f, msg);
        if (msg && !firstBad) firstBad = form.elements[f];
      });
      if (firstBad) { firstBad.focus(); return; }
      btn.disabled = true;
      const label = btn.innerHTML;
      btn.textContent = 'Sending…';
      try {
        const res = await fetch(form.action, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(Object.fromEntries(new FormData(form))),
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok && data.ok) {
          form.reset();
          $('[name="t"]', form).value = String(Date.now());
          say('<strong>Thank you — your enquiry has been sent.</strong> We will reply by email or phone. For anything urgent, call <a href="tel:+919581283853">+91 95812 83853</a>.');
        } else if (data.errors) {
          Object.entries(data.errors).forEach(([f, m]) => showError(f, m));
          say('Please correct the highlighted fields and try again.', true);
        } else {
          throw new Error(data.error || 'send failed');
        }
      } catch {
        say('Sorry — your enquiry could not be sent just now. Please email <a href="mailto:spsserviceshyd@gmail.com">spsserviceshyd@gmail.com</a> or call <a href="tel:+919581283853">+91 95812 83853</a>.', true);
      } finally {
        btn.disabled = false;
        btn.innerHTML = label;
      }
    });
  }
})();
