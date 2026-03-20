import { useQuery } from '@tanstack/react-query'
import { rentalApi } from '../../apis/rentalApi'

/**
 * 공간별 월간 캘린더 조회 훅
 */
export function useRentalCalendar(roomId?: number, placeId?: number, yearMonth?: string) {
  return useQuery({
    queryKey: ['rental', 'calendar', roomId, placeId, yearMonth],
    queryFn: () => rentalApi.getRoomCalendar(roomId!, { placeId: placeId!, yearMonth: yearMonth! }),
    enabled: !!roomId && !!placeId && !!yearMonth,
  })
}
