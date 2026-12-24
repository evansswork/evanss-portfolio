// @ts-check
// Skill per kelompok (id dipakai CV untuk menentukan urutan) dan daftar tools.
// tools: kind 'code' = masuk kategori Technical di CV, lainnya = Platforms & tools.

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
    { name: 'TikTok Shop & Live', note: 'Campaigns, live operations, host procedures' },
    { name: 'Instagram', note: 'Reels, stories, growth' },
    { name: 'YouTube', note: 'Scripts and long-form' },
    { name: 'Shopee', note: 'Catalog and promotions' },
    { name: 'Canva', note: 'Design and decks' },
    { name: 'OBS Studio', note: 'Live broadcast' },
    { name: 'Klaviyo', note: 'Email and flow analytics' },
    { name: 'Python', note: 'Deep learning projects', kind: 'code' },
    { name: 'TensorFlow', note: 'Model training', kind: 'code' },
    { name: 'Laravel', note: 'Web platforms', kind: 'code' },
    { name: 'PHP', note: 'Backend', kind: 'code' },
    { name: 'JavaScript', note: 'Web interactivity', kind: 'code' },
    { name: 'HTML', note: 'Semantic markup', kind: 'code' },
    { name: 'CSS', note: 'Responsive layout', kind: 'code' },
    { name: 'Tailwind CSS', note: 'Utility-first UI', kind: 'code' },
    { name: 'Leaflet.js', note: 'Interactive maps', kind: 'code' },
    { name: 'Git & GitHub', note: 'Version control', kind: 'code' },
  ],
};
