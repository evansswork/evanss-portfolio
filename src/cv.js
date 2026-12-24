// Halaman /cv: CV dari content/ dalam dua versi (Marketing / Tech), format ATS, muat satu halaman A4.
//
// Aturan ATS yang dipakai: satu kolom, judul bagian standar, font standar tanpa ligatur, kontak teks polos,
// tanggal "Mon YYYY – Mon YYYY" / "Present" (dihitung dari start/end), ringkasan tanpa kata ganti "I".
//
// Muat satu halaman: CV diukur di elemen tersembunyi selebar area cetak A4. Kalau lebih dari satu halaman,
// detail dikurangi bertahap (lihat LEVELS) sampai muat. Tombol "Full" menampilkan versi lengkap.
import { profile } from '../content/profile.js';
import { settings } from '../content/settings.js';
import { experienceGroups } from '../content/experience.js';
import { projects } from '../content/projects.js';
import { skills } from '../content/skills.js';
import { education } from '../content/education.js';
import { certificates } from '../content/certificates.js';
import { achievements } from '../content/achievements.js';
import { cvFile } from './render-shared.js';

const esc = (s = '') => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const host = (u = '') => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const ym = (v) => { const [y, m] = v.split('-').map(Number); return `${MON[m - 1]} ${y}`; };
// "Feb – Aug 2026" → "Feb 2026 – Aug 2026" (setiap tanggal lengkap bulan + tahun)
const fullRange = (period = '') => period.replace(/^([A-Z][a-z]{2}) – ([A-Z][a-z]{2}) (\d{4})$/, '$1 $3 – $2 $3');
const roleDates = (x) => `${ym(x.start)} – ${x.end ? ym(x.end) : 'Present'}`;
const months = (x) => {
  const [y1, m1] = x.start.split('-').map(Number);
  const [y2, m2] = x.end ? x.end.split('-').map(Number) : [new Date().getFullYear(), new Date().getMonth() + 1];
  return (y2 - y1) * 12 + (m2 - m1) + 1;
};
// poin terbaik = yang paling banyak angkanya (11 tournaments, 4 podium → 2)
const score = (p) => (String(p).match(/\d+(?:[.,]\d+)?/g) || []).length;
const best = (list) => list.reduce((a, b) => (score(b) > score(a) ? b : a), list[0]);
const one = (x) => (x.points.length ? [score(best(x.points)) ? best(x.points) : x.points[0]] : []);
function pickPoints(x) {
  if (x.type === 'org' || months(x) <= 3) return one(x);
  const rest = x.points.slice(1);
  return [x.points[0], rest.length && score(best(rest)) ? best(rest) : rest[0]].filter(Boolean);
}
// relevansi role: angka pencapaian di poinnya + senioritas + durasi (maks. 12 bulan)
const relevance = (x) => x.points.reduce((n, pt) => n + score(pt), 0) + (/\b(head|lead|manager)\b/i.test(x.role) ? 3 : 0) + Math.min(months(x), 12) / 4;

// Tingkat detail, dari paling lengkap ke paling ringkas. Urutannya disengaja: ringkas bagian pendukung dulu
// (organisasi, proyek, soft skills), lalu kurangi jumlah role detail (yang paling relevan tetap), baru kurangi poin.
// role: poin per role ('smart' = 2 untuk role panjang, 1 untuk role singkat) · detailed: jumlah role detail
// org/proj: poin · compact*: jadi satu paragraf · soft: soft skills · extraSkills: baris skill di luar fokus versi
const BASE = { role: 'smart', org: 1, proj: 1, detailed: Infinity, compactOrg: false, compactProj: false, soft: true, extraSkills: true, projects: true, size: 10 };
const TIGHT = { org: 0, proj: 0, compactOrg: true, compactProj: true, soft: false, extraSkills: false, projects: false };
const LEVELS = [
  {},
  { org: 0 },
  { org: 0, proj: 0, compactOrg: true },
  { org: 0, proj: 0, compactOrg: true, compactProj: true },
  { org: 0, proj: 0, compactOrg: true, compactProj: true, soft: false },
  { org: 0, proj: 0, compactOrg: true, compactProj: true, soft: false, extraSkills: false },
  { ...TIGHT, detailed: 6 },
  { ...TIGHT, detailed: 5 },
  { ...TIGHT, detailed: 4 },
  { ...TIGHT, detailed: 4, size: 9.5 },
  { ...TIGHT, detailed: 3, size: 9.5 },
  { ...TIGHT, detailed: 3, role: 1, size: 9.5 },
  { ...TIGHT, detailed: 2, role: 1, size: 9.5 },
  { ...TIGHT, detailed: 0, role: 0, size: 9.5 },
].map((l) => ({ ...BASE, ...l }));
const ORDER = {
  marketing: ['summary', 'skills', 'experience', 'achievements', 'leadership', 'projects', 'education', 'certifications'],
  tech: ['summary', 'skills', 'projects', 'education', 'achievements', 'experience', 'leadership', 'certifications'],
};

function renderCV(version, L) {
  const v = profile.cvVersions[version];
  const tech = version === 'tech';
  const C = profile.contacts;
  const roles = experienceGroups.flatMap((g) => g.items)
    .sort((a, b) => (b.end || '9999-99').localeCompare(a.end || '9999-99') || b.start.localeCompare(a.start));
  const work = roles.filter((x) => x.type !== 'org');
  const org = roles.filter((x) => x.type === 'org');
  // proyek yang sudah tercakup sebagai role (slug = id role) tidak diulang
  const cases = projects.filter((p) => !roles.some((x) => x.id === p.slug));
  const byIssuer = certificates.reduce((m, c) => ((m[c.issuer] = m[c.issuer] || []).push(`${c.title} (${c.year})`), m), {});
  const group = (id) => skills.groups.find((g) => g.id === id)?.items || [];
  const skillSets = {
    marketing: ['Marketing & content', group('marketing')],
    technical: ['Technical', [...skills.tools.filter((t) => t.kind === 'code').map((t) => t.name), ...group('tech')]],
    platforms: ['Platforms & tools', skills.tools.filter((t) => t.kind !== 'code').map((t) => t.name)],
    soft: ['Soft skills', group('soft')],
  };
  const skillOrder = (tech ? ['technical', 'platforms', 'marketing', 'soft'] : ['marketing', 'platforms', 'technical', 'soft'])
    .filter((k) => k !== 'soft' || L.soft)
    .filter((k) => L.extraSkills || (tech ? k !== 'marketing' : k !== 'technical'));
  const contact = [C.email, C.phone, C.linkedin && host(C.linkedin), C.github && host(C.github), settings.siteUrl && host(settings.siteUrl), profile.location].filter(Boolean);
  const bullets = (x) => (L.role === 0 ? [] : tech || L.role === 1 ? one(x) : pickPoints(x));
  const list = (items) => (items.length ? `<ul class="cvs__pts">${items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : '');
  // role detail = yang paling relevan, tetap ditampilkan berurutan waktu (terbaru dulu)
  const top = new Set([...work].sort((a, b) => relevance(b) - relevance(a)).slice(0, tech ? Math.min(L.detailed, 2) : L.detailed));
  const detailed = work.filter((x) => top.has(x));
  const extra = work.filter((x) => !top.has(x));
  const projBullets = tech ? 1 : L.proj;
  const brief = (x) => `${x.role}, ${x.short || x.company} (${roleDates(x)})`;

  const parts = {
    summary: `<section><h2>Summary</h2><p>${esc(v.summary)}</p></section>`,
    skills: `<section><h2>Skills</h2>${skillOrder.filter((k) => skillSets[k][1].length).map((k) => `<p class="cvs__line"><b>${esc(skillSets[k][0])}:</b> ${esc(skillSets[k][1].join(', '))}</p>`).join('')}${profile.languages?.length ? `<p class="cvs__line"><b>Languages:</b> ${esc(profile.languages.join(', '))}</p>` : ''}</section>`,
    experience: `<section><h2>Experience</h2>${detailed.map((x) => `
      <div class="cvs__item">
        <p class="cvs__row"><span class="cvs__what"><b>${esc(x.role)}</b>, ${esc(x.company)} | ${esc(x.location)}</span><span class="cvs__date">${esc(roleDates(x))}</span></p>${list(bullets(x))}
      </div>`).join('')}${extra.length ? `<p class="cvs__line"><b>${detailed.length ? 'Additional experience' : 'Roles'}:</b> ${esc(extra.map(brief).join('; '))}</p>` : ''}</section>`,
    // versi Marketing boleh menghilangkan proyek coding saat ruang habis; versi Tech selalu menampilkannya
    projects: !cases.length || (!tech && !L.projects) ? '' : L.compactProj && !tech
      ? `<section><h2>Projects</h2><p class="cvs__line">${esc(cases.map((p) => `${p.title}: ${p.category}${p.stack ? ` (${p.stack.join(', ')})` : ''}, ${fullRange(p.year)}`).join('; '))}</p></section>`
      : `<section><h2>Projects</h2>${cases.map((p) => `
      <div class="cvs__item cvs__item--tight">
        <p class="cvs__row"><b>${esc(p.title)}</b><span class="cvs__date">${esc(fullRange(p.year))}</span></p>
        <p class="cvs__sub">${esc(p.caseStudy.role)}${!projBullets && p.stack ? `. Tech: ${esc(p.stack.join(', '))}` : ''}</p>
        ${projBullets ? list([`${p.description}${p.stack ? ` Tech: ${p.stack.join(', ')}.` : ''}${p.live ? ` Live: ${host(p.live)}.` : ''}`]) : ''}
      </div>`).join('')}</section>`,
    leadership: !org.length ? '' : L.compactOrg
      ? `<section><h2>Leadership & Activities</h2><p class="cvs__line">${esc(org.map(brief).join('; '))}</p></section>`
      : `<section><h2>Leadership & Activities</h2>${org.map((x) => `
      <div class="cvs__item cvs__item--tight">
        <p class="cvs__row"><b>${esc(x.role)}, ${esc(x.short || x.company)}</b><span class="cvs__date">${esc(roleDates(x))}</span></p>
        ${L.org ? `<p class="cvs__sub">${esc(pickPoints(x)[0] || '')}</p>` : ''}
      </div>`).join('')}</section>`,
    achievements: achievements.length ? `<section><h2>Achievements</h2>${list(achievements.map((a) => `${a.title}, ${a.issuer} (${a.year})`))}</section>` : '',
    education: `<section><h2>Education</h2>${education.map((e) => `
      <div class="cvs__item cvs__item--tight">
        <p class="cvs__row"><b>${esc(e.degree)}, ${esc(e.school)}</b><span class="cvs__date">${esc(e.period)}</span></p>
      </div>`).join('')}</section>`,
    certifications: `<section><h2>Certifications</h2>${Object.entries(byIssuer).map(([issuer, items]) => `<p class="cvs__line"><b>${esc(issuer)}:</b> ${esc(items.join('; '))}</p>`).join('')}</section>`,
  };
  return `
    <header class="cvs__head">
      <h1>${esc(profile.fullName)}</h1>
      <p class="cvs__title">${esc(v.title)}</p>
      <p class="cvs__contact">${contact.map(esc).join(' | ')}</p>
    </header>
    ${ORDER[version].map((k) => parts[k]).join('')}`;
}

// ukur di elemen tersembunyi selebar area cetak (A4, margin 12 mm kiri-kanan, 11 mm atas-bawah)
function fitToOnePage(version) {
  const probe = document.createElement('div');
  probe.className = 'sheet cvs probe';
  probe.setAttribute('aria-hidden', 'true');
  document.body.appendChild(probe);
  const limit = ((297 - 22) * 96) / 25.4 - 10;
  let result = null;
  for (const L of LEVELS) {
    probe.style.fontSize = `${L.size}pt`;
    probe.innerHTML = renderCV(version, L);
    result = { html: probe.innerHTML, size: L.size };
    if (probe.scrollHeight <= limit) break;
  }
  probe.remove();
  return result;
}

const sheet = document.querySelector('#sheet');
const download = document.querySelector('#download');
let version = window.location.hash === '#tech' ? 'tech' : 'marketing';
let length = 'page';
function paint() {
  const r = length === 'full' ? { html: renderCV(version, LEVELS[0]), size: 10 } : fitToOnePage(version);
  sheet.innerHTML = r.html;
  sheet.style.fontSize = `${r.size}pt`;
  document.querySelectorAll('[data-version]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.version === version)));
  document.querySelectorAll('[data-length]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.length === length)));
  // unduhan langsung: PDF satu halaman yang dibuat `npm run assets` (disembunyikan kalau filenya belum ada)
  const file = cvFile(profile, version);
  fetch(file, { method: 'HEAD' }).then((r) => { download.href = file; download.hidden = !r.ok || !/pdf/.test(r.headers.get('content-type') || ''); }).catch(() => { download.hidden = true; });
  // nama file bawaan saat dicetak ke PDF mengikuti judul halaman
  document.title = `${profile.name.replace(/\s+/g, '-')}-CV-${profile.cvVersions[version].label}`;
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.id === 'print') window.print();
  if (b.dataset.version) { version = b.dataset.version; window.history.replaceState(null, '', version === 'tech' ? '#tech' : window.location.pathname); paint(); }
  if (b.dataset.length) { length = b.dataset.length; paint(); }
});
// ukuran teks baru benar setelah font siap
(document.fonts?.ready || Promise.resolve()).then(paint);
