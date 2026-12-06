import { Link, useLocation } from 'react-router'
import { profile } from '@/content/profile'
import { cn } from '@/lib/utils'
import { ThemeToggle } from './ThemeToggle'

const links = [
  { label: 'Work', to: '/#work' },
  { label: 'Games', to: '/games' },
  { label: 'About', to: '/#about' },
]

/** The green band with the site name and main navigation, at the top of every page. */
export function SiteHeader() {
  const { pathname } = useLocation()

  return (
    <header className="bg-ground text-on-ground">
      <nav aria-label="Main" className="page-wrap flex flex-wrap items-center justify-between gap-x-4 gap-y-3 py-5">
        <Link to="/" className="font-display text-[22px] font-extrabold tracking-[-0.02em]">
          {profile.name}
        </Link>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[15px] font-medium sm:gap-x-7">
          {links.map((link) => {
            const isCurrent = link.to === pathname
            return (
              <Link
                key={link.to}
                to={link.to}
                aria-current={isCurrent ? 'page' : undefined}
                className={cn(
                  'py-2 hover:opacity-80',
                  isCurrent && 'underline decoration-accent decoration-[3px] underline-offset-8',
                )}
              >
                {link.label}
              </Link>
            )
          })}
          <Link
            to="/#contact"
            className="rounded-full bg-accent px-5 py-2.5 font-semibold text-on-accent transition-transform hover:-translate-y-0.5"
          >
            Say hi
          </Link>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  )
}
