import { ArrowDown } from 'lucide-react'
import { ChipList } from '@/components/ui/ChipList'
import { paletteRemap } from '@/content/games'
import { tileTitle } from './styles'

function Swatches({ colors }: { colors: string[] }) {
  return (
    <div className="grid grid-cols-6 gap-2">
      {colors.map((color, i) => (
        <span key={i} className="aspect-square rounded-md" style={{ backgroundColor: color }} />
      ))}
    </div>
  )
}

export function PaletteRemapTile() {
  return (
    <article className="flex flex-wrap overflow-hidden rounded-[28px] bg-ground text-on-ground">
      <div className="flex min-w-0 flex-[999_1_460px] flex-col gap-4 p-7 sm:p-10">
        <p className="flex flex-wrap items-center gap-2.5 text-sm font-semibold">
          <span className="rounded-full bg-accent px-3 py-0.5 text-on-accent">Work in progress</span>
          <span className="text-on-ground-muted">{paletteRemap.note}</span>
        </p>
        <h3 className={tileTitle}>{paletteRemap.title}</h3>
        <p className="text-lg text-on-ground-muted">{paletteRemap.summary}</p>
        <ul className="flex list-disc flex-col gap-1 pl-5 text-[15px]">
          {paletteRemap.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
        <ChipList items={paletteRemap.tech} tone="ground" />
      </div>
      <div aria-hidden className="flex flex-[1_1_380px] flex-col justify-center gap-[18px] bg-ground-deep px-10 py-12">
        <Swatches colors={paletteRemap.before} />
        <ArrowDown className="size-7 self-center text-accent" />
        <Swatches colors={paletteRemap.after} />
      </div>
    </article>
  )
}
