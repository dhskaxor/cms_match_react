import { useEffect, useRef, useState, type FC } from 'react'
import { formatWon, extractTime } from '../../utils/rental'
import type { RentalCalendarSlotResponse } from '../../types/rental'

interface ReservationSlotsProps {
  slots: RentalCalendarSlotResponse[]
  selectedIndices: number[]
  onToggleIndex: (index: number) => void
  onSelectRange: (startIndex: number, endIndex: number) => void
}

/**
 * 예약 가능 시간 슬롯 목록
 */
export const ReservationSlots: FC<ReservationSlotsProps> = ({
  slots,
  selectedIndices,
  onToggleIndex,
  onSelectRange,
}) => {
  const [dragStartIndex, setDragStartIndex] = useState<number | null>(null)
  const [dragCurrentIndex, setDragCurrentIndex] = useState<number | null>(null)
  const isDragging = dragStartIndex != null
  const didDragRef = useRef(false)
  const suppressClickRef = useRef(false)

  useEffect(() => {
    const handleMouseUp = () => {
      if (dragStartIndex == null || dragCurrentIndex == null) return
      const [start, end] =
        dragStartIndex <= dragCurrentIndex
          ? [dragStartIndex, dragCurrentIndex]
          : [dragCurrentIndex, dragStartIndex]
      if (didDragRef.current && start !== end) {
        onSelectRange(start, end)
        suppressClickRef.current = true
      }
      setDragStartIndex(null)
      setDragCurrentIndex(null)
      didDragRef.current = false
    }

    window.addEventListener('mouseup', handleMouseUp)
    return () => window.removeEventListener('mouseup', handleMouseUp)
  }, [dragStartIndex, dragCurrentIndex, onSelectRange])

  if (!slots.length) {
    return (
      <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-4 text-sm text-[var(--color-text-muted)]">
        표시할 시간대가 없습니다.
      </div>
    )
  }

  const selectedSet = new Set(selectedIndices)
  const getRangeBounds = () => {
    if (dragStartIndex == null || dragCurrentIndex == null) return null
    return dragStartIndex <= dragCurrentIndex
      ? [dragStartIndex, dragCurrentIndex]
      : [dragCurrentIndex, dragStartIndex]
  }
  const dragBounds = getRangeBounds()

  return (
    <div className="space-y-2">
      {slots.map((slot, index) => {
        const isSelected = selectedSet.has(index)
        const isInDragRange =
          !!dragBounds &&
          index >= dragBounds[0] &&
          index <= dragBounds[1] &&
          slot.available
        const isAvailable = slot.available
        return (
          <button
            key={`${slot.start}-${slot.end}-${index}`}
            type="button"
            disabled={!isAvailable}
            onMouseDown={(event) => {
              if (!isAvailable) return
              event.preventDefault()
              setDragStartIndex(index)
              setDragCurrentIndex(index)
              didDragRef.current = false
            }}
            onMouseEnter={() => {
              if (!isDragging || !isAvailable || dragStartIndex == null) return
              if (index !== dragStartIndex) {
                didDragRef.current = true
              }
              setDragCurrentIndex(index)
            }}
            onClick={() => {
              if (suppressClickRef.current) {
                suppressClickRef.current = false
                return
              }
              onToggleIndex(index)
            }}
            className={[
              'w-full rounded-lg border p-3 text-left transition',
              isAvailable
                ? 'border-[var(--color-border)] hover:border-[var(--color-primary)]'
                : 'cursor-not-allowed border-[var(--color-border)] opacity-50',
              isSelected || isInDragRange
                ? 'bg-[var(--color-primary-light)] border-[var(--color-primary)]'
                : 'bg-[var(--color-bg-secondary)]',
            ].join(' ')}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="text-sm text-[var(--color-text)]">
                {extractTime(slot.start)} ~ {extractTime(slot.end)}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-[var(--color-text-muted)]">{formatWon(slot.price)}</span>
                {!isAvailable && (
                  <span className="inline-flex items-center rounded px-2 py-1 text-xs font-medium text-[var(--color-danger)] bg-[var(--color-danger)]/10">
                    {slot.reason === 'RESERVED' ? '예약됨' : '예약 불가'}
                  </span>
                )}
              </div>
            </div>
          </button>
        )
      })}
    </div>
  )
}
