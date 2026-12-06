export const modAuthor = 'SugarDark'

export const paintWheel = {
  title: 'Paint Wheel',
  meta: 'Version 1.2.4 · Client side · Works on any server',
  summary:
    "A colour picker for Terraria's paint tools. Every stroke after you pick uses that paint, with no inventory shuffling.",
  steps: ['Hold a paint tool and hold right click', 'Flick toward a colour and let go', 'Paint as normal'],
  features: [
    'Wheel, bar or grid layouts, with paging and number-key shortcuts',
    'Gamepad support: the right stick points',
    'Palettes, an eyedropper, coatings and a scraper mode',
    'Ten languages',
  ],
  tech: ['C#', 'tModLoader'],
  codeUrl: 'https://github.com/ianjohndal5/PaintWheel',
  /** Add the Steam Workshop page here and a "Steam Workshop" link appears on the tile. */
  workshopUrl: undefined as string | undefined,
  icon: {
    src: '/media/paintwheel.png',
    alt: 'Paint Wheel icon: a pixel-art colour wheel in a wooden frame',
    width: 320,
    height: 320,
  },
}

export const paletteRemap = {
  title: 'Palette Remap',
  note: 'Companion to Paint Wheel',
  summary:
    'Select a region, see every paint in it as a palette, and recolour the lot in one go, paying with the paint in your inventory.',
  features: [
    "Shows what an apply will cost first, in red where you're short",
    'Undo and redo through your last twenty applies, with refunds',
    "Uses Paint Wheel's picker when both mods are installed",
    'Ten languages, plus Filipino in the mod config',
  ],
  tech: ['C#', 'tModLoader', 'Multiplayer sync'],
  before: ['#D94040', '#E8873A', '#E8C83A', '#6FCB4A', '#3AA6D9', '#8E5AD9'],
  after: ['#3AA6D9', '#8E5AD9', '#E8C83A', '#D94040', '#6FCB4A', '#E8873A'],
}

export type Prototype = {
  title: string
  engine: string
  stage: string
  summary: string
  tech: string[]
  art: 'ship' | 'controller'
}

export const prototypes: Prototype[] = [
  {
    title: 'Reach of Cosmos',
    engine: 'Godot 4',
    stage: 'Prototype',
    summary: 'A spaceship flight-physics prototype: thrust, mass, turn drag and momentum, with a pixel-art ship.',
    tech: ['Godot 4', 'GDScript'],
    art: 'ship',
  },
  {
    title: 'Platformer prototype',
    engine: 'Godot 4',
    stage: 'Prototype',
    summary: 'A small 2D platformer: a level with coins and an enemy, a HUD, and main and pause menus.',
    tech: ['Godot 4', 'GDScript'],
    art: 'controller',
  },
]

export const scanner = {
  title: '3D Environmental Scanner',
  kind: 'Computer vision · Python',
  summary: 'A scanner pipeline from a plain webcam to a 3D view. It runs on a CPU, no CUDA needed.',
  tech: ['Python', 'OpenCV', 'Depth Anything v2'],
  codeUrl: 'https://github.com/ianjohndal5/3d-visualization-experiment',
  steps: [
    { title: 'Capture and calibrate', body: 'Live capture and chessboard calibration in OpenCV' },
    { title: 'Estimate depth', body: 'Depth Anything v2 from one webcam, or stereo from two' },
    { title: 'Reconstruct', body: 'Turn the depth into 3D' },
    { title: 'Visualise', body: 'Look around the result' },
  ],
}

export const shipArt = {
  src: '/media/cosmos-ship.png',
  alt: 'Reach of Cosmos pixel-art spaceship',
  width: 700,
  height: 440,
}
