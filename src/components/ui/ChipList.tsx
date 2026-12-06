import { cn } from '@/lib/utils'

const tones = {
  /** On the page or a white card. */
  plain: 'bg-surface-2',
  /** Outlined, on the dark green band. */
  ground: 'border border-ground-line',
  /** Outlined, on the lime band. */
  accent: 'border border-rule',
}

export function ChipList({ items, tone = 'plain' }: { items: string[]; tone?: keyof typeof tones }) {
  return (
    <ul className="flex flex-wrap gap-2 text-[13px] font-medium">
      {items.map((item) => (
        <li key={item} className={cn('rounded-full px-3 py-1', tones[tone])}>
          {item}
        </li>
      ))}
    </ul>
  )
}
