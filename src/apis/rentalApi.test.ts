/**
 * rentalApi 유닛 테스트
 */
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { rentalApi } from './rentalApi'

vi.mock('./httpClient', () => ({
  request: vi.fn(),
}))

const { request } = await import('./httpClient')

describe('rentalApi', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('getPlaces 호출 시 공개 장소 API 요청', async () => {
    const mockRequest = request as ReturnType<typeof vi.fn>
    mockRequest.mockResolvedValueOnce({ success: true, data: [] })
    await rentalApi.getPlaces()
    expect(mockRequest).toHaveBeenCalledWith('GET', '/public/rentals/places')
  })

  it('getRooms 호출 시 장소별 룸 API 요청', async () => {
    const mockRequest = request as ReturnType<typeof vi.fn>
    mockRequest.mockResolvedValueOnce({ success: true, data: [] })
    await rentalApi.getRooms(3)
    expect(mockRequest).toHaveBeenCalledWith('GET', '/public/rentals/places/3/rooms')
  })

  it('getRoomCalendar 호출 시 쿼리 파라미터 포함', async () => {
    const mockRequest = request as ReturnType<typeof vi.fn>
    mockRequest.mockResolvedValueOnce({ success: true, data: [] })
    await rentalApi.getRoomCalendar(10, { placeId: 7, yearMonth: '2026-03' })
    expect(mockRequest).toHaveBeenCalledWith(
      'GET',
      expect.stringContaining('/public/rentals/rooms/10/calendar?')
    )
    expect(mockRequest).toHaveBeenCalledWith('GET', expect.stringContaining('placeId=7'))
    expect(mockRequest).toHaveBeenCalledWith('GET', expect.stringContaining('yearMonth=2026-03'))
  })

  it('createReservation 호출 시 POST body 전달', async () => {
    const mockRequest = request as ReturnType<typeof vi.fn>
    mockRequest.mockResolvedValueOnce({ success: true, data: 99 })
    await rentalApi.createReservation(12, {
      start: '2026-03-20T10:00:00',
      end: '2026-03-20T12:00:00',
      memo: '테스트',
      totalPrice: 20000,
    })
    expect(mockRequest).toHaveBeenCalledWith('POST', '/public/rentals/rooms/12/reservations', {
      body: {
        start: '2026-03-20T10:00:00',
        end: '2026-03-20T12:00:00',
        memo: '테스트',
        totalPrice: 20000,
      },
    })
  })

  it('getMyReservations 호출 시 내 예약 목록 API 요청', async () => {
    const mockRequest = request as ReturnType<typeof vi.fn>
    mockRequest.mockResolvedValueOnce({ success: true, data: [] })
    await rentalApi.getMyReservations()
    expect(mockRequest).toHaveBeenCalledWith('GET', '/public/rentals/reservations/my')
  })

  it('cancelReservation 호출 시 DELETE 요청', async () => {
    const mockRequest = request as ReturnType<typeof vi.fn>
    mockRequest.mockResolvedValueOnce({ success: true, data: undefined })
    await rentalApi.cancelReservation(42)
    expect(mockRequest).toHaveBeenCalledWith('DELETE', '/public/rentals/reservations/42')
  })
})
