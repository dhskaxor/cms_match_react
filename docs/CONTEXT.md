# CMS User React 컨텍스트

> 기존 `README.md`, `PROJECT_CONTEXT.md`, `RULE.md`, `project_plan.md`, `IMPLEMENTATION.md`, `.cursorrules` 내용을 통합한 단일 컨텍스트 문서입니다.

---

## 1. 프로젝트 요약

- CMS Core 사용자 사이트를 React SPA로 구현
- CMS 템플릿 사이트(`/site/**`)와 기능/UX 동기화 유지
- API 서버는 `cms_rental`, 본 프로젝트는 UI/상태관리 전담

---

## 2. 핵심 규칙 요약

- 타입: TypeScript strict, `any` 금지
- API 호출: `src/apis/*`만 사용
- 상태: React Query(서버), Context(공유 상태)
- 보안: HTML 렌더 시 `sanitizeHtml` 필수
- 라우팅: CMS `/site/**`와 1:1 대응
- 코드 스타일: 함수형 컴포넌트, 상태 불변성 유지

---

## 3. 문서 이관 맵

| 기존 파일 | 통합 대상 |
|------|------|
| `README.md` | `docs/MANUAL.md`, `docs/SETTING.md`, `docs/API.md` |
| `PROJECT_CONTEXT.md` | `docs/CONTEXT.md`, `docs/ARCHITECTURE.md` |
| `RULE.md` | `docs/CONTEXT.md` |
| `project_plan.md` | `docs/CONTEXT.md` |
| `IMPLEMENTATION.md` | `docs/CONTEXT.md`, `docs/MANUAL.md` |
| `.cursorrules` | `docs/.cursorrules`, `docs/CONTEXT.md` |

---

## 4. 구현 현황(요약)

- Phase 0: 환경 구성 완료
- Phase 1: 공개 화면(메뉴/페이지/게시판) 완료
- Phase 2: 인증/회원 완료
- Phase 3: 게시글 CRUD 완료
- Phase 4: 첨부파일 완료
- Phase 5: 팝업 완료
- Phase 6: 디자인 시스템 완료
- Phase 7: 최신글 완료
- Phase 8: 예약 기능 동기화 완료
- Phase 9: UX 통합 동기화 완료

---

## 5. 기술 의사결정

- 프레임워크: React 19 + Vite
- 라우팅: React Router v7
- 서버 상태: TanStack React Query
- 스타일: Tailwind CSS v4 + CSS 변수
- 인증: JWT(localStorage + refresh 흐름)

---

## 6. CMS 연계 포인트

- 백엔드 컨텍스트: `../cms_rental/docs/CONTEXT.md`
- 백엔드 API 명세: `../cms_rental/docs/API.md`
- 백엔드 사용자 운영 가이드: `../cms_rental/docs/MANUAL.md`

---

## 7. 다음 세션 시작 가이드

```text
docs/CONTEXT.md
docs/ARCHITECTURE.md
docs/API.md
docs/SETTING.md
docs/MANUAL.md
docs/.cursorrules
```

위 순서로 확인 후 구현/수정을 진행한다.
