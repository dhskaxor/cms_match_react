/**
 * fileApi 유닛 테스트
 */
import { describe, it, expect } from 'vitest'
import { getFileDownloadUrl, getPublicImageUrl } from './fileApi'

describe('fileApi', () => {
  it('getFileDownloadUrl postId 포함 시 쿼리 파라미터 추가', () => {
    const url = getFileDownloadUrl(1, 10)
    expect(url).toContain('/public/files/1/download')
    expect(url).toContain('postId=10')
  })

  it('getFileDownloadUrl postId 미포함 시 쿼리 파라미터 없음', () => {
    const url = getFileDownloadUrl(1)
    expect(url).toContain('/public/files/1/download')
    expect(url).not.toContain('?postId=')
  })

  it('getPublicImageUrl downloadUrl이 있으면 해당 경로 우선 사용', () => {
    const url = getPublicImageUrl(3, '/api/v1/public/files/3/download')
    expect(url).toContain('/api/v1/public/files/3/download')
  })

  it('getPublicImageUrl downloadUrl이 없으면 image 엔드포인트 fallback', () => {
    const url = getPublicImageUrl(7)
    expect(url).toContain('/api/v1/public/files/7/image')
  })
})
