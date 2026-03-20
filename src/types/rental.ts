/**
 * 대관 파일 응답 타입
 * CMS FileResponse와 호환되는 최소 필드만 정의한다.
 */
export interface RentalFileResponse {
  id: number
  originalName?: string
  downloadUrl?: string
  mimeType?: string
  fileSize?: number
}

/**
 * 대관 장소 정보
 */
export interface RentalPlaceResponse {
  id: number
  name: string
  address?: string
  description?: string
  timeZone?: string
  openingTime?: string
  closingTime?: string
  photos?: RentalFileResponse[]
}

/**
 * 대관 공간(룸) 정보
 */
export interface RentalRoomResponse {
  id: number
  placeId: number
  name: string
  description?: string
  capacity?: number
  defaultDurationMinutes?: number
  basePrice?: number
  weekendPrice?: number
  weekendApplyTo?: string
  photos?: RentalFileResponse[]
}

/**
 * 일자별 예약 요약 정보
 */
export interface ReservationSummary {
  id: number
  userName?: string
  startTime: string
  endTime: string
  totalPrice?: number
  status?: RentalReservationStatus
}

/**
 * 시간 슬롯 정보
 */
export interface RentalCalendarSlotResponse {
  start: string
  end: string
  available: boolean
  reason?: string
  price?: number
  priceSource?: string
  reservationId?: number
  reservationStatus?: RentalReservationStatus
}

/**
 * 일별 캘린더 응답
 */
export interface RentalCalendarDayResponse {
  date: string
  dayType?: 'OPEN' | 'HOLIDAY' | 'CLOSED' | string
  holidayName?: string
  slots?: RentalCalendarSlotResponse[]
  reservations?: ReservationSummary[]
}

/**
 * 예약 상태 코드
 */
export type RentalReservationStatus =
  | 'REQUESTED'
  | 'CONFIRMED'
  | 'CANCELLED_BY_USER'
  | 'REJECTED_BY_ADMIN'
  | 'CANCELLED_BY_ADMIN'

/**
 * 예약 생성 요청 바디
 */
export interface RentalReservationRequest {
  start: string
  end: string
  memo?: string | null
  totalPrice?: number | null
}

/**
 * 예약 응답 정보
 */
export interface RentalReservationResponse {
  id: number
  roomId: number
  userId?: number
  userName?: string
  start: string
  end: string
  status: RentalReservationStatus
  totalPrice?: number
  memo?: string
}

/**
 * 캘린더 조회 파라미터
 */
export interface RentalCalendarQuery {
  placeId: number
  yearMonth: string
}
