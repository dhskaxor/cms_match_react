export interface LoginRequest {
  username: string
  password: string
}

export interface LoginResponse {
  accessToken: string
  refreshToken: string
  tokenType: string
  expiresIn: number
  user: UserInfo
}

export interface UserInfo {
  id: number
  username: string
  name: string
  email: string
  roleCode: string
}

export interface UpdateMyProfileRequest {
  name: string
  email?: string
}

export interface ChangeMyPasswordRequest {
  currentPassword: string
  newPassword: string
  newPasswordConfirm: string
}

/** 회원가입 요청 (CMS RegisterRequest와 일치) */
export interface RegisterRequest {
  username: string
  password: string
  passwordConfirm: string
  name: string
  email: string
}
