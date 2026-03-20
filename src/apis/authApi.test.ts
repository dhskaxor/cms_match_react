/**
 * authApi 유닛 테스트
 */
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { authApi } from './authApi'

vi.mock('./httpClient', () => ({
  request: vi.fn(),
  getRefreshToken: vi.fn(() => 'refresh-token'),
}))

const { request } = await import('./httpClient')

describe('authApi', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('login 호출 시 POST /auth/login', async () => {
    const mockRequest = request as ReturnType<typeof vi.fn>
    mockRequest.mockResolvedValueOnce({ success: true, data: { accessToken: 'a', refreshToken: 'r', user: {} } })
    await authApi.login({ username: 'user', password: 'pass' })
    expect(mockRequest).toHaveBeenCalledWith('POST', '/auth/login', { body: { username: 'user', password: 'pass' } })
  })

  it('refresh 호출 시 POST /auth/refresh', async () => {
    const mockRequest = request as ReturnType<typeof vi.fn>
    mockRequest.mockResolvedValueOnce({ success: true, data: { accessToken: 'new' } })
    await authApi.refresh('token')
    expect(mockRequest).toHaveBeenCalledWith('POST', '/auth/refresh', { body: { refreshToken: 'token' } })
  })

  it('getMe 호출 시 GET /auth/me', async () => {
    const mockRequest = request as ReturnType<typeof vi.fn>
    mockRequest.mockResolvedValueOnce({ success: true, data: { id: 1, username: 'user' } })
    await authApi.getMe()
    expect(mockRequest).toHaveBeenCalledWith('GET', '/auth/me')
  })

  it('register 호출 시 POST /auth/register', async () => {
    const mockRequest = request as ReturnType<typeof vi.fn>
    mockRequest.mockResolvedValueOnce({ success: true, data: { id: 1 } })
    await authApi.register({
      username: 'user',
      password: 'pass',
      passwordConfirm: 'pass',
      name: '이름',
      email: 'a@b.com',
    })
    expect(mockRequest).toHaveBeenCalledWith('POST', '/auth/register', {
      body: { username: 'user', password: 'pass', passwordConfirm: 'pass', name: '이름', email: 'a@b.com' },
    })
  })
})
