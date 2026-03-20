import type { FC } from 'react'
import { getReservationStatusLabel } from '../../utils/rental'
import type { RentalReservationStatus } from '../../types/rental'

interface ReservationStatusBadgeProps {
  status?: RentalReservationStatus | string
}

/**
 * 예약 상태 뱃지
 */
export const ReservationStatusBadge: FC<ReservationStatusBadgeProps> = ({ status }) => {
  const label = getReservationStatusLabel(status)
  const className = getClassName(status)

  return <span className={className}>{label}</span>
}

function getClassName(status?: string): string {
  const base = 'inline-flex items-center rounded px-2 py-1 text-xs font-medium'
  switch (status) {
    case 'REQUESTED':
      return `${base} text-[var(--color-rental-status-requested-text)] bg-[var(--color-rental-status-requested-bg)] border border-[var(--color-rental-status-requested-border)]`
    case 'CONFIRMED':
      return `${base} text-[var(--color-rental-status-confirmed-text)] bg-[var(--color-rental-status-confirmed-bg)] border border-[var(--color-rental-status-confirmed-border)]`
    case 'REJECTED_BY_ADMIN':
      return `${base} text-[var(--color-rental-status-rejected-text)] bg-[var(--color-rental-status-rejected-bg)] border border-[var(--color-rental-status-rejected-border)]`
    case 'CANCELLED_BY_USER':
    case 'CANCELLED_BY_ADMIN':
      return `${base} text-[var(--color-rental-status-cancelled-text)] bg-[var(--color-rental-status-cancelled-bg)] border border-[var(--color-rental-status-cancelled-border)]`
    default:
      return `${base} text-[var(--color-rental-status-unavailable-text)] bg-[var(--color-rental-status-unavailable-bg)] border border-[var(--color-rental-status-unavailable-border)]`
  }
}
