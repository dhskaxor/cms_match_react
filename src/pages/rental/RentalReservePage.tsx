import { useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Loader2, Clock3 } from 'lucide-react'
import { ReservationSlots } from '../../components/rental'
import { useRentalPlaces, useRentalRooms, useRentalCalendar, useCreateReservation } from '../../features/rental'
import { getTomorrowString, formatWon, extractTime } from '../../utils/rental'
import { useAuth } from '../../contexts/AuthContext'
import { sitePaths } from '../../app/paths'

/**
 * 예약 진행 페이지
 */
export function RentalReservePage() {
  const navigate = useNavigate()
  const { isAuthenticated, isLoading: authLoading } = useAuth()
  const [searchParams] = useSearchParams()
  const placeId = toNumber(searchParams.get('placeId'))
  const roomId = toNumber(searchParams.get('roomId'))
  const initialDate = searchParams.get('date') ?? getTomorrowString()

  const [selectedDate, setSelectedDate] = useState<string>(initialDate)
  const [selectedIndices, setSelectedIndices] = useState<number[]>([])
  const [memo, setMemo] = useState<string>('')

  const placesQuery = useRentalPlaces()
  const roomsQuery = useRentalRooms(placeId)
  const calendarQuery = useRentalCalendar(roomId, placeId, selectedDate.slice(0, 7))
  const createReservation = useCreateReservation()

  const places = placesQuery.data?.data ?? []
  const rooms = roomsQuery.data?.data ?? []
  const days = calendarQuery.data?.data ?? []

  const place = places.find((item) => item.id === placeId)
  const room = rooms.find((item) => item.id === roomId)

  const dayInfo = days.find((day) => day.date === selectedDate)
  const slots = filterSlotsByOperationTime(dayInfo?.slots ?? [], place?.openingTime, place?.closingTime)

  const selectedRanges = useMemo(() => {
    return toRanges(selectedIndices)
  }, [selectedIndices])

  const selectionSummary = useMemo(() => {
    return selectedRanges.map((range, index) => {
      const [startIndex, endIndex] = range
      const startSlot = slots[startIndex]
      const endSlot = slots[endIndex]
      let totalPrice = 0
      for (let i = startIndex; i <= endIndex; i += 1) {
        totalPrice += slots[i]?.price ?? 0
      }
      return {
        label: `선택 ${index + 1}: ${extractTime(startSlot?.start)} ~ ${extractTime(endSlot?.end)}`,
        totalPrice,
        start: startSlot?.start ?? '',
        end: endSlot?.end ?? '',
      }
    })
  }, [selectedRanges, slots])

  const grandTotalPrice = selectionSummary.reduce((acc, item) => acc + item.totalPrice, 0)
  const minDate = getTomorrowString()

  if (!placeId || !roomId) {
    return (
      <div className="card p-6 text-center text-[var(--color-text-muted)]">
        잘못된 접근입니다. 장소/공간 정보를 다시 선택해주세요.
      </div>
    )
  }

  const isLoading = placesQuery.isLoading || roomsQuery.isLoading || calendarQuery.isLoading
  const hasError = placesQuery.error || roomsQuery.error || calendarQuery.error

  const handleToggleSlot = (index: number) => {
    setSelectedIndices((prev) => {
      if (prev.includes(index)) {
        return prev.filter((item) => item !== index)
      }
      return [...prev, index].sort((a, b) => a - b)
    })
  }

  const handleSelectRange = (startIndex: number, endIndex: number) => {
    const [start, end] = startIndex <= endIndex ? [startIndex, endIndex] : [endIndex, startIndex]
    for (let i = start; i <= end; i += 1) {
      if (!slots[i]?.available) return
    }
    setSelectedIndices((prev) => {
      const next = new Set(prev)
      for (let i = start; i <= end; i += 1) {
        next.add(i)
      }
      return Array.from(next).sort((a, b) => a - b)
    })
  }

  const handleReserve = async () => {
    if (!selectionSummary.length) return
    if (!authLoading && !isAuthenticated) {
      alert('로그인 후 예약 하실 수 있습니다.')
      const returnUrl = `${window.location.pathname}${window.location.search}`
      navigate(sitePaths.loginRedirectParam(returnUrl))
      return
    }
    try {
      const results = await Promise.all(
        selectionSummary.map((item) =>
          createReservation.mutateAsync({
            roomId,
            body: {
              start: item.start,
              end: item.end,
              memo: memo.trim() || null,
              totalPrice: item.totalPrice,
            },
          })
        )
      )
      const success = results.every((item) => item.success)
      if (success) {
        await calendarQuery.refetch()
        alert('선택한 시간대에 대한 예약 요청이 모두 접수되었습니다.')
        setSelectedIndices([])
        setMemo('')
      } else {
        alert('일부 예약 요청이 실패했습니다. 시간을 다시 확인해주세요.')
      }
    } catch (error) {
      alert(error instanceof Error ? error.message : '예약 요청 중 오류가 발생했습니다.')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)]">
          <Clock3 className="h-5 w-5 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text)]">예약 진행</h1>
          <p className="text-sm text-[var(--color-text-muted)]">선택한 날짜의 시간대를 고른 뒤 예약을 요청하세요.</p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="card p-4 sm:p-6 lg:col-span-2 space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm text-[var(--color-text-muted)]">장소 / 공간</p>
              <h2 className="text-lg font-semibold text-[var(--color-text)]">
                {(place?.name ?? `장소 #${placeId}`) + ' / ' + (room?.name ?? `공간 #${roomId}`)}
              </h2>
            </div>
            <div>
              <label htmlFor="rental-date">예약 날짜</label>
              <input
                id="rental-date"
                type="date"
                value={selectedDate}
                min={minDate}
                onChange={(e) => {
                  const value = e.target.value
                  setSelectedDate(value < minDate ? minDate : value)
                  setSelectedIndices([])
                }}
              />
            </div>
          </div>

          {isLoading && (
            <div className="flex items-center justify-center py-10 text-[var(--color-text-muted)]">
              <Loader2 className="h-5 w-5 animate-spin text-[var(--color-primary)]" />
              <span className="ml-2">시간대를 불러오는 중…</span>
            </div>
          )}

          {hasError && !isLoading && (
            <div className="rounded-lg border border-[var(--color-danger)]/30 bg-[var(--color-danger)]/10 p-4 text-sm text-[var(--color-danger)]">
              시간대 정보를 불러오지 못했습니다.
            </div>
          )}

          {!isLoading && !hasError && (
            <ReservationSlots
              slots={slots}
              selectedIndices={selectedIndices}
              onToggleIndex={handleToggleSlot}
              onSelectRange={handleSelectRange}
            />
          )}
        </div>

        <div className="card p-4 sm:p-6 space-y-4 h-fit">
          <h3 className="text-lg font-semibold text-[var(--color-text)]">선택 요약</h3>
          {!selectionSummary.length ? (
            <p className="text-sm text-[var(--color-text-muted)]">선택된 시간대가 없습니다.</p>
          ) : (
            <div className="space-y-2 text-sm text-[var(--color-text-secondary)]">
              <p>{selectedDate}</p>
              {selectionSummary.map((item, index) => (
                <p key={`${item.start}-${item.end}-${index}`}>
                  {item.label} (예상 요금: {formatWon(item.totalPrice)})
                </p>
              ))}
              <p className="font-semibold text-[var(--color-text)]">총 예상 요금: {formatWon(grandTotalPrice)}</p>
            </div>
          )}

          <div>
            <label htmlFor="rental-memo">메모 (선택)</label>
            <textarea
              id="rental-memo"
              rows={3}
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
              placeholder="요청 사항이 있으면 입력하세요."
            />
          </div>

          <button
            type="button"
            className="btn-primary w-full"
            disabled={!selectionSummary.length || createReservation.isPending}
            onClick={handleReserve}
          >
            {createReservation.isPending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                예약 요청 중…
              </>
            ) : (
              '이 시간으로 예약 요청'
            )}
          </button>
          <Link to="/site/rental" className="btn-secondary w-full">
            달력으로 돌아가기
          </Link>
        </div>
      </div>
    </div>
  )
}

function toNumber(value: string | null): number | undefined {
  if (!value) return undefined
  const num = Number(value)
  return Number.isFinite(num) && num > 0 ? num : undefined
}

function toMinutes(time?: string): number | null {
  if (!time || !time.includes(':')) return null
  const [hour, minute] = time.split(':')
  const h = Number(hour)
  const m = Number(minute)
  if (Number.isNaN(h) || Number.isNaN(m)) return null
  return h * 60 + m
}

function filterSlotsByOperationTime(
  slots: Array<{ start: string; end: string; available: boolean; price?: number; reason?: string }>,
  openingTime?: string,
  closingTime?: string
) {
  const opening = toMinutes(openingTime)
  const closing = toMinutes(closingTime)
  if (opening == null || closing == null) return slots

  return slots.filter((slot) => {
    const start = toMinutes(extractTime(slot.start))
    const endLabel = extractTime(slot.end)
    let end = toMinutes(endLabel)
    // 23:00~00:00 슬롯처럼 자정 종료 슬롯은 24:00으로 취급한다.
    if (endLabel === '00:00') end = 24 * 60
    if (start == null || end == null) return false
    return start >= opening && end <= closing
  })
}

function toRanges(indices: number[]): Array<[number, number]> {
  if (!indices.length) return []
  const sorted = [...indices].sort((a, b) => a - b)
  const ranges: Array<[number, number]> = []
  let start = sorted[0]
  let end = sorted[0]

  for (let i = 1; i < sorted.length; i += 1) {
    const value = sorted[i]
    if (value === end + 1) {
      end = value
      continue
    }
    ranges.push([start, end])
    start = value
    end = value
  }
  ranges.push([start, end])
  return ranges
}
