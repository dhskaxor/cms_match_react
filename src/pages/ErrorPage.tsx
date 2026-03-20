import { useRouteError } from 'react-router-dom'
import { sitePaths } from '../app/paths'

export function ErrorPage() {
  const error = useRouteError() as { status?: number; message?: string }
  const status = error?.status ?? 404
  const message = error?.message ?? '페이지를 찾을 수 없습니다.'
  return (
    <div className="py-12 text-center">
      <h1 className="text-6xl font-bold text-[var(--color-text-secondary)]">{status}</h1>
      <p className="mt-4 text-[var(--color-text-dim)]">{message}</p>
      <a href={sitePaths.home} className="mt-6 inline-block text-[var(--color-primary)] hover:underline">
        홈으로
      </a>
    </div>
  )
}
