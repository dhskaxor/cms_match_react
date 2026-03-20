import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { publicSiteApi } from '../../apis/publicSiteApi'
import { useAuth } from '../../contexts/AuthContext'
import { config } from '../../config/env'
import { sitePaths } from '../../app/paths'
import type { SiteMenu } from '../../types/site'
import { 
  Home, 
  HelpCircle, 
  CalendarDays,
  User, 
  LogIn, 
  LogOut, 
  Menu, 
  X,
  ChevronDown
} from 'lucide-react'

function resolveMenuHref(menu: SiteMenu): string {
  if (!menu) return '#'
  if (menu.menuType === 'LINK' && menu.linkUrl) return menu.linkUrl
  if (menu.urlPath) {
    const path = menu.urlPath.startsWith('/') ? menu.urlPath : '/' + menu.urlPath
    return path
  }
  if (menu.menuType === 'PAGE' && menu.pageCode) return `${config.sitePath}/page/${encodeURIComponent(menu.pageCode)}`
  if (menu.menuType === 'BOARD') {
    if (menu.boardCode) return `${config.sitePath}/board/${encodeURIComponent(menu.boardCode)}`
    if (menu.boardId != null) return `${config.sitePath}/board/${menu.boardId}`
  }
  return '#'
}

function isRentalHref(href: string): boolean {
  if (!href || href === '#') return false
  const lower = href.toLowerCase()
  return lower.includes('/site/rental')
}

function hasRentalMenu(menus: SiteMenu[]): boolean {
  const stack = [...menus]
  while (stack.length > 0) {
    const current = stack.pop()
    if (!current) continue
    if (isRentalHref(resolveMenuHref(current))) return true
    if (current.children && current.children.length > 0) {
      stack.push(...current.children)
    }
  }
  return false
}

const navLinkClass = 'flex items-center gap-2 py-2 px-3 rounded-md whitespace-nowrap text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] hover:bg-[var(--color-bg-card)] transition-all duration-200'

function MenuItem({ menu, onClick }: { menu: SiteMenu; onClick?: () => void }) {
  const href = resolveMenuHref(menu)
  const title = menu.menuName ?? ''
  const isExternal = menu.menuType === 'LINK' && menu.linkUrl?.startsWith('http')
  const target = menu.target ?? (isExternal ? '_blank' : undefined)

  if (href === '#') return null

  const content = isExternal ? (
    <a
      href={href}
      target={target}
      rel="noopener noreferrer"
      className={navLinkClass}
      onClick={onClick}
    >
      {title}
    </a>
  ) : (
    <Link to={href} className={navLinkClass} onClick={onClick}>
      {title}
    </Link>
  )

  if (menu.children && menu.children.length > 0) {
    const parentLink = isExternal ? (
      <a
        href={href}
        target={target}
        rel="noopener noreferrer"
        className={`${navLinkClass} group`}
        onClick={onClick}
      >
        {title}
        <ChevronDown className="h-4 w-4 opacity-50 transition-transform group-hover:rotate-180" />
      </a>
    ) : (
      <Link
        to={href}
        className={`${navLinkClass} group`}
        onClick={onClick}
      >
        {title}
        <ChevronDown className="h-4 w-4 opacity-50 transition-transform group-hover:rotate-180" />
      </Link>
    )

    return (
      <div className="relative group">
        {parentLink}
        <div className="md:absolute md:left-0 md:top-full md:pt-2 md:hidden md:group-hover:block md:z-50 md:min-w-[180px] md:rounded-lg md:border md:border-[var(--color-border)] md:bg-[var(--color-bg-secondary)] md:shadow-xl ml-4 md:ml-0">
          {menu.children.map((child) => (
            <div key={child.id} className="md:px-2 md:py-1">
              <MenuItem menu={child} onClick={onClick} />
            </div>
          ))}
        </div>
      </div>
    )
  }

  return <>{content}</>
}

export function Navigation() {
  const { isAuthenticated, logout, isLoading: authLoading } = useAuth()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const { data, isLoading } = useQuery({
    queryKey: ['site', 'menus'],
    queryFn: async () => {
      const res = await publicSiteApi.getMenus(true)
      return res.data ?? []
    },
  })

  const menus = data ?? []
  const hasRentalInApiMenus = hasRentalMenu(menus)

  const closeMenu = () => setMobileMenuOpen(false)

  const navLinks = (
    <>
      <Link 
        to={config.sitePath} 
        className={navLinkClass}
        onClick={closeMenu}
      >
        <Home className="h-4 w-4" />
        <span>홈</span>
      </Link>
      <Link 
        to={`${config.sitePath}/help`}
        className={navLinkClass}
        onClick={closeMenu}
      >
        <HelpCircle className="h-4 w-4" />
        <span>도움말</span>
      </Link>
      {!hasRentalInApiMenus && (
        <Link
          to={sitePaths.rental}
          className={navLinkClass}
          onClick={closeMenu}
        >
          <CalendarDays className="h-4 w-4" />
          <span>예약</span>
        </Link>
      )}
      {!isLoading &&
        menus.map((menu) => (
          <MenuItem key={menu.id} menu={menu} onClick={closeMenu} />
        ))}
      {!authLoading &&
        (isAuthenticated ? (
          <>
            <Link 
              to={`${config.sitePath}/me`}
              className={navLinkClass}
              onClick={closeMenu}
            >
              <User className="h-4 w-4" />
              <span>내 정보</span>
            </Link>
            <button
              type="button"
              onClick={() => {
                logout()
                closeMenu()
              }}
              className="flex w-full items-center gap-2 py-2 px-3 rounded-md whitespace-nowrap text-[var(--color-text-secondary)] hover:text-[var(--color-danger)] hover:bg-[var(--color-bg-card)] transition-all md:w-auto"
            >
              <LogOut className="h-4 w-4" />
              <span>로그아웃</span>
            </button>
          </>
        ) : (
          <Link 
            to={`${config.sitePath}/auth/login`}
            className="flex items-center gap-2 py-2 px-3 rounded-md whitespace-nowrap bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] text-white font-medium hover:opacity-90 transition-all" 
            onClick={closeMenu}
          >
            <LogIn className="h-4 w-4" />
            <span>로그인</span>
          </Link>
        ))}
    </>
  )

  return (
    <>
      {/* 데스크톱 네비게이션 */}
      <nav className="hidden items-center gap-1 md:flex md:flex-nowrap" aria-label="주 메뉴">
        {navLinks}
      </nav>

      {/* 모바일 햄버거 버튼 */}
      <button
        type="button"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="flex items-center justify-center rounded-lg p-2 text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-card)] hover:text-[var(--color-primary)] transition-all md:hidden"
        aria-label={mobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
        aria-expanded={mobileMenuOpen}
        aria-controls="mobile-menu"
      >
        {mobileMenuOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <Menu className="h-6 w-6" />
        )}
      </button>

      {/* 모바일 드롭다운 메뉴 */}
      {mobileMenuOpen && (
        <nav
          id="mobile-menu"
          className="absolute left-0 right-0 top-full z-50 border-b border-[var(--color-border)] bg-[var(--color-mobile-nav-overlay)] backdrop-blur-md px-4 pb-4 md:hidden"
          aria-label="모바일 메뉴"
        >
          <div className="flex flex-col gap-1 pt-2">
            {navLinks}
          </div>
        </nav>
      )}
    </>
  )
}
