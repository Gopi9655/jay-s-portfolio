// Central content + asset map for the portfolio.
// Media files live in /public/portfolio-addons — update paths here if assets change.

export const siteMeta = {
  fullName: 'Jay Prakash Chakara',
  firstName: 'Jay Prakash',
  lastName: 'Chakara',
  location: 'Coventry, UK',
  email: 'jayprakash11126@gmail.com',
  cvHref: '/portfolio-addons/Jay_XR_Developer_Enhanced_2.pdf',
  cvFileName: 'Jay_XR_Developer_Enhanced_2.pdf',
  linkedinUrl: 'https://www.linkedin.com/in/chakara-jay-prakash-70b817357/',
}

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Media', href: '#media' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export const roles = [
  'XR / AR-VR Developer',
  'Emotional XR Designer',
  'Healthcare XR Specialist',
  'Immersive Storytelling Designer',
  'Spatial Computing Developer',
]

export const about = {
  eyebrow: 'About',
  heading: 'Designing feeling into immersive space',
  paragraph:
    "I work end-to-end across immersive VR and AR development — from concept, environment design, and world-building through to implementation and optimisation. My practice blends storytelling with user-centred design, with a growing focus on emotional and healthcare XR: experiences that support wellbeing, memory, and human connection.",
  tags: ['Creativity', 'Collaboration', 'Critical Thinking'],
  education: [
    {
      period: '2025 – 2026',
      periodColor: 'text-purple',
      title: 'MA Virtual and Augmented Reality',
      place: 'Coventry University, UK',
    },
    {
      period: '2020 – 2024',
      periodColor: 'text-coral',
      title: 'BTech Computer Science and Engineering',
      place: 'GITAM University, India',
    },
    {
      period: 'Professional Training',
      periodColor: 'text-mint-deep',
      title: 'UI/UX and AR/UX Design',
      place: 'Designerrs Academy',
    },
  ],
}

// --- Media asset registry -------------------------------------------------
// One entry per file in /public/portfolio-addons, keeping the original
// (pre-normalisation) filename so project titles can be matched against it.
export const mediaAssets = {
  videos: [
    { id: 'show-reel', label: 'Main Showreel', src: '/portfolio-addons/show-reel.mp4', sourceName: 'Show Reel' },
    { id: 'last-signal-video', label: 'Last Signal', src: '/portfolio-addons/last-signal.mp4', sourceName: 'Last Signal' },
    { id: 'uncanny-winterland-video', label: 'The Uncanny Winterland', src: '/portfolio-addons/the-uncanny-winterland.mp4', sourceName: 'The Uncanny Winterland' },
    { id: 'ar-storytelling-app-video', label: 'AR Storytelling Application', src: '/portfolio-addons/ar-storytelling-application.mp4', sourceName: 'AR story telling Application' },
  ],
  photos: [
    { id: 'photo-1', label: 'Photo 1', src: '/portfolio-addons/photo-1.png', sourceName: 'Photo 1' },
    { id: 'photo-2', label: 'Photo 2', src: '/portfolio-addons/photo-2.png', sourceName: 'Photo 2' },
    { id: 'photo-3', label: 'Photo 3', src: '/portfolio-addons/photo-3.png', sourceName: 'Photo 3' },
    { id: 'photo-4', label: 'Photo 4', src: '/portfolio-addons/photo-4.png', sourceName: 'Photo 4' },
    { id: 'senior-cab-service', label: 'Senior Cab Service', src: '/portfolio-addons/senior-cab-service.png', sourceName: 'Senior Cab Service' },
    { id: 'full-grown', label: 'AR Storytelling Gallery: Full Grown', src: '/portfolio-addons/ar-storytelling-gallery-full-grown.png', sourceName: 'AR Storytelling Gallery Full Grown' },
  ],
}

// Lowercase, strip the extension, and drop every non-alphanumeric character
// (spaces, hyphens, underscores, colons, ...) so "AR story telling
// Application.MP4" and "AR Storytelling Application" compare equal.
export function normalizeName(value) {
  return value
    .toLowerCase()
    .replace(/\.[a-z0-9]{2,4}$/i, '')
    .replace(/[^a-z0-9]+/g, '')
}

// Matches if either normalized string contains the other.
export function matchAssetByName(title, assets) {
  const normTitle = normalizeName(title)
  return (
    assets.find((asset) => {
      const normAsset = normalizeName(asset.sourceName)
      return normAsset.includes(normTitle) || normTitle.includes(normAsset)
    }) ?? null
  )
}

// Resolves the media for a project: exact video name match, then exact photo
// name match, then a curated fallback id (used when no filename overlaps the
// project title closely enough to auto-match).
function resolveProjectMedia(title, fallbackAssetId) {
  const videoMatch = matchAssetByName(title, mediaAssets.videos)
  if (videoMatch) return { type: 'video', ...videoMatch }

  const photoMatch = matchAssetByName(title, mediaAssets.photos)
  if (photoMatch) return { type: 'image', ...photoMatch }

  const fallbackVideo = mediaAssets.videos.find((v) => v.id === fallbackAssetId)
  if (fallbackVideo) return { type: 'video', ...fallbackVideo }

  const fallbackPhoto = mediaAssets.photos.find((p) => p.id === fallbackAssetId)
  if (fallbackPhoto) return { type: 'image', ...fallbackPhoto }

  return null
}

const projectDefs = [
  {
    id: 'last-signal',
    index: '01',
    featured: true,
    variant: 'default',
    badges: [{ label: 'Solo Developer', tone: 'purple' }, { label: 'VR', tone: 'neutral' }],
    title: 'Last Signal',
    description:
      "Story-driven VR experience following a survivor's fight against an alien threat. Managed the full lifecycle from concept and environment design to implementation, with VFX and Vicon motion capture for immersion and realistic character interaction.",
    tags: ['Unity (URP/HDRP)', 'C#', 'Blender', 'Vicon Motion Capture', 'VFX', 'Meta Quest'],
    // Auto-matches last-signal.mp4 by name.
    fallbackAssetId: 'last-signal-video',
  },
  {
    id: 'uncanny-winterland',
    index: '02',
    featured: false,
    variant: 'default',
    badges: [{ label: 'Environment Designer & AR/VR Developer', tone: 'purple' }],
    title: 'The Uncanny Winterland',
    description:
      'Collaborative VR amusement-park experience built with a multidisciplinary team — environment design, world-building, and interactive implementation in Unity, optimised for Meta VR platforms.',
    tags: ['Unity', 'C#', 'Blender', 'Meta Quest'],
    // Auto-matches the-uncanny-winterland.mp4 by name.
    fallbackAssetId: 'uncanny-winterland-video',
  },
  {
    id: 'full-grown',
    index: '03',
    featured: false,
    variant: 'client',
    badges: [{ label: 'Client Project', tone: 'coral-solid' }],
    title: 'AR Storytelling Gallery: Full Grown',
    description:
      'AR storytelling gallery turning the furniture-growing process into an immersive journey through interactive storytelling and virtual exhibition design.',
    tags: ['AR', 'Unity', 'Figma', 'Interaction Design'],
    // Auto-matches ar-storytelling-gallery-full-grown.png by name.
    fallbackAssetId: 'full-grown',
  },
  {
    id: 'ar-storytelling-app',
    index: '04',
    featured: false,
    variant: 'default',
    badges: [{ label: 'AR/UX Designer & Developer', tone: 'mint' }],
    title: 'AR Storytelling Application',
    description:
      'Educational AR storytelling app creating engaging, interactive learning experiences for children, applying UI/UX and AR/UX principles.',
    tags: ['AR', 'UI/UX Design', 'AR/UX Design', 'Figma', 'Unity'],
    // Auto-matches ar-storytelling-application.mp4 by name.
    fallbackAssetId: 'ar-storytelling-app-video',
  },
  {
    id: 'senior-cab-service',
    index: '05',
    featured: false,
    variant: 'default',
    badges: [{ label: 'UI/UX Designer', tone: 'purple' }],
    title: 'Senior Cab Service App',
    description:
      'Accessible, simple ride-booking app for senior citizens, grounded in user-centred research with elderly users.',
    tags: ['UI/UX Design', 'Figma', 'User Research', 'Accessibility'],
    // Auto-matches senior-cab-service.png by name.
    fallbackAssetId: 'senior-cab-service',
  },
]

export const projects = projectDefs.map((project) => ({
  ...project,
  media: resolveProjectMedia(project.title, project.fallbackAssetId),
}))

export const media = {
  eyebrow: 'Media',
  heading: 'Showcase',
  subheading: 'Photos, showreel footage, and project video from across Jay’s XR work.',
}

export const skills = [
  {
    title: 'Technical',
    accent: 'purple',
    items: ['Unity (URP/HDRP)', 'C#', 'Blender', 'Vicon Motion Capture', 'Meta Quest Development', 'Figma', 'Python'],
  },
  {
    title: 'Design & Creative',
    accent: 'coral',
    items: ['UI/UX Design', 'AR/UX Design', 'Immersive Storytelling', 'Environment Design', 'World-Building', 'Visual Composition'],
  },
  {
    title: 'Professional',
    accent: 'mint',
    items: ['Project Lifecycle Management', 'Multidisciplinary Collaboration', 'Client-Facing Communication', 'User Research', 'Adaptability', 'Creative Problem-Solving'],
  },
]

export const contact = {
  eyebrow: 'Contact',
  heading: "Let's build something human together",
  subheading: 'Open to XR roles, collaborations, and client projects — especially in wellbeing and healthcare.',
}
