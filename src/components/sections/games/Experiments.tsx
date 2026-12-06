import { ScannerCard } from '@/components/projects/ScannerCard'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function Experiments() {
  return (
    <section aria-labelledby="experiments" className="page-wrap flex flex-col gap-6 pt-12 pb-[104px]">
      <SectionHeading id="experiments" title="Experiments" />
      <ScannerCard />
    </section>
  )
}
