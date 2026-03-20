import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Loader2, CalendarDays, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { RentalFilters, ReservationStatusBadge } from '../../components/rental'
import { useRentalPlaces, useRentalRooms, useRentalCalendar } from '../../features/rental'
import { formatWon, getMinAvailablePrice, getTomorrowString } from '../../utils/rental'

interface CalendarCell {
  date: string
  inCurrentMonth: boolean
}

/**
 * 대관 달력 페이지
 */
export function RentalCalendarPage() {
  const navigate = useNavigate()
  const [selectedPlaceId, setSelectedPlaceId] = useState<number>()
  const [selectedRoomId, setSelectedRoomId] = useState<number>()
  const [yearMonth, setYearMonth] = useState<string>(() => getCurrentYearMonth())

  const placesQuery = useRentalPlaces()
  const placesData = placesQuery.data?.data
  const places = useMemo(() => placesData ?? [], [placesData])
  const effectivePlaceId = selectedPlaceId ?? places[0]?.id

  const roomsQuery = useRentalRooms(effectivePlaceId)
  const roomsData = roomsQuery.data?.data
  const rooms = useMemo(() => roomsData ?? [], [roomsData])
  const effectiveRoomId =
    selectedRoomId && rooms.some((room) => room.id === selectedRoomId)
      ? selectedRoomId
      : rooms[0]?.id

  const calendarQuery = useRentalCalendar(effectiveRoomId, effectivePlaceId, yearMonth)
  const daysData = calendarQuery.data?.data
  const days = useMemo(() => daysData ?? [], [daysData])

  const dayMap = useMemo(() => {
    return Object.fromEntries(days.map((day) => [day.date, day]))
  }, [days])

  const cells = useMemo(() => {
    return buildMonthCells(yearMonth)
  }, [yearMonth])

  const roomRatesText = useMemo(() => {
    const basePrice = findFirstPriceBySource(days, 'BASE')
    const weekendPrice = findFirstPriceBySource(days, 'WEEKEND_HOLIDAY')
    const parts: string[] = []
    if (basePrice != null) parts.push(`기본: ${formatWon(basePrice)}/시간`)
    if (weekendPrice != null) parts.push(`주말: ${formatWon(weekendPrice)}/시간`)
    return parts.join(' · ')
  }, [days])

  const isLoading = placesQuery.isLoading || (effectivePlaceId != null && roomsQuery.isLoading) || calendarQuery.isLoading
  const loadError = placesQuery.error || roomsQuery.error || calendarQuery.error

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)]">
          <CalendarDays className="h-5 w-5 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text)]">예약 달력</h1>
          <p className="text-sm text-[var(--color-text-muted)]">장소와 공간을 선택하고 예약 가능 일정을 확인하세요.</p>
        </div>
      </div>

      <div className="card p-4 sm:p-6 space-y-4">
        <RentalFilters
          places={places}
          rooms={rooms}
          selectedPlaceId={effectivePlaceId}
          selectedRoomId={effectiveRoomId}
          onChangePlace={(placeId) => {
            setSelectedPlaceId(placeId)
            setSelectedRoomId(undefined)
          }}
          onChangeRoom={setSelectedRoomId}
          roomLoading={roomsQuery.isLoading}
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="w-full sm:w-auto">
            <label htmlFor="rental-year-month">조회 월</label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="btn-ghost px-2 py-2"
                aria-label="이전 달"
                onClick={() => setYearMonth((prev) => shiftYearMonth(prev, -1))}
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <input
                id="rental-year-month"
                type="month"
                value={yearMonth}
                onChange={(e) => setYearMonth(e.target.value)}
                onClick={(e) => {
                  const input = e.currentTarget as HTMLInputElement & { showPicker?: () => void }
                  if (typeof input.showPicker === 'function') {
                    input.showPicker()
                  }
                }}
                className="w-full sm:w-auto"
              />
              <button
                type="button"
                className="btn-ghost px-2 py-2"
                aria-label="다음 달"
                onClick={() => setYearMonth((prev) => shiftYearMonth(prev, 1))}
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
          {roomRatesText && (
            <div className="text-sm text-[var(--color-text-muted)]">
              <span className="badge-primary mr-2">요금</span>
              {roomRatesText}
            </div>
          )}
        </div>

        {isLoading && (
          <div className="flex items-center justify-center py-10 text-[var(--color-text-muted)]">
            <Loader2 className="h-5 w-5 animate-spin text-[var(--color-primary)]" />
            <span className="ml-2">달력을 불러오는 중…</span>
          </div>
        )}

        {loadError && !isLoading && (
          <div className="rounded-lg border border-[var(--color-danger)]/30 bg-[var(--color-danger)]/10 p-4 text-sm text-[var(--color-danger)]">
            예약 달력을 불러오지 못했습니다.
          </div>
        )}

        {!isLoading && !loadError && effectivePlaceId && effectiveRoomId && (
          <div className="space-y-2 overflow-x-auto">
            <div className="grid min-w-[720px] grid-cols-7 gap-2">
              {['일', '월', '화', '수', '목', '금', '토'].map((label) => (
                <div
                  key={label}
                  className="rounded-md border border-[var(--color-border)] bg-[var(--color-bg-card)] px-2 py-2 text-center text-sm font-semibold text-[var(--color-text-muted)]"
                >
                  {label}
                </div>
              ))}
            </div>
            <div className="grid min-w-[720px] grid-cols-7 gap-2">
              {cells.map((cell, colIndex) => {
                const day = dayMap[cell.date]
                const minPrice = getMinAvailablePrice(day?.slots)
                const reservations = day?.reservations ?? []
                const closed = day?.dayType === 'CLOSED'
                const holiday = !!day?.holidayName
                const disabled = !cell.inCurrentMonth
                return (
                  <button
                    key={`${cell.date}-${colIndex}`}
                    type="button"
                    disabled={disabled}
                    className={[
                      'rounded-lg border p-2 text-left transition min-h-28',
                      disabled
                        ? 'opacity-30 cursor-not-allowed'
                        : 'border-[var(--color-border)] bg-[var(--color-bg-secondary)] hover:border-[var(--color-primary)]',
                    ].join(' ')}
                    onClick={() => {
                      if (!cell.inCurrentMonth) return
                      const tomorrow = getTomorrowString()
                      if (cell.date < tomorrow) {
                        alert('예약은 최소 1일 전부터 가능합니다.')
                        return
                      }
                      if (closed) {
                        alert(holiday ? `공휴일(${day?.holidayName})은 예약할 수 없습니다.` : '휴관일은 예약할 수 없습니다.')
                        return
                      }
                      const params = new URLSearchParams({
                        placeId: String(effectivePlaceId),
                        roomId: String(effectiveRoomId),
                        date: cell.date,
                      })
                      navigate(`/site/rental/reserve?${params.toString()}`)
                    }}
                  >
                    <div className="mb-1 flex items-center justify-between">
                      <span className="text-sm font-semibold text-[var(--color-text)]">{Number(cell.date.slice(-2))}</span>
                      {holiday && <span className="text-[10px] text-[var(--color-rental-day-note-holiday)]">공휴일</span>}
                    </div>
                    {closed ? (
                      <div className="text-xs text-[var(--color-text-muted)]">
                        {holiday ? `공휴일 (${day?.holidayName})` : '휴관'}
                      </div>
                    ) : (
                      <div className="space-y-1">
                        {minPrice != null && (
                          <div className="text-xs text-[var(--color-text-muted)]">최저 {formatWon(minPrice)}/시간</div>
                        )}
                        {reservations.slice(0, 2).map((item) => (
                          <div key={item.id} className="truncate text-xs text-[var(--color-text-secondary)]">
                            {item.startTime}~{item.endTime}{' '}
                            <ReservationStatusBadge status={item.status} />
                          </div>
                        ))}
                        {reservations.length > 2 && (
                          <div className="text-xs text-[var(--color-text-dim)]">외 {reservations.length - 2}건</div>
                        )}
                      </div>
                    )}
                    <div className="mt-2 inline-flex items-center gap-1 text-xs text-[var(--color-primary)]">
                      예약하기
                      <ArrowRight className="h-3 w-3" />
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {!effectivePlaceId && !placesQuery.isLoading && (
          <div className="text-sm text-[var(--color-text-muted)]">등록된 장소가 없습니다.</div>
        )}
      </div>
    </div>
  )
}

function getCurrentYearMonth(date = new Date()): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  return `${year}-${month}`
}

function buildMonthCells(yearMonth: string): CalendarCell[] {
  const [yearStr, monthStr] = yearMonth.split('-')
  const year = Number(yearStr)
  const month = Number(monthStr)
  if (!year || !month) return []

  const firstDate = new Date(year, month - 1, 1)
  const lastDate = new Date(year, month, 0)
  const startWeekday = firstDate.getDay()
  const totalDays = lastDate.getDate()

  const cells: CalendarCell[] = []
  for (let i = 0; i < startWeekday; i += 1) {
    const d = new Date(year, month - 1, 1 - (startWeekday - i))
    cells.push({ date: toDateString(d), inCurrentMonth: false })
  }
  for (let day = 1; day <= totalDays; day += 1) {
    const d = new Date(year, month - 1, day)
    cells.push({ date: toDateString(d), inCurrentMonth: true })
  }
  let nextDay = 1
  while (cells.length % 7 !== 0) {
    const d = new Date(year, month - 1, totalDays + nextDay)
    cells.push({ date: toDateString(d), inCurrentMonth: false })
    nextDay += 1
  }
  return cells
}

function toDateString(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function findFirstPriceBySource(
  days: Array<{ slots?: Array<{ price?: number; priceSource?: string }> }>,
  source: string
): number | null {
  for (const day of days) {
    const slots = day.slots ?? []
    for (const slot of slots) {
      if (slot.priceSource === source && typeof slot.price === 'number') {
        return slot.price
      }
    }
  }
  return null
}

function shiftYearMonth(yearMonth: string, diffMonth: number): string {
  const [yearStr, monthStr] = yearMonth.split('-')
  const year = Number(yearStr)
  const month = Number(monthStr)
  if (!year || !month) return yearMonth
  const base = new Date(year, month - 1 + diffMonth, 1)
  const y = base.getFullYear()
  const m = String(base.getMonth() + 1).padStart(2, '0')
  return `${y}-${m}`
}
