/* JB Singhai Nig. Limited — site script */
(() => {
  /* ---------------------------------------------------------------
     FORMS: by default the contact form opens the visitor's email app,
     addressed to the company email. To receive enquiries without that step,
     paste a form endpoint here
     (e.g. a Formspree form URL like https://formspree.io/f/xxxxxxx).
     --------------------------------------------------------------- */
  const FORM_ENDPOINT = '';
  const NEWSLETTER_ENDPOINT = '';
  const OFFICE = 'Block No 2 Gabe Street, Wuse Zone 2, Abuja';
  const PHONES = '0803 495 4499 or 0808 494 0008';
  const EMAIL = 'jbsinghailtd@gmail.com';

  const $ = (s) => document.querySelector(s);
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const PHOTO = (name) => `assets/img/photos/${name}.jpg`;

  const SERVICES = [
    { img: 'focus-group', t: 'Independent Monitoring & Evaluation', d: 'Independent evaluations of the effectiveness of health, social and development programmes.', l: ['Baseline, midterm and end-line evaluations', 'Outcome and process evaluations', 'Needs assessments and user-satisfaction studies', 'Knowledge, attitudes and practice (KAP) surveys', 'M&E frameworks, indicators and logframes'] },
    { img: 'community-gathering', t: 'Survey Research', d: 'Surveys run to global best practice, from sample design to full disclosure of methods.', l: ['Sample design and exact accounting for every case', 'Immunisation coverage surveys', 'Questionnaire design for HIV/AIDS, TB, malaria and agricultural censuses', 'Quality control throughout data collection', 'Report writing against agreed indicators'] },
    { img: 'community-meeting', t: 'Epidemiology & Disease Surveillance', d: 'Population and hospital-based studies, including HIV/AIDS and STI surveillance.', l: ['Case-control and nested case-control studies', 'Population prevalence studies', 'Locating target populations and sample selection', 'Data collection protocols and informed consent', 'Biological specimen collection, handling and storage'] },
    { img: 'document-review', t: 'Data Management & Analysis', d: 'Databases, clean analysis files and clear reports that decision-makers can act on.', l: ['Data management systems for large studies', 'Analysis with SPSS, SAS, Epi Info, CSPro and NVivo', 'Survey weighting and standard-error estimation', 'Health management information systems (HMIS)', 'Health mapping with GIS'] },
    { img: 'training-session', t: 'Programme Development & Support', d: 'Programme design and implementation support for government, NGOs and private organisations.', l: ['Agricultural programmes for youth empowerment and poverty reduction', 'Employment generation and strategic budget design', 'Programme tracking, monitoring and costing', 'Women’s empowerment, girl-child education and gender mainstreaming', 'Bid-winning proposals for national and international funders'] },
    { img: 'national-assembly-abuja', t: 'Governance & Public Service Studies', d: 'Evidence on how well public institutions serve citizens, and where they fall short.', l: ['Integrity assessment surveys', 'National service delivery surveys', 'Public procurement integrity surveys', 'Citizen report card surveys', 'Housing affordability and infrastructure delivery studies'] }
  ];
  const MORE = ['Training in management, M&E, behaviour change communication, data management and statistics', 'Qualitative research and focus group moderation', 'Biometric identification and security systems', 'Conference, event management and secretariat support, including AU and ECOWAS conferences', 'e-Monitoring and evaluation'];
  const WHY = [
    ['team', 'Personal attention', 'Company principals are personally involved in every research project.'],
    ['tools', 'Up-to-date methods', 'We commit to state-of-the-art research methodology.'],
    ['target', 'Quality control', 'Checks apply throughout data collection and data handling.'],
    ['shield', 'Data security and ethics', 'Strict data security, ethics and confidentiality for every respondent.'],
    ['heart', 'Respect for participants', 'We protect the rights and welfare of everyone who takes part in our research.'],
    ['chk', 'Timely delivery', 'We execute projects on schedule.']
  ];
  const XP = [
    ['2010', 'National Immunisation Coverage Survey', 'National Immunisation Programme'],
    ['2007', 'Impact of oil spillage on the health of rural dwellers in the Niger Delta', 'Federal Ministry of Energy'],
    ['2007', 'Baseline survey on malaria in Nigeria', 'World Bank Malaria Booster Project'],
    ['2007', 'Monitoring and evaluation guideline and training programme', 'National Immunisation Programme'],
    ['2007', 'Harmonisation of the EU PRIME M&E logframe', 'European Union'],
    ['2007', 'Capacity building on logframes and performance monitoring', 'Programme partners'],
    ['2006', 'Mapping of agriculture in Abia State, South East Nigeria', 'Abia State'],
    ['2006', 'National Immunisation Coverage Survey', 'National Immunisation Programme'],
    ['2006', 'M&E instruments for the Prevention of Mother-to-Child Transmission (PMTCT) of HIV programme', 'PMTCT programme, Nigeria'],
    ['2006', 'M&E framework and indicators for the health sector response to HIV/AIDS', 'Health sector, Nigeria'],
    ['2005', 'National HIV/AIDS and Reproductive Health Survey', 'Federal Ministry of Health'],
    ['2005', 'Research protocol design, fieldwork, statistical analysis and reporting', 'National survey'],
    ['2003', 'Country report on the UNGASS Declaration of Commitment indicators', 'UNAIDS Nigeria'],
    ['—', 'Assessment of investment portfolio and health systems', 'Global Fund, Geneva'],
    ['—', 'Monitoring and evaluation of the Rural Telephone Project', 'International Finance Corporation'],
    ['—', 'National Immunisation Coverage Survey', 'National Primary Health Care Development Agency'],
    ['1995', 'Study of rural finance in Nigeria', 'World Bank and Central Bank of Nigeria'],
    ['1994', 'Non-bank financial institutions in Nigeria: structure, growth and impact', 'African Economic Research Consortium'],
    ['1992', 'Field methodology for the pilot of the National Identity Card scheme', 'National Identity Card scheme'],
    ['1992', 'The transmission of savings to investment in Nigeria', 'African Economic Research Consortium'],
    ['1988', 'Impact of agricultural development projects on the status of rural women in Nigeria', 'Rockefeller Foundation research grant']
  ];
  const icon = (n) => `<svg class="i" aria-hidden="true"><use href="#${n}"/></svg>`;

  const svc = $('#svc');
  if (svc) {
    svc.innerHTML = SERVICES.map((s) => `<article><img src="${PHOTO(s.img)}" alt="" loading="lazy" decoding="async" width="700" height="525"><div class="body"><h3>${s.t}</h3><p>${s.d}</p><details><summary>What's included</summary><ul>${s.l.map((x) => `<li>${x}</li>`).join('')}</ul></details></div></article>`).join('');
  }
  const more = $('#moreList');
  if (more) more.innerHTML = MORE.map((m) => `<li>${icon('chk')}<span>${m}</span></li>`).join('');
  const xp = $('#xpRows');
  if (xp) xp.innerHTML = XP.map((r) => `<tr><td data-l="Year">${r[0]}</td><td data-l="Assignment">${r[1]}</td><td data-l="Client">${r[2]}</td></tr>`).join('');
  const why = $('#whyList');
  if (why) why.innerHTML = WHY.map((w) => `<div>${icon(w[0])}<div><b>${w[1]}</b><p>${w[2]}</p></div></div>`).join('');

  const opts = SERVICES.map((s) => `<option>${s.t}</option>`).join('');
  ['#fService', '#cService'].forEach((id) => { const el = $(id); if (el) el.insertAdjacentHTML('beforeend', opts); });
  const fSvc = $('#fSvc');
  if (fSvc) fSvc.innerHTML = SERVICES.map((s) => `<li><a href="index.html#services">${s.t}</a></li>`).join('');
  const yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();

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
    const parts = [v('#fGoal') && `Main goal: ${v('#fGoal')}`, v('#fSector') && `Organisation type: ${v('#fSector')}`, v('#fSize') && `Coverage: ${v('#fSize')}`].filter(Boolean);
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
      const lines = [`Name: ${name}`, `Organisation: ${$('#cOrg').value}`, `Email: ${em}`, `Phone: ${$('#cPhone').value}`, `Service: ${$('#cService').value || 'Not sure yet'}`, '', $('#cMsg').value];
      location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Website enquiry from ' + name)}&body=${encodeURIComponent(lines.join('\n'))}`;
      return done(`Thank you, ${esc(name)}. Your email app should open with your enquiry ready to send. If it doesn’t, email <a href="mailto:${EMAIL}">${EMAIL}</a> or call ${PHONES}.`, false);
    }
    const b = cf.querySelector('button[type=submit]'); b.disabled = true; b.textContent = 'Sending…';
    post(FORM_ENDPOINT, { name, organisation: $('#cOrg').value, email: em, phone: $('#cPhone').value, service: $('#cService').value, message: $('#cMsg').value })
      .then(() => done(`Enquiry sent. Thank you, ${esc(name)} — a consultant will reply to ${esc(em)} within two working days.`, true))
      .catch(() => { b.disabled = false; b.textContent = 'Send enquiry'; fail(`Your enquiry could not be sent. Check your connection and try again, or email ${EMAIL}.`); });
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
