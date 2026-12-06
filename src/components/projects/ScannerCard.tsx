import { ChipList } from '@/components/ui/ChipList'
import { scanner } from '@/content/games'
import { external } from '@/lib/utils'
import { textLink } from './styles'

export function ScannerCard() {
  return (
    <article className="flex flex-col gap-6 rounded-[28px] bg-surface p-7 sm:p-10">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <div className="flex min-w-0 flex-[999_1_460px] flex-col gap-2.5">
          <p className="text-sm font-semibold text-muted">{scanner.kind}</p>
          <h3 className="font-display text-[clamp(32px,4vw,40px)] leading-[1.05] font-extrabold tracking-[-0.03em]">
            {scanner.title}
          </h3>
          <p className="text-[17px]">{scanner.summary}</p>
        </div>
        <div className="flex flex-[1_1_240px] flex-wrap items-center justify-start gap-x-4 gap-y-2 sm:justify-end">
          <ChipList items={scanner.tech} />
          <a href={scanner.codeUrl} {...external} className={textLink}>
            Code on GitHub
          </a>
        </div>
      </div>
      <ol className="grid [grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-3">
        {scanner.steps.map((step, i) => (
          <li key={step.title} className="flex flex-col gap-1 rounded-[18px] bg-page px-5 py-[18px]">
            <span className="font-display text-[13px] font-extrabold text-muted">STEP {i + 1}</span>
            <span className="font-semibold">{step.title}</span>
            <span className="text-sm text-muted">{step.body}</span>
          </li>
        ))}
      </ol>
    </article>
  )
}
