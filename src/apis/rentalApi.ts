import { request } from './httpClient'
import type {
  RentalPlaceResponse,
  RentalRoomResponse,
  RentalCalendarDayResponse,
  RentalCalendarQuery,
  RentalReservationRequest,
  RentalReservationResponse,
} from '../types/rental'

export const rentalApi = {
  /**
   * 대관 장소 목록 조회
   */
  getPlaces() {
    return request<RentalPlaceResponse[]>('GET', '/public/rentals/places')
  },

  /**
   * 장소별 대관 공간(룸) 목록 조회
   */
  getRooms(placeId: number) {
    return request<RentalRoomResponse[]>('GET', `/public/rentals/places/${placeId}/rooms`)
  },

  /**
   * 공간별 월간 캘린더 조회
   */
  getRoomCalendar(roomId: number, query: RentalCalendarQuery) {
    const sp = new URLSearchParams()
    sp.set('placeId', String(query.placeId))
    sp.set('yearMonth', query.yearMonth)
    return request<RentalCalendarDayResponse[]>('GET', `/public/rentals/rooms/${roomId}/calendar?${sp.toString()}`)
  },

  /**
   * 예약 생성 (인증 필요)
   */
  createReservation(roomId: number, body: RentalReservationRequest) {
    return request<number>('POST', `/public/rentals/rooms/${roomId}/reservations`, { body })
  },

  /**
   * 내 예약 목록 조회 (인증 필요)
   */
  getMyReservations() {
    return request<RentalReservationResponse[]>('GET', '/public/rentals/reservations/my')
  },

  /**
   * 예약 상세 조회 (인증 필요)
   */
  getReservation(id: number) {
    return request<RentalReservationResponse>('GET', `/public/rentals/reservations/${id}`)
  },

  /**
   * 예약 취소 (인증 필요)
   */
  cancelReservation(id: number) {
    return request<void>('DELETE', `/public/rentals/reservations/${id}`)
  },
}
