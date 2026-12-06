import { Gamepad2 } from 'lucide-react'
import { ChipList } from '@/components/ui/ChipList'
import { shipArt, type Prototype } from '@/content/games'

export function PrototypeCard({ prototype }: { prototype: Prototype }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-[24px] bg-surface">
      {prototype.art === 'ship' ? (
        <div className="flex h-[200px] items-center justify-center bg-[#0b1020]">
          <img
            src={shipArt.src}
            alt={shipArt.alt}
            width={shipArt.width}
            height={shipArt.height}
            loading="lazy"
            className="block h-auto w-[190px] -rotate-[20deg] [image-rendering:pixelated]"
          />
        </div>
      ) : (
        <div aria-hidden className="flex h-[200px] items-center justify-center bg-surface-2 text-muted">
          <Gamepad2 className="size-[72px]" strokeWidth={1.5} />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-2 px-6 pt-[22px] pb-6">
        <p className="flex flex-wrap gap-2 text-[13px] font-semibold text-muted">
          <span>{prototype.engine}</span>
          <span aria-hidden>·</span>
          <span>{prototype.stage}</span>
        </p>
        <h3 className="font-display text-[26px] leading-tight font-extrabold">{prototype.title}</h3>
        <p className="text-[15px] text-muted">{prototype.summary}</p>
        <div className="mt-auto pt-2">
          <ChipList items={prototype.tech} />
        </div>
      </div>
    </article>
  )
}
