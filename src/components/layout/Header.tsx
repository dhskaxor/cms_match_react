import { Link } from 'react-router-dom'
import { Navigation } from './Navigation'
import { useSiteConfig } from '../../features/site/useSiteConfig'
import { Cpu } from 'lucide-react'

export function Header() {
  const { siteName } = useSiteConfig()

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-header-overlay)] backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-4">
        <Link 
          to="/site" 
          className="group flex shrink-0 items-center gap-2 text-xl font-bold transition-all"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] transition-transform group-hover:scale-105">
            <Cpu className="h-5 w-5 text-white" />
          </div>
          <span className="text-gradient">{siteName}</span>
        </Link>
        <Navigation />
      </div>
    </header>
  )
}
