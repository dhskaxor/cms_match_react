import type { ReactNode } from 'react'

type AlertVariant = 'info' | 'success' | 'warning' | 'error'

interface AlertProps {
  variant?: AlertVariant
  title?: string
  children: ReactNode
  className?: string
}

/**
 * 시맨틱 색상은 테마와 무관하게 일관성을 유지합니다.
 */
const variantStyles: Record<AlertVariant, { bg: string; border: string; text: string; icon: string }> = {
  info: {
    bg: 'bg-[var(--color-info)]/10',
    border: 'border-[var(--color-info)]/30',
    text: 'text-[var(--color-info)]',
    icon: 'text-[var(--color-info)]',
  },
  success: {
    bg: 'bg-[var(--color-success)]/10',
    border: 'border-[var(--color-success)]/30',
    text: 'text-[var(--color-success)]',
    icon: 'text-[var(--color-success)]',
  },
  warning: {
    bg: 'bg-[var(--color-warning)]/10',
    border: 'border-[var(--color-warning)]/30',
    text: 'text-[var(--color-warning)]',
    icon: 'text-[var(--color-warning)]',
  },
  error: {
    bg: 'bg-[var(--color-danger)]/10',
    border: 'border-[var(--color-danger)]/30',
    text: 'text-[var(--color-danger)]',
    icon: 'text-[var(--color-danger)]',
  },
}

const icons: Record<AlertVariant, ReactNode> = {
  info: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  success: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  warning: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  ),
  error: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
}

/**
 * 알림 박스 컴포넌트
 */
export function Alert({ variant = 'info', title, children, className = '' }: AlertProps) {
  const styles = variantStyles[variant]

  return (
    <div
      className={`flex gap-3 rounded border p-4 ${styles.bg} ${styles.border} ${className}`}
      role="alert"
    >
      <div className={`flex-shrink-0 ${styles.icon}`}>{icons[variant]}</div>
      <div className={styles.text}>
        {title && <p className="mb-1 font-medium">{title}</p>}
        <div className="text-sm">{children}</div>
      </div>
    </div>
  )
}
