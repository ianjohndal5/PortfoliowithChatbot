import { Link } from 'react-router'
import { modAuthor, paintWheel, shipArt } from '@/content/games'

export function GamesHero() {
  return (
    <section className="bg-ground text-on-ground">
      <div className="page-wrap flex flex-wrap items-end gap-x-16 gap-y-10 pt-10 pb-20 sm:pt-14 sm:pb-[88px]">
        <div className="flex min-w-0 flex-[999_1_600px] flex-col gap-6">
          <Link to="/" className="self-start py-1.5 text-[15px] font-medium text-on-ground-muted hover:text-on-ground">
            ← Back to home
          </Link>
          <h1 className="font-display text-[clamp(48px,8vw,96px)] leading-[0.95] font-extrabold tracking-[-0.04em]">
            Games, mods <span className="text-accent">and experiments.</span>
          </h1>
          <p className="max-w-[600px] text-[19px] text-on-ground-muted">
            What I build off the clock. I publish Terraria mods as {modAuthor}, prototype games in Godot, and try things
            out with computer vision.
          </p>
        </div>
        <div aria-hidden className="flex flex-[1_1_320px] items-center justify-center gap-5">
          <img
            src={paintWheel.icon.src}
            alt=""
            width={128}
            height={128}
            className="block size-[112px] -rotate-6 [image-rendering:pixelated] sm:size-32"
          />
          <img
            src={shipArt.src}
            alt=""
            width={160}
            height={100}
            className="block h-auto w-[140px] -rotate-[14deg] [image-rendering:pixelated] sm:w-40"
          />
        </div>
      </div>
    </section>
  )
}
