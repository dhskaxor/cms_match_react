import { useMutation, useQueryClient } from '@tanstack/react-query'
import { rentalApi } from '../../apis/rentalApi'
import type { RentalReservationRequest } from '../../types/rental'

interface CreateReservationInput {
  roomId: number
  body: RentalReservationRequest
}

/**
 * 대관 예약 생성 훅
 */
export function useCreateReservation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ roomId, body }: CreateReservationInput) => rentalApi.createReservation(roomId, body),
    onSuccess: () => {
      // 예약 변경 시 마이페이지 예약 목록을 갱신한다.
      queryClient.invalidateQueries({ queryKey: ['rental', 'my-reservations'] })
      // 예약 변경 시 달력/슬롯 정보도 즉시 갱신한다.
      queryClient.invalidateQueries({ queryKey: ['rental', 'calendar'] })
    },
  })
}
