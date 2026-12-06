import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'

export type DemoVideo = {
  title: string
  src: string
  poster: string
  orientation: 'portrait' | 'landscape'
}

/** A modal video player built on <dialog>, so Escape, focus trapping and the backdrop come from the browser. */
export function VideoDialog({ video, onClose }: { video: DemoVideo | null; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (video && !dialog.open) dialog.showModal()
    if (!video && dialog.open) dialog.close()
  }, [video])

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}
      aria-label={video ? `${video.title} demo` : undefined}
      className="m-auto max-h-[92dvh] max-w-[min(1100px,94vw)] overflow-visible bg-transparent p-0 backdrop:bg-black/75"
    >
      {video && (
        <div className="relative flex flex-col items-center gap-3">
          <div className="flex w-full items-center justify-between gap-4 text-white">
            <p className="font-display text-lg font-bold">{video.title}</p>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close video"
              className="grid size-10 place-items-center rounded-full bg-white/10 hover:bg-white/20"
            >
              <X className="size-5" aria-hidden />
            </button>
          </div>
          <video
            key={video.src}
            src={video.src}
            poster={video.poster}
            controls
            autoPlay
            muted
            playsInline
            loop
            className={cn(
              'block rounded-2xl bg-black',
              video.orientation === 'portrait' ? 'max-h-[80dvh] w-auto' : 'max-h-[80dvh] w-full',
            )}
          />
        </div>
      )}
    </dialog>
  )
}
