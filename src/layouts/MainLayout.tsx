import { Link, Outlet } from 'react-router-dom'
import { Header } from '../components/layout/Header'
import { PopupContainer } from '../components/popup'
import { useSiteConfig } from '../features/site/useSiteConfig'
import { config } from '../config/env'
import { Terminal, Github, Heart } from 'lucide-react'

export function MainLayout() {
  const { siteConfig, siteName } = useSiteConfig()

  const hasContact =
    (siteConfig?.companyAddress && siteConfig.companyAddress.trim()) ||
    (siteConfig?.companyPhone && siteConfig.companyPhone.trim()) ||
    (siteConfig?.adminEmail && siteConfig.adminEmail.trim())

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg)] text-[var(--color-text)] bg-grid">
      {/* 스킵 링크 (접근성) */}
      <a href="#main-content" className="skip-link">
        본문으로 건너뛰기
      </a>

      <Header />

      <main
        id="main-content"
        className="flex-1 mx-auto w-full max-w-[1200px] px-4 py-8 sm:py-12"
        role="main"
        tabIndex={-1}
      >
        <Outlet />
      </main>

      <footer
        className="border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)] py-8"
        role="contentinfo"
      >
        <div className="mx-auto max-w-[1200px] px-4">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-[var(--color-text-muted)] sm:justify-start">
              <Terminal className="h-4 w-4 shrink-0 text-[var(--color-primary)]" />
              <span>{siteName}</span>
              {hasContact && (
                <>
                  <span className="text-[var(--color-text-dim)]">|</span>
                  <Link
                    to={`${config.sitePath}/contact`}
                    className="transition-colors hover:text-[var(--color-primary)]"
                  >
                    연락처
                  </Link>
                </>
              )}
            </div>
            <div className="flex items-center gap-4 text-sm text-[var(--color-text-dim)]">
              <a
                href="#"
                className="flex items-center gap-1 transition-colors hover:text-[var(--color-primary)]"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <span className="flex items-center gap-1">
                Made with <Heart className="h-3 w-3 text-[var(--color-danger)]" /> by NT Team
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* 팝업 컨테이너 */}
      <PopupContainer />
    </div>
  )
}
