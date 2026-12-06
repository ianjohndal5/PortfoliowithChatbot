import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { Experiments } from '@/components/sections/games/Experiments'
import { GamesContact } from '@/components/sections/games/GamesContact'
import { GamesHero } from '@/components/sections/games/GamesHero'
import { Prototypes } from '@/components/sections/games/Prototypes'
import { TerrariaMods } from '@/components/sections/games/TerrariaMods'
import { profile } from '@/content/profile'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export default function GamesPage() {
  useDocumentTitle(`Games, mods and experiments · ${profile.name}`)

  return (
    <>
      <SiteHeader />
      <main id="main">
        <GamesHero />
        <TerrariaMods />
        <Prototypes />
        <Experiments />
        <GamesContact />
      </main>
      <SiteFooter />
    </>
  )
}
