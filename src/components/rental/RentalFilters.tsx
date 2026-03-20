import type { FC } from 'react'
import type { RentalPlaceResponse, RentalRoomResponse } from '../../types/rental'

interface RentalFiltersProps {
  places: RentalPlaceResponse[]
  rooms: RentalRoomResponse[]
  selectedPlaceId?: number
  selectedRoomId?: number
  onChangePlace: (placeId?: number) => void
  onChangeRoom: (roomId?: number) => void
  roomLoading?: boolean
}

/**
 * 장소/공간 선택 필터
 */
export const RentalFilters: FC<RentalFiltersProps> = ({
  places,
  rooms,
  selectedPlaceId,
  selectedRoomId,
  onChangePlace,
  onChangeRoom,
  roomLoading = false,
}) => {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      <div>
        <label htmlFor="rental-place-select">장소</label>
        <select
          id="rental-place-select"
          value={selectedPlaceId ?? ''}
          onChange={(e) => {
            const value = e.target.value ? Number(e.target.value) : undefined
            onChangePlace(value)
          }}
        >
          <option value="">장소를 선택하세요</option>
          {places.map((place) => (
            <option key={place.id} value={place.id}>
              {place.name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="rental-room-select">공간(룸)</label>
        <select
          id="rental-room-select"
          value={selectedRoomId ?? ''}
          disabled={!selectedPlaceId || roomLoading}
          onChange={(e) => {
            const value = e.target.value ? Number(e.target.value) : undefined
            onChangeRoom(value)
          }}
        >
          <option value="">
            {!selectedPlaceId
              ? '먼저 장소를 선택하세요'
              : roomLoading
                ? '공간 목록을 불러오는 중...'
                : '공간을 선택하세요'}
          </option>
          {rooms.map((room) => (
            <option key={room.id} value={room.id}>
              {room.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
