import { useQuery } from '@tanstack/react-query'
import { rentalApi } from '../../apis/rentalApi'

/**
 * 대관 장소 목록 조회 훅
 */
export function useRentalPlaces() {
  return useQuery({
    queryKey: ['rental', 'places'],
    queryFn: () => rentalApi.getPlaces(),
    staleTime: 5 * 60 * 1000,
  })
}
