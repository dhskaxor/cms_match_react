/**
 * 대관 유틸 테스트
 */
import { describe, it, expect } from 'vitest'
import {
  getReservationStatusLabel,
  getMinAvailablePrice,
  extractTime,
  formatReservationRange,
  getTomorrowString,
  formatWon,
} from './rental'

describe('rental utils', () => {
  it('예약 상태 라벨을 반환한다', () => {
    expect(getReservationStatusLabel('REQUESTED')).toBe('예약요청')
    expect(getReservationStatusLabel('UNKNOWN')).toBe('UNKNOWN')
  })

  it('이용 가능 슬롯 최저 금액을 반환한다', () => {
    const value = getMinAvailablePrice([
      { start: '', end: '', available: true, price: 30000 },
      { start: '', end: '', available: false, price: 10000 },
      { start: '', end: '', available: true, price: 20000 },
    ])
    expect(value).toBe(20000)
  })

  it('ISO 시간에서 HH:mm을 추출한다', () => {
    expect(extractTime('2026-03-20T09:30:00')).toBe('09:30')
  })

  it('예약 시간 범위를 포맷팅한다', () => {
    const text = formatReservationRange('2026-03-21T10:00:00', '2026-03-21T12:00:00')
    expect(text).toContain('2026-03-21')
    expect(text).toContain('10:00')
    expect(text).toContain('12:00')
  })

  it('내일 날짜 문자열을 반환한다', () => {
    const tomorrow = getTomorrowString(new Date('2026-03-19T08:00:00'))
    expect(tomorrow).toBe('2026-03-20')
  })

  it('원화 문자열을 포맷팅한다', () => {
    expect(formatWon(123456)).toBe('123,456원')
    expect(formatWon(null)).toBe('-')
  })
})
