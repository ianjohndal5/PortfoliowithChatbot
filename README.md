# Ian John Dal · Portfolio

Personal site at <https://ianjohndal.onrender.com>. Two pages: **Home** (personal and school projects, about, contact) and **Games** (Terraria mods, Godot prototypes, experiments), plus an AI chat assistant backed by a Flowise chatflow.

Built with Vite, React 19, TypeScript, Tailwind CSS v4 and React Router.

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run lint
npm run build    # type-checks, then builds to dist/
npm run preview  # serves dist/
```

## Where things live

```
src/
  content/              all copy and project data: edit these to update the site
    profile.ts            name, email, links, education
    skills.ts             skills band and "Also used" chips
    projects.ts           personal and school projects
    games.ts              mods, game prototypes, experiments
  pages/                one short file per route, listing its sections
  components/
    layout/               app shell, header, footer, theme toggle, scroll handling
    sections/home/        Hero, SkillsBand, Work, GamesTeaser, About, Contact
    sections/games/       GamesHero, TerrariaMods, Prototypes, Experiments, GamesContact
    projects/             project cards and tiles
    ui/                   small shared pieces: ChipList, SectionHeading, VideoDialog
    chat/                 the AI assistant: button, panel (lazy-loaded), Flowise client
  hooks/                useTheme, useDocumentTitle
  index.css             colour tokens for light and dark, fonts, base styles
public/media/           screenshots, demo videos and their poster frames
```

### Adding a demo video

Compress it first so the page stays light (about 1–3 MB per demo):

```bash
ffmpeg -i input.mp4 -an -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p \
  -vf "scale='min(1280,iw)':-2" -movflags +faststart public/media/name.mp4
ffmpeg -ss 1 -i public/media/name.mp4 -frames:v 1 -q:v 4 public/media/name.jpg
```

Then add it to `schoolProjects` in `src/content/projects.ts`.

## Chat assistant

The panel posts `{ question, chatId }` to Flowise's prediction endpoint, the same request the official embed makes. To point it at another chatflow, set these at build time (for example in Render's environment settings):

```
VITE_FLOWISE_API_HOST=https://cloud.flowiseai.com
VITE_FLOWISE_CHATFLOW_ID=<chatflow id>
```

Without them, it uses the defaults in `src/components/chat/flowise.ts`.

## Theme

Light and dark themes follow the visitor's system setting until they use the toggle in the header; their choice is saved in `localStorage`. A small script in `index.html` applies the theme before the first paint.

## Deploying on Render

The site is a Render static site: build command `npm install && npm run build`, publish directory `dist`.

The build writes `dist/games/index.html` so `/games` works when opened directly. If you add more routes, add them to `routePages` in `vite.config.ts`, or add a rewrite rule in Render (Redirects/Rewrites: source `/*`, destination `/index.html`, action Rewrite).
