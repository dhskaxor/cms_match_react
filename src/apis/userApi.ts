import { request } from './httpClient'
import type { ChangeMyPasswordRequest, UpdateMyProfileRequest, UserInfo } from '../types/auth'

export const userApi = {
  updateMyProfile(body: UpdateMyProfileRequest) {
    return request<UserInfo>('PUT', '/users/me', { body })
  },
  changeMyPassword(body: ChangeMyPasswordRequest) {
    return request<void>('PUT', '/users/me/password', { body })
  },
}
