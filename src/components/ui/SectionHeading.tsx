import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** A section title with an optional one-line note, side by side on wide screens. */
export function SectionHeading({
  id,
  title,
  note,
  size = 'large',
  className,
}: {
  id?: string
  title: ReactNode
  note?: ReactNode
  size?: 'large' | 'small'
  className?: string
}) {
  return (
    <div className={cn('flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2', className)}>
      <h2
        id={id}
        className={cn(
          'font-display font-extrabold',
          size === 'large'
            ? 'text-[clamp(40px,5vw,64px)] leading-none tracking-[-0.03em]'
            : 'text-[32px] leading-[1.1] tracking-[-0.02em]',
        )}
      >
        {title}
      </h2>
      {note && <p className="text-muted">{note}</p>}
    </div>
  )
}
