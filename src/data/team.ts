export interface TeamMember {
  id: string;
  name: string;
  role: string;
  description: string;
  color: 'primary' | 'secondary' | 'tertiary';
  skills: string[];
  videoUrl: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: 'elias-rostova',
    name: 'Dhia Amairi',
    role: 'Creative Director',
    description: 'Visionary leader shaping the spatial design language of the Amairi. Specializes in breaking grid systems and establishing high-energy digital editorial aesthetics.',
    color: 'primary',
    skills: ['Immersive Art Direction', 'Spatial UX Aesthetics', 'Digital Brand Ecosystems'],
    videoUrl: 'https://videos.pexels.com/video-files/3129671/3129671-hd_1920_1080_30fps.mp4'
  },
  {
    id: 'marcus-chen',
    name: 'Khaire Bou',
    role: 'Technical Lead',
    description: 'Architecting the unseen structure. Ensuring seamless performance across complex volumetric interfaces and real-time data systems.',
    color: 'secondary',
    skills: ['Complex Systems Architecture', 'WebGL Rendering Engines', 'Real-time Performance Optimization'],
    videoUrl: 'https://videos.pexels.com/video-files/3141210/3141210-hd_1920_1080_25fps.mp4'
  },
  {
    id: 'samuel-jenkins',
    name: 'Mohemed Jrad',
    role: 'Motion Designer',
    description: 'Crafting micro-interactions that breathe life into static interfaces. Expert in choreographing complex animation sequences that guide user attention.',
    color: 'tertiary',
    skills: ['Cinematic Micro-Interactions', 'Fluid Interface Choreography', 'Advanced GSAP Sequences'],
    videoUrl: 'https://videos.pexels.com/video-files/3163534/3163534-hd_1920_1080_30fps.mp4'
  },
  {
    id: 'david-kosta',
    name: 'Malek Amairi',
    role: '3D Spatial Artist',
    description: 'Building the volumetric worlds that define the Amairi aesthetic. From abstract geometric compositions to photorealistic product visualizations.',
    color: 'primary',
    skills: ['Volumetric World Building', 'Photorealistic Shaders', 'Abstract 3D Modeling'],
    videoUrl: 'https://videos.pexels.com/video-files/3571264/3571264-hd_1920_1080_30fps.mp4'
  }
];

export const capabilities = [
  {
    title: 'Website Development',
    description: 'From editorial portfolios to complex e-commerce platforms. Every pixel is intentional.',
    icon: 'language'
  },
  {
    title: 'Web Applications',
    description: 'Full-stack applications built with modern frameworks. Real-time, responsive, and resilient.',
    icon: 'dashboard'
  },
  {
    title: 'Mobile Applications',
    description: 'Native and cross-platform experiences for iOS and Android. Gesture-first interaction design.',
    icon: 'phone_iphone'
  },
  {
    title: 'Brand & Identity',
    description: 'Generative and static brand systems. From logo design to complete visual language.',
    icon: 'palette'
  },
  {
    title: '3D & Spatial Design',
    description: 'WebGL, WebXR, and real-time 3D experiences. Pushing the boundaries of what\'s possible in a browser.',
    icon: 'view_in_ar'
  },
  {
    title: 'Design Systems',
    description: 'Scalable component libraries and design tokens that ensure consistency across all touchpoints.',
    icon: 'grid_view'
  },
  {
    title: 'Advertising Production',
    description: 'High-impact digital ads and cinematic commercial content designed to convert in a crowded digital landscape.',
    icon: 'campaign'
  },
  {
    title: 'Social Media Management',
    description: 'Data-driven social strategies and content management to scale your community and brand presence.',
    icon: 'share'
  }
];
