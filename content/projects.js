// @ts-check
// Proyek. kind: 'marketing' | 'tech' (filter di bagian Selected work).
//  cover     : gambar kecil di daftar (public/images/projects/...). Kosong = tanpa gambar.
//  result    : hasil utama, satu baris.
//  live      : alamat situs yang bisa dicoba (opsional). Ditonjolkan sebagai tombol "Open the live site".
//  caseStudy : isi studi kasus (dialog). Semua bagian opsional kecuali role & summary.
//    charts[]  : grafik batang → { title, data: [[label, angka], ...], prefix, suffix, decimals, format: 'compact', note }
//    gallery[] : bukti → { src, caption }. Hanya gambar yang filenya ada di public/ yang ditampilkan.
//    links[]   : { label, href }

/** @type {import('./types').Project[]} */
export const projects = [
  {
    slug: 'youthentic',
    kind: 'marketing',
    title: 'Youthentic Perfume',
    category: 'TikTok Live commerce and campaigns',
    year: 'Dec 2024 – Aug 2026',
    result: '+30% sales in one quarter',
    description: 'Rebuilt the live-selling operation for a Gen Z perfume brand: host training, prime-time scheduling, flash-sale pricing from cost of goods, and campaigns featuring Raffi Ahmad.',
    cover: '/images/projects/youthentic.webp',
    caseStudy: {
      challenge: 'Grow TikTok Shop sales for a young perfume brand without giving away margin.',
      role: 'Head of Sales Marketing, part-time, Jakarta',
      summary: 'Youthentic is a Gen Z perfume brand selling on TikTok Shop and Shopee. I owned marketing end to end: content direction, campaign planning, live commerce operations and the host team, reporting directly to the founder.',
      contributions: [
        'Led end-to-end campaigns and optimised TikTok content, including the Celestial Drift push with Raffi Ahmad and the AERIS launch teaser.',
        'Rebuilt TikTok Live: prime-time scheduling, live flow, promo mechanics and host performance reviews.',
        'Set flash-sale pricing with the founder based on cost of goods sold, to protect margin while pushing volume.',
        'Managed product uploads and catalogs on TikTok Shop and Shopee.',
        'Recruited the host team: screened 30+ CVs, ran interviews, wrote selling scripts and call-to-action structures.',
      ],
      results: [
        { value: '+30%', label: 'sales growth over the quarter, Nov to Jan' },
        { value: 'Rp 81.6M', label: 'GMV in January 2026' },
        { value: '1,070', label: 'products sold in January' },
        { value: '30+', label: 'CVs screened for live hosts' },
      ],
      charts: [
        { title: 'TikTok Shop GMV per month', prefix: 'Rp ', suffix: 'M', decimals: 2, data: [['Nov 2025', 60.99], ['Dec 2025', 65.95], ['Jan 2026', 81.63]], note: 'Source: TikTok Shop seller dashboard. Screenshots are in the evidence section below.' },
        { title: 'Products sold per month', decimals: 0, data: [['Nov 2025', 747], ['Dec 2025', 827], ['Jan 2026', 1070]] },
      ],
      gallery: [
        { src: '/images/projects/youthentic/gmv-nov-2025.webp', caption: 'TikTok Shop dashboard, Nov 2025: GMV Rp 60.99M, 747 sold' },
        { src: '/images/projects/youthentic/gmv-dec-2025.webp', caption: 'Dec 2025: GMV Rp 65.95M, 827 sold' },
        { src: '/images/projects/youthentic/gmv-jan-2026.webp', caption: 'Jan 2026: GMV Rp 81.63M, 1,070 sold' },
        { src: '/images/projects/youthentic/raffi-campaign.webp', caption: 'Celestial Drift campaign content with Raffi Ahmad' },
        { src: '/images/projects/youthentic/aeris-teaser.webp', caption: 'AERIS launch teaser' },
        { src: '/images/projects/youthentic/product-shot.webp', caption: 'Product content shot' },
        { src: '/images/projects/youthentic/live-studio.webp', caption: 'TikTok Live 9.9 session with the host team' },
      ],
    },
  },
  {
    slug: 'stimuler',
    kind: 'marketing',
    title: 'Stimuler',
    category: 'Short-form content across three platforms',
    year: 'Feb 2026 – Present',
    result: '1.4M+ views on a single reel',
    description: 'Trend-led reels across TikTok, Instagram and YouTube for an English-speaking app: 1.1M views in 30 days, with 97% of reach from non-followers.',
    cover: '/images/projects/stimuler/grid-2.webp',
    caseStudy: {
      challenge: "Turn an English-speaking app's short-form channels into a steady source of reach.",
      role: 'Content Editor and Data-Driven Content Creator, remote',
      summary: 'Stimuler is an AI English-speaking coach. I run short-form video end to end (trend research, ideation, scripting, editing and publishing) across @steven.stimuler on TikTok and @stimuler_ind on Instagram and YouTube.',
      contributions: [
        'Analysed market trends and audience insights to build data-backed hooks and content angles.',
        "Scripted and edited reels adapted to each platform's algorithm: pacing, captions and transitions.",
        'Managed scheduling, uploads and metadata (titles, captions, tags) across three platforms.',
        'Kept a consistent posting cadence and visual storytelling style.',
      ],
      results: [
        { value: '1.4M+', label: 'views on the top reel' },
        { value: '968K', label: 'views and 51K likes on one post' },
        { value: '1.1M', label: 'total views in 30 days' },
        { value: '564K', label: 'accounts reached, 97.3% non-followers' },
      ],
      charts: [
        { title: 'Top reels by views', format: 'compact', data: [['Top reel', 1400000], ['Second', 1200000], ['Third', 968000]], note: 'Lower bounds from post insights (1.4M+, 1.2M+, 968K+).' },
      ],
      gallery: [
        { src: '/images/projects/stimuler/grid-1.webp', caption: 'TikTok grid: reels edited for @steven.stimuler' },
        { src: '/images/projects/stimuler/grid-2.webp', caption: 'Instagram grid, including the 1.3M-view reel' },
        { src: '/images/projects/stimuler/grid-3.webp', caption: 'Recurring formats: hooks, captions, sound design' },
      ],
      links: [
        { label: 'TikTok @steven.stimuler', href: 'https://www.tiktok.com/@steven.stimuler' },
        { label: 'Instagram @stimuler_ind', href: 'https://www.instagram.com/stimuler_ind' },
      ],
    },
  },
  {
    slug: 'natashagan',
    kind: 'marketing',
    title: 'Natasha Gan',
    category: 'Instagram reels for a fashion label',
    year: 'Feb – Apr 2026',
    result: 'A$626K revenue, up 54%',
    description: 'Fashion reels and stories (behind the scenes, testimonials, product shots) that lifted organic reach to 453K views and sales 50% month on month.',
    cover: '/images/projects/natashagan.webp',
    caseStudy: {
      challenge: 'Lift organic reach and sales for an Australian fashion label without paid ads.',
      role: 'Content Editor, remote, Australian fashion brand',
      summary: "Natasha Gan is an Australian womenswear label (natashagan.com.au). I edited Instagram reels and stories tailored to the brand's visual identity, feeding the social campaigns that drive its online store.",
      contributions: [
        "Edited reels and stories matching the brand's aesthetic.",
        'Produced varied formats: behind-the-scenes daily life, customer testimonials and product beauty shots.',
        'Kept visuals and transitions at a quality that highlights the products.',
      ],
      results: [
        { value: 'A$626K', label: 'total revenue, 26 Jan to 16 Feb 2026' },
        { value: '+54%', label: 'revenue against the previous period' },
        { value: '+50%', label: 'sales month on month' },
        { value: '453K', label: 'organic views, no paid ads' },
      ],
      gallery: [
        { src: '/images/projects/natashagan/klaviyo-dashboard.webp', caption: 'Klaviyo business performance: A$626,307 total revenue, up 54%' },
        { src: '/images/projects/natashagan/reels-1.webp', caption: 'Reels grid: 13.5K and 12K views' },
        { src: '/images/projects/natashagan/reels-2.webp', caption: 'Reels grid: 139K, 30.8K and 14.7K views' },
      ],
      links: [
        { label: 'Instagram @natashagan', href: 'https://www.instagram.com/natashagan' },
        { label: 'natashagan.com.au', href: 'https://natashagan.com.au' },
      ],
    },
  },
  {
    slug: 'digiflix',
    kind: 'marketing',
    title: 'Digiflix ID',
    category: 'YouTube scriptwriting',
    year: 'Dec 2025 – Feb 2026',
    result: 'Scripts for a 44.9K-subscriber channel',
    description: 'Long-form documentary-style scripts built on a hook, build-up and payoff structure to hold watch time.',
    cover: '/images/projects/digiflix/channel.webp',
    caseStudy: {
      challenge: 'Keep viewers watching long, documentary-style videos to the end.',
      role: 'Script Writer, remote',
      summary: 'Digiflix ID is a YouTube channel (44.9K subscribers, 61 videos) retelling true-crime and war stories through film. I wrote the scripts.',
      contributions: [
        'Wrote story-driven scripts with a retention-first hook, build-up and payoff structure.',
        'Researched trending topics for accurate, compelling narratives.',
        'Built outlines and story beats to keep pacing tight and cut filler.',
        'Wrote hooks and calls to action to lift audience interaction.',
      ],
      results: [
        { value: '44.9K', label: 'channel subscribers' },
        { value: '61', label: 'videos on the channel' },
      ],
      gallery: [
        { src: '/images/projects/digiflix/channel.webp', caption: 'Digiflix ID channel: Sicario, Perang Salib, Deepwater Horizon' },
      ],
    },
  },
  {
    slug: 'kokoparfum',
    kind: 'marketing',
    title: 'KokoParfum',
    category: 'TikTok and Instagram editing',
    year: 'Apr 2026 – Present',
    result: 'Weekly delivery since Apr 2026',
    description: "Raw footage to finished short-form video: hooks, pacing, captions and sound design, in the creator's own voice.",
    caseStudy: {
      challenge: "Turn raw footage into retention-first videos in the creator's own voice, every week.",
      role: 'Content Editor, remote, Jakarta',
      summary: "KokoParfum is a perfume creator on TikTok and Instagram. I turn raw footage into fast-paced, retention-first videos while keeping the creator's style and branding intact.",
      contributions: ['Footage selection, hook and storytelling flow.', 'Captions, sound design, transitions and final delivery.'],
      links: [{ label: 'TikTok @kokoparfum', href: 'https://www.tiktok.com/@kokoparfum' }],
    },
  },
  {
    slug: 'jackarmy',
    kind: 'marketing',
    title: 'JackArmy & Araulla',
    category: 'TikTok market analysis',
    year: 'Oct – Dec 2025',
    result: 'Live procedures and campaign playbook for 2 brands',
    description: 'Competitor and prime-time analysis turned into campaign mechanics, a posting strategy and a cleaner live-studio workflow.',
    caseStudy: {
      challenge: 'Find the formats, trends and posting times that fit two TikTok brands.',
      role: 'TikTok Market Analyst, Bogor',
      summary: 'Market research for two TikTok brands: which formats, trend angles and posting times fit their audience, then turned into concrete campaign concepts and live-studio procedures.',
      contributions: [
        'Analysed prime time, competitor strategy and high-performing content patterns.',
        'Built event and campaign concepts: mechanics, promo timing and content direction.',
        'Recommended live-studio workflow and setup improvements.',
      ],
    },
  },
  {
    slug: 'fair-price-finder',
    kind: 'tech',
    title: 'Fair Price Finder',
    category: 'AI price estimation for freelance work',
    year: 'Feb – Aug 2026',
    result: 'Live in public beta',
    live: 'https://fair-price-finder.vercel.app',
    stack: ['TensorFlow', 'FastAPI', 'Python'],
    description: 'A live AI platform that gives freelancers and clients in Indonesia a fair price range for a service, from its category, skills and duration. I worked on the AI side.',
    cover: '/images/projects/fair-price-finder/home.webp',
    caseStudy: {
      challenge: 'Freelancers and clients in Indonesia have no reliable reference for a fair price.',
      role: 'AI Engineer in a team of six, capstone of Coding Camp 2026 powered by DBS Foundation',
      summary: 'Fair Price Finder estimates a fair price range for freelance services in Indonesia from the service category, the skills involved and the project duration. It is the capstone of team CC26-PSU164 in the DBS Foundation Coding Camp, open source and live in public beta. I was one of the two AI engineers, working on the AI side of the platform.',
      contributions: [
        'Worked on the AI side: a deep learning model in TensorFlow, trained on Indonesian freelance market data.',
        'The model sits behind a FastAPI service that the web app calls for every estimate.',
        'Each estimate returns three figures for negotiation: a lower bound, a median and an upper bound.',
      ],
      results: [
        { value: 'Live', label: 'public beta, free to use' },
        { value: '6', label: 'team members: 2 AI engineers, 2 data scientists, 2 full-stack developers' },
        { value: '3', label: 'figures per estimate: lower bound, median, upper bound' },
      ],
      gallery: [
        { src: '/images/projects/fair-price-finder/home.webp', caption: 'Live site: landing page' },
        { src: '/images/projects/fair-price-finder/estimator.webp', caption: 'Estimator: category, skills and duration in, fair price range out' },
        { src: '/images/projects/fair-price-finder/about.webp', caption: 'About page: the problem and the team' },
      ],
      links: [
        { label: 'Source code on GitHub', href: 'https://github.com/ouchycode/fair-price-finder' },
      ],
    },
  },
  {
    slug: 'elite-scrim',
    kind: 'tech',
    title: 'Elite Scrim',
    category: 'Esports team and tournament platform',
    year: 'Jan – Jul 2026',
    result: 'Course project, role-based access',
    stack: ['Laravel', 'PHP'],
    description: 'Role-based esports platform that helps players discover teams, manage recruitment and coordinate scrims and tournaments.',
    cover: '/images/projects/elite-scrim/dashboard.webp',
    caseStudy: {
      challenge: 'Players need one place to find teams, manage recruitment and coordinate scrims.',
      role: 'Course project, Petra Christian University, with Allan Jeremy',
      summary: 'A role-based esports platform that helps players discover teams, manage recruitment and coordinate scrims and tournaments, with dashboards for squads, applicants and moderation.',
      gallery: [
        { src: '/images/projects/elite-scrim/dashboard.webp', caption: 'Squad dashboard and moderation view' },
      ],
      links: [{ label: 'GitHub profile', href: 'https://github.com/evansswork' }],
    },
  },
  {
    slug: 'spaceshare',
    kind: 'tech',
    title: 'SpaceShare',
    category: 'Parking rental web platform',
    year: 'May – Jun 2026',
    result: 'Course project, map search and bookings',
    stack: ['Laravel', 'Tailwind CSS'],
    description: 'Web platform connecting parking-space owners with drivers looking for a spot: map search, bookings and a host dashboard.',
    cover: '/images/projects/spaceshare/map-dashboard.webp',
    caseStudy: {
      challenge: 'Drivers need parking spots while owners have spaces sitting unused.',
      role: 'Course project, Petra Christian University, with Allan Jeremy and Jonathan',
      summary: 'A web-based parking rental platform that connects parking-space owners (hosts) with drivers looking for a spot: drivers search on a map, hosts manage listings from a dashboard.',
      gallery: [
        { src: '/images/projects/spaceshare/map-dashboard.webp', caption: 'Map search and host dashboard' },
      ],
      links: [{ label: 'GitHub profile', href: 'https://github.com/evansswork' }],
    },
  },
];
