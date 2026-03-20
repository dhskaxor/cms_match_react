import { request } from './httpClient'
import type { SiteMenu, SiteConfig, StaticPage, CommonCode } from '../types/site'
import type { Popup, PositionType, DeviceType } from '../types/popup'

export const publicSiteApi = {
  getMenus(includeLoginRequired = true) {
    return request<SiteMenu[]>('GET', `/public/menus?includeLoginRequired=${includeLoginRequired}`)
  },
  getPage(pageCode: string) {
    return request<StaticPage>('GET', `/public/pages/${encodeURIComponent(pageCode)}`)
  },
  /**
   * 노출 대상 팝업 목록 조회
   * @param positionType 노출 위치 (MAIN/SUB/ALL)
   * @param deviceType 디바이스 타입 (PC/MOBILE/ALL)
   * @param isLogin 로그인 여부
   */
  getPopups(positionType: PositionType = 'MAIN', deviceType: DeviceType = 'ALL', isLogin = false) {
    const params = new URLSearchParams()
    params.set('positionType', positionType)
    params.set('deviceType', deviceType)
    params.set('isLogin', String(isLogin))
    return request<Popup[]>('GET', `/public/popups?${params.toString()}`)
  },
  getCommonCodes(groupCode: string) {
    return request<CommonCode[]>('GET', `/public/common-codes/${encodeURIComponent(groupCode)}`)
  },
  /** 사이트 설정 (사이트명, favicon, SEO, 회사정보) */
  getSiteConfig() {
    return request<SiteConfig>('GET', '/public/site/config')
  },
}
