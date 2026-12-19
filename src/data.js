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
  { group: 'Game AI', items: ['Enemy AI Architecture', 'NavMesh / NavMeshAgent', 'Vision · Hearing · Smell Sensing', 'Patrol, Chase & Search'] },
  { group: 'Unity', items: ['2D & 3D Gameplay', 'Physics & Raycasting', 'Animator, Blend Trees, Avatar Masks', 'New Input System', 'Spatial Audio', 'Gizmo Debug Tools'] },
  { group: 'XR & Platforms', items: ['VR Development', 'Android Builds', 'Mobile Touch Controls'] },
  { group: 'Workflow', items: ['Debugging & Profiling', 'Optimization', 'Git & Git LFS', 'Android Profiling','Gameplay Mechanics', 'Level Design'] },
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

// Featured: current game in development
export const featured = {
  title: 'The Visitor',
  status: 'In development',
  genre: 'First-person survival horror · Stealth · Puzzle',
  platform: 'Android · Unity 6',
  role: 'Unity Gameplay Programmer & AI Developer',
  desc: 'You explore an isolated house and garden, solve linked puzzles and try to escape, while the Pig Killer patrols, listens for noise and hunts you room by room. A garden Pig can smell you even when you crouch, and its alarm brings the Killer straight to you.',
  metrics: [
    { value: '60 FPS', label: 'Avg on Android (10-min test)' },
    { value: '57.7', label: '1% low FPS' },
    { value: '1.34s → ms', label: 'Meat-to-AI response' },
    { value: '2', label: 'AIs that talk to each other' },
  ],
  highlights: [
    { title: 'Pig Killer enemy AI', text: 'A modular C# AI that patrols a waypoint graph, sees with FOV checks and raycast occlusion, hears your footsteps, chases you, remembers where it last saw you, searches the area and checks rooms through alternate entrances.' },
    { title: 'Garden Pig animal AI', text: 'A quadruped AI that finds you by sight and by scent. It sniffs, chases and barks, and a boundary check keeps it inside the garden. Crouching hides your footsteps from the Killer but not your scent from the Pig.' },
    { title: 'AI-to-AI alerts', text: 'If the Pig keeps seeing you for about 5 seconds, it sends your location to the Pig Killer. The alert has a cooldown, skips duplicates, expires if unused and waits behind higher-priority events.' },
    { title: 'Meat distraction', text: 'Pick up Meat and throw it with physics, with a SphereCast check for obstructions. The Pig drops the chase, eats for about 10 seconds, then goes back to chasing or patrolling.' },
    { title: 'Mobile player & stealth', text: 'A CharacterController with a virtual joystick, smoothed touch camera, crouching and the New Input System. Moving while standing makes noise the enemy can hear.' },
    { title: 'Animation, audio & tools', text: 'Blend trees, avatar masks so the Pig can bark while running, and 3D spatial audio with variation. Custom Gizmos show what the AI sees, hears and smells.' },
  ],
  tech: ['Unity 6', 'C#', 'NavMesh', 'Game AI', 'Animator', 'New Input System', 'Spatial Audio', 'Android', 'Git LFS'],
  accent: '#ef4444',
}

export const projects = [
  {
    title: 'Zig Zag Runner',
    image: 'projects/zigzag-runner.png',
    platform: '3D · PC',
    desc: 'A 3D endless runner: collect diamonds and stay on a procedurally generated zig-zag road.',
    features: ['Procedural road generation', 'Diamond collection', 'High score system', 'Precise movement controls'],
    tech: ['Unity', 'C#', 'Procedural Gen'],
    link: 'https://github.com/guruprasath20/ZigZagRunner',
    accent: '#22d3ee',
  },
  {
    title: 'Pixel Game',
    image: 'projects/pixel-game.png',
    platform: '2D · PC',
    desc: 'A pixel-art 2D platformer adventure with retro visuals, collectibles and multiple levels.',
    features: ['2D platformer mechanics', 'Collectible system', 'Multiple levels', 'Smooth character controls'],
    tech: ['Unity', 'C#', '2D Physics', 'Animation'],
    link: 'https://github.com/guruprasath20/PixelGame',
    accent: '#a78bfa',
  },
  {
    title: 'Pong',
    image: 'projects/pong.png',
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
