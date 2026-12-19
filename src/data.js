// Edit this file to update the portfolio content.
export const profile = {
  name: 'Guruprasath K',
  role: 'Unity Developer',
  tagline: 'I build games and VR experiences with Unity and C#.',
  current: 'Unity Developer @ Simtech VR',
  email: 'guruprasath222022@gmail.com',
  phone: '+91 8300662884',
  whatsapp: 'https://wa.me/918300662884',
  github: 'https://github.com/guruprasath20',
  linkedin: 'https://www.linkedin.com/in/guruprasathk2002/',
  youtube: 'https://www.youtube.com/@f4ble109',
  discord: '.guruprasath',
  cv: import.meta.env.BASE_URL + 'Guruprasath_K_CV.pdf', // put your CV PDF in the /public folder with this name
}

export const about = [
  "I'm a Unity Developer who turns ideas into playable, polished, interactive experiences. I work mainly in Unity and C#: gameplay systems, player controls, physics, UI and performance.",
  'Today I build VR experiences at Simtech VR. Before that, I shipped gameplay features as an intern and built my own 2D and 3D games from scratch.',
]

export const stats = [
  { value: '1+', label: 'Years in Unity dev' },
  { value: '4', label: 'Game projects' },
  { value: '2', label: 'Studios worked with' },
]

export const skills = [
  { group: 'Core', items: ['C#', 'Unity Engine', 'Object-Oriented Programming', 'Design Patterns'] },
  { group: 'Unity', items: ['2D & 3D Gameplay', 'Physics', 'Animation Systems', 'AI Scripting', 'UI Toolkit / uGUI'] },
  { group: 'XR & Platforms', items: ['VR Development', 'Android Builds', 'Mobile Touch Controls'] },
  { group: 'Workflow', items: ['Debugging & Profiling', 'Optimization', 'Git & GitHub', 'Gameplay Mechanics', 'Level Design'] },
]

export const experience = [
  {
    role: 'Unity Developer',
    company: 'Simtech VR',
    period: 'Oct 2025 — Present',
    current: true,
    points: [
      'Developing VR applications and interactive experiences in Unity and C#.',
      'Building and refining interaction systems, gameplay logic and UI for VR.',
      'Working with the team on debugging, performance optimization and new features.',
    ],
    tags: ['Unity', 'C#', 'VR', 'Optimization'],
  },
  {
    role: 'Game Development Intern',
    company: 'Lets Game Tech',
    period: 'Jan 2024 — Jun 2024',
    points: [
      'Designed and developed core gameplay mechanics using Unity and C#.',
      'Integrated 2D/3D assets into the game pipeline.',
      'Worked with the team on debugging, optimization and feature implementation.',
    ],
    tags: ['Unity', 'C#', 'Gameplay', 'Debugging'],
  },
]

export const projects = [
  {
    title: 'Exterminator',
    status: 'In development',
    platform: 'Android',
    desc: 'An action-packed Android game with intense combat, multiple weapons and strategic gameplay.',
    features: ['Mobile touch controls', 'Strategic combat system', 'Multiple weapon types', 'Progressive difficulty', 'Offline play'],
    tech: ['Unity', 'C#', 'Android', 'Mobile UI'],
    accent: '#ff4d6d',
  },
  {
    title: 'Zig Zag Runner',
    platform: '3D · PC',
    desc: 'A 3D endless runner: collect diamonds and stay on a procedurally generated zig-zag road.',
    features: ['Procedural road generation', 'Diamond collection', 'High score system', 'Precise movement controls'],
    tech: ['Unity', 'C#', 'Procedural Gen'],
    link: 'https://github.com/guruprasath20/ZigZagRunner',
    accent: '#22d3ee',
  },
  {
    title: 'Pixel Game',
    platform: '2D · PC',
    desc: 'A pixel-art 2D platformer adventure with retro visuals, collectibles and multiple levels.',
    features: ['2D platformer mechanics', 'Collectible system', 'Multiple levels', 'Smooth character controls'],
    tech: ['Unity', 'C#', '2D Physics', 'Animation'],
    link: 'https://github.com/guruprasath20/PixelGame',
    accent: '#a78bfa',
  },
  {
    title: 'Pong',
    platform: '2D · PC',
    desc: 'A classic Pong remake with tight paddle physics and an AI opponent.',
    features: ['Two-player mode', 'AI opponent', 'Ball & paddle physics'],
    tech: ['Unity', 'C#', 'Game AI'],
    link: 'https://github.com/guruprasath20/MyGame',
    accent: '#facc15',
  },
]

export const education = [
  { degree: 'Master of Computer Applications', school: 'Mepco Schlenk Engineering College', period: '2023 — 2025' },
  { degree: 'B.Sc. Computer Science', school: 'Sadakathullah Appa College', period: '2020 — 2023' },
]

export const achievements = [
  { place: '1st', title: 'WWE 2K25 Tournament', where: 'PSG Login 2023 Symposium' },
  { place: '2nd', title: 'NFS Most Wanted Tournament', where: 'PSG Login 2024 Symposium' },
]
