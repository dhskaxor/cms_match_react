import { beforeEach, describe, expect, it, vi } from 'vitest'
import { userApi } from './userApi'

vi.mock('./httpClient', () => ({
  request: vi.fn(),
}))

const { request } = await import('./httpClient')

describe('userApi', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('프로필 수정 시 PUT /users/me 호출', async () => {
    const mockRequest = request as ReturnType<typeof vi.fn>
    mockRequest.mockResolvedValueOnce({ success: true, data: { id: 1 } })

    await userApi.updateMyProfile({ name: '홍길동', email: 'hong@test.com' })

    expect(mockRequest).toHaveBeenCalledWith('PUT', '/users/me', {
      body: { name: '홍길동', email: 'hong@test.com' },
    })
  })

  it('비밀번호 변경 시 PUT /users/me/password 호출', async () => {
    const mockRequest = request as ReturnType<typeof vi.fn>
    mockRequest.mockResolvedValueOnce({ success: true, data: undefined })

    await userApi.changeMyPassword({
      currentPassword: 'old123!',
      newPassword: 'new123!',
      newPasswordConfirm: 'new123!',
    })

    expect(mockRequest).toHaveBeenCalledWith('PUT', '/users/me/password', {
      body: {
        currentPassword: 'old123!',
        newPassword: 'new123!',
        newPasswordConfirm: 'new123!',
      },
    })
  })
})
