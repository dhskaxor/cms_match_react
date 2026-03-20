import { useQuery } from '@tanstack/react-query'
import { rentalApi } from '../../apis/rentalApi'

/**
 * 내 예약 목록 조회 훅
 */
export function useMyReservations(enabled = true) {
  return useQuery({
    queryKey: ['rental', 'my-reservations'],
    queryFn: () => rentalApi.getMyReservations(),
    enabled,
  })
}
