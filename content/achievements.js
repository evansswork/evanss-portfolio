// @ts-check
// Penghargaan dan seleksi (bagian Education & awards, dan CV).
// proof: 'case:<slug>' | 'xp:<id>' | 'file:/files/...pdf' | 'url:https://...'. Tautan file hanya tampil kalau filenya ada di public/.

/** @type {import('./types').Achievement[]} */
export const achievements = [
  {
    title: 'Freshman of 2024 with Outstanding Academic Achievement',
    issuer: 'Petra Christian University',
    year: '2024',
    proof: 'file:/files/education/freshman-award-2024.pdf',
  },
  {
    title: '4 podium finishes across 11 tournaments',
    issuer: 'Petra Esports, as Head of the MLBB Division',
    year: '2025 – 2026',
    proof: 'xp:petra-esports',
  },
  {
    title: 'Selected for the AI Engineer cohort of Coding Camp powered by DBS Foundation',
    issuer: 'DBS Foundation',
    year: '2026',
    proof: 'xp:dbs',
  },
];
