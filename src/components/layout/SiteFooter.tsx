import { profile } from '@/content/profile'

export function SiteFooter() {
  return (
    <footer className="bg-ground text-on-ground-muted">
      <div className="page-wrap flex flex-wrap justify-between gap-3 py-7 text-sm">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>Built with React, TypeScript and Tailwind CSS</p>
      </div>
    </footer>
  )
}
