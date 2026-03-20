import { useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { publicSiteApi } from '../../apis/publicSiteApi'
import { config } from '../../config/env'

/** 유효한 테마 값 목록 */
const VALID_THEMES = ['dark', 'light', 'sky', 'classic'] as const

/**
 * 사이트 설정 조회 훅
 * API 성공 시 siteConfig 반환, 실패 시 fallback(env) 사용
 * siteTheme 값을 <html> data-theme 속성에 자동 적용
 */
export function useSiteConfig() {
  const { data, isLoading } = useQuery({
    queryKey: ['site', 'config'],
    queryFn: () => publicSiteApi.getSiteConfig(),
    staleTime: 5 * 60 * 1000,
    retry: 1,
  })

  const siteName = data?.data?.siteName ?? config.siteName
  const siteConfig = data?.data

  /* 테마를 <html> data-theme 속성에 적용 */
  useEffect(() => {
    const raw = siteConfig?.siteTheme
    const theme = raw && VALID_THEMES.includes(raw as typeof VALID_THEMES[number])
      ? raw
      : 'dark'
    document.documentElement.setAttribute('data-theme', theme)
  }, [siteConfig?.siteTheme])

  return { siteConfig, siteName, isLoading }
}
