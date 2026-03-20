import { useMutation, useQueryClient } from '@tanstack/react-query'
import { rentalApi } from '../../apis/rentalApi'

/**
 * 예약 취소 훅
 */
export function useCancelReservation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (reservationId: number) => rentalApi.cancelReservation(reservationId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['rental', 'my-reservations'] })
    },
  })
}
