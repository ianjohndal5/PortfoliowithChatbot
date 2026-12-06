import { ChipList } from '@/components/ui/ChipList'
import type { PersonalProject } from '@/content/projects'
import { cn, external } from '@/lib/utils'
import { textLink } from './styles'

/** A large green or lime tile with the write-up on top and a screenshot peeking up from the bottom. */
export function PersonalProjectTile({ project }: { project: PersonalProject }) {
  const onGround = project.tone === 'ground'
  const { media } = project

  return (
    <article
      className={cn(
        'flex flex-col overflow-hidden rounded-[28px]',
        onGround ? 'bg-ground text-on-ground' : 'bg-accent text-on-accent',
      )}
    >
      <div className="flex flex-col gap-3.5 px-7 pt-8 pb-6 sm:px-9 sm:pt-9 sm:pb-7">
        <p className={cn('text-sm font-semibold', onGround && 'text-accent')}>{project.kind}</p>
        <h3 className="font-display text-[40px] leading-[1.05] font-extrabold tracking-[-0.03em]">{project.title}</h3>
        <p className={cn('text-[17px]', onGround ? 'text-on-ground-muted' : 'text-on-accent-muted')}>
          {project.summary}
        </p>
        <p className="text-[15px]">{project.proof}</p>
        <ChipList items={project.tech} tone={onGround ? 'ground' : 'accent'} />
        <a href={project.codeUrl} {...external} className={cn(textLink, 'self-start')}>
          Code on GitHub
        </a>
      </div>
      {media.layout === 'framed' ? (
        <div className="mt-auto flex h-[300px] justify-center overflow-hidden px-7 sm:px-9">
          <img
            src={media.src}
            alt={media.alt}
            width={media.width}
            height={media.height}
            loading="lazy"
            className="block h-auto w-[340px] max-w-full self-start rounded-t-2xl border-[6px] border-b-0 border-bezel"
          />
        </div>
      ) : (
        <div className="mt-auto h-[300px] overflow-hidden pl-7 sm:pl-9">
          <img
            src={media.src}
            alt={media.alt}
            width={media.width}
            height={media.height}
            loading="lazy"
            className="block h-auto w-[680px] max-w-none rounded-tl-[14px] border-[6px] border-r-0 border-b-0 border-bezel"
          />
        </div>
      )}
    </article>
  )
}
