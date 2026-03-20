import { config } from '../config/env'
import type { ApiResponse } from '../types/api'

const TOKEN_KEY = 'cms_access_token'
const REFRESH_TOKEN_KEY = 'cms_refresh_token'

export function getAccessToken(): string | null {
  return localStorage.getItem(TOKEN_KEY)
}

export function getRefreshToken(): string | null {
  return localStorage.getItem(REFRESH_TOKEN_KEY)
}

export function setTokens(access: string, refresh?: string): void {
  localStorage.setItem(TOKEN_KEY, access)
  if (refresh) localStorage.setItem(REFRESH_TOKEN_KEY, refresh)
}

export function clearTokens(): void {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(REFRESH_TOKEN_KEY)
}

/** 토큰 갱신 API를 fetch로 직접 호출 (순환 의존성 방지) */
async function doRefresh(): Promise<{ accessToken: string; refreshToken?: string }> {
  const refreshToken = getRefreshToken()
  if (!refreshToken) throw new Error('Refresh Token이 없습니다.')
  const url = `${config.apiBaseUrl}/auth/refresh`
  const res = await fetch(url, {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken }),
    credentials: 'omit',
  })
  const json = (await res.json()) as { success: boolean; data?: { accessToken: string; refreshToken?: string }; error?: { message: string } }
  if (!res.ok || !json.success || !json.data?.accessToken) {
    clearTokens()
    throw new Error(json.error?.message ?? '토큰 갱신에 실패했습니다.')
  }
  setTokens(json.data.accessToken, json.data.refreshToken)
  return json.data
}

/** 401 시 리프레시 후 재시도 대상 경로인지 확인 */
function isAuthPath(p: string): boolean {
  const normalized = p.replace(/^\//, '')
  return normalized === 'auth/refresh' || normalized === 'auth/login'
}

export async function request<T>(
  method: string,
  path: string,
  options?: { body?: unknown; headers?: Record<string, string> },
  skipRefresh = false
): Promise<ApiResponse<T>> {
  const url = path.startsWith('http') ? path : `${config.apiBaseUrl}${path.startsWith('/') ? '' : '/'}${path}`
  const pathPart = path.replace(/^\//, '')

  const doRequest = async (): Promise<Response> => {
    const headers: Record<string, string> = {
      Accept: 'application/json',
      ...options?.headers,
    }
    if (options?.body && !(options.body instanceof FormData)) {
      headers['Content-Type'] = 'application/json'
    }
    const token = getAccessToken()
    if (token) {
      headers.Authorization = `Bearer ${token}`
    }
    return fetch(url, {
      method,
      headers,
      body: options?.body instanceof FormData ? options.body : options?.body ? JSON.stringify(options.body) : undefined,
      credentials: 'omit',
    })
  }

  let res = await doRequest()

  // 401 응답 시 토큰 갱신 후 재요청 (auth 경로 제외)
  if (res.status === 401 && !skipRefresh && !isAuthPath(pathPart)) {
    try {
      await doRefresh()
      res = await doRequest()
    } catch {
      throw new Error('인증이 만료되었습니다. 다시 로그인해 주세요.')
    }
  }

  const json = (await res.json()) as ApiResponse<T>
  if (!res.ok) {
    throw new Error(json.error?.message ?? `HTTP ${res.status}`)
  }
  if (json.success === false && json.error) {
    throw new Error(json.error.message)
  }
  return json
}
