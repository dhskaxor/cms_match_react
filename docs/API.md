# CMS User React API 연동 문서

> 본 문서는 React 앱이 사용하는 CMS API를 기능 중심으로 정리합니다.

---

## 1. 기본 정보

| 항목 | 값 |
|------|-----|
| Base URL | `VITE_API_BASE_URL` (예: `http://localhost:8082/api/v1`) |
| 인증 | JWT Bearer |
| 응답 형식 | `ApiResponse<T>` |

---

## 2. 공통 응답 형식

```json
{
  "success": true,
  "data": {},
  "error": null
}
```

```json
{
  "success": false,
  "data": null,
  "error": {
    "code": "ERROR_CODE",
    "message": "메시지"
  }
}
```

---

## 3. 공개 API

### 3.1 사이트

- `GET /public/menus`
- `GET /public/pages/{pageCode}`
- `GET /public/popups`
- `GET /public/common-codes/{groupCode}`

### 3.2 게시판

- `GET /public/board-groups`
- `GET /public/boards`
- `GET /public/boards/code/{boardCode}`
- `GET /public/boards/{boardId}`
- `GET /public/boards/{boardId}/posts`
- `GET /public/boards/{boardId}/posts/{postId}`
- `POST /public/boards/{boardId}/posts`
- `PUT /public/boards/{boardId}/posts/{postId}`
- `DELETE /public/boards/{boardId}/posts/{postId}`
- `GET /public/boards/{boardId}/posts/{postId}/files`
- `GET /public/posts/latest`

### 3.3 대관

- `GET /public/rentals/places`
- `GET /public/rentals/places/{placeId}/rooms`
- `GET /public/rentals/rooms/{roomId}/calendar?placeId=&yearMonth=`
- `POST /public/rentals/rooms/{roomId}/reservations` (인증 필요)
- `GET /public/rentals/reservations/my` (인증 필요)
- `GET /public/rentals/reservations/{id}` (인증 필요)
- `DELETE /public/rentals/reservations/{id}` (인증 필요)

---

## 4. 인증 API

- `POST /auth/login`
- `POST /auth/refresh`
- `POST /auth/logout`
- `GET /auth/me`
- `POST /auth/register`

---

## 5. 프론트 API 모듈 매핑

| 파일 | 역할 |
|------|------|
| `src/apis/httpClient.ts` | 공통 HTTP, 401 refresh 처리 |
| `src/apis/authApi.ts` | 인증 |
| `src/apis/publicSiteApi.ts` | 메뉴/페이지/팝업 |
| `src/apis/boardApi.ts` | 게시판/게시글 |
| `src/apis/fileApi.ts` | 파일 |
| `src/apis/rentalApi.ts` | 대관 |

---

## 6. 연동 규칙

- 컴포넌트에서 `fetch` 직접 호출 금지
- API 호출은 `src/apis/*`만 사용
- `success === false` 또는 HTTP 오류는 공통 에러 처리
- `useQuery` 키 규칙: `[domain, subKey, ...params]`

---

## 7. CMS 원문 참조

- 백엔드 상세 API: `../cms_rental/docs/API.md`
