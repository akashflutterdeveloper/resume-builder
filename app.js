'use strict';

const STORE_KEY = 'resume-builder-v1';

const TEMPLATES = [
  { id: 'classic',   name: 'Classic',   color: '#1f2937' },
  { id: 'modern',    name: 'Modern',    color: '#1d4ed8' },
  { id: 'minimal',   name: 'Minimal',   color: '#374151' },
  { id: 'executive', name: 'Executive', color: '#14365c' },
  { id: 'sidebar',   name: 'Sidebar',   color: '#0f766e', twoColumn: true },
  { id: 'rightcol',  name: 'Two Column', color: '#7c2d12', twoColumn: true },
  { id: 'banner',    name: 'Banner',    color: '#5b21b6' },
  { id: 'timeline',  name: 'Timeline',  color: '#be123c' },
  { id: 'compact',   name: 'Compact',   color: '#065f46' },
  { id: 'elegant',   name: 'Elegant',   color: '#854d0e' }
];

// Repeating sections. Each field: [key, label, type, placeholder]
const LISTS = {
  experience: {
    title: 'Experience', item: 'job',
    fields: [
      ['role', 'Job title', 'text', 'Senior Web Developer'],
      ['company', 'Company', 'text', 'Company name'],
      ['location', 'Location', 'text', 'City, Country'],
      ['start', 'Start', 'text', 'Jan 2021'],
      ['end', 'End', 'text', 'Present'],
      ['details', 'Achievements (one point per line)', 'textarea', 'Reduced page load time by 40%']
    ]
  },
  education: {
    title: 'Education', item: 'education',
    fields: [
      ['degree', 'Degree / Course', 'text', 'B.Tech, Computer Science'],
      ['school', 'School / University', 'text', 'University name'],
      ['location', 'Location', 'text', 'City, Country'],
      ['start', 'Start', 'text', '2012'],
      ['end', 'End', 'text', '2016'],
      ['details', 'Details (optional, one per line)', 'textarea', 'CGPA 8.4 / 10']
    ]
  },
  projects: {
    title: 'Projects', item: 'project',
    fields: [
      ['name', 'Project name', 'text', 'Online Store'],
      ['tech', 'Technologies', 'text', 'HTML, CSS, JavaScript'],
      ['link', 'Link', 'url', 'https://'],
      ['details', 'Description (one point per line)', 'textarea', 'What you built and the result']
    ]
  },
  certifications: {
    title: 'Certificates', item: 'certificate',
    fields: [
      ['name', 'Certificate name', 'text', 'Certificate name'],
      ['issuer', 'Issued by', 'text', 'Organisation'],
      ['year', 'Year', 'text', '2024']
    ]
  },
  custom: {
    title: 'Add-on', item: 'custom section',
    fields: [
      ['title', 'Section title', 'text', 'Awards, Volunteering, Publications…'],
      ['details', 'Content (one point per line)', 'textarea', 'Write one point per line']
    ]
  }
};

const PERSONAL = [
  ['name', 'Full name', 'text', 'Your name', 'name'],
  ['headline', 'Professional title', 'text', 'Web Developer', 'organization-title'],
  ['email', 'Email', 'email', 'you@example.com', 'email'],
  ['phone', 'Phone number', 'tel', '+91 00000 00000', 'tel'],
  ['location', 'Location', 'text', 'City, Country', 'off'],
  ['linkedin', 'LinkedIn', 'text', 'linkedin.com/in/yourname', 'off'],
  ['website', 'Website / GitHub', 'text', 'github.com/yourname', 'url']
];

const TABS = [
  ['personal', 'Personal'], ['summary', 'Summary'], ['skills', 'Skills'],
  ['experience', 'Experience'], ['education', 'Education'], ['projects', 'Projects'],
  ['certifications', 'Certificates'], ['languages', 'Languages'], ['custom', 'Add-on']
];

const SAMPLE = {
  personal: {
    name: 'Aarav Sample', headline: 'Senior Web Developer', email: 'aarav@example.com',
    phone: '+91 00000 00000', location: 'Pune, India',
    linkedin: 'linkedin.com/in/your-profile', website: 'github.com/your-username'
  },
  summary: 'Web developer with 10+ years of experience building fast, accessible websites and web applications. Comfortable leading small teams and taking features from idea to release.',
  skills: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Node.js', 'REST APIs', 'Git', 'Web Performance', 'Accessibility'],
  languages: ['English', 'Hindi', 'Marathi'],
  experience: [
    { role: 'Senior Web Developer', company: 'Example Technologies', location: 'Pune', start: 'Apr 2020', end: 'Present',
      details: 'Led a team of 5 developers building a customer portal\nCut average page load time from 4.2s to 1.8s\nSet up code reviews and automated testing' },
    { role: 'Web Developer', company: 'Sample Digital Studio', location: 'Mumbai', start: 'Jun 2016', end: 'Mar 2020',
      details: 'Delivered more than 30 responsive client websites\nBuilt reusable UI components that shortened delivery time' }
  ],
  education: [{ degree: 'B.E. Computer Engineering', school: 'Example University', location: 'Pune', start: '2012', end: '2016', details: 'First class with distinction' }],
  projects: [{ name: 'Inventory Dashboard', tech: 'React, Node.js', link: '', details: 'Real-time stock tracking with role-based access' }],
  certifications: [{ name: 'Web Accessibility Course', issuer: 'Example Institute', year: '2023' }],
  custom: [{ title: 'Achievements', details: 'Employee of the Year, 2022\nSpeaker at a local developer meetup' }]
};

/* ---------- State ---------- */

function blankData() {
  const personal = {};
  PERSONAL.forEach(([key]) => { personal[key] = ''; });
  return { personal, summary: '', skills: [], languages: [], experience: [], education: [], projects: [], certifications: [], custom: [] };
}

function defaultSettings() {
  return { template: 'classic', accent: TEMPLATES[0].color, fontSize: '10.5', paper: 'a4' };
}

// Accept only the expected shape (protects against damaged or hand-edited backups)
function cleanData(raw) {
  const out = blankData();
  const src = raw && typeof raw === 'object' ? raw : {};
  const str = v => (typeof v === 'string' ? v : '');
  PERSONAL.forEach(([key]) => { out.personal[key] = str(src.personal && src.personal[key]); });
  out.summary = str(src.summary);
  ['skills', 'languages'].forEach(k => {
    out[k] = Array.isArray(src[k]) ? src[k].map(str).filter(Boolean) : [];
  });
  Object.keys(LISTS).forEach(k => {
    out[k] = (Array.isArray(src[k]) ? src[k] : []).map(entry => {
      const item = {};
      LISTS[k].fields.forEach(([f]) => { item[f] = str(entry && entry[f]); });
      return item;
    });
  });
  return out;
}

function cleanSettings(raw) {
  const s = Object.assign(defaultSettings(), raw || {});
  if (!TEMPLATES.some(t => t.id === s.template)) s.template = 'classic';
  if (!/^#[0-9a-f]{6}$/i.test(s.accent)) s.accent = defaultSettings().accent;
  if (!['9.5', '10.5', '11.5'].includes(s.fontSize)) s.fontSize = '10.5';
  if (!['a4', 'letter'].includes(s.paper)) s.paper = 'a4';
  return s;
}

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY));
    if (saved) return { data: cleanData(saved.data), settings: cleanSettings(saved.settings) };
  } catch (e) { /* storage blocked or corrupted: start fresh */ }
  return { data: blankData(), settings: defaultSettings() };
}

let { data, settings } = load();
let activeTab = 'personal';
let saveTimer;

const $ = sel => document.querySelector(sel);

function save() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({ data, settings }));
    $('#status').textContent = 'Saved in this browser';
  } catch (e) {
    $('#status').textContent = 'Auto-save unavailable. Use Backup data.';
  }
}

function changed() {
  renderResume();
  clearTimeout(saveTimer);
  saveTimer = setTimeout(save, 300);
}

// Build DOM elements. Text is always added as text, never as HTML (prevents script injection).
function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  Object.entries(props).forEach(([k, v]) => {
    if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
    else if (k in node) node[k] = v;
    else node.setAttribute(k, v);
  });
  children.flat().filter(Boolean).forEach(c => node.append(c));
  return node;
}

/* ---------- Editor ---------- */

function field(id, label, type, placeholder, value, oninput, autocomplete = 'off') {
  const input = type === 'textarea'
    ? el('textarea', { id, rows: 5, placeholder })
    : el('input', { id, type, placeholder });
  input.value = value;
  input.setAttribute('autocomplete', autocomplete);
  input.addEventListener('input', () => { oninput(input.value); changed(); });
  return el('div', { className: 'field' + (type === 'textarea' ? ' wide' : '') },
    el('label', { htmlFor: id, textContent: label }), input);
}

function tagEditor(key, label, placeholder) {
  const input = el('input', { id: 'tag-' + key, type: 'text', placeholder, autocomplete: 'off' });
  const chips = el('ul', { className: 'chips' });

  const draw = () => {
    chips.replaceChildren(...data[key].map((tag, i) => el('li', {},
      el('span', { textContent: tag }),
      el('button', { type: 'button', textContent: '×', 'aria-label': 'Remove ' + tag,
        onclick: () => { data[key].splice(i, 1); draw(); changed(); } }))));
  };
  const add = () => {
    input.value.split(',').map(s => s.trim()).filter(Boolean).forEach(s => {
      if (!data[key].some(x => x.toLowerCase() === s.toLowerCase())) data[key].push(s);
    });
    input.value = '';
    draw();
    changed();
  };
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); add(); }
  });
  // Do not lose text if the user clicks away without pressing Add
  input.addEventListener('blur', () => { if (input.value.trim()) add(); });
  draw();

  return el('div', { className: 'field wide' },
    el('label', { htmlFor: input.id, textContent: label }),
    el('div', { className: 'tag-row' }, input,
      el('button', { type: 'button', textContent: 'Add', onclick: () => { add(); input.focus(); } })),
    el('p', { className: 'hint', textContent: 'Press Enter or comma to add. You can paste a comma separated list.' }),
    chips);
}

function listEditor(key) {
  const def = LISTS[key];
  const move = (i, step) => {
    const j = i + step;
    if (j < 0 || j >= data[key].length) return;
    [data[key][i], data[key][j]] = [data[key][j], data[key][i]];
    renderForm(); changed();
  };
  const cards = data[key].map((item, i) => el('fieldset', { className: 'card' },
    el('legend', { textContent: `${def.title} ${i + 1}` }),
    el('div', { className: 'grid' }, def.fields.map(([f, label, type, ph]) =>
      field(`${key}-${i}-${f}`, label, type, ph, item[f], v => { item[f] = v; }))),
    el('div', { className: 'card-actions' },
      el('button', { type: 'button', textContent: '↑ Up', disabled: i === 0, onclick: () => move(i, -1) }),
      el('button', { type: 'button', textContent: '↓ Down', disabled: i === data[key].length - 1, onclick: () => move(i, 1) }),
      el('button', { type: 'button', textContent: 'Remove', className: 'danger', onclick: () => {
        if (Object.values(item).some(Boolean) && !confirm('Remove this entry?')) return;
        data[key].splice(i, 1); renderForm(); changed();
      } }))));

  const addBtn = el('button', { type: 'button', className: 'add', textContent: '+ Add ' + def.item, onclick: () => {
    const item = {};
    def.fields.forEach(([f]) => { item[f] = ''; });
    data[key].push(item);
    renderForm(); changed();
    $(`#${key}-${data[key].length - 1}-${def.fields[0][0]}`).focus();
  } });
  return [...cards, addBtn];
}

function renderForm() {
  const title = TABS.find(t => t[0] === activeTab)[1];
  let body;
  if (activeTab === 'personal') {
    body = [el('div', { className: 'grid' }, PERSONAL.map(([k, label, type, ph, auto]) =>
      field('p-' + k, label, type, ph, data.personal[k], v => { data.personal[k] = v; }, auto)))];
  } else if (activeTab === 'summary') {
    body = [field('summary', 'Professional summary', 'textarea', '2 to 4 lines about your experience and strengths', data.summary, v => { data.summary = v; })];
  } else if (activeTab === 'skills') {
    body = [tagEditor('skills', 'Skills', 'e.g. JavaScript')];
  } else if (activeTab === 'languages') {
    body = [tagEditor('languages', 'Languages', 'e.g. English')];
  } else {
    body = listEditor(activeTab);
  }
  $('#form').replaceChildren(el('h2', { textContent: title }), ...body);

  const index = TABS.findIndex(t => t[0] === activeTab);
  $('#prevBtn').disabled = index === 0;
  $('#nextBtn').disabled = index === TABS.length - 1;
  document.querySelectorAll('#tabs button').forEach(b => {
    const on = b.dataset.tab === activeTab;
    b.classList.toggle('active', on);
    b.setAttribute('aria-current', on ? 'step' : 'false');
  });
}

/* ---------- Resume preview ---------- */

const lines = text => text.split('\n').map(s => s.replace(/^\s*[-•*]\s*/, '').trim()).filter(Boolean);
const filled = list => list.filter(item => Object.values(item).some(v => v.trim()));
const join = (parts, sep) => parts.filter(Boolean).join(sep);
const bullets = text => (lines(text).length ? el('ul', { className: 'points' }, lines(text).map(t => el('li', { textContent: t }))) : null);

function section(cls, title, ...content) {
  return el('section', { className: 'r-section r-' + cls }, el('h2', { textContent: title }), ...content);
}

function entry(title, sub, date, extra) {
  return el('div', { className: 'r-entry' },
    el('div', { className: 'r-head' },
      el('h3', { textContent: title }),
      date ? el('span', { className: 'r-date', textContent: date }) : null),
    sub ? el('p', { className: 'r-sub', textContent: sub }) : null,
    extra);
}

function link(text) {
  const t = text.trim();
  if (!t) return null;
  // Only web links become clickable; "javascript:" and similar are never used
  const href = /^https?:\/\//i.test(t) ? t : (/^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(t) ? 'https://' + t : '');
  return href ? el('a', { href, textContent: t, target: '_blank', rel: 'noopener' }) : el('span', { textContent: t });
}

function buildSections() {
  const s = {};
  if (data.summary.trim()) s.summary = section('summary', 'Summary', el('p', { className: 'r-text', textContent: data.summary.trim() }));
  ['skills', 'languages'].forEach(k => {
    if (data[k].length) s[k] = section(k, k === 'skills' ? 'Skills' : 'Languages',
      el('ul', { className: 'r-tags' }, data[k].map(t => el('li', { textContent: t }))));
  });
  const xp = filled(data.experience);
  if (xp.length) s.experience = section('experience', 'Experience', ...xp.map(x =>
    entry(x.role || x.company, join([x.role ? x.company : '', x.location], ' | '), join([x.start, x.end], ' – '), bullets(x.details))));
  const ed = filled(data.education);
  if (ed.length) s.education = section('education', 'Education', ...ed.map(x =>
    entry(x.degree || x.school, join([x.degree ? x.school : '', x.location], ' | '), join([x.start, x.end], ' – '), bullets(x.details))));
  const pr = filled(data.projects);
  if (pr.length) s.projects = section('projects', 'Projects', ...pr.map(x => {
    const node = entry(x.name || 'Project', x.tech, '', bullets(x.details));
    if (x.link.trim()) node.append(el('p', { className: 'r-link' }, link(x.link)));
    return node;
  }));
  const ce = filled(data.certifications);
  if (ce.length) s.certifications = section('certifications', 'Certifications', ...ce.map(x =>
    entry(x.name || x.issuer, x.name ? x.issuer : '', x.year)));
  s.custom = filled(data.custom).map(x => section('custom', x.title || 'Additional Information', bullets(x.details)));
  return s;
}

function renderResume() {
  const p = data.personal;
  const template = TEMPLATES.find(t => t.id === settings.template);
  const resume = $('#resume');
  resume.className = `resume t-${template.id} ${settings.paper}` + (template.twoColumn ? ' two-col' : '');
  resume.style.setProperty('--accent', settings.accent);
  resume.style.setProperty('--size', settings.fontSize + 'pt');

  const contacts = [p.email, p.phone, p.location].filter(v => v.trim()).map(v => el('li', { textContent: v }));
  [p.linkedin, p.website].forEach(v => { if (v.trim()) contacts.push(el('li', {}, link(v))); });

  const header = el('header', { className: 'r-header' },
    el('h1', { textContent: p.name.trim() || 'Your Name' }),
    p.headline.trim() ? el('p', { className: 'r-headline', textContent: p.headline }) : null,
    contacts.length ? el('ul', { className: 'r-contact' }, contacts) : null);

  const s = buildSections();
  let body;
  if (template.twoColumn) {
    body = el('div', { className: 'r-columns' },
      el('div', { className: 'r-main' }, s.summary, s.experience, s.projects, ...s.custom),
      el('aside', { className: 'r-side' }, s.skills, s.education, s.certifications, s.languages));
  } else {
    body = el('div', { className: 'r-body' }, s.summary, s.skills, s.experience, s.projects,
      s.education, s.certifications, s.languages, ...s.custom);
  }
  resume.replaceChildren(header, body);
  fitPreview();
}

// Shrink the paper to fit the screen and estimate the page count
function fitPreview() {
  const stage = $('#stage'), scaler = $('#scaler'), resume = $('#resume');
  if (!stage.clientWidth) return;
  const scale = Math.min(1, (stage.clientWidth - 32) / resume.offsetWidth);
  resume.style.transform = `scale(${scale})`;
  scaler.style.width = resume.offsetWidth * scale + 'px';
  scaler.style.height = resume.offsetHeight * scale + 'px';
  const mm = 96 / 25.4;
  const pageHeight = (settings.paper === 'a4' ? 297 : 279.4) * mm;
  const margin = 24 * mm; // top + bottom
  const pages = Math.max(1, Math.ceil((resume.offsetHeight - margin - 2) / (pageHeight - margin)));
  $('#pageInfo').textContent = `About ${pages} page${pages > 1 ? 's' : ''}`;
}

/* ---------- Templates, PDF, backup ---------- */

function selectTemplate(id) {
  settings.template = id;
  settings.accent = TEMPLATES.find(t => t.id === id).color;
  syncControls();
  changed();
}

function syncControls() {
  $('#templateSelect').value = settings.template;
  $('#accent').value = settings.accent;
  $('#fontSize').value = settings.fontSize;
  $('#paper').value = settings.paper;
  $('#pageStyle').textContent = `@page { size: ${settings.paper === 'a4' ? 'A4' : 'letter'}; margin: 12mm; }`;
  document.querySelectorAll('#gallery button').forEach(b => {
    const on = b.dataset.id === settings.template;
    b.classList.toggle('active', on);
    b.setAttribute('aria-pressed', on);
  });
}

function downloadPdf() {
  if (!data.personal.name.trim()) {
    alert('Please enter your full name before downloading.');
    activeTab = 'personal';
    showView('edit');
    renderForm();
    $('#p-name').focus();
    return;
  }
  const email = data.personal.email.trim();
  if (email && !/^\S+@\S+\.\S+$/.test(email) && !confirm('The email address looks incorrect. Download anyway?')) return;
  window.print();
}

// The page title becomes the suggested PDF file name (also works with Ctrl+P)
const appTitle = document.title;
window.addEventListener('beforeprint', () => {
  const name = data.personal.name.trim().replace(/[\\/:*?"<>|]+/g, '').replace(/\s+/g, '_');
  document.title = name ? `${name}_Resume` : 'Resume';
});
window.addEventListener('afterprint', () => { document.title = appTitle; });

function backup() {
  const blob = new Blob([JSON.stringify({ data, settings }, null, 2)], { type: 'application/json' });
  const a = el('a', { href: URL.createObjectURL(blob), download: 'resume-data.json' });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function replaceAll(newData, newSettings) {
  data = newData;
  settings = newSettings;
  syncControls();
  renderForm();
  changed();
}

async function restore(file) {
  try {
    const parsed = JSON.parse(await file.text());
    if (!parsed || !parsed.data || !parsed.data.personal) throw new Error('Not a backup file');
    if (!confirm('Replace the current resume with this backup?')) return;
    replaceAll(cleanData(parsed.data), cleanSettings(parsed.settings));
  } catch (e) {
    alert('This file is not a valid resume backup.');
  }
}

function showView(view) {
  $('.layout').dataset.view = view;
  document.querySelectorAll('.mobile-switch button').forEach(b => b.classList.toggle('active', b.dataset.view === view));
  fitPreview();
}

/* ---------- Start ---------- */

function goTo(index) {
  activeTab = TABS[index][0];
  renderForm();
}

$('#tabs').append(...TABS.map(([id, label], i) =>
  el('button', { type: 'button', textContent: label, 'data-tab': id, onclick: () => goTo(i) })));
$('#prevBtn').addEventListener('click', () => goTo(TABS.findIndex(t => t[0] === activeTab) - 1));
$('#nextBtn').addEventListener('click', () => goTo(TABS.findIndex(t => t[0] === activeTab) + 1));
$('#form').addEventListener('submit', e => e.preventDefault());

$('#templateSelect').append(...TEMPLATES.map((t, i) => el('option', { value: t.id, textContent: `${i + 1}. ${t.name}` })));
$('#gallery').append(...TEMPLATES.map(t => {
  const thumb = el('span', { className: 'thumb thumb-' + t.id }, el('i'), el('i'), el('i'));
  thumb.style.setProperty('--accent', t.color);
  return el('button', { type: 'button', 'data-id': t.id, onclick: () => selectTemplate(t.id) }, thumb, el('span', { textContent: t.name }));
}));

$('#templateSelect').addEventListener('change', e => selectTemplate(e.target.value));
$('#accent').addEventListener('input', e => { settings.accent = e.target.value; changed(); });
$('#fontSize').addEventListener('change', e => { settings.fontSize = e.target.value; changed(); });
$('#paper').addEventListener('change', e => { settings.paper = e.target.value; syncControls(); changed(); });

$('#pdfBtn').addEventListener('click', downloadPdf);
$('#exportBtn').addEventListener('click', backup);
$('#importBtn').addEventListener('click', () => $('#importFile').click());
$('#importFile').addEventListener('change', e => {
  if (e.target.files[0]) restore(e.target.files[0]);
  e.target.value = '';
});
$('#sampleBtn').addEventListener('click', () => {
  const hasData = JSON.stringify(data) !== JSON.stringify(blankData());
  if (hasData && !confirm('Replace your current details with sample data?')) return;
  replaceAll(cleanData(SAMPLE), settings);
});
$('#clearBtn').addEventListener('click', () => {
  if (confirm('Delete all resume details? This cannot be undone.')) replaceAll(blankData(), defaultSettings());
});
document.querySelectorAll('.mobile-switch button').forEach(b => b.addEventListener('click', () => showView(b.dataset.view)));
window.addEventListener('resize', fitPreview);
window.addEventListener('pagehide', save);

syncControls();
renderForm();
renderResume();
if (document.fonts) document.fonts.ready.then(fitPreview);
