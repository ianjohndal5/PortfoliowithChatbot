import { useState } from 'react'
import { PersonalProjectTile } from '@/components/projects/PersonalProjectTile'
import { ProjectCard } from '@/components/projects/ProjectCard'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { VideoDialog, type DemoVideo } from '@/components/ui/VideoDialog'
import { personalProjects, schoolProjects } from '@/content/projects'
import { GamesTeaser } from './GamesTeaser'

export function Work() {
  const [video, setVideo] = useState<DemoVideo | null>(null)

  return (
    <section id="work" aria-label="Work" className="page-wrap flex flex-col gap-8 pt-20 pb-[88px] sm:pt-24">
      <SectionHeading title="Personal projects" note="Developer tools I built solo in 2026." />
      <div className="grid [grid-template-columns:repeat(auto-fit,minmax(min(480px,100%),1fr))] gap-6">
        {personalProjects.map((project) => (
          <PersonalProjectTile key={project.title} project={project} />
        ))}
      </div>

      <SectionHeading size="small" className="mt-10" title="School projects" note="Built with teams during my BSIT." />
      <div className="grid [grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-4">
        {schoolProjects.map((project) => (
          <ProjectCard
            key={project.title}
            project={project}
            onPlay={() =>
              setVideo({
                title: project.title,
                src: project.video.src,
                poster: project.poster.src,
                orientation: project.video.orientation,
              })
            }
          />
        ))}
      </div>

      <GamesTeaser />
      <VideoDialog video={video} onClose={() => setVideo(null)} />
    </section>
  )
}
