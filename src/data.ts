// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: 'Sameer Saleem',
  role: 'Social Media Manager & Content Creator | Video Editing · AI UGC',
  tagline:
    'Short-form video, AI UGC ads, and performance creative that stops the scroll — and sells. Averaging 20K+ organic views per video across TikTok, Instagram Reels, and YouTube Shorts.',
  location: 'Karachi, Pakistan · Remote',
  availability: 'Available for freelance and remote roles',
  email: 'sameersaleem0215@gmail.com',
  phone: '+92 316 2508836',
  whatsapp: 'https://wa.me/923162508836',
  linkedin: 'https://www.linkedin.com/in/sameersaleem-smm/',
  instagram: 'https://www.instagram.com/sameerkikahani',
  instagramHandle: '@sameerkikahani',
  youtubeSameerKiKahani: 'https://www.youtube.com/@sameerkikahani',
  photo: '/sameer-photo.jpg',
  cv: '/Sameer_Saleem_CV.pdf',
  about: [
    'Computer Science graduate and Social Media Executive specializing in short-form video creation, high-ROAS AI UGC Meta Ads, and performance marketing strategy.',
    'I drive organic reach across TikTok, Instagram Reels, and YouTube Shorts while building direct-response AI video creatives that scale eCommerce revenue. My generative AI toolstack — Claude, Grok, Gemini, Google Flow, and CapCut — powers automated content pipelines, search-SEO discoverability, and global eCommerce account management.',
    'On LinkedIn I manage Instagram, TikTok, YouTube, and Facebook for brands; on my own channels I publish mini-vlogs, historical facts, AI cartoon comedy, and cinematic AI ads for premium brands.',
  ],
  stats: [
    { value: '20K+', label: 'Avg. organic views / video' },
    { value: '675', label: 'Instagram followers · 3 channels' },
    { value: '3', label: 'Instagram channels' },
    { value: '1.4K', label: 'Likes on the top reel' },
  ],
};

export interface Channel {
  title: string;
  handle: string;
  category: string;
  description: string;
  followers: string;
  result: string;
  tech: string;
  link: string;
  thumbnail: string; // '' = branded gradient header (no photo)
}

export const channels: Channel[] = [
  {
    title: 'Sameer Ki Kahani',
    handle: '@sameerkikahani',
    category: 'Instagram · Mini-vlogs & Historical Facts',
    description:
      "Sameer's own creator channel — History Facts and MiniVlogs, with a new video every Monday, Wednesday, and Friday. Structured short-form storytelling averaging 20K+ views per video (per CV).",
    followers: '464 followers',
    result: 'Top reel: 1.4K likes · 20K+ avg. organic views/video',
    tech: 'Instagram Reels, CapCut, Short-form Storytelling, Caption SEO',
    link: 'https://www.instagram.com/sameerkikahani',
    thumbnail: '/thumbnails/channel-sameerkikahani.jpg',
  },
  {
    title: 'Fitoori Toons',
    handle: '@fitooritoons',
    category: 'Instagram · AI Cartoon Comedy',
    description:
      'AI cartoon comedy and stories — “Ulti duniya, food drama & funny animals. Thoda Fitoor, Full Masti!” A new reel every day, scripted with Claude and paced in CapCut.',
    followers: '210 followers',
    result: 'Top reel: 959 likes · daily AI comedy shorts',
    tech: 'Claude, CapCut, AI Animation, Instagram Reels',
    link: 'https://www.instagram.com/fitooritoons',
    thumbnail: '/thumbnails/channel-fitooritoons.jpg',
  },
  {
    title: 'HookFrame',
    handle: '@hookframe8',
    category: 'Instagram · Cinematic AI Ads',
    description:
      'Cinematic AI ads for premium brands — beauty, perfume, skincare, and jewellery. “Hooks that stop the scroll.” Sameer’s newest channel, showcasing AI UGC ad concepts brands can commission.',
    followers: '1 follower · just launched',
    result: 'New channel · AI ad concepts for premium brands',
    tech: 'AI UGC, Google Flow, Gemini, CapCut, Meta Ads Creative',
    link: 'https://www.instagram.com/hookframe8',
    thumbnail: '/thumbnails/channel-hookframe8.jpg',
  },
  {
    title: 'Rise and Fall Urdu',
    handle: '@RiseAndFallUrdu',
    category: 'YouTube · AI Documentary Series',
    description:
      "AI-generated documentary video series featuring custom AI scripting, historical narratives, and AI visual assets (featured in Sameer's CV).",
    followers: '',
    result: '',
    tech: 'YouTube, AI Scripting, AI Visuals, Documentary Storytelling',
    link: 'https://www.youtube.com/@RiseAndFallUrdu',
    thumbnail: '/thumbnails/youtube-riseandfall.jpg',
  },
];

export interface Reel {
  channel: string;
  title: string;
  likes: string;
  comments: string;
  date: string;
  link: string;
  thumbnail: string;
}

// Six highest-liked reels (ranked by likes — Instagram hides view counts).
export const reels: Reel[] = [
  {
    channel: '@sameerkikahani',
    title: 'Best Thing To Buy In 5 Riyal 💸💫',
    likes: '1.4K likes',
    comments: '4 comments',
    date: '25 Aug 2026',
    link: 'https://www.instagram.com/reel/DcelqiGO1Xw/',
    thumbnail: '/thumbnails/reel-DcelqiGO1Xw.jpg',
  },
  {
    channel: '@fitooritoons',
    title: 'Aapke Papa bhi Wi-Fi password chhupaate hain? 😂📶 — Chintu vs Papa EP 5',
    likes: '959 likes',
    comments: '10 comments',
    date: '24 Oct 2026',
    link: 'https://www.instagram.com/reel/De4Sbz5zT7q/',
    thumbnail: '/thumbnails/reel-De4Sbz5zT7q.jpg',
  },
  {
    channel: '@fitooritoons',
    title: 'Har Papa: “Main tumhari umar mein topper tha” 😤 Dadi: report card nikalti hai 💀😂',
    likes: '898 likes',
    comments: '9 comments',
    date: '20 Oct 2026',
    link: 'https://www.instagram.com/reel/Det77mYThIx/',
    thumbnail: '/thumbnails/reel-Det77mYThIx.jpg',
  },
  {
    channel: '@sameerkikahani',
    title: 'Dates Market Near Masjid e Nabwi 💫❤️',
    likes: '566 likes',
    comments: '1 comment',
    date: '26 Aug 2026',
    link: 'https://www.instagram.com/reel/DcgsIc5uHYe/',
    thumbnail: '/thumbnails/reel-DcgsIc5uHYe.jpg',
  },
  {
    channel: '@sameerkikahani',
    title: 'Pakistani Restaurant In Medina 💫❤️',
    likes: '476 likes',
    comments: '',
    date: '26 Aug 2026',
    link: 'https://www.instagram.com/reel/DchClKruM0a/',
    thumbnail: '/thumbnails/reel-DchClKruM0a.jpg',
  },
  {
    channel: '@fitooritoons',
    title: 'Ye dabba humse zyada ghooma hai 😂🎁 — Soan Papdi relative skit',
    likes: '107 likes',
    comments: '1 comment',
    date: '27 Oct 2026',
    link: 'https://www.instagram.com/reel/De__vLSTaWn/',
    thumbnail: '/thumbnails/reel-De__vLSTaWn.jpg',
  },
];

// Extra reels shown when their channel filter is selected.
export const extraReels: Reel[] = [
  {
    channel: '@hookframe8',
    title: 'Real skin or AI? 👀 This whole ad was made with AI — HookFrame concept ad',
    likes: '2 likes',
    comments: '',
    date: '24 Nov 2026',
    link: 'https://www.instagram.com/reel/DgIHo27iWB4/',
    thumbnail: '/thumbnails/reel-DgIHo27iWB4.jpg',
  },
  {
    channel: '@hookframe8',
    title: 'Party in 30 minutes and my nails said no — VELVETA press-ons AI ad',
    likes: '1 like',
    comments: '',
    date: '7 Dec 2026',
    link: 'https://www.instagram.com/reel/Dgph6hXu638/',
    thumbnail: '/thumbnails/reel-Dgph6hXu638.jpg',
  },
  {
    channel: '@hookframe8',
    title: 'Gift season is here ✨ AI-made concept ad for a jewellery brand',
    likes: '1 like',
    comments: '',
    date: '1 Dec 2026',
    link: 'https://www.instagram.com/reel/DgaFl61i69z/',
    thumbnail: '/thumbnails/reel-DgaFl61i69z.jpg',
  },
];

export const services = [
  {
    title: 'Social Media Management',
    description:
      'End-to-end management of Instagram, TikTok, YouTube, and Facebook — content calendars, posting schedules, and audience growth built on analytics, not guesswork.',
    deliverables: [
      'Content calendar & posting schedule',
      'Caption and hashtag SEO',
      'Audience performance tracking',
      'Channel thumbnail design',
    ],
  },
  {
    title: 'AI UGC Meta Ads',
    description:
      'Direct-response AI user-generated content ads for eCommerce brands — scripted, generated, and edited to drive CTR and sales conversions.',
    deliverables: [
      'AI UGC video ad creatives',
      'Hook and script variations',
      'Meta Ads Manager campaign support',
      'ROAS-focused creative testing',
    ],
  },
  {
    title: 'Short-Form Video Editing',
    description:
      'Reels, TikToks, and YouTube Shorts edited for retention — strong hooks, tight pacing, captions, and motion that keeps viewers watching.',
    deliverables: [
      'Instagram Reels & TikTok editing',
      'YouTube Shorts',
      'Captions, hooks & pacing',
      'CapCut motion editing',
    ],
  },
  {
    title: 'AI Content Pipelines',
    description:
      'Automated generative-AI workflows — scripting in Claude/Grok, visuals and B-roll in Gemini & Google Flow, assembly in CapCut.',
    deliverables: [
      'AI scriptwriting workflows',
      'AI video & B-roll generation',
      'Automated content pipelines',
      'Prompt engineering',
    ],
  },
  {
    title: 'Content Strategy & SEO',
    description:
      'Titles, captions, and hashtag structures optimized for search discoverability across TikTok, Instagram, and Google AI summaries.',
    deliverables: [
      'Hashtag & caption SEO',
      'Social search discoverability',
      'Content strategy',
      'Performance reporting',
    ],
  },
  {
    title: 'TikTok Shop & eCommerce Support',
    description:
      'TikTok Seller account management (UK market), affiliate outreach, and store optimization to grow product discoverability and revenue.',
    deliverables: [
      'TikTok Seller account management',
      'Affiliate marketing outreach',
      'Product discoverability optimization',
      'CTR & campaign analytics',
    ],
  },
];

export const skills = [
  { name: 'AI UGC Meta Video Ads', category: 'Performance Marketing' },
  { name: 'Meta Ads Manager & ROAS Scaling', category: 'Performance Marketing' },
  { name: 'Google Flow, Gemini, Claude & Grok', category: 'Generative AI Tools' },
  { name: 'CapCut Video Editing', category: 'Social Media & Video' },
  { name: 'TikTok, Reels & Shorts Growth', category: 'Social Media & Video' },
  { name: 'Hashtag & Caption SEO', category: 'SEO & Content Optimization' },
  { name: 'TikTok Seller & Affiliate Marketing', category: 'E-Commerce Operations' },
];

export const experience = [
  {
    role: 'Social Media Executive & AI Content Specialist',
    company: 'Self-Managed / Freelance',
    location: 'Remote',
    period: 'June 2024 — Present',
    description:
      'Script, generate, and edit high-converting AI UGC Meta Ads for eCommerce clients. Own end-to-end short-form video production across TikTok, Instagram Reels, and YouTube Shorts, averaging 20K+ organic views per mini-vlog. Architect generative AI workflows and optimize titles, captions, and hashtags for search discoverability.',
  },
  {
    role: 'E-Commerce Virtual Assistant — TikTok Seller (UK Market)',
    company: 'TikTok Seller Account',
    location: 'Remote',
    period: 'January 2024 — December 2025',
    description:
      'Managed and optimized UK TikTok Seller accounts to increase product discoverability and store revenue. Ran affiliate marketing outreach campaigns and tracked CTR and performance metrics to optimize store operations.',
  },
  {
    role: 'BS Computer Science · Certified Social Media Marketer',
    company: 'Sir Syed University, Karachi',
    location: 'Karachi, Pakistan',
    period: '2019 — 2023 · Certification May 2025',
    description:
      'Bachelor of Science in Computer Science, with a Social Media Marketing certification issued May 2025. Technical foundations in prompt engineering, algorithmic logic, and content pipeline automation.',
  },
];
