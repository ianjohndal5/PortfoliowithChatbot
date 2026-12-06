import { Play } from 'lucide-react'
import type { SchoolProject } from '@/content/projects'
import { external } from '@/lib/utils'

/** A white card for a team project: poster frame that plays the demo, write-up and links. */
export function ProjectCard({ project, onPlay }: { project: SchoolProject; onPlay: () => void }) {
  const { poster } = project

  return (
    <article className="flex flex-col overflow-hidden rounded-[20px] bg-surface">
      <button
        type="button"
        onClick={onPlay}
        aria-label={`Play the ${project.title} demo`}
        className="group relative block h-40 overflow-hidden bg-surface-2 focus-visible:-outline-offset-4"
      >
        <img
          src={poster.src}
          alt=""
          width={poster.width}
          height={poster.height}
          loading="lazy"
          className="block size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          style={{ objectPosition: poster.position }}
        />
        <span className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full bg-rule/85 px-3 py-1.5 text-xs font-semibold text-on-ground">
          <Play className="size-3.5 fill-current" aria-hidden />
          Demo
        </span>
      </button>
      <div className="flex flex-1 flex-col gap-1.5 px-[22px] pt-[18px] pb-5">
        <p className="text-[13px] font-semibold text-muted">{project.kind}</p>
        <h3 className="font-display text-[22px] leading-snug font-extrabold">{project.title}</h3>
        <p className="text-[15px] text-muted">{project.summary}</p>
        <p className="mt-auto flex gap-4 pt-1 text-sm font-semibold">
          <a href={project.codeUrl} {...external} className="py-2 underline underline-offset-[3px]">
            Code
          </a>
          <button type="button" onClick={onPlay} className="py-2 underline underline-offset-[3px]">
            Watch demo
          </button>
        </p>
      </div>
    </article>
  )
}
