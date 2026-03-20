# CMS User React 아키텍처

> CMS Core API를 사용하는 React SPA 아키텍처 기준 문서입니다.

---

## 1. 시스템 개요

- 역할: 사용자 사이트 프론트엔드(SPA)
- 백엔드: `cms_rental`(Spring Boot + MyBatis) API 서버
- 배포: 프론트/백엔드 분리 배포 가능

```text
Browser -> cms_user_react (Vite/React) -> /api/v1/* -> cms_rental API -> MariaDB
```

---

## 2. 레이어 구조

```text
pages/components -> features/hooks -> apis/httpClient -> CMS API
                             -> types
```

- `pages`: 라우트 단위 화면
- `components`: 재사용 UI
- `features`: 도메인 훅/쿼리/뮤테이션
- `apis`: 모든 HTTP 호출 단일 진입점
- `types`: DTO/응답 타입

---

## 3. 폴더 구조

```text
src/
  app/        # router
  pages/      # route pages
  components/ # reusable ui
  features/   # domain hooks
  apis/       # api clients
  types/      # dto/types
  contexts/   # auth context
  layouts/    # main/auth layout
  utils/      # sanitizer/date/format
  config/     # env
```

---

## 4. 데이터 흐름

```mermaid
sequenceDiagram
    participant U as User
    participant P as Page
    participant Q as ReactQueryHook
    participant A as ApiClient
    participant B as CmsBackend

    U->>P: 페이지 진입/액션
    P->>Q: useQuery/useMutation
    Q->>A: API 함수 호출
    A->>B: HTTP 요청
    B-->>A: ApiResponse JSON
    A-->>Q: typed data
    Q-->>P: 상태(data/loading/error)
    P-->>U: 화면 렌더링
```

---

## 5. 인증 흐름

- 로그인: `POST /api/v1/auth/login`
- 토큰 저장: localStorage(access/refresh)
- 보호 API 요청: `Authorization: Bearer {accessToken}`
- 401 시 refresh 재시도 후 재요청
- 실패 시 로그아웃 및 로그인 페이지 이동

---

## 6. 라우팅 원칙

- `/site/**` 기준으로 CMS 템플릿 사이트와 동기화
- 게시판 경로는 `boardCode`/`boardId` 모두 지원
- 예약 경로: `/site/rental`, `/site/rental/reserve`
- 보호 라우트: 예약/내정보 등 인증 필요 기능에 적용

---

## 7. 동기화 원칙 (cms_rental)

- API 스펙 기준: `../cms_rental/docs/API.md`
- 동기화 컨텍스트: `../cms_rental/docs/CONTEXT.md`
- XSS 허용 태그는 `src/utils/sanitizer.ts`를 기준으로 양쪽 일치 유지
