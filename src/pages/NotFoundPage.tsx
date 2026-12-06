import { Link } from 'react-router'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { profile } from '@/content/profile'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export default function NotFoundPage() {
  useDocumentTitle(`Page not found · ${profile.name}`)

  return (
    <div className="flex min-h-dvh flex-col bg-ground text-on-ground">
      <SiteHeader />
      <main id="main" className="page-wrap flex flex-1 flex-col justify-center gap-6 py-24">
        <p className="text-sm font-semibold text-accent">404</p>
        <h1 className="font-display text-[clamp(44px,7vw,80px)] leading-[0.95] font-extrabold tracking-[-0.04em]">
          This page doesn't exist.
        </h1>
        <Link
          to="/"
          className="self-start rounded-full bg-accent px-[26px] py-[15px] font-semibold text-on-accent transition-transform hover:-translate-y-0.5"
        >
          Back to home
        </Link>
      </main>
      <SiteFooter />
    </div>
  )
}
