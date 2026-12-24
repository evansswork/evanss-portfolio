// @ts-check
// Data diri, kontak, dan angka pencapaian. Edit di sini, seluruh situs dan CV ikut berubah.

/** @type {import('./types').Profile} */
export const profile = {
  name: 'Evan Suryadinata',
  // Nama lengkap untuk CV dan data terstruktur (SEO).
  fullName: 'Evan Suryadinata S',
  role: 'Content strategist and AI engineering student',
  // Paragraf pembuka di halaman utama (juga dipakai sebagai deskripsi SEO).
  intro: 'I plan, script and edit content for brands that sell on TikTok and Instagram, and I build software as an Informatics student majoring in AI Engineering at Petra Christian University.',
  location: 'Surabaya, Indonesia',
  // Zona waktu untuk jam setempat di bagian pembuka (nama IANA).
  timeZone: 'Asia/Jakarta',
  availability: 'Open for part-time and freelance work',

  // Dibuat oleh `npm run portrait` dari foto di assets/photos/ (lihat README).
  photo: '/images/profile/evan-portrait.webp',

  // Foto kedua di bagian About (opsional).
  aboutPhoto: { src: '/images/profile/evan-wgg.webp', caption: 'On duty at Welcome Grateful Generation 2025' },

  bio: [
    'Informatics student at Petra Christian University (class of 2028), majoring in AI Engineering. I combine storytelling with sales-driven execution: TikTok campaigns, live commerce operations, and scripts built on a hook, build-up and payoff structure.',
    'I research markets and competitors, turn the findings into content angles, and build practical systems for teams: host routines, standard operating procedures and campaign workflows. The aim is content that stays consistent and converts.',
  ],

  // Angka utama. proof: 'case:<slug proyek>' membuka studi kasus, 'xp:<id role>' membuka role-nya.
  stats: [
    { value: '1.4M+', label: 'views on a single reel', note: 'Stimuler, 2026', proof: 'case:stimuler' },
    { value: 'A$626K', label: 'revenue in the period I edited for, up 54%', note: 'Natasha Gan, 2026', proof: 'case:natashagan' },
    { value: '+30%', label: 'sales growth in one quarter', note: 'Youthentic Perfume, Nov 2025 to Jan 2026', proof: 'case:youthentic' },
    { value: '4 of 11', label: 'tournaments finished on the podium', note: 'Petra Esports, 2025 to 2026', proof: 'xp:petra-esports' },
  ],

  contacts: {
    email: 'evansspersonal@gmail.com',
    // nomor telepon hanya dicetak di CV, tidak ditampilkan di situs
    phone: '+62 813-5281-4990',
    linkedin: 'https://www.linkedin.com/in/evansuryadinata',
    github: 'https://github.com/evansswork',
    instagram: 'https://www.instagram.com/evanss06',
  },

  // Pilihan keperluan di bagian Contact: membuka email yang sudah terisi.
  contactIntents: [
    { label: 'Hiring for a role', subject: 'Role opportunity', body: "Hi Evan,\n\nI'm [name] from [company]. We are hiring for [role] and would like to talk.\n\nCould we schedule a call this week?\n\nRegards," },
    { label: 'Freelance project', subject: 'Freelance project', body: 'Hi Evan,\n\nI have a [content / marketing / web] project I would like your help with.\n\nScope: \nTimeline: \nBudget: \n\nRegards,' },
    { label: 'Content collaboration', subject: 'Content collaboration', body: 'Hi Evan,\n\nI would like to collaborate on [idea]. Here is what I have in mind:\n\n' },
  ],

  // CV (halaman /cv): dua versi, masing-masing satu halaman. Ditulis tanpa kata ganti "I" (standar CV/ATS).
  cvVersions: {
    marketing: {
      label: 'Marketing',
      title: 'Content Strategist & Video Editor | Live Commerce | Informatics Student (AI Engineering)',
      summary: 'Content strategist and video editor working with brands on TikTok Shop live commerce, short-form video and scriptwriting since 2024. Grew TikTok Shop sales 30% in one quarter, produced reels reaching 1.4M+ views, and contributed to a 54% revenue increase (A$626K) for an Australian fashion label.',
    },
    tech: {
      label: 'Tech',
      title: 'Informatics Student (AI Engineering) | Web Development & Machine Learning Projects',
      summary: 'Informatics student (class of 2028) majoring in AI Engineering at Petra Christian University, selected for the AI Engineer cohort of Coding Camp powered by DBS Foundation. Builds web apps with Laravel, PHP and Tailwind CSS and deep learning projects in Python, with product sense shaped by hands-on marketing and content work.',
    },
  },
  // Bahasa yang dikuasai, mis. ['Indonesian (native)', 'English (professional working)']. Kosong = tidak dicetak di CV.
  languages: [],
};
