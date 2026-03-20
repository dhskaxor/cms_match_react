# CMS User React 데이터 구조(EDR)

> 본 프로젝트는 DB를 직접 소유하지 않으므로, 클라이언트 관점의 데이터 구조와 백엔드 ERD 참조를 정의합니다.

---

## 1. 백엔드 ERD 참조

- 원본 ERD: `../cms_rental/docs/EDR.md`
- 스키마 기준: `cms_rental` DB 스키마

---

## 2. 프론트 도메인 모델(요약)

| 도메인 | 핵심 타입 | 설명 |
|------|------|------|
| auth | `UserInfo`, `LoginRequest` | 로그인/내 정보 |
| site | `SiteMenu`, `SitePage`, `SitePopup` | 메뉴/페이지/팝업 |
| board | `Board`, `Post`, `PostCreateRequest` | 게시판/게시글 |
| file | `FileResponse` | 첨부파일 |
| rental | `RentalPlace`, `RentalRoom`, `RentalReservation` | 대관 |

---

## 3. 상태 저장 위치

- 서버 영속 데이터: CMS DB(백엔드)
- 클라이언트 저장:
  - localStorage: JWT 토큰, 팝업 숨김 상태
  - React Query Cache: API 응답 캐시

---

## 4. 데이터 무결성 규칙

- 클라이언트는 입력 검증 보조만 수행
- 권한/정합성 최종 판단은 백엔드 API 기준
- HTML 렌더 데이터는 `sanitizeHtml` 정제 후 표시
