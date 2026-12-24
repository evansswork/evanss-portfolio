// @ts-check
// Skill per kelompok (id dipakai CV untuk menentukan urutan) dan daftar tools.
// tools: kind 'code' = masuk kategori Technical di CV, lainnya = Platforms & tools.
//        icon = slug logo di simpleicons.org (opsional; tanpa icon tampil sebagai huruf awal).

/** @type {import('./types').Skills} */
export const skills = {
  groups: [
    {
      id: 'marketing',
      title: 'Marketing and content',
      items: ['Content strategy', 'Social media marketing', 'Digital marketing', 'Copywriting', 'Scriptwriting', 'Video editing', 'Livestreaming', 'E-commerce', 'Pricing', 'SEO', 'Analytics', 'Trend research', 'Recruitment'],
    },
    {
      id: 'tech',
      title: 'Software and AI',
      items: ['Machine learning', 'Algorithms', 'Database', 'Debugging'],
    },
    {
      id: 'soft',
      title: 'Working style',
      items: ['Leadership', 'Communication', 'Teamwork', 'Organization', 'Adaptability', 'Crisis management', 'Creativity', 'Multitasking'],
    },
  ],
  tools: [
    { icon: 'tiktok', name: 'TikTok Shop & Live', note: 'Campaigns, live operations, host procedures' },
    { icon: 'instagram', name: 'Instagram', note: 'Reels, stories, growth' },
    { icon: 'youtube', name: 'YouTube', note: 'Scripts and long-form' },
    { icon: 'shopee', name: 'Shopee', note: 'Catalog and promotions' },
    { name: 'Canva', note: 'Design and decks' },
    { icon: 'obsstudio', name: 'OBS Studio', note: 'Live broadcast' },
    { name: 'Klaviyo', note: 'Email and flow analytics' },
    { icon: 'python', name: 'Python', note: 'Deep learning projects', kind: 'code' },
    { icon: 'tensorflow', name: 'TensorFlow', note: 'Model training', kind: 'code' },
    { icon: 'laravel', name: 'Laravel', note: 'Web platforms', kind: 'code' },
    { icon: 'php', name: 'PHP', note: 'Backend', kind: 'code' },
    { icon: 'javascript', name: 'JavaScript', note: 'Web interactivity', kind: 'code' },
    { icon: 'html5', name: 'HTML', note: 'Semantic markup', kind: 'code' },
    { icon: 'css', name: 'CSS', note: 'Responsive layout', kind: 'code' },
    { icon: 'tailwindcss', name: 'Tailwind CSS', note: 'Utility-first UI', kind: 'code' },
    { icon: 'leaflet', name: 'Leaflet.js', note: 'Interactive maps', kind: 'code' },
    { icon: 'git', name: 'Git & GitHub', note: 'Version control', kind: 'code' },
  ],
};
