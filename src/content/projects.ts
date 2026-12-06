export type Image = {
  src: string
  alt: string
  width: number
  height: number
}

export type PersonalProject = {
  title: string
  kind: string
  summary: string
  proof: string
  tech: string[]
  codeUrl: string
  tone: 'ground' | 'accent'
  /** "framed" centres a narrow screenshot; "bleed" runs a wide one off the right edge. */
  media: Image & { layout: 'framed' | 'bleed' }
}

export type SchoolProject = {
  title: string
  kind: string
  summary: string
  codeUrl: string
  poster: Image & { position: string }
  video: { src: string; orientation: 'portrait' | 'landscape' }
}

export const personalProjects: PersonalProject[] = [
  {
    title: 'SeeFast',
    kind: 'CLI and desktop app',
    summary:
      "Point it at a project someone else wrote and it tells you what your machine needs and the exact steps to get it running. Offline, and it never runs the project's code while analyzing.",
    proof: 'CI on Linux, macOS and Windows; checked against a 32-repo test corpus.',
    tech: ['TypeScript', 'Node.js', 'Electron'],
    codeUrl: 'https://github.com/ianjohndal5/seefast',
    tone: 'ground',
    media: {
      src: '/media/seefast.webp',
      alt: 'SeeFast desktop panel reading a Laravel and Next.js monorepo',
      width: 480,
      height: 614,
      layout: 'framed',
    },
  },
  {
    title: 'SeamMap',
    kind: 'CLI and VS Code extension',
    summary:
      'Maps a Laravel back end and a Next.js front end into one interactive graph: which component calls which endpoint, which controller handles it, and what it calls next.',
    proof: 'Tested on Firefly III: 1,221 PHP files and 639 routes.',
    tech: ['TypeScript', 'Tree-sitter', 'Cytoscape'],
    codeUrl: 'https://github.com/ianjohndal5/SeamMap',
    tone: 'accent',
    media: {
      src: '/media/seammap.webp',
      alt: 'SeamMap graph linking Laravel controllers, API endpoints and Next.js components',
      width: 1360,
      height: 765,
      layout: 'bleed',
    },
  },
]

export const schoolProjects: SchoolProject[] = [
  {
    title: 'SugbuDeals',
    kind: 'Capstone · Mobile app',
    summary: 'Deals from local businesses in Cebu, in React Native. I did most of the front end.',
    codeUrl: 'https://github.com/SugbuDeals/mobile',
    poster: {
      src: '/media/sugbudeals.jpg',
      alt: 'SugbuDeals home screen',
      width: 512,
      height: 1138,
      position: 'top',
    },
    video: { src: '/media/sugbudeals.mp4', orientation: 'portrait' },
  },
  {
    title: 'AGABAY Pocket Classroom',
    kind: 'School convention · IoT',
    summary:
      'An offline learning hub on our own hardware. Team of 3; I led the software and hardware integration.',
    codeUrl: 'https://github.com/ianjohndal5/Poject-AGABAY-Pocket-Classroom',
    poster: {
      src: '/media/agabay.jpg',
      alt: 'AGABAY Pocket Classroom on a phone',
      width: 512,
      height: 1138,
      position: 'top',
    },
    video: { src: '/media/agabay.mp4', orientation: 'portrait' },
  },
  {
    title: 'LendSpace',
    kind: 'Web platform · First .NET project',
    summary: 'Facility booking and management. UI design and back-end finishing work.',
    codeUrl: 'https://github.com/ianjohndal5/LendSpace',
    poster: {
      src: '/media/lendspace.jpg',
      alt: 'LendSpace facilities page',
      width: 1008,
      height: 488,
      position: 'top left',
    },
    video: { src: '/media/lendspace.mp4', orientation: 'landscape' },
  },
]
