/* JB Singhai Nig. Limited — site script */
(() => {
  /* ---------------------------------------------------------------
     FORMS: paste a form endpoint here to receive enquiries by email
     (e.g. a Formspree form URL like https://formspree.io/f/xxxxxxx).
     Leave empty and the forms tell visitors to contact the office.
     --------------------------------------------------------------- */
  const FORM_ENDPOINT = '';
  const NEWSLETTER_ENDPOINT = '';
  const OFFICE = 'Block No 2 Gabe Street, Wuse Zone 2, Abuja';

  const $ = (s) => document.querySelector(s);
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const PHOTO = (name) => `assets/img/photos/${name}.jpg`;
  const PEXELS = { 'focus-group': 33688258, 'consultants-collaborating': 30690402, 'document-review': 37568245, 'training-session': 31820975, 'community-gathering': 30616604 };
  const fallback = (name) => `https://images.pexels.com/photos/${PEXELS[name]}/pexels-photo-${PEXELS[name]}.jpeg?auto=compress&cs=tinysrgb&w=900`;

  const SERVICES = [
    { img: 'focus-group', t: 'Monitoring & Evaluation', d: 'Frameworks and evaluations that show whether your programme is working, and why.', l: ['Baseline studies', 'Routine monitoring', 'Midterm and final evaluations', 'Data analysis and evaluation reporting', 'M&E frameworks and plans'] },
    { img: 'consultants-collaborating', t: 'Organisational Development', d: 'Assess needs, design interventions and coach your people to perform better.', l: ['Organisational capacity assessments', 'Leadership and management training', 'Team building and development', 'Change management and transition support', 'Strategic planning facilitation'] },
    { img: 'document-review', t: 'Project Management', d: 'End-to-end support from proposal to final report, so delivery stays on time.', l: ['Project design and proposal development', 'Budgeting and financial planning', 'Work plan development', 'Activity coordination and implementation', 'Monitoring, evaluation and reporting', 'Stakeholder liaison'] },
    { img: 'training-session', t: 'Capacity Building', d: 'Tailored training and workshops that raise your team’s skills and productivity.', l: ['Training needs assessments', 'Customised skills training and workshops', 'Coaching and mentorship programmes', 'Tools, manuals and systems', 'Capacity building of partners'] },
    { img: 'community-gathering', t: 'Research & Learning', d: 'Qualitative and quantitative research that informs programmes and policy.', l: ['Qualitative and quantitative research', 'Assessments, surveys and studies', 'Data analysis and report writing', 'Lessons learned', 'Learning agendas and plans'] }
  ];
  const WHY = [
    ['team', 'Expertise and experience', 'Decades of combined experience across sectors, applied to your needs.'],
    ['tools', 'Customised solutions', 'We design around your goals and challenges, not a template.'],
    ['target', 'Measurable results', 'Actionable recommendations that drive improvement you can see.'],
    ['map', 'Local knowledge', 'Roots in Nigeria, with the networks to give context-specific guidance.'],
    ['cap', 'Lasting capacity', 'We transfer skills so progress continues after our engagement ends.'],
    ['shield', 'Trust and reliability', 'Professional, confidential and committed to what we promise.'],
    ['heart', 'Passion and dedication', 'Energy and care in every client engagement.']
  ];
  const icon = (n) => `<svg class="i" aria-hidden="true"><use href="#${n}"/></svg>`;

  const svc = $('#svc');
  if (svc) {
    svc.innerHTML = SERVICES.map((s) => `<article><img src="${PHOTO(s.img)}" data-fallback="${fallback(s.img)}" alt="" loading="lazy" decoding="async" width="700" height="525"><div class="body"><h3>${s.t}</h3><p>${s.d}</p><details><summary>What's included</summary><ul>${s.l.map((x) => `<li>${x}</li>`).join('')}</ul></details></div></article>`).join('');
  }
  const why = $('#whyList');
  if (why) why.innerHTML = WHY.map((w) => `<div>${icon(w[0])}<div><b>${w[1]}</b><p>${w[2]}</p></div></div>`).join('');

  const opts = SERVICES.map((s) => `<option>${s.t}</option>`).join('');
  ['#fService', '#cService'].forEach((id) => { const el = $(id); if (el) el.insertAdjacentHTML('beforeend', opts); });
  const fSvc = $('#fSvc');
  if (fSvc) fSvc.innerHTML = SERVICES.map((s) => `<li><a href="index.html#services">${s.t}</a></li>`).join('');
  const yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();

  /* Photos: if a local file is missing, load the original from Pexels */
  document.querySelectorAll('img[data-fallback]').forEach((img) => {
    const swap = () => { if (img.dataset.fallback && img.src !== img.dataset.fallback) { img.src = img.dataset.fallback; img.removeAttribute('data-fallback'); } };
    img.addEventListener('error', swap, { once: true });
    if (img.complete && img.naturalWidth === 0) swap();
  });

  /* Mobile menu */
  const btn = $('#menuBtn'), links = $('#links');
  if (btn && links) {
    btn.addEventListener('click', () => { const o = links.classList.toggle('open'); btn.setAttribute('aria-expanded', o); });
    links.addEventListener('click', (e) => { if (e.target.closest('a')) { links.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); } });
  }

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finder = $('#finder');
  if (finder) finder.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = (id) => $(id).value;
    if (v('#fService')) $('#cService').value = v('#fService');
    const parts = [v('#fGoal') && `Main goal: ${v('#fGoal')}`, v('#fSector') && `Sector: ${v('#fSector')}`, v('#fSize') && `Size: ${v('#fSize')}`].filter(Boolean);
    if (parts.length) $('#cMsg').value = parts.join('\n') + '\n\n';
    $('#contact').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    setTimeout(() => $('#cName').focus({ preventScroll: true }), 500);
  });
  document.querySelectorAll('[data-goal]').forEach((a) => a.addEventListener('click', () => { const m = $('#cMsg'); if (m) m.value = a.dataset.goal + '\n\n'; }));

  const validEmail = (v) => /^\S+@\S+\.\S+$/.test(v);
  const post = (url, data) => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) })
    .then((r) => { if (!r.ok) throw new Error(r.status); });

  const cf = $('#cf');
  if (cf) cf.addEventListener('submit', (e) => {
    e.preventDefault();
    const err = $('#cErr'), name = $('#cName').value.trim(), em = $('#cEmail').value.trim();
    const fail = (msg, el) => { err.textContent = msg; err.hidden = false; if (el) el.focus(); };
    if (!name) return fail('Enter your full name so we know who to reply to.', $('#cName'));
    if (!validEmail(em)) return fail('Enter a valid email address, for example name@organisation.org.', $('#cEmail'));
    err.hidden = true;
    const done = (html, ok) => { const p = document.createElement('p'); p.className = ok ? 'ok' : 'note'; p.setAttribute('role', 'status'); p.innerHTML = html; cf.replaceChildren(p); };
    if (!FORM_ENDPOINT) {
      return done(`Thank you, ${esc(name)}. Online enquiries are not switched on yet — please visit us at ${OFFICE}, or try again soon.`, false);
    }
    const b = cf.querySelector('button[type=submit]'); b.disabled = true; b.textContent = 'Sending…';
    post(FORM_ENDPOINT, { name, organisation: $('#cOrg').value, email: em, phone: $('#cPhone').value, service: $('#cService').value, message: $('#cMsg').value })
      .then(() => done(`Enquiry sent. Thank you, ${esc(name)} — a consultant will reply to ${esc(em)} within two working days.`, true))
      .catch(() => { b.disabled = false; b.textContent = 'Send enquiry'; fail('Your enquiry could not be sent. Check your connection and try again, or visit our office.'); });
  });

  const nl = $('#nl');
  if (nl) nl.addEventListener('submit', (e) => {
    e.preventDefault();
    const m = $('#nlMsg'), v = $('#nlEmail').value.trim();
    if (!validEmail(v)) { m.textContent = 'Enter a valid email address to subscribe.'; return; }
    if (!NEWSLETTER_ENDPOINT) { m.textContent = 'Newsletter sign-up opens soon. Thank you for your interest.'; return; }
    post(NEWSLETTER_ENDPOINT, { email: v }).then(() => { m.textContent = 'Subscribed. Watch your inbox for our next update.'; nl.reset(); })
      .catch(() => { m.textContent = 'Subscription failed. Please try again.'; });
  });
})();
