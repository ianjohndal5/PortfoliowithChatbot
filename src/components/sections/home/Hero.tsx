import { MessageCircle } from 'lucide-react'
import { useChat } from '@/components/chat/chat-context'
import { profile } from '@/content/profile'

export function Hero() {
  const chat = useChat()

  return (
    <section id="top" className="bg-ground text-on-ground">
      <div className="page-wrap flex flex-wrap items-center gap-x-16 gap-y-14 pt-10 pb-20 sm:pt-[72px] sm:pb-[112px]">
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-7">
          <h1 className="font-display text-[clamp(52px,9vw,112px)] leading-[0.95] font-extrabold tracking-[-0.04em]">
            Hi, I'm Ian.
          </h1>
          <p className="max-w-[680px] font-display text-[clamp(24px,3vw,36px)] leading-[1.2] font-medium tracking-[-0.02em]">
            I build web apps, developer tools and <span className="text-accent">the occasional game mod.</span>
          </p>
          <p className="max-w-[580px] text-lg text-on-ground-muted">
            TypeScript, React and C#/.NET at work, computer vision on the side. Fast with AI, careful with anything
            irreversible.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href="#work"
              className="rounded-full bg-accent px-[26px] py-[15px] font-semibold text-on-accent transition-transform hover:-translate-y-0.5"
            >
              See my work
            </a>
            <button
              type="button"
              onClick={chat.open}
              aria-haspopup="dialog"
              className="flex items-center gap-2 rounded-full border-[1.5px] border-on-ground px-6 py-3.5 font-semibold transition-colors hover:bg-white/10"
            >
              <MessageCircle className="size-[18px]" aria-hidden />
              Ask my AI assistant
            </button>
          </div>
        </div>
        <div className="flex flex-[1_1_300px] justify-center pt-4 pb-6">
          <div className="relative w-[min(300px,78vw)]">
            <img
              src="/media/profile.webp"
              alt={`Portrait of ${profile.name}`}
              width={600}
              height={720}
              fetchPriority="high"
              className="block aspect-[5/6] w-full -rotate-4 rounded-[24px] border-8 border-on-ground object-cover shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)]"
            />
            <p className="absolute -right-5 -bottom-3.5 max-w-[230px] rotate-3 rounded-[14px] bg-accent px-4 py-2.5 text-sm leading-snug font-semibold text-on-accent sm:-right-7">
              Web dev by day, game modder by night
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
