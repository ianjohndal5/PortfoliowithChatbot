import { PrototypeCard } from '@/components/projects/PrototypeCard'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { prototypes } from '@/content/games'

export function Prototypes() {
  return (
    <section aria-labelledby="prototypes" className="page-wrap flex flex-col gap-6 pt-12 pb-10">
      <SectionHeading id="prototypes" title="Game prototypes" note="Small games I'm building to learn Godot." />
      <div className="grid [grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-4">
        {prototypes.map((prototype) => (
          <PrototypeCard key={prototype.title} prototype={prototype} />
        ))}
      </div>
    </section>
  )
}
