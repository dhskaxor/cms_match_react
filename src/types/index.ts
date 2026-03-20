/**
 * 타입 정의 배럴 파일
 * 모든 타입을 이 파일에서 re-export하여 일관된 import 경로 제공
 */

// API 공통 타입
export type { ApiResponse, ApiError, PageResponse } from './api'

// 인증 관련 타입
export type {
  LoginRequest,
  LoginResponse,
  UserInfo,
  RegisterRequest,
  UpdateMyProfileRequest,
  ChangeMyPasswordRequest,
} from './auth'

// 사이트 관련 타입
export type { SiteMenu, StaticPage } from './site'

// 게시판 관련 타입
export type { Board, BoardPost, BoardPermission, PostCreateRequest, FileInfo } from './board'

// 팝업 관련 타입
export type { Popup, PopupType, PositionType, DeviceType } from './popup'

// 대관/예약 관련 타입
export type {
  RentalFileResponse,
  RentalPlaceResponse,
  RentalRoomResponse,
  ReservationSummary,
  RentalCalendarSlotResponse,
  RentalCalendarDayResponse,
  RentalReservationStatus,
  RentalReservationRequest,
  RentalReservationResponse,
  RentalCalendarQuery,
} from './rental'
