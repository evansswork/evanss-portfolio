// Menyusun HTML halaman utama dari data di content/. Dijalankan saat build (dan tiap muat ulang di mode dev)
// oleh scripts/vite-plugins.mjs, jadi browser menerima halaman yang sudah jadi tanpa menunggu JavaScript.
import * as simpleIcons from 'simple-icons';
import { cvFile } from './render-shared.js';

const esc = (s = '') => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
/** 'YYYY-MM' → nomor bulan berurutan */
const monthIndex = (ym) => { const [y, m] = ym.split('-').map(Number); return y * 12 + m - 1; };
const monthName = (i) => `${MON[i % 12]} ${Math.floor(i / 12)}`;
const host = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

// Logo merek dari paket simple-icons, ditanam sebagai SVG saat build. Merek yang tidak ada → huruf awal.
const ICONS = new Map(Object.values(simpleIcons).filter((i) => i?.slug).map((i) => [i.slug, i.path]));
const logo = (slug, name) => (ICONS.has(slug)
  ? `<svg class="logo" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS.get(slug)}"/></svg>`
  : `<span class="logo logo--text" aria-hidden="true">${esc(name.length <= 2 ? name : name.slice(0, 1))}</span>`);


// Ikon garis sederhana (24x24) untuk layanan dan tombol.
const ICON = {
  live: '<circle cx="12" cy="12" r="2.4"/><path d="M7.6 7.6a6.2 6.2 0 0 0 0 8.8M16.4 7.6a6.2 6.2 0 0 1 0 8.8M4.6 4.6a10.5 10.5 0 0 0 0 14.8M19.4 4.6a10.5 10.5 0 0 1 0 14.8"/>',
  play: '<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10.4 9.2v5.6l4.6-2.8z"/>',
  frames: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18M3 15h18M8 5v4M16 5v4M8 15v4M16 15v4"/>',
  script: '<path d="M6 3h9l4 4v14H6z"/><path d="M14.5 3v4.5H19M9 12h7M9 16h5"/>',
  nodes: '<circle cx="5" cy="6" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="19" cy="18" r="2"/><path d="M6.6 7.3l3.8 3.4M6.6 16.7l3.8-3.4M13.6 10.7l3.8-3.4M13.6 13.3l3.8 3.4"/>',
  window: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M6.5 6.5h.01M9.5 6.5h.01"/>',
  pin: '<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  out: '<path d="M8 16L16 8M9 8h7v7"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/>',
  down: '<path d="M12 4v11M7.5 11l4.5 4.5 4.5-4.5M5 20h14"/>',
  up: '<path d="M12 19V6M6.5 11.5L12 6l5.5 5.5"/>',
};
const icon = (name) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICON[name] || ''}</svg>`;

/**
 * @param {object} data isi content/ (profile, experienceGroups, projects, services, skills, education, certificates, achievements)
 * @param {{ exists: (path: string) => boolean, size: (path: string) => ({ w: number, h: number } | null), now?: Date }} env
 *   exists('/images/x.webp') → apakah file ada di public/; size(...) → ukuran asli gambar
 */
export function renderSite(data, { exists, size, now = new Date() }) {
  const { profile, experienceGroups, projects, services, skills, education, certificates, achievements } = data;
  const roles = experienceGroups.flatMap((g) => g.items);
  const C = profile.contacts;
  const bySlug = (slug) => projects.find((p) => p.slug === slug);

  // 'case:slug' | 'xp:id' | 'file:/x.pdf' | 'url:https://…' → atribut tautan + teks. File yang belum ada = tanpa tautan.
  const proof = (ref = '') => {
    const cut = ref.indexOf(':');
    const kind = ref.slice(0, cut), key = ref.slice(cut + 1);
    if (kind === 'case' && bySlug(key)) return { attrs: `href="#case-${esc(key)}"`, text: 'Case study' };
    if (kind === 'xp' && roles.some((x) => x.id === key)) return { attrs: `href="#role-${esc(key)}"`, text: 'Role details' };
    if (kind === 'file' && exists(key)) return { attrs: `href="${esc(key)}" target="_blank" rel="noopener"`, text: 'Document (PDF)' };
    if (kind === 'url') return { attrs: `href="${esc(key)}" target="_blank" rel="noopener"`, text: 'Source' };
    return null;
  };
  const fmt = (v, ch) => (ch.format === 'compact'
    ? new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(v)
    : `${ch.prefix || ''}${Number(v).toLocaleString('en-US', { minimumFractionDigits: ch.decimals ?? 0, maximumFractionDigits: ch.decimals ?? 0 })}${ch.suffix || ''}`);

  // CV: PDF sekali klik kalau filenya sudah dibuat (npm run assets); kalau belum, tautan ke halaman /cv.
  const pdf = { marketing: cvFile(profile, 'marketing'), tech: cvFile(profile, 'tech') };
  const hasPdf = exists(pdf.marketing) && exists(pdf.tech);
  const cvButton = (cls) => (hasPdf
    ? `<a class="${cls}" href="${esc(pdf.marketing)}" data-cv download>Download CV</a>`
    : `<a class="${cls}" href="/cv">View CV</a>`);

  // proyek yang ditonjolkan: marketing = yang punya grafik, tech = yang punya situs live
  const star = { marketing: projects.find((p) => p.kind === 'marketing' && p.caseStudy.charts?.length), tech: projects.find((p) => p.kind === 'tech' && p.live) || projects.find((p) => p.kind === 'tech') };
  const bars = (ch) => { const max = Math.max(...ch.data.map((d) => d[1])); return ch.data.map(([label, v], k) => ({ label, text: fmt(v, ch), h: ((v / max) * 100).toFixed(1), k })); };

  // kartu melayang di sekitar potret: satu angka marketing, satu situs live
  const floats = `${star.marketing ? `
        <a class="float float--a" href="#case-${esc(star.marketing.slug)}">
          <span class="float__label">${esc(star.marketing.caseStudy.charts[0].title)}</span>
          <span class="float__bars" aria-hidden="true">${bars(star.marketing.caseStudy.charts[0]).map((x) => `<i style="height:${x.h}%"></i>`).join('')}</span>
          <span class="float__value"><b>${esc(star.marketing.caseStudy.results[0].value)}</b>${esc(star.marketing.title)}</span>
        </a>` : ''}${star.tech?.live ? `
        <a class="float float--b" href="${esc(star.tech.live)}" target="_blank" rel="noopener">
          <span class="dot" aria-hidden="true"></span>
          <span class="float__value"><b>${esc(star.tech.title)}</b>Live site, I built the AI side</span>
        </a>` : ''}`;

  // ---------- Hero (dengan angka utama di dasarnya) ----------
  const hero = `
  <section class="hero" id="top">
    <div class="wrap hero__grid">
      <div class="hero__text">
        <p class="hero__status"><span class="dot" aria-hidden="true"></span>${esc(profile.availability)}</p>
        <h1 class="hero__name">${profile.name.split(' ').map((w) => `<span class="line"><span>${esc(w)}</span></span>`).join(' ')}</h1>
        <p class="hero__role">${esc(profile.role)}</p>
        <p class="hero__intro">${esc(profile.intro)}</p>
        <p class="hero__cta">
          <a class="btn btn--light" href="#contact">Get in touch</a>
          ${cvButton('btn btn--ghost')}
        </p>
      </div>
      <figure class="hero__portrait brackets">
        <div class="finder">
          <img src="${esc(profile.photo)}" srcset="${esc(profile.photo.replace(/\.webp$/, '-446.webp'))} 446w, ${esc(profile.photo)} 892w" sizes="(min-width: 60rem) 26vw, 64vw" width="892" height="1330" alt="Portrait of ${esc(profile.name)}" fetchpriority="high" />
        </div>
        <figcaption class="finder__meta"><span>${esc(profile.location)}</span><span id="local-time" data-clock data-tz="${esc(profile.timeZone)}"></span></figcaption>${floats}
      </figure>
    </div>
    <div class="wrap">
      <h2 class="sr-only" id="results-h">Results on record</h2>
      <ul class="results" aria-labelledby="results-h" data-reveal>
        ${profile.stats.map((st) => {
          const p = proof(st.proof);
          const inner = `<b class="results__value" data-count>${esc(st.value)}</b><span class="results__label">${esc(st.label)}</span><span class="results__note">${esc(st.note)}</span>${p ? `<span class="results__more">${p.text}</span>` : ''}`;
          return `<li>${p ? `<a class="results__item" ${p.attrs}>${inner}</a>` : `<div class="results__item">${inner}</div>`}</li>`;
        }).join('')}
      </ul>
    </div>
  </section>`;

  // ---------- Brand & tim yang pernah dibantu (baris berjalan) ----------
  const clientList = (hidden) => `<ul${hidden ? ' aria-hidden="true"' : ''}>${roles.filter((x) => x.type === 'work').map((x) => `<li><a href="#role-${esc(x.id)}"${hidden ? ' tabindex="-1"' : ''}>${esc(x.short || x.company)}</a></li>`).join('')}</ul>`;
  const clients = `
  <section class="clients" aria-labelledby="clients-h">
    <h2 class="clients__label wrap" id="clients-h">Brands and teams I have worked with</h2>
    <div class="clients__view"><div class="clients__track">${clientList(false)}${clientList(true)}</div></div>
  </section>`;

  // ---------- About ----------
  const ongoing = roles.filter((x) => !x.end).sort((a, b) => b.start.localeCompare(a.start));
  const about = `
  <section class="section wrap about" id="about" aria-labelledby="about-h">
    <h2 id="about-h" data-reveal>About</h2>
    <div class="bento" data-stagger>
      ${profile.aboutPhoto && exists(profile.aboutPhoto.src) ? `<figure class="card bento__photo"><img src="${esc(profile.aboutPhoto.src)}" alt="${esc(profile.aboutPhoto.caption)}" loading="lazy" decoding="async" /><figcaption>${esc(profile.aboutPhoto.caption)}</figcaption></figure>` : ''}
      <div class="card bento__bio">${profile.bio.map((t) => `<p>${esc(t)}</p>`).join('')}</div>
      <div class="card bento__fact">
        <p class="card__label">Based in</p>
        <p class="card__value">${esc(profile.location)}</p>
        <p class="card__sub"><span data-clock data-tz="${esc(profile.timeZone)}"></span></p>
      </div>
      <div class="card bento__fact">
        <p class="card__label">Studying</p>
        <p class="card__value">${esc(education[0].degree)}</p>
        <p class="card__sub">${esc(education[0].school)}, ${esc(education[0].period)}</p>
      </div>
      ${ongoing.length ? `<div class="card bento__now">
        <p class="card__label"><span class="dot" aria-hidden="true"></span>Currently</p>
        <ul>${ongoing.map((x) => `<li><a href="#role-${esc(x.id)}"><b>${esc(x.short || x.company)}</b><span>${esc(x.role)}</span></a></li>`).join('')}</ul>
      </div>` : ''}
    </div>
  </section>`;

  // ---------- What I do: dua jalur, dipilih lewat saklar "Hiring for" ----------
  const servicesHtml = `
  <section class="section services" id="services" aria-labelledby="services-h">
    <div class="wrap">
      <div class="section__head">
        <h2 id="services-h" data-reveal>What I do</h2>
        <div class="focus" role="group" aria-label="Show what fits the role you are hiring for">
          <span class="focus__label">Hiring for</span>
          ${services.map((t, i) => `<button type="button" data-focus="${esc(t.focus)}" data-cv="${esc(pdf[t.focus])}" aria-pressed="${i === 0}">${esc(t.label)}</button>`).join('')}
        </div>
      </div>
      ${services.map((t, i) => `
      <div class="services__track${i === 0 ? ' is-on' : ''}" data-track="${esc(t.focus)}">
        <h3 class="services__label">${esc(t.label)}</h3>
        <p class="services__lead">${esc(t.lead)}</p>
        <ul class="services__list" data-stagger>
          ${t.items.map((s) => {
            const p = bySlug(s.proof.replace('case:', ''));
            return `<li><a class="card service" href="#case-${esc(p.slug)}"><span class="service__icon">${icon(s.icon)}</span><span class="service__go">${icon('out')}</span><span class="service__title">${esc(s.title)}</span><span class="service__text">${esc(s.text)}</span><span class="service__proof"><b>${esc(p.result)}</b><span>${esc(p.title)}</span></span></a></li>`;
          }).join('')}
        </ul>
      </div>`).join('')}
    </div>
  </section>`;

  // ---------- Selected work: studi kasus unggulan + daftar dengan panel pratinjau ----------
  const kinds = [['all', 'All'], ['marketing', 'Marketing'], ['tech', 'Software']];
  const shot = (p) => (p.cover && exists(p.cover)
    ? `<img${(size(p.cover)?.w || 9999) < 700 ? ' class="is-small"' : ''} src="${esc(p.cover)}" alt="" loading="lazy" decoding="async" />`
    : `<span class="work__mark" aria-hidden="true">${esc(p.title.replace(/[^A-Za-z ]/g, '').split(/\s+/).slice(0, 2).map((w) => w[0]).join(''))}</span>`);
  const feature = (p, focus, on) => {
    if (!p) return '';
    const c = p.caseStudy, ch = c.charts?.[0];
    const visual = ch
      ? `<figure class="feature__chart">
        <figcaption>${esc(ch.title)}</figcaption>
        <div class="bars" style="--n:${ch.data.length}">${bars(ch).map((x) => `<div class="bar" style="--h:${x.h}%;--i:${x.k}"><b>${esc(x.text)}</b><i></i><span>${esc(x.label)}</span></div>`).join('')}</div>
        ${c.results?.[0] ? `<p class="feature__delta"><b>${esc(c.results[0].value)}</b> ${esc(c.results[0].label)}</p>` : ''}
      </figure>`
      : p.cover && exists(p.cover)
        ? `<figure class="feature__screen"><div class="browser"><p class="browser__bar"><i></i><i></i><i></i><span>${esc(host(p.live || ''))}</span></p><img src="${esc(p.cover)}" alt="Screenshot of ${esc(p.title)}" loading="lazy" decoding="async" /></div></figure>`
        : '';
    return `
    <article class="feature${on ? ' is-on' : ''}" data-feature="${focus}" data-reveal aria-labelledby="feature-${focus}-h">
      <div class="feature__text">
        <p class="feature__kicker">${p.live ? '<span class="dot" aria-hidden="true"></span>Featured case, live now' : 'Featured case'}</p>
        <h3 id="feature-${focus}-h">${esc(p.title)}</h3>
        <p class="feature__challenge">${esc(p.live ? p.description : c.challenge || p.description)}</p>
        <ul class="feature__list">${(c.contributions || []).slice(p.live ? 0 : 1, p.live ? 3 : 4).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
        <p class="feature__cta">
          ${p.live ? `<a class="btn btn--light" href="${esc(p.live)}" target="_blank" rel="noopener">Open the live site</a>` : ''}
          <a class="btn ${p.live ? 'btn--ghost' : 'btn--light'}" href="#case-${esc(p.slug)}">Read the full case</a>
        </p>
      </div>
      ${visual}
    </article>`;
  };
  const work = `
  <section class="section wrap work" id="work" aria-labelledby="work-h">
    <h2 id="work-h" data-reveal>Selected work</h2>
    ${feature(star.marketing, 'marketing', true)}${feature(star.tech, 'tech', false)}
    <div class="work__bar">
      <p>All ${projects.length} projects. Each opens a case study with the evidence behind it.</p>
      <div class="filter" role="group" aria-label="Filter work by type">
        ${kinds.map(([k, label], i) => `<button type="button" data-filter="${k}" aria-pressed="${i === 0}">${label}</button>`).join('')}
      </div>
    </div>
    <div class="work__body">
      <ul class="work__list">
        ${projects.map((p, i) => `
        <li data-kind="${esc(p.kind)}">
          <a class="work__row${i === 0 ? ' is-current' : ''}" href="#case-${esc(p.slug)}" data-slug="${esc(p.slug)}">
            <span class="work__thumb">${shot(p)}</span>
            <span class="work__main"><span class="work__title">${esc(p.title)}${p.live ? '<span class="live-tag"><span class="dot" aria-hidden="true"></span>Live</span>' : ''}</span><span class="work__cat">${esc(p.category)}</span></span>
            <span class="work__result">${esc(p.result)}</span>
            <span class="work__year">${esc(p.year)}</span>
          </a>
        </li>`).join('')}
      </ul>
      <div class="work__preview" aria-hidden="true">
        ${projects.map((p, i) => `
        <figure class="work__pane${i === 0 ? ' is-on' : ''}" data-pane="${esc(p.slug)}">
          <div class="work__shot brackets">${shot(p)}</div>
          <figcaption><b>${esc(p.result)}</b><p>${esc(p.description)}</p>${p.stack ? `<p class="work__stack">${p.stack.map((s) => `<span>${esc(s)}</span>`).join('')}</p>` : ''}</figcaption>
        </figure>`).join('')}
      </div>
    </div>
  </section>`;

  // ---------- Evidence: semua tangkapan layar bukti, sebagai strip film ----------
  const frames = projects.flatMap((p) => (p.caseStudy.gallery || []).filter((g) => exists(g.src)).map((g) => ({ ...g, project: p })));
  const evidence = !frames.length ? '' : `
  <section class="evidence" id="evidence" aria-labelledby="evidence-h">
    <div class="wrap section__head">
      <h2 id="evidence-h" data-reveal>Evidence</h2>
      <p class="section__note">${frames.length} screenshots from the dashboards and channels behind the numbers. <span class="for-hover">Select</span><span class="for-touch">Swipe through and tap</span> a frame to open its case study.</p>
    </div>
    <div class="film">
      <div class="film__scroll" tabindex="0" role="region" aria-label="Evidence screenshots">
        <ul class="film__strip">
          ${frames.map((f) => { const d = size(f.src) || { w: 3, h: 2 }; return `<li><a class="frame" href="#case-${esc(f.project.slug)}" style="--w:${d.w};--h:${d.h}"><img src="${esc(f.src)}" width="${d.w}" height="${d.h}" alt="" loading="lazy" decoding="async" /><span class="frame__cap"><b>${esc(f.project.title)}</b>${esc(f.caption)}</span></a></li>`; }).join('')}
        </ul>
      </div>
    </div>
    <p class="film__nav wrap"><button type="button" data-film="-1" aria-label="Previous screenshots"></button><button type="button" data-film="1" aria-label="Next screenshots"></button></p>
  </section>`;

  // ---------- Experience: grafik timeline + daftar ----------
  const nowIdx = now.getFullYear() * 12 + now.getMonth();
  const started = Math.min(...roles.map((x) => monthIndex(x.start)));
  const first = started - (started % 3); // penggaris mulai di awal kuartal, supaya kolom pertama berlabel
  const last = Math.max(nowIdx, ...roles.map((x) => (x.end ? monthIndex(x.end) : nowIdx)));
  const cols = last - first + 1;
  const span = (x) => [monthIndex(x.start) - first, (x.end ? monthIndex(x.end) : last) - first]; // kolom awal & akhir (mulai dari 0)
  const ruler = Array.from({ length: cols }, (_, k) => {
    const m = (first + k) % 12, y = Math.floor((first + k) / 12);
    if (m % 3 !== 0) return '';
    return `<span class="tl__tick${m === 0 ? ' tl__tick--year' : ''}" style="grid-column:${k + 1}">${m === 0 ? y : k === 0 ? `${MON[m]} ${y}` : MON[m]}</span>`;
  }).join('');
  // garis bantu tiap kuartal di belakang bar
  const quarters = Array.from({ length: cols }, (_, k) => ((first + k) % 3 === 0 && k > 0 ? `<i class="tl__q" style="grid-column:${k + 1}"></i>` : '')).join('');
  let clipNo = 0;
  const tracks = experienceGroups.map((g) => {
    // role yang bertumpuk waktunya ditaruh di jalur (lane) berbeda
    const lanes = [];
    const clips = [...g.items].sort((a, b) => a.start.localeCompare(b.start)).map((x) => {
      const [s, e] = span(x);
      let lane = lanes.findIndex((end) => end < s);
      if (lane < 0) lane = lanes.length;
      lanes[lane] = e;
      const label = `${x.role}, ${x.company}, ${x.period}`;
      return `<a class="clip clip--${x.type}${x.end ? '' : ' clip--live'}" href="#role-${esc(x.id)}" data-s="${s}" data-e="${e}" style="grid-column:${s + 1}/${e + 2};grid-row:${lane + 1};--i:${clipNo++}" title="${esc(label)}" aria-label="${esc(label)}"><span>${esc(x.short || x.company)}</span></a>`;
    });
    return `<div class="tl__track"><p class="tl__label">${esc(g.title)}</p><div class="tl__lanes" style="--lanes:${lanes.length}">${quarters}${clips.join('')}</div></div>`;
  }).join('');
  // berapa role yang berjalan bersamaan di tiap bulan → bulan tersibuk
  const load = Array.from({ length: cols }, (_, k) => roles.filter((x) => { const [s, e] = span(x); return s <= k && k <= e; }).length);
  const peak = Math.max(...load);
  const active = (n) => `${n} ${n === 1 ? 'role' : 'roles'} active`;
  const experience = `
  <section class="experience" id="experience" aria-labelledby="experience-h">
    <div class="tlband">
      <div class="wrap section__head">
        <h2 id="experience-h" data-reveal>Experience</h2>
        <p class="section__note">${roles.length} roles since ${monthName(started)}. At the busiest point, ${monthName(first + load.indexOf(peak))}, ${peak} ran at the same time. <span class="for-hover">Move across the timeline to see any month, or select a bar to read what the role involved.</span><span class="for-touch">Swipe the timeline to see earlier months, and tap a bar to read what the role involved.</span></p>
      </div>
      <div class="tl" id="timeline" data-reveal>
        <div class="tl__scroll" tabindex="0" role="region" aria-label="Career timeline, ${monthName(started)} to today">
          <div class="tl__inner" data-cols="${cols}" data-first="${first}" style="--cols:${cols}">
            <div class="tl__ruler"><p class="tl__label tl__readout" aria-hidden="true"><b>Today</b><span>${active(load[cols - 1])}</span></p><div class="tl__months">${ruler}<span class="tl__tick tl__tick--now" style="grid-column:${cols}">Today</span></div></div>
            ${tracks}
            <i class="tl__playhead" aria-hidden="true"></i>
          </div>
        </div>
        <p class="tl__legend wrap"><span><i class="key key--work"></i>Paid work</span><span><i class="key key--org"></i>Organisation or programme</span><span><i class="key key--live"></i>Ongoing</span></p>
      </div>
    </div>
    <div class="wrap xgroups" data-stagger>
      ${experienceGroups.map((g) => `
      <section class="card xgroup" aria-labelledby="xg-${esc(g.id)}">
        <header><h3 id="xg-${esc(g.id)}">${esc(g.title)}</h3><p>${esc(g.subtitle)}</p></header>
        <ul>
          ${g.items.map((x) => `
          <li><details class="xp" id="role-${esc(x.id)}">
            <summary>
              <span class="xp__role">${esc(x.role)}</span>
              <span class="xp__org">${esc(x.company)}, ${esc(x.location)}</span>
              <span class="xp__period">${x.end ? '' : '<span class="dot" aria-hidden="true"></span>'}${esc(x.period)}</span>
            </summary>
            <div class="xp__body">
              <ul class="xp__points">${x.points.map((pt) => `<li>${esc(pt)}</li>`).join('')}</ul>
              ${x.photo && exists(x.photo) ? `<figure class="xp__photo"><img src="${esc(x.photo)}" alt="${esc(x.photoCaption || '')}" loading="lazy" decoding="async" /><figcaption>${esc(x.photoCaption || '')}</figcaption></figure>` : ''}
              ${x.tags?.length ? `<p class="xp__tags">${x.tags.map((t) => `<span>${esc(t)}</span>`).join('')}</p>` : ''}
            </div>
          </details></li>`).join('')}
        </ul>
      </section>`).join('')}
    </div>
  </section>`;

  // ---------- Skills: dinding logo tools, lalu daftar skill ----------
  const tool = (t) => `<li class="tool">${logo(t.icon, t.name)}<span><b>${esc(t.name)}</b><span>${esc(t.note)}</span></span></li>`;
  const skillsHtml = `
  <section class="section wrap skills" id="skills" aria-labelledby="skills-h">
    <h2 id="skills-h" data-reveal>Skills and tools</h2>
    <div class="toolwall" data-stagger>
      <div><h3>Platforms</h3><ul class="tools">${skills.tools.filter((t) => t.kind !== 'code').map(tool).join('')}</ul></div>
      <div><h3>Code</h3><ul class="tools">${skills.tools.filter((t) => t.kind === 'code').map(tool).join('')}</ul></div>
    </div>
    <div class="skills__groups" data-stagger>
      ${skills.groups.map((g) => `<div><h3>${esc(g.title)}</h3><ul class="skills__list">${g.items.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>`).join('')}
    </div>
  </section>`;

  // ---------- Education & awards ----------
  const educationHtml = `
  <section class="section education" id="education" aria-labelledby="education-h">
    <div class="wrap">
      <h2 id="education-h" data-reveal>Education and awards</h2>
      <div class="education__cols" data-stagger>
        <div class="card"><h3>Education</h3><ul class="records">${education.map((e) => `<li><b>${esc(e.school)}</b><span>${esc(e.degree)}</span><span class="records__meta">${esc(e.period)}</span></li>`).join('')}</ul></div>
        <div class="card"><h3>Awards</h3><ul class="records">${achievements.map((a) => {
          const p = proof(a.proof);
          return `<li><b>${esc(a.title)}</b><span>${esc(a.issuer)}</span><span class="records__meta">${esc(a.year)}${p ? ` <a class="link" ${p.attrs}>${p.text}</a>` : ''}</span></li>`;
        }).join('')}</ul></div>
        <div class="card"><h3>Certifications</h3><ul class="records">${certificates.map((c) => {
          const href = c.file && exists(c.file) ? c.file : c.link;
          return `<li><b>${href ? `<a href="${esc(href)}" target="_blank" rel="noopener">${esc(c.title)}</a>` : esc(c.title)}</b><span class="records__meta">${esc(c.issuer)}, ${esc(c.year)}</span></li>`;
        }).join('')}</ul></div>
      </div>
    </div>
  </section>`;

  // ---------- Contact + footer ----------
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(C.email)}`;
  const channels = [
    C.linkedin && ['LinkedIn', C.linkedin, host(C.linkedin).replace('linkedin.com', ''), 'in'],
    C.github && ['GitHub', C.github, host(C.github).replace('github.com/', '@'), 'github'],
    C.instagram && ['Instagram', C.instagram, host(C.instagram).replace('instagram.com/', '@'), 'instagram'],
  ].filter(Boolean);
  const contact = `
  <section class="contact" id="contact" aria-labelledby="contact-h">
    <div class="wrap">
      <p class="contact__status"><span class="dot" aria-hidden="true"></span>${esc(profile.availability)}</p>
      <h2 id="contact-h" data-reveal>Get in touch</h2>
      <a class="contact__mail" href="mailto:${esc(C.email)}">${esc(C.email)}</a>
      <p class="contact__actions">
        <button class="btn" type="button" data-copy="${esc(C.email)}" data-label="Copy address">${icon('copy')}<span>Copy address</span></button>
        <a class="btn btn--ghost" href="${esc(gmail)}" target="_blank" rel="noopener">${icon('mail')}<span>Write in Gmail</span></a>
        ${hasPdf ? `<a class="btn btn--ghost" href="${esc(pdf.marketing)}" data-cv download>${icon('down')}<span>Download CV</span></a>` : `<a class="btn btn--ghost" href="/cv">${icon('down')}<span>View CV</span></a>`}
      </p>
      <ul class="contact__channels" data-stagger>${channels.map(([label, href, handle, ic]) => `<li><a class="card" href="${esc(href)}" target="_blank" rel="noopener">${logo(ic, ic)}<span><b>${label}</b><span>${esc(handle)}</span></span>${icon('out')}</a></li>`).join('')}</ul>
    </div>
    <div class="wrap"><footer class="footer">
      <p class="footer__copy">© ${now.getFullYear()} ${esc(profile.name)}<span>${esc(profile.location)}, <span data-clock data-tz="${esc(profile.timeZone)}"></span></span></p>
      <nav class="footer__nav" aria-label="Footer"><a href="#about">About</a><a href="#services">What I do</a><a href="#work">Work</a><a href="#experience">Experience</a><a href="#skills">Skills</a><a href="#education">Education</a><a href="/cv">CV</a></nav>
      <a class="footer__top" href="#top" aria-label="Back to top">${icon('up')}</a>
    </footer></div>
    <p class="wordmark" aria-hidden="true">${esc(profile.name)}</p>
  </section>`;

  // ---------- Studi kasus (dialog) ----------
  const chart = (ch) => {
    const max = Math.max(...ch.data.map((d) => d[1]));
    return `<figure class="chart"><figcaption>${esc(ch.title)}</figcaption>
      <dl>${ch.data.map(([label, v], k) => `<div><dt>${esc(label)}</dt><dd><i style="width:${((v / max) * 100).toFixed(1)}%;--i:${k}"></i><b>${esc(fmt(v, ch))}</b></dd></div>`).join('')}</dl>
      ${ch.note ? `<p class="chart__note">${esc(ch.note)}</p>` : ''}</figure>`;
  };
  const cases = projects.map((p, i) => {
    const c = p.caseStudy;
    const prev = projects[(i - 1 + projects.length) % projects.length], next = projects[(i + 1) % projects.length];
    const shots = (c.gallery || []).filter((g) => exists(g.src));
    const outcome = c.results?.[0] ? `<b>${esc(c.results[0].value)}</b> ${esc(c.results[0].label)}` : esc(p.result);
    return `
  <dialog class="case" id="case-${esc(p.slug)}" aria-labelledby="case-${esc(p.slug)}-h">
    <div class="case__bar"><span>${esc(p.category)}</span><form method="dialog"><button class="case__close" aria-label="Close case study">Close</button></form></div>
    <article class="case__body">
      <header class="case__head">
        <h2 id="case-${esc(p.slug)}-h">${esc(p.title)}</h2>
        <p>${esc(c.role)}</p>
        <p>${esc(p.year)}</p>
        ${p.live ? `<p class="case__live"><a class="btn" href="${esc(p.live)}" target="_blank" rel="noopener">Open the live site</a><span><span class="dot" aria-hidden="true"></span>Live now</span></p>` : ''}
      </header>
      <dl class="case__brief">
        ${c.challenge ? `<div><dt>Challenge</dt><dd>${esc(c.challenge)}</dd></div>` : ''}
        <div><dt>Outcome</dt><dd>${outcome}</dd></div>
        ${p.stack ? `<div><dt>Built with</dt><dd>${esc(p.stack.join(', '))}</dd></div>` : ''}
      </dl>
      <p class="case__summary">${esc(c.summary)}</p>
      ${c.contributions?.length || c.results?.length ? `<div class="case__cols">
        ${c.contributions?.length ? `<section><h3>What I did</h3><ul class="case__list">${c.contributions.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>` : ''}
        ${c.results?.length ? `<section><h3>Results</h3><ul class="case__results">${c.results.map((r) => `<li><b>${esc(r.value)}</b><span>${esc(r.label)}</span></li>`).join('')}</ul></section>` : ''}
      </div>` : ''}
      ${c.charts?.length ? `<div class="case__charts">${c.charts.map(chart).join('')}</div>` : ''}
      ${shots.length ? `<section><h3>Evidence</h3><ul class="case__gallery">${shots.map((g) => `<li><figure><a href="${esc(g.src)}" target="_blank" rel="noopener"><img src="${esc(g.src)}" alt="${esc(g.caption)}" loading="lazy" decoding="async" /></a><figcaption>${esc(g.caption)}</figcaption></figure></li>`).join('')}</ul></section>` : ''}
      ${c.links?.length ? `<p class="case__links">${c.links.map((l) => `<a class="link" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join('')}</p>` : ''}
      <nav class="case__nav" aria-label="More case studies">
        <a href="#case-${esc(prev.slug)}"><small>Previous</small>${esc(prev.title)}</a>
        <a href="#case-${esc(next.slug)}"><small>Next</small>${esc(next.title)}</a>
      </nav>
    </article>
  </dialog>`;
  }).join('');

  const nav = [['services', 'What I do'], ['work', 'Work'], ['experience', 'Experience'], ['skills', 'Skills'], ['education', 'Education']];
  const navLinks = nav.map(([id, label]) => `<a href="#${id}">${label}</a>`).join('');
  // layar pembuka: hanya tampil sekali per sesi, dan hanya bila JavaScript aktif (lihat public/boot.js)
  const loader = `
  <div class="loader" aria-hidden="true">
    <p class="loader__name">${esc(profile.name)}</p>
    <p class="loader__role">${esc(profile.role)}</p>
    <p class="loader__count"><span id="loader-count">0</span></p>
    <div class="loader__bar"><i></i></div>
  </div>`;
  return `${loader}
  <a class="skip" href="#main">Skip to content</a>
  <header class="top">
    <div class="wrap top__in">
      <a class="top__name" href="#top">${esc(profile.name)}</a>
      <nav class="top__nav" aria-label="Sections">${navLinks}</nav>
      <p class="top__actions"><a class="btn btn--ghost btn--small" href="/cv">CV</a><a class="btn btn--light btn--small" href="#contact">Contact</a></p>
      <details class="top__menu"><summary aria-label="Sections menu"><span></span></summary><nav aria-label="Sections menu">${navLinks}<a href="/cv">CV</a></nav></details>
    </div>
    <div class="top__progress" aria-hidden="true"><i></i></div>
  </header>
  <main id="main">${hero}${clients}${about}${servicesHtml}${work}${evidence}${experience}${skillsHtml}${educationHtml}</main>
  ${contact}
  ${cases}`;
}
