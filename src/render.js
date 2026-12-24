// Menyusun HTML halaman utama dari data di content/. Dijalankan saat build (dan tiap muat ulang di mode dev)
// oleh scripts/vite-plugins.mjs, jadi browser menerima halaman yang sudah jadi tanpa menunggu JavaScript.

const esc = (s = '') => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
/** 'YYYY-MM' → nomor bulan berurutan */
const monthIndex = (ym) => { const [y, m] = ym.split('-').map(Number); return y * 12 + m - 1; };
const host = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

/**
 * @param {object} data isi content/ (profile, experienceGroups, projects, skills, education, certificates, achievements, playbook)
 * @param {{ exists: (path: string) => boolean, now?: Date }} env exists('/images/x.webp') → apakah file ada di public/
 */
export function renderSite(data, { exists, now = new Date() }) {
  const { profile, experienceGroups, projects, skills, education, certificates, achievements, playbook } = data;
  const roles = experienceGroups.flatMap((g) => g.items);
  const C = profile.contacts;

  // 'case:slug' | 'xp:id' | 'file:/x.pdf' | 'url:https://…' → atribut tautan + teks. File yang belum ada = tanpa tautan.
  const proof = (ref = '') => {
    const cut = ref.indexOf(':');
    const kind = ref.slice(0, cut), key = ref.slice(cut + 1);
    if (kind === 'case' && projects.some((p) => p.slug === key)) return { attrs: `href="#case-${esc(key)}"`, text: 'Case study' };
    if (kind === 'xp' && roles.some((x) => x.id === key)) return { attrs: `href="#role-${esc(key)}"`, text: 'Role details' };
    if (kind === 'file' && exists(key)) return { attrs: `href="${esc(key)}" target="_blank" rel="noopener"`, text: 'Document (PDF)' };
    if (kind === 'url') return { attrs: `href="${esc(key)}" target="_blank" rel="noopener"`, text: 'Source' };
    return null;
  };

  // ---------- Hero ----------
  const hero = `
  <section class="hero wrap" id="top">
    <div class="hero__text">
      <p class="hero__status"><span class="dot" aria-hidden="true"></span>${esc(profile.availability)}</p>
      <h1 class="hero__name">${esc(profile.name)}</h1>
      <p class="hero__role">${esc(profile.role)}</p>
      <p class="hero__intro">${esc(profile.intro)}</p>
      <p class="hero__cta">
        <a class="btn" href="#contact">Get in touch</a>
        <a class="btn btn--quiet" href="/cv">View CV</a>
      </p>
    </div>
    <figure class="hero__portrait">
      <img src="${esc(profile.photo)}" srcset="${esc(profile.photo.replace(/\.webp$/, '-446.webp'))} 446w, ${esc(profile.photo)} 892w" sizes="(min-width: 60rem) 30vw, 70vw" width="892" height="1330" alt="Portrait of ${esc(profile.name)}" fetchpriority="high" />
    </figure>
  </section>`;

  // ---------- Results ----------
  const results = `
  <section class="results" id="results" aria-labelledby="results-h">
    <div class="wrap">
      <h2 class="sr-only" id="results-h">Results on record</h2>
      <ul class="results__list">
        ${profile.stats.map((st) => {
          const p = proof(st.proof);
          const inner = `<b class="results__value">${esc(st.value)}</b><span class="results__label">${esc(st.label)}</span><span class="results__note">${esc(st.note)}</span>${p ? `<span class="results__more">${p.text}</span>` : ''}`;
          return `<li>${p ? `<a class="results__item" ${p.attrs}>${inner}</a>` : `<div class="results__item">${inner}</div>`}</li>`;
        }).join('')}
      </ul>
    </div>
  </section>`;

  // ---------- About ----------
  const ongoing = roles.filter((x) => !x.end).sort((a, b) => b.start.localeCompare(a.start));
  const about = `
  <section class="section wrap about" id="about" aria-labelledby="about-h">
    <h2 id="about-h">About</h2>
    <div class="about__body">
      <div class="prose">${profile.bio.map((t) => `<p>${esc(t)}</p>`).join('')}</div>
      <dl class="facts">
        <div><dt>Based in</dt><dd>${esc(profile.location)}</dd></div>
        <div><dt>Studying</dt><dd>${esc(education[0].degree)}<br />${esc(education[0].school)}, ${esc(education[0].period)}</dd></div>
        ${ongoing.length ? `<div><dt>Currently</dt><dd><ul class="facts__now">${ongoing.map((x) => `<li><a href="#role-${esc(x.id)}">${esc(x.role)}, ${esc(x.short || x.company)}</a></li>`).join('')}</ul></dd></div>` : ''}
      </dl>
    </div>
  </section>`;

  // ---------- Selected work ----------
  const kinds = [['all', 'All'], ['marketing', 'Marketing'], ['tech', 'Software']];
  const work = `
  <section class="section wrap work" id="work" aria-labelledby="work-h">
    <div class="section__head">
      <h2 id="work-h">Selected work</h2>
      <div class="filter" role="group" aria-label="Filter work by type">
        ${kinds.map(([k, label], i) => `<button type="button" data-filter="${k}" aria-pressed="${i === 0}">${label}</button>`).join('')}
      </div>
    </div>
    <ul class="work__list">
      ${projects.map((p) => `
      <li data-kind="${esc(p.kind)}">
        <a class="work__row" href="#case-${esc(p.slug)}">
          <span class="work__thumb">${p.cover && exists(p.cover) ? `<img src="${esc(p.cover)}" alt="" loading="lazy" decoding="async" />` : `<span aria-hidden="true">${esc(p.title.replace(/[^A-Za-z ]/g, '').split(/\s+/).slice(0, 2).map((w) => w[0]).join(''))}</span>`}</span>
          <span class="work__main"><span class="work__title">${esc(p.title)}</span><span class="work__cat">${esc(p.category)}</span></span>
          <span class="work__result">${esc(p.result)}</span>
          <span class="work__year">${esc(p.year)}</span>
        </a>
      </li>`).join('')}
    </ul>
  </section>`;

  // ---------- Experience: grafik timeline + daftar ----------
  const nowIdx = now.getFullYear() * 12 + now.getMonth();
  const started = Math.min(...roles.map((x) => monthIndex(x.start)));
  const first = started - (started % 3); // penggaris mulai di awal kuartal, supaya kolom pertama berlabel
  const last = Math.max(nowIdx, ...roles.map((x) => (x.end ? monthIndex(x.end) : nowIdx)));
  const cols = last - first + 1;
  const col = (i) => i - first + 1; // kolom grid (mulai dari 1)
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
      const s = monthIndex(x.start), e = x.end ? monthIndex(x.end) : last;
      let lane = lanes.findIndex((end) => end < s);
      if (lane < 0) lane = lanes.length;
      lanes[lane] = e;
      const label = `${x.role}, ${x.company}, ${x.period}`;
      return `<a class="clip clip--${x.type}${x.end ? '' : ' clip--live'}" href="#role-${esc(x.id)}" style="grid-column:${col(s)}/${col(e) + 1};grid-row:${lane + 1};--i:${clipNo++}" title="${esc(label)}" aria-label="${esc(label)}"><span>${esc(x.short || x.company)}</span></a>`;
    });
    return `<div class="tl__track"><p class="tl__label">${esc(g.title)}</p><div class="tl__lanes" style="--lanes:${lanes.length}">${quarters}${clips.join('')}</div></div>`;
  }).join('');
  const since = `${MON[started % 12]} ${Math.floor(started / 12)}`;
  const experience = `
  <section class="section experience" id="experience" aria-labelledby="experience-h">
    <div class="wrap">
      <div class="section__head">
        <h2 id="experience-h">Experience</h2>
        <p class="section__note">${roles.length} roles since ${since}, several held at the same time. Select a bar to read what the role involved.</p>
      </div>
    </div>
    <div class="tl" id="timeline">
      <div class="tl__scroll" tabindex="0" role="region" aria-label="Career timeline, ${since} to today">
        <div class="tl__inner" style="--cols:${cols}">
          <div class="tl__ruler"><span class="tl__label"></span><div class="tl__months">${ruler}<span class="tl__tick tl__tick--now" style="grid-column:${cols}">Today</span></div></div>
          ${tracks}
        </div>
      </div>
      <p class="tl__legend wrap"><span><i class="key key--work"></i>Paid work</span><span><i class="key key--org"></i>Organisation or programme</span><span><i class="key key--live"></i>Ongoing</span></p>
    </div>
    <div class="wrap xgroups">
      ${experienceGroups.map((g) => `
      <section class="xgroup" aria-labelledby="xg-${esc(g.id)}">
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

  // ---------- Method ----------
  const method = `
  <section class="section wrap method" id="method" aria-labelledby="method-h">
    <div class="section__head">
      <h2 id="method-h">Method</h2>
      <p class="section__note">The same four steps sit behind the content results on this page. Each one points to a case that shows it.</p>
    </div>
    <ol class="method__steps">
      ${playbook.map((s) => {
        const p = proof(s.proof);
        return `<li><h3>${esc(s.title)}</h3><p class="method__lead">${esc(s.lead)}</p><p>${esc(s.text)}</p>${p ? `<a class="link" ${p.attrs}>${esc(s.proofLabel || p.text)}</a>` : ''}</li>`;
      }).join('')}
    </ol>
  </section>`;

  // ---------- Skills ----------
  const tool = (t) => `<li><b>${esc(t.name)}</b><span>${esc(t.note)}</span></li>`;
  const skillsHtml = `
  <section class="section wrap skills" id="skills" aria-labelledby="skills-h">
    <h2 id="skills-h">Skills and tools</h2>
    <div class="skills__groups">
      ${skills.groups.map((g) => `<div><h3>${esc(g.title)}</h3><ul class="skills__list">${g.items.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>`).join('')}
    </div>
    <div class="skills__tools">
      <div><h3>Platforms</h3><ul class="tools">${skills.tools.filter((t) => t.kind !== 'code').map(tool).join('')}</ul></div>
      <div><h3>Code</h3><ul class="tools">${skills.tools.filter((t) => t.kind === 'code').map(tool).join('')}</ul></div>
    </div>
  </section>`;

  // ---------- Education & awards ----------
  const educationHtml = `
  <section class="section wrap education" id="education" aria-labelledby="education-h">
    <h2 id="education-h">Education and awards</h2>
    <div class="education__cols">
      <div><h3>Education</h3><ul class="records">${education.map((e) => `<li><b>${esc(e.school)}</b><span>${esc(e.degree)}</span><span class="records__meta">${esc(e.period)}</span></li>`).join('')}</ul></div>
      <div><h3>Awards</h3><ul class="records">${achievements.map((a) => {
        const p = proof(a.proof);
        return `<li><b>${esc(a.title)}</b><span>${esc(a.issuer)}</span><span class="records__meta">${esc(a.year)}${p ? ` <a class="link" ${p.attrs}>${p.text}</a>` : ''}</span></li>`;
      }).join('')}</ul></div>
      <div><h3>Certifications</h3><ul class="records">${certificates.map((c) => {
        const href = c.file && exists(c.file) ? c.file : c.link;
        return `<li><b>${href ? `<a href="${esc(href)}" target="_blank" rel="noopener">${esc(c.title)}</a>` : esc(c.title)}</b><span class="records__meta">${esc(c.issuer)}, ${esc(c.year)}</span></li>`;
      }).join('')}</ul></div>
    </div>
  </section>`;

  // ---------- Contact ----------
  const mailto = (i) => `mailto:${C.email}?subject=${encodeURIComponent(i.subject)}&body=${encodeURIComponent(i.body)}`;
  const channels = [
    C.linkedin && ['LinkedIn', C.linkedin, host(C.linkedin).replace('linkedin.com', '')],
    C.whatsapp && ['WhatsApp', C.whatsapp, C.phone || ''],
    C.github && ['GitHub', C.github, host(C.github).replace('github.com/', '@')],
    C.instagram && ['Instagram', C.instagram, host(C.instagram).replace('instagram.com/', '@')],
  ].filter(Boolean);
  const contact = `
  <section class="contact" id="contact" aria-labelledby="contact-h">
    <div class="wrap">
      <h2 id="contact-h">Contact</h2>
      <p class="contact__status"><span class="dot" aria-hidden="true"></span>${esc(profile.availability)}</p>
      <a class="contact__mail" href="mailto:${esc(C.email)}">${esc(C.email)}</a>
      <div class="contact__cols">
        <div>
          <h3>Open a pre-filled email</h3>
          <ul class="contact__intents">${profile.contactIntents.map((i) => `<li><a href="${esc(mailto(i))}">${esc(i.label)}</a></li>`).join('')}</ul>
        </div>
        <div>
          <h3>Elsewhere</h3>
          <ul class="contact__channels">${channels.map(([label, href, handle]) => `<li><a href="${esc(href)}" target="_blank" rel="noopener"><b>${label}</b><span>${esc(handle)}</span></a></li>`).join('')}</ul>
        </div>
      </div>
    </div>
    <div class="wrap"><footer class="footer">
      <p>© ${now.getFullYear()} ${esc(profile.name)}. ${esc(profile.location)}.</p>
      <p><a href="/cv">CV</a><a href="#top">Back to top</a></p>
    </footer></div>
  </section>`;

  // ---------- Studi kasus (dialog) ----------
  const fmt = (v, ch) => (ch.format === 'compact'
    ? new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(v)
    : `${ch.prefix || ''}${Number(v).toLocaleString('en-US', { minimumFractionDigits: ch.decimals ?? 0, maximumFractionDigits: ch.decimals ?? 0 })}${ch.suffix || ''}`);
  const chart = (ch) => {
    const max = Math.max(...ch.data.map((d) => d[1]));
    return `<figure class="chart"><figcaption>${esc(ch.title)}</figcaption>
      <dl>${ch.data.map(([label, v]) => `<div><dt>${esc(label)}</dt><dd><i style="width:${((v / max) * 100).toFixed(1)}%"></i><b>${esc(fmt(v, ch))}</b></dd></div>`).join('')}</dl>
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

  return `
  <a class="skip" href="#main">Skip to content</a>
  <header class="top">
    <div class="wrap top__in">
      <a class="top__name" href="#top">${esc(profile.name)}</a>
      <nav class="top__nav" aria-label="Sections">
        <a href="#work">Work</a><a href="#experience">Experience</a><a href="#method">Method</a><a href="#skills">Skills</a><a href="#education">Education</a>
      </nav>
      <p class="top__actions"><a class="btn btn--quiet btn--small" href="/cv">CV</a><a class="btn btn--small" href="#contact">Contact</a></p>
    </div>
  </header>
  <main id="main">${hero}${results}${about}${work}${experience}${method}${skillsHtml}${educationHtml}</main>
  ${contact}
  ${cases}`;
}
