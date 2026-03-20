import { request, getRefreshToken } from './httpClient'
import type { LoginRequest, LoginResponse, RegisterRequest, UserInfo } from '../types/auth'
import type { ApiResponse } from '../types/api'

export const authApi = {
  login(body: LoginRequest) {
    return request<LoginResponse>('POST', '/auth/login', { body })
  },
  refresh(refreshToken: string) {
    return request<Pick<LoginResponse, 'accessToken' | 'tokenType' | 'expiresIn'>>('POST', '/auth/refresh', {
      body: { refreshToken },
    })
  },
  /** 서버에 refreshToken을 보내 로그아웃 처리. 토큰이 없으면 API 호출하지 않음 */
  logout(refreshToken?: string | null): Promise<ApiResponse<void>> {
    const token = refreshToken ?? getRefreshToken()
    if (!token) return Promise.resolve({ success: true, data: undefined } as ApiResponse<void>)
    return request<void>('POST', '/auth/logout', { body: { refreshToken: token } }) as Promise<ApiResponse<void>>
  },
  getMe() {
    return request<UserInfo>('GET', '/auth/me')
  },
  register(body: RegisterRequest) {
    return request<UserInfo>('POST', '/auth/register', { body })
  },
}
