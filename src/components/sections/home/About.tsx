import { ChipList } from '@/components/ui/ChipList'
import { education, workingPrinciples } from '@/content/profile'
import { alsoUsed } from '@/content/skills'

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="page-wrap flex flex-wrap gap-x-[72px] gap-y-12 pb-[104px]">
      <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-6">
        <h2 id="about-title" className="text-sm font-semibold tracking-[0.08em] text-muted uppercase">
          About me
        </h2>
        <p className="font-display text-[clamp(24px,3vw,34px)] leading-[1.25] font-medium tracking-[-0.02em]">
          I studied Information Technology and now build software full time. I'm quickest in TypeScript and React, and
          these days I write a lot of C# and .NET too.
        </p>
        <div className="grid [grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-4">
          {workingPrinciples.map((item) => (
            <div key={item.title} className="flex flex-col gap-1.5 rounded-[20px] bg-surface px-6 py-[22px]">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-[15px] text-muted">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-[1_1_300px] flex-col gap-6 text-[15px]">
        <div>
          <p className="font-semibold">{education.school}</p>
          <p className="text-muted">
            {education.degree} · {education.year}
          </p>
        </div>
        <div className="flex flex-col gap-2.5">
          <p className="text-sm font-semibold text-muted">Also used</p>
          <ChipList items={alsoUsed} />
        </div>
      </div>
    </section>
  )
}
