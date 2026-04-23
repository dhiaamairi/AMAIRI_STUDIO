export interface DesignSystemInfo {
  colors: { hex: string; name: string }[];
  fonts: { name: string; role: string; weight: string }[];
  principles: string[];
  borderRadius: string;
  spacing: string;
  accentColor: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  tags: string[];
  description: string;
  challenge: string;
  solution: string;
  client: string;
  role: string;
  platform: string;
  liveUrl?: string;
  iframeUrl?: string;
  imageUrl?: string;
  gallery?: string[];
  codeSnippets: string[];
  stats: { label: string; value: string; description: string }[];
  color: 'primary' | 'secondary' | 'tertiary';
  year: string;
  designSystem?: DesignSystemInfo;
}

export const projects: Project[] = [
  {
    id: 'lescale-bercy',
    title: 'L\'Escale de Bercy',
    subtitle: 'Street Food Chic Platform',
    category: 'Web Application',
    tags: ['React', 'Next.js', 'Framer Motion', 'E-commerce'],
    description: 'A sophisticated digital presence and ordering platform designed for a premium street food establishment in Paris, blending appetite-inducing visuals with seamless user experience.',
    challenge: 'The client needed to elevate the traditional street food experience to match their high-quality Parisian ingredients. The digital ordering platform had to reflect this "chic" identity while ensuring rapid checkout for busy urban customers.',
    solution: 'We crafted an immersive food ordering interface using a deep, cinematic color palette. High-framerate micro-animations make the interactions feel tactile, while the optimized checkout flow reduces cognitive load and purchase friction.',
    client: 'L\'Escale de Bercy',
    role: 'Digital Product Experience',
    platform: 'Web, Mobile',
    iframeUrl: 'https://said-peoject.vercel.app',
    codeSnippets: [
      "Querying MENU_CACHE -> 200 OK",
      "Optimizing BLURHASH for image payload",
      "[Render] CinematicFoodCard mounted",
      "Awaiting Payment Gateway Callback...",
      "Initializing Framer Motion Springs",
      "Prefetching Checkout Chunk... ✅"
    ],
    stats: [
      { label: '35%', value: '35%', description: 'Increase in mobile conversion rates within 30 days.' },
      { label: '1.2s', value: '1.2s', description: 'Average interaction-to-paint latency.' },
      { label: '4.8★', value: '4.8★', description: 'Average rating from digital ordering customers.' }
    ],
    color: 'primary',
    year: '2026',
    designSystem: {
      colors: [
        { hex: '#0B0B0B', name: 'Deep Obsidian' },
        { hex: '#C8956C', name: 'Warm Amber' },
        { hex: '#8B2252', name: 'Rich Burgundy' },
        { hex: '#F5F0EB', name: 'Cream White' },
        { hex: '#1A1A1A', name: 'Card Surface' },
        { hex: '#FF6B35', name: 'CTA Orange' }
      ],
      fonts: [
        { name: 'Space Grotesk', role: 'Display Headlines & Titles', weight: '700' },
        { name: 'Inter', role: 'Body Text & UI Labels', weight: '400–600' },
        { name: 'JetBrains Mono', role: 'Prices & Code Elements', weight: '500' }
      ],
      principles: [
        'Cinematic Food Photography-First Layout',
        'Dark Immersive Atmosphere with Warm Accents',
        'Appetite-Driven Micro-Animations on Hover',
        'Glassmorphic Checkout Flow with Blur Layers',
        'Zero-Friction Mobile Ordering UX'
      ],
      borderRadius: '16px (Cards) / 999px (Buttons)',
      spacing: '8px Grid System with 32px Gutters',
      accentColor: '#C8956C'
    }
  },
  {
    id: 'djerba-food',
    title: 'Djerba Food',
    subtitle: 'The Saffron Narrative',
    category: 'Ordering System',
    tags: ['React Native', 'Node.js', 'Context API', 'Web'],
    description: 'A deeply immersive, dark-aesthetic food delivery platform that emphasizes the rich stories and high-end quality behind every saffron-infused dish.',
    challenge: 'Djerba Food possessed an unparalleled menu but struggled to convey the warmth, spice, and narrative of their dishes through a standard white-label ordering app.',
    solution: 'We engineered a bespoke "Obsidian" ordering engine. Deep blacks and vibrant structural lighting highlight the food photography. The system features a "Dynamic Saffron Concept" where the UI subtly adapts its ambient lighting based on the time of day the user is ordering.',
    client: 'Djerba Culinary Group',
    role: 'Full-Stack Engineering',
    platform: 'Web Application',
    iframeUrl: 'https://djerba-food-app.vercel.app/',
    codeSnippets: [
      "[Svc] Establishing WebSocket: Menu Sync",
      "Theme Engine -> Activating 'Saffron Dark'",
      "Lazy-loading high-res assets...",
      "Validating Geo-Location constraint",
      "Injecting dynamic price modifiers",
      "Order Subgraph => Validated"
    ],
    stats: [
      { label: '40%', value: '40%', description: 'Higher average order value (AOV) compared to legacy system.' },
      { label: 'O(1)', value: 'O(1)', description: 'Time complexity for category filtering.' },
      { label: 'Zero', value: 'Zero', description: 'Downtime during peak dinner rushes.' }
    ],
    color: 'secondary',
    year: '2026',
    designSystem: {
      colors: [
        { hex: '#0B0B0B', name: 'Obsidian Black' },
        { hex: '#D4A24C', name: 'Saffron Gold' },
        { hex: '#141414', name: 'Dark Slate' },
        { hex: '#F5E6C8', name: 'Warm Parchment' },
        { hex: '#2A1810', name: 'Spice Brown' },
        { hex: '#E8C547', name: 'Highlight Gold' }
      ],
      fonts: [
        { name: 'Outfit', role: 'Display Headlines & Hero Text', weight: '600–800' },
        { name: 'Inter', role: 'Body Copy & Navigation Labels', weight: '400–600' },
        { name: 'Space Mono', role: 'Prices & Status Indicators', weight: '500' }
      ],
      principles: [
        'Saffron-Infused Color DNA Throughout UI',
        'Time-of-Day Adaptive Theme Engine',
        'Zero-Friction Ordering Flow (3-Tap Checkout)',
        'Hand-Crafted Component Architecture',
        'Cinematic Dark Mode with Warm Ambient Glows'
      ],
      borderRadius: '24px (Cards) / 999px (Pills & CTAs)',
      spacing: '8px Base Grid with Dynamic Gutters',
      accentColor: '#D4A24C'
    }
  },
  {
    id: 'edropo-v2',
    title: 'Edropo V2',
    subtitle: 'Global Commerce Intelligence',
    category: 'SaaS Ecosystem',
    tags: ['Three.js', 'WebSockets', 'GraphQL', 'Analytics'],
    description: 'An advanced intelligence layer for global e-commerce management. Edropo V2 serves as a centralized nervous system for scaling enterprise logistics and storefront data.',
    challenge: 'Enterprise users were drowning in disjointed data dashboards. Edropo required a unified, hyper-responsive control center that could visualize complex supply chain graphs without overwhelming the user.',
    solution: 'We built a kinetic command center. Data visualization became deeply structural—utilizing multi-layered data maps and real-time WebGL heatmaps. Important alerts fracture the normal flow to demand attention, while ambient data smoothly scrolls in the periphery.',
    client: 'Edropo Technologies',
    role: 'Architect & UI Developer',
    platform: 'Web SaaS',
    iframeUrl: 'https://edropo-v2.vercel.app/',
    codeSnippets: [
      "> AUTH_TOKEN Verified. Initializing Neural Link.",
      "[GraphQL] Subscription mapping to Graph_v2",
      "Parsing real-time stream (10k ops/sec)",
      "VRAM Allocated for WebGL Data Shaders",
      "Executing Edge-Function: calculateMargin()",
      "Sys Status: NOMINAL."
    ],
    stats: [
      { label: '10K+', value: '10K+', description: 'Data nodes rendered at 60fps concurrently.' },
      { label: '60%', value: '60%', description: 'Reduction in onboarding time for managers.' },
      { label: 'Global', value: 'Global', description: 'Scale of infrastructure tracking deployed.' }
    ],
    color: 'tertiary',
    year: '2026',
    designSystem: {
      colors: [
        { hex: '#08080C', name: 'Void Black' },
        { hex: '#00F1FE', name: 'Electric Cyan' },
        { hex: '#00D46A', name: 'Data Green' },
        { hex: '#FFB800', name: 'Alert Amber' },
        { hex: '#1E1E2E', name: 'Panel Surface' },
        { hex: '#FF3366', name: 'Critical Red' }
      ],
      fonts: [
        { name: 'Inter', role: 'Primary UI & Dashboard Text', weight: '400–700' },
        { name: 'JetBrains Mono', role: 'Data Tables, Metrics & Code', weight: '400–600' },
        { name: 'Space Grotesk', role: 'Section Headers & Titles', weight: '600–700' }
      ],
      principles: [
        'Real-Time Data Visualization with WebGL',
        'Kinetic Command Center Layout Philosophy',
        'Zero-Latency Data Streaming UX',
        'Edge-to-Edge Immersive Dashboard Design',
        'Ambient Alert System with Fracture Animations'
      ],
      borderRadius: '8px (Data Cards) / 12px (Panels)',
      spacing: '4px Micro-Grid for Data Density',
      accentColor: '#00F1FE'
    }
  },
  {
    id: 'technocold',
    title: 'TechnoCold',
    subtitle: 'Industrial Refrigeration Hub',
    category: 'Corporate Platform',
    tags: ['Next.js', 'Typescript', 'Tailwind', 'B2B'],
    description: 'A premium, trust-building digital portal for a leading industrial refrigeration and climatisation corporation operating across Île-de-France.',
    challenge: 'The industrial B2B sector is notorious for outdated digital presences. TechnoCold needed a digital hub that instantly communicated their modern capability, reliability, and technical supremacy.',
    solution: 'We executed a brutally modern, "Liquid Chrome" design language. The platform utilizes precise typography and subtle frost-glass effects to evoke the physical sensation of cold and efficiency, perfectly aligning with their brand identity.',
    client: 'TechnoCold FR',
    role: 'Web Design & Engineering',
    platform: 'Responsive Web',
    iframeUrl: 'https://technocold.designarena.ai/',
    codeSnippets: [
      "PING: sensors/temperature -> OK",
      "Configuring HVAC Matrix Protocol",
      "Loading industrial grade visuals",
      "Parsing B2B lead generation form",
      "Validating ISO-9001 logic checks",
      "[System] Refrigeration status synced."
    ],
    stats: [
      { label: '2.5x', value: '2.5x', description: 'Increase in organic enterprise leads.' },
      { label: '100', value: '100', description: 'Lighthouse Performance Score achieved.' },
      { label: '< 1s', value: '< 1s', description: 'Largest Contentful Paint across all pages.' }
    ],
    color: 'primary',
    year: '2026',
    designSystem: {
      colors: [
        { hex: '#F8FAFE', name: 'Arctic White' },
        { hex: '#4A90D9', name: 'Frost Blue' },
        { hex: '#2D3748', name: 'Industrial Grey' },
        { hex: '#C0C8D4', name: 'Chrome Silver' },
        { hex: '#E3EDF7', name: 'Ice Surface' },
        { hex: '#1A365D', name: 'Deep Navy' }
      ],
      fonts: [
        { name: 'Space Grotesk', role: 'Display & Corporate Headlines', weight: '600–700' },
        { name: 'Inter', role: 'Body Text & Form Labels', weight: '400–500' },
        { name: 'IBM Plex Mono', role: 'Technical Specs & Data', weight: '400' }
      ],
      principles: [
        'Frost-Glass Surface Materials with Blur Layers',
        'Brutalist Modern Grid System',
        'Thermal Color Mapping for Status Indicators',
        'Industrial-Grade Precision Typography',
        'B2B Trust Architecture with Social Proof'
      ],
      borderRadius: '12px (Panels) / 8px (Input Fields)',
      spacing: '8px Grid with 48px Section Gaps',
      accentColor: '#4A90D9'
    }
  },
  {
    id: 'digital-atelier',
    title: 'The Digital Atelier',
    subtitle: 'Swift Digital Marketplace',
    category: 'UI / UX Prototype',
    tags: ['Figma', 'Stitch Platform', 'Mobile UX', 'E-commerce'],
    description: 'An editorial-first e-commerce framework designed to feel like a premium physical lookbook rather than a rigid digital template. Utilizing intentional asymmetry, tonal layering, and expansive white space.',
    challenge: 'Standard e-commerce templates rely on rigid grids and heavy borders, removing the brand concept soul. The challenge was to architect an environment where boundaries are defined solely through background color shifts and tonal transitions.',
    solution: 'We employed a strict "No-Line" rule alongside dynamic glassmorphism techniques. Inner UI containers stack like fine cotton paper, providing a soft natural lift that guides the user\'s focus entirely towards the product photography rather than UI chrome.',
    client: 'Swift Agency',
    role: 'Lead UI Architect',
    platform: 'iOS, Android Prototype',
    imageUrl: '/aurelian-showcase.png',
    gallery: [
      '/stitch-screens/screen1.png',
      '/stitch-screens/screen2.png',
      '/stitch-screens/screen3.png',
      '/stitch-screens/screen4.png'
    ],
    codeSnippets: [
       "Importing MANROPE typeface geometry...",
       "Layering ambient shadow arrays...",
       "Diffusing strict border outlines...",
       "Injecting Glassmorphic depth filters...",
       "Asymmetry constraints applied.",
       "Validation check: Editorial Flow."
    ],
    stats: [
      { label: '0px', value: '0px', description: 'Opaque hard borders used across the entire system.' },
      { label: '90%', value: '90%', description: 'Reduction in UI noise, prioritizing product photography.' },
      { label: '4', value: '4', description: 'Number of distinct tonal levels used iteratively.' }
    ],
    color: 'secondary',
    year: '2026',
    designSystem: {
      colors: [
        { hex: '#00113a', name: 'Aurelian Navy' },
        { hex: '#775a19', name: 'Soft Gold' },
        { hex: '#131414', name: 'Deep Ink' },
        { hex: '#f8f9fa', name: 'Cotton White' },
        { hex: '#2A2D35', name: 'Tonal Layer 2' },
        { hex: '#E8DCC8', name: 'Warm Linen' }
      ],
      fonts: [
        { name: 'Manrope', role: 'Primary Display & Headlines', weight: '600–800' },
        { name: 'Plus Jakarta Sans', role: 'Secondary Body & Labels', weight: '400–500' }
      ],
      principles: [
        'The "No-Line" Rule (Zero Opaque Borders)',
        'Obsidian Tonal Layering for Depth',
        'Liquid Chrome Glassmorphism',
        'Intentional Asymmetry & White Space'
      ],
      borderRadius: '24px (Cards) / 16px (Buttons)',
      spacing: '8px Base with Asymmetric Margins',
      accentColor: '#775a19'
    }
  },
  {
    id: 'dynamic-social-hub',
    title: 'The Electric Pulse',
    subtitle: 'Dynamic Social Hub',
    category: 'UI / UX Prototype',
    tags: ['Stitch Platform', 'Dark Mode', 'Social Media', 'Mobile UX'],
    description: 'A kinetic social platform that treats the mobile screen as a deep, volumetric stage where content floats in a void. Built around high-energy neon accents, glassmorphism layers, and intentional asymmetry.',
    challenge: 'Traditional social apps rely on sterile, boxy layouts that strip personality from user-generated content. The challenge was to design an experience that feels liquid, alive, and premium — moving beyond utility toward total immersion.',
    solution: 'We architected a "stacked glass" surface philosophy where depth is achieved through tonal layering rather than borders. Ambient neon glows from Cyan and Magenta accents create haptic color reactions, while Spline Sans typography brings editorial authority to every feed card.',
    client: 'Pulse Networks',
    role: 'Senior UI Designer',
    platform: 'iOS, Android Prototype',
    imageUrl: '/electric-pulse-showcase.png',
    gallery: [
      '/social-hub-screens/screen1.png',
      '/social-hub-screens/screen2.png',
      '/social-hub-screens/screen3.png',
      '/social-hub-screens/screen4.png'
    ],
    codeSnippets: [
       "Initializing Electric Pulse render pipeline...",
       "Loading SPLINE_SANS typeface vectors...",
       "Injecting neon ambient shadow arrays...",
       "Glassmorphic depth filters calibrated.",
       "Surface hierarchy: 5 tonal layers active.",
       "Haptic color reactions enabled."
    ],
    stats: [
      { label: '0', value: '0', description: 'Opaque borders used across the entire system.' },
      { label: '80%', value: '80%', description: 'UI rendered in sleek surface and on-surface tones.' },
      { label: '3', value: '3', description: 'High-energy accent colors for Electric Pulse identity.' }
    ],
    color: 'tertiary',
    year: '2026',
    designSystem: {
      colors: [
        { hex: '#00D4FF', name: 'Electric Cyan' },
        { hex: '#FF007A', name: 'Hot Magenta' },
        { hex: '#9D00FF', name: 'Ultraviolet' },
        { hex: '#0e0e12', name: 'Void Black' },
        { hex: '#1A1A2E', name: 'Deep Surface' },
        { hex: '#F0F0F0', name: 'Light Text' }
      ],
      fonts: [
        { name: 'Spline Sans', role: 'Display & Headlines', weight: '600–700' },
        { name: 'Inter', role: 'Body & Labels', weight: '400–500' }
      ],
      principles: [
        '"Stacked Glass" Volumetric Surface Layers',
        'Neon Ambient Shadows (No Black Shadows)',
        'Ghost Border Fallback at 15% Opacity',
        'Haptic Color Reactions on Touch'
      ],
      borderRadius: '20px (Cards) / 999px (Pills)',
      spacing: '8px Grid with Neon Glow Padding',
      accentColor: '#00D4FF'
    }
  }
];
