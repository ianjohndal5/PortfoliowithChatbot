import { ChipList } from '@/components/ui/ChipList'
import { paintWheel } from '@/content/games'
import { external } from '@/lib/utils'
import { textLink, tileTitle } from './styles'

export function PaintWheelTile() {
  return (
    <article className="flex flex-wrap overflow-hidden rounded-[28px] bg-accent text-on-accent">
      <div className="flex min-w-0 flex-[999_1_460px] flex-col gap-4 p-7 sm:p-10">
        <p className="text-sm font-semibold">{paintWheel.meta}</p>
        <h3 className={tileTitle}>{paintWheel.title}</h3>
        <p className="text-lg text-on-accent-muted">{paintWheel.summary}</p>
        <ol className="mt-1 grid [grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr))] gap-2.5">
          {paintWheel.steps.map((step, i) => (
            <li key={step} className="flex flex-col gap-0.5 rounded-2xl bg-on-ground px-4 py-3.5">
              <span className="font-display text-[22px] font-extrabold" aria-hidden>
                {i + 1}
              </span>
              <span className="text-sm">{step}</span>
            </li>
          ))}
        </ol>
        <ul className="flex list-disc flex-col gap-1 pl-5 text-[15px]">
          {paintWheel.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
          <ChipList items={paintWheel.tech} tone="accent" />
          <a href={paintWheel.codeUrl} {...external} className={textLink}>
            Code on GitHub
          </a>
          {paintWheel.workshopUrl && (
            <a href={paintWheel.workshopUrl} {...external} className={textLink}>
              Steam Workshop
            </a>
          )}
        </div>
      </div>
      <div className="flex min-h-[320px] flex-[1_1_380px] items-center justify-center bg-navy px-8 py-12 sm:min-h-[420px]">
        <img
          src={paintWheel.icon.src}
          alt={paintWheel.icon.alt}
          width={paintWheel.icon.width}
          height={paintWheel.icon.height}
          loading="lazy"
          className="block size-[200px] [image-rendering:pixelated] sm:size-60"
        />
      </div>
    </article>
  )
}
