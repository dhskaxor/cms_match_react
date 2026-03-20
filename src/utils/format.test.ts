import { describe, it, expect } from 'vitest'
import { formatDate, formatFileSize } from './format'

describe('formatDate', () => {
  it('날짜만 포맷팅 (기본값)', () => {
    const result = formatDate('2025-01-15T10:30:00')
    expect(result).toMatch(/2025.*1.*15/)
  })

  it('날짜와 시간 포맷팅', () => {
    const result = formatDate('2025-01-15T10:30:00', true)
    expect(result).toMatch(/2025.*1.*15/)
    expect(result).toMatch(/10.*30/)
  })

  it('유효하지 않은 날짜는 원본 반환', () => {
    const invalid = 'invalid-date'
    expect(formatDate(invalid)).toBe(invalid)
  })

  it('빈 문자열은 그대로 반환', () => {
    expect(formatDate('')).toBe('')
  })
})

describe('formatFileSize', () => {
  it('바이트 단위 (1024 미만)', () => {
    expect(formatFileSize(500)).toBe('500 B')
    expect(formatFileSize(0)).toBe('0 B')
    expect(formatFileSize(1023)).toBe('1023 B')
  })

  it('킬로바이트 단위', () => {
    expect(formatFileSize(1024)).toBe('1.0 KB')
    expect(formatFileSize(1536)).toBe('1.5 KB')
    expect(formatFileSize(10240)).toBe('10.0 KB')
  })

  it('메가바이트 단위', () => {
    expect(formatFileSize(1024 * 1024)).toBe('1.0 MB')
    expect(formatFileSize(1024 * 1024 * 2.5)).toBe('2.5 MB')
  })

  it('null/undefined는 빈 문자열 반환', () => {
    expect(formatFileSize(null as unknown as number)).toBe('')
    expect(formatFileSize(undefined)).toBe('')
  })
})
