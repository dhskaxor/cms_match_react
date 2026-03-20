import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { sitePaths } from '../../app/paths'

interface RequireAuthProps {
  children: React.ReactNode
}

/** 인증이 필요한 라우트를 감싸며, 미인증 시 로그인 페이지로 리다이렉트 */
export function RequireAuth({ children }: RequireAuthProps) {
  const { isAuthenticated, isLoading } = useAuth()
  const location = useLocation()

  if (isLoading) {
    return (
      <div className="flex min-h-[200px] items-center justify-center text-[var(--color-text-dim)]">
        인증 확인 중…
      </div>
    )
  }

  if (!isAuthenticated) {
    const redirectTo = location.pathname + location.search
    return <Navigate to={sitePaths.loginRedirectParam(redirectTo)} state={{ from: location }} replace />
  }

  return <>{children}</>
}
