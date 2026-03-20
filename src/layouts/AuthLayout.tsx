import { Outlet } from 'react-router-dom'

export function AuthLayout() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--color-bg)] px-4 py-8">
      <div className="w-full max-w-md rounded-xl bg-[var(--color-bg-card)] p-8 shadow-[var(--shadow-lg)] border border-[var(--color-border)]">
        <Outlet />
      </div>
    </div>
  )
}
