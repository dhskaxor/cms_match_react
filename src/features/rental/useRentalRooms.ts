import { useQuery } from '@tanstack/react-query'
import { rentalApi } from '../../apis/rentalApi'

/**
 * 장소별 공간 목록 조회 훅
 */
export function useRentalRooms(placeId?: number) {
  return useQuery({
    queryKey: ['rental', 'rooms', placeId],
    queryFn: () => rentalApi.getRooms(placeId!),
    enabled: !!placeId && placeId > 0,
  })
}
