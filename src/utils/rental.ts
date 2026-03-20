import type { RentalCalendarSlotResponse, RentalReservationStatus } from '../types/rental'

/**
 * 예약 상태 한글 라벨 매핑
 */
export function getReservationStatusLabel(status?: RentalReservationStatus | string): string {
  const map: Record<string, string> = {
    REQUESTED: '예약요청',
    CONFIRMED: '예약확정',
    CANCELLED_BY_USER: '사용자취소',
    REJECTED_BY_ADMIN: '관리자반려',
    CANCELLED_BY_ADMIN: '관리자취소',
  }
  return status ? (map[status] ?? status) : '-'
}

/**
 * 캘린더에서 해당 일자의 최저 이용 가능 시간당 금액을 구한다.
 */
export function getMinAvailablePrice(slots?: RentalCalendarSlotResponse[]): number | null {
  if (!slots || slots.length === 0) return null
  const values = slots
    .filter((slot) => slot.available && typeof slot.price === 'number' && slot.price > 0)
    .map((slot) => slot.price as number)
  if (values.length === 0) return null
  return Math.min(...values)
}

/**
 * ISO datetime 문자열에서 HH:mm 형식을 추출한다.
 */
export function extractTime(iso?: string): string {
  if (!iso || iso.length < 16) return ''
  return iso.slice(11, 16)
}

/**
 * 예약 날짜 범위를 읽기 좋은 문자열로 변환한다.
 */
export function formatReservationRange(start: string, end: string): string {
  try {
    const s = new Date(start)
    const e = new Date(end)
    if (Number.isNaN(s.getTime()) || Number.isNaN(e.getTime())) {
      return `${start} ~ ${end}`
    }
    const pad = (value: number) => String(value).padStart(2, '0')
    const date = `${s.getFullYear()}-${pad(s.getMonth() + 1)}-${pad(s.getDate())}`
    const startTime = `${pad(s.getHours())}:${pad(s.getMinutes())}`
    const endTime = `${pad(e.getHours())}:${pad(e.getMinutes())}`
    return `${date} ${startTime} ~ ${endTime}`
  } catch {
    return `${start} ~ ${end}`
  }
}

/**
 * 예약 가능 최소 날짜(내일) 문자열을 반환한다.
 */
export function getTomorrowString(base = new Date()): string {
  const tomorrow = new Date(base.getFullYear(), base.getMonth(), base.getDate() + 1)
  const y = tomorrow.getFullYear()
  const m = String(tomorrow.getMonth() + 1).padStart(2, '0')
  const d = String(tomorrow.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

/**
 * 금액을 원화 문자열로 변환한다.
 */
export function formatWon(price?: number | null): string {
  if (price == null || Number.isNaN(price)) return '-'
  return `${price.toLocaleString('ko-KR')}원`
}
