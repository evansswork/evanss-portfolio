// Pemeriksa isi situs: npm run check
// ERROR (menggagalkan): id/slug dobel, tanggal salah format, tautan bukti (proof) yang tidak menunjuk ke mana pun,
// gambar yang dirujuk tapi tidak ada. Catatan (tidak menggagalkan): PDF yang belum ada, tautannya disembunyikan otomatis.
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { profile } from '../content/profile.js';
import { experienceGroups } from '../content/experience.js';
import { projects } from '../content/projects.js';
import { certificates } from '../content/certificates.js';
import { achievements } from '../content/achievements.js';
import { services } from '../content/services.js';
import { cvFile } from '../src/render-shared.js';

const errors = [], notes = [];
const exists = (p) => existsSync(resolve('public', p.replace(/^\//, '')));
const image = (p, where) => { if (p && !exists(p)) errors.push(`${where}: gambar tidak ada → public${p}`); };
const unique = (list, label) => list.forEach((v, i) => { if (list.indexOf(v) !== i) errors.push(`${label} dobel: "${v}"`); });

const roles = experienceGroups.flatMap((g) => g.items);
unique(roles.map((x) => x.id), 'experience id');
unique(projects.map((p) => p.slug), 'project slug');

const ym = /^\d{4}-(0[1-9]|1[0-2])$/;
roles.forEach((x) => {
  if (!ym.test(x.start)) errors.push(`experience "${x.id}": start "${x.start}" harus 'YYYY-MM'`);
  if (x.end !== null && !ym.test(x.end)) errors.push(`experience "${x.id}": end "${x.end}" harus 'YYYY-MM' atau null`);
  if (x.end && x.start > x.end) errors.push(`experience "${x.id}": start setelah end`);
  image(x.photo, `experience "${x.id}" photo`);
});

image(profile.photo, 'profile.photo');
projects.forEach((p) => {
  image(p.cover, `project "${p.slug}" cover`);
  (p.caseStudy.gallery || []).forEach((g) => image(g.src, `project "${p.slug}" gallery`));
});

const proof = (ref, where) => {
  if (!ref) return;
  const kind = ref.slice(0, ref.indexOf(':')), key = ref.slice(ref.indexOf(':') + 1);
  if (kind === 'case') { if (!projects.some((p) => p.slug === key)) errors.push(`${where}: tidak ada proyek dengan slug "${key}"`); }
  else if (kind === 'xp') { if (!roles.some((x) => x.id === key)) errors.push(`${where}: tidak ada experience dengan id "${key}"`); }
  else if (kind === 'file') { if (!exists(key)) notes.push(`${where}: PDF belum ada → public${key}`); }
  else if (kind !== 'url') errors.push(`${where}: proof "${ref}" harus diawali case:, xp:, file: atau url:`);
};
profile.stats.forEach((s) => proof(s.proof, `stats "${s.label}"`));
achievements.forEach((a) => proof(a.proof, `achievement "${a.title}"`));
services.forEach((t) => t.items.forEach((s) => proof(s.proof, `service "${s.title}"`)));
Object.keys(profile.cvVersions).forEach((v) => { if (!exists(cvFile(profile, v))) notes.push(`CV PDF versi ${v} belum ada → jalankan npm run assets`); });
certificates.forEach((c) => { if (c.file && !exists(c.file)) notes.push(`sertifikat "${c.title}": PDF belum ada → public${c.file}`); });

if (notes.length) console.log(`Catatan (tautannya disembunyikan sampai filenya ada):\n${notes.map((n) => `  - ${n}`).join('\n')}`);
if (errors.length) {
  console.error(`\n${errors.length} error:\n${errors.map((e) => `  - ${e}`).join('\n')}`);
  process.exit(1);
}
console.log(`Konten OK: ${roles.length} role, ${projects.length} proyek.`);
