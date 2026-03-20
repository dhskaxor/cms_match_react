import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { authApi } from '../apis/authApi'
import { setTokens, clearTokens, getAccessToken, getRefreshToken } from '../apis/httpClient'
import type { UserInfo } from '../types/auth'

interface AuthState {
  user: UserInfo | null
  isAuthenticated: boolean
  isLoading: boolean
}

interface AuthContextValue extends AuthState {
  login: (username: string, password: string) => Promise<void>
  logout: () => Promise<void>
  refreshUser: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
  })

  const refreshUser = useCallback(async () => {
    const token = getAccessToken()
    if (!token) {
      setState({ user: null, isAuthenticated: false, isLoading: false })
      return
    }
    try {
      const res = await authApi.getMe()
      if (res.success && res.data) {
        setState({ user: res.data, isAuthenticated: true, isLoading: false })
      } else {
        clearTokens()
        setState({ user: null, isAuthenticated: false, isLoading: false })
      }
    } catch {
      clearTokens()
      setState({ user: null, isAuthenticated: false, isLoading: false })
    }
  }, [])

  const login = useCallback(
    async (username: string, password: string) => {
      const res = await authApi.login({ username, password })
      if (!res.success || !res.data) {
        throw new Error('로그인에 실패했습니다.')
      }
      const { accessToken, refreshToken, user } = res.data
      setTokens(accessToken, refreshToken)
      setState({ user, isAuthenticated: true, isLoading: false })
    },
    []
  )

  const logout = useCallback(async () => {
    await authApi.logout(getRefreshToken())
    clearTokens()
    setState({ user: null, isAuthenticated: false, isLoading: false })
  }, [])

  // 초기 로드 시 토큰 복원 및 사용자 정보 조회
  useEffect(() => {
    const init = async () => {
      const token = getAccessToken()
      if (!token) {
        setState((s) => ({ ...s, isLoading: false }))
        return
      }
      await refreshUser()
    }
    init()
  }, [refreshUser])

  const value: AuthContextValue = {
    ...state,
    login,
    logout,
    refreshUser,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth는 AuthProvider 내부에서만 사용할 수 있습니다.')
  }
  return ctx
}
