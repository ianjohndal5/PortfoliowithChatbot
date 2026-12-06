import { profile } from '@/content/profile'
import { external } from '@/lib/utils'

export function Contact() {
  const outline = 'rounded-full border-[1.5px] border-rule px-6 py-[15px] font-semibold transition-colors hover:bg-rule/10'

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t-2 border-rule bg-accent text-on-accent">
      <div className="page-wrap flex flex-col gap-7 py-20 sm:py-24">
        <h2
          id="contact-title"
          className="font-display text-[clamp(52px,8vw,104px)] leading-[0.95] font-extrabold tracking-[-0.04em]"
        >
          Let's build
          <br />
          something.
        </h2>
        <p className="max-w-[520px] text-[19px]">
          Have a project, an idea or a question? Email is the fastest way to reach me.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-full bg-rule px-[26px] py-4 font-semibold text-on-ground transition-transform hover:-translate-y-0.5"
          >
            {profile.email}
          </a>
          <a href={profile.linkedin} {...external} className={outline}>
            LinkedIn
          </a>
          <a href={profile.github} {...external} className={outline}>
            GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
