// @ts-check
// Bagian "What I do": dua jalur, dipilih lewat saklar "Hiring for" (atau tautan ?for=tech / ?for=marketing).
// Tiap layanan menunjuk satu proyek sebagai bukti: hasil proyek itu ikut ditampilkan.
// icon: live | play | frames | script | nodes | window | pin (digambar di src/render.js).

/** @type {import('./types').ServiceTrack[]} */
export const services = [
  {
    focus: 'marketing',
    label: 'Marketing and content',
    lead: 'For brands that sell on TikTok, Instagram and marketplaces.',
    items: [
      { icon: 'live', title: 'Live commerce operations', text: 'Host recruitment and training, prime-time scheduling, live flow, and flash-sale pricing worked out from cost of goods.', proof: 'case:youthentic' },
      { icon: 'play', title: 'Short-form video', text: 'Trend research, scripting, editing and publishing across TikTok, Instagram and YouTube, cut for retention.', proof: 'case:stimuler' },
      { icon: 'frames', title: 'Reels for brand campaigns', text: "Behind-the-scenes, testimonial and product formats edited to a label's own visual identity.", proof: 'case:natashagan' },
      { icon: 'script', title: 'Scripts and market research', text: 'Hook, build-up and payoff scripts, plus competitor and prime-time analysis turned into campaign mechanics.', proof: 'case:digiflix' },
    ],
  },
  {
    focus: 'tech',
    label: 'Software and AI',
    lead: 'Team projects from the DBS Foundation Coding Camp and the Informatics degree. One of them is live.',
    items: [
      { icon: 'nodes', title: 'Machine learning', text: 'The AI side of a live price-estimation platform: a TensorFlow deep learning model served through FastAPI.', proof: 'case:fair-price-finder' },
      { icon: 'window', title: 'Web platforms', text: 'Role-based applications in Laravel and PHP with dashboards for teams, applicants and moderation.', proof: 'case:elite-scrim' },
      { icon: 'pin', title: 'Maps and bookings', text: 'A parking rental platform with map search, a booking flow and a host dashboard, styled with Tailwind CSS.', proof: 'case:spaceshare' },
    ],
  },
];
