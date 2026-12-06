import { Link } from 'react-router'
import { paintWheel, shipArt } from '@/content/games'

/** The navy card at the end of Work that leads to the Games page. */
export function GamesTeaser() {
  return (
    <Link
      to="/games"
      className="group mt-10 flex flex-wrap items-center justify-between gap-x-10 gap-y-7 overflow-hidden rounded-[28px] bg-navy p-8 text-on-ground sm:p-10"
    >
      <div className="flex min-w-0 flex-[999_1_460px] flex-col gap-3">
        <p className="text-sm font-semibold text-accent">Off the clock</p>
        <p className="font-display text-[clamp(32px,4vw,48px)] leading-[1.05] font-extrabold tracking-[-0.03em]">
          Games, mods and experiments
        </p>
        <p className="max-w-[560px] text-[17px] text-on-navy-muted">
          Two Terraria mods, Godot prototypes and a 3D scanning experiment.
        </p>
        <span className="mt-2 self-start rounded-full bg-accent px-6 py-[13px] font-semibold text-on-accent transition-transform group-hover:translate-x-1">
          See them all →
        </span>
      </div>
      <div aria-hidden className="flex flex-[1_1_280px] items-center justify-center gap-4 sm:gap-6">
        <img
          src={paintWheel.icon.src}
          alt=""
          width={136}
          height={136}
          loading="lazy"
          className="block size-[112px] -rotate-6 [image-rendering:pixelated] sm:size-[136px]"
        />
        <img
          src={shipArt.src}
          alt=""
          width={150}
          height={94}
          loading="lazy"
          className="block h-auto w-[124px] -rotate-12 [image-rendering:pixelated] sm:w-[150px]"
        />
      </div>
    </Link>
  )
}
