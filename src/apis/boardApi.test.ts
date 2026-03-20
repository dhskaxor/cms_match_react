/**
 * boardApi 유닛 테스트 (모킹)
 */
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { boardApi } from './boardApi'

// httpClient mock
vi.mock('./httpClient', () => ({
  request: vi.fn(),
}))

const { request } = await import('./httpClient')

describe('boardApi', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('getBoard(숫자) 호출 시 ID 경로 요청', async () => {
    const mockRequest = request as ReturnType<typeof vi.fn>
    mockRequest.mockResolvedValueOnce({ success: true, data: { id: 1, boardName: '테스트' } })
    await boardApi.getBoard(1)
    expect(mockRequest).toHaveBeenCalledWith('GET', '/public/boards/1')
  })

  it('getBoard(boardCode) 호출 시 code 경로 요청', async () => {
    const mockRequest = request as ReturnType<typeof vi.fn>
    mockRequest.mockResolvedValueOnce({ success: true, data: { id: 1, boardCode: 'notice', boardName: '공지' } })
    await boardApi.getBoard('notice')
    expect(mockRequest).toHaveBeenCalledWith('GET', '/public/boards/code/notice')
  })

  it('getPosts 호출 시 쿼리 파라미터 포함', async () => {
    const mockRequest = request as ReturnType<typeof vi.fn>
    mockRequest.mockResolvedValueOnce({ success: true, data: { content: [], page: 1, size: 10 } })
    await boardApi.getPosts(1, { page: 2, size: 20, keyword: '검색' })
    expect(mockRequest).toHaveBeenCalledWith('GET', expect.stringContaining('/public/boards/1/posts'))
    expect(mockRequest).toHaveBeenCalledWith('GET', expect.stringContaining('page=2'))
    expect(mockRequest).toHaveBeenCalledWith('GET', expect.stringContaining('keyword=%EA%B2%80%EC%83%89'))
  })

  it('createPost 호출 시 POST 및 body 전달', async () => {
    const mockRequest = request as ReturnType<typeof vi.fn>
    mockRequest.mockResolvedValueOnce({ success: true, data: { id: 1 } })
    await boardApi.createPost(1, { title: '제목', content: '내용' })
    expect(mockRequest).toHaveBeenCalledWith('POST', '/public/boards/1/posts', {
      body: { title: '제목', content: '내용' },
    })
  })

  it('updatePost 호출 시 PUT 및 body 전달', async () => {
    const mockRequest = request as ReturnType<typeof vi.fn>
    mockRequest.mockResolvedValueOnce({ success: true, data: { id: 1 } })
    await boardApi.updatePost(1, 10, { title: '수정제목', content: '수정내용' })
    expect(mockRequest).toHaveBeenCalledWith('PUT', '/public/boards/1/posts/10', {
      body: { title: '수정제목', content: '수정내용' },
    })
  })

  it('deletePost 호출 시 DELETE 요청', async () => {
    const mockRequest = request as ReturnType<typeof vi.fn>
    mockRequest.mockResolvedValueOnce({ success: true, data: undefined })
    await boardApi.deletePost(1, 10)
    expect(mockRequest).toHaveBeenCalledWith('DELETE', '/public/boards/1/posts/10')
  })
})
