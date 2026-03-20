export interface SiteMenu {
  id: number
  menuName: string
  menuType?: string
  urlPath?: string
  linkUrl?: string
  pageId?: number
  pageTitle?: string
  pageCode?: string
  boardId?: number
  boardCode?: string
  boardName?: string
  target?: string
  children?: SiteMenu[]
}

export interface StaticPage {
  pageCode: string
  pageTitle: string
  content: string
}

/** 사이트 설정 (관리자에서 설정한 사이트명, favicon, SEO, 회사정보) */
export interface SiteConfig {
  id: number
  siteName: string
  faviconUrl?: string | null
  seoTitle?: string | null
  seoDescription?: string | null
  seoKeywords?: string | null
  companyAddress?: string | null
  companyPhone?: string | null
  adminEmail?: string | null
  siteTheme?: 'dark' | 'light' | 'sky' | 'classic' | null
}

/** 공통 코드 항목 */
export interface CommonCode {
  id: number
  groupId?: number
  parentId?: number | null
  code: string
  codeName: string
  codeValue?: string | null
  sortOrder?: number
}
