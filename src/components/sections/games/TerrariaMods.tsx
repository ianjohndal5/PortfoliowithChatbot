import { PaintWheelTile } from '@/components/projects/PaintWheelTile'
import { PaletteRemapTile } from '@/components/projects/PaletteRemapTile'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { modAuthor } from '@/content/games'

export function TerrariaMods() {
  return (
    <section aria-labelledby="mods" className="page-wrap flex flex-col gap-6 pt-20 pb-10 sm:pt-[88px]">
      <SectionHeading id="mods" title="Terraria mods" note={`Built on tModLoader in C#, published as ${modAuthor}.`} />
      <PaintWheelTile />
      <PaletteRemapTile />
    </section>
  )
}
