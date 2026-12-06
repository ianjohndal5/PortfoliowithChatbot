import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { About } from '@/components/sections/home/About'
import { Contact } from '@/components/sections/home/Contact'
import { Hero } from '@/components/sections/home/Hero'
import { SkillsBand } from '@/components/sections/home/SkillsBand'
import { Work } from '@/components/sections/home/Work'
import { profile } from '@/content/profile'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export default function HomePage() {
  useDocumentTitle(`${profile.name} · Web developer`)

  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <SkillsBand />
        <Work />
        <About />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
