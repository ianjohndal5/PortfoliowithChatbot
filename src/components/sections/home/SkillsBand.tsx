import { Fragment } from 'react'
import { skills } from '@/content/skills'

function SkillRow({ items, hidden }: { items: string[]; hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className={
        hidden
          ? 'flex shrink-0 items-center gap-7 pr-7 motion-reduce:hidden'
          : 'flex shrink-0 items-center gap-7 pr-7 motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-1 motion-reduce:pr-0'
      }
    >
      {items.map((skill, i) => (
        <Fragment key={skill}>
          {i > 0 && (
            <li aria-hidden className="select-none">
              •
            </li>
          )}
          <li className="whitespace-nowrap">{skill}</li>
        </Fragment>
      ))}
      <li aria-hidden className="select-none motion-reduce:hidden">
        •
      </li>
    </ul>
  )
}

/** The lime band of skills under the hero. It scrolls slowly; with reduced motion it wraps and stays still. */
export function SkillsBand() {
  return (
    <section aria-label="Skills" className="overflow-hidden border-y-2 border-rule bg-accent text-on-accent">
      <div className="flex w-max py-[18px] font-display text-[22px] font-bold tracking-[-0.01em] motion-safe:animate-marquee motion-safe:hover:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:px-5 sm:text-[26px]">
        <SkillRow items={skills} />
        <SkillRow items={skills} hidden />
      </div>
    </section>
  )
}
