/**
 * sanitizer 유틸 테스트
 */
import { describe, it, expect } from 'vitest'
import { sanitizeHtml, escapeText } from './sanitizer'

describe('sanitizeHtml', () => {
  it('null/undefined는 빈 문자열 반환', () => {
    expect(sanitizeHtml(null)).toBe('')
    expect(sanitizeHtml(undefined)).toBe('')
  })

  it('허용된 태그는 그대로 유지', () => {
    expect(sanitizeHtml('<p>hello</p>')).toBe('<p>hello</p>')
    expect(sanitizeHtml('<strong>bold</strong>')).toBe('<strong>bold</strong>')
  })

  it('스크립트 태그는 제거 (태그만 제거, 내부 텍스트는 남음)', () => {
    const result = sanitizeHtml('<script>alert(1)</script>')
    expect(result).not.toContain('<script')
    expect(result).not.toContain('</script>')
  })

  it('빈 문자열 처리', () => {
    expect(sanitizeHtml('')).toBe('')
  })
})

describe('escapeText', () => {
  it('null/undefined는 빈 문자열 반환', () => {
    expect(escapeText(null)).toBe('')
    expect(escapeText(undefined)).toBe('')
  })

  it('특수문자 이스케이프', () => {
    expect(escapeText('<script>')).toBe('&lt;script&gt;')
    expect(escapeText('&')).toBe('&amp;')
    expect(escapeText('"')).toBe('&quot;')
  })

  it('일반 텍스트는 그대로', () => {
    expect(escapeText('hello')).toBe('hello')
  })
})
