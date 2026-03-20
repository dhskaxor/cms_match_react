/** 팝업 유형 */
export type PopupType = 'LAYER' | 'WINDOW' | 'MODAL'

/** 노출 위치 */
export type PositionType = 'MAIN' | 'SUB' | 'ALL'

/** 디바이스 타입 */
export type DeviceType = 'PC' | 'MOBILE' | 'ALL'

/** 팝업 정보 */
export interface Popup {
  id: number
  popupCode: string
  popupName: string
  popupType: PopupType
  positionType: PositionType
  deviceType: DeviceType
  width?: number
  height?: number
  posX?: number
  posY?: number
  content?: string
  linkUrl?: string
  linkTarget?: string
  isLoginRequired?: boolean
  isTodayCloseEnabled?: boolean
  startAt?: string
  endAt?: string
  sortOrder?: number
  isActive?: boolean
  isPublished?: boolean
  createdAt?: string
  updatedAt?: string
}
