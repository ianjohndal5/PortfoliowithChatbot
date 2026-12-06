import { Link } from 'react-router'
import { profile } from '@/content/profile'

export function GamesContact() {
  return (
    <section aria-labelledby="games-contact" className="border-t-2 border-rule bg-accent text-on-accent">
      <div className="page-wrap flex flex-wrap items-center justify-between gap-x-10 gap-y-6 py-[72px]">
        <h2
          id="games-contact"
          className="font-display text-[clamp(36px,5vw,56px)] leading-none font-extrabold tracking-[-0.03em]"
        >
          Got a game idea? Let's talk.
        </h2>
        <div className="flex flex-wrap gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-full bg-rule px-[26px] py-4 font-semibold text-on-ground transition-transform hover:-translate-y-0.5"
          >
            Say hi
          </a>
          <Link
            to="/"
            className="rounded-full border-[1.5px] border-rule px-6 py-[15px] font-semibold transition-colors hover:bg-rule/10"
          >
            Back to home
          </Link>
        </div>
      </div>
    </section>
  )
}
