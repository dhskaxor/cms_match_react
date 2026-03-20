# CMS User React 사용 매뉴얼

> 개발/운영 시 자주 사용하는 절차를 정리합니다.

---

## 1. 실행

```bash
npm install
npm run dev
```

- 기본 접속: `http://localhost:5173`
- CMS 백엔드가 실행 중이어야 API 동작

---

## 2. 주요 화면

- `/site/` 홈
- `/site/help` 도움말
- `/site/page/:pageCode` 정적 페이지
- `/site/board/:boardKey` 게시판 목록
- `/site/board/:boardKey/post/:postId` 상세
- `/site/rental` 대관 달력
- `/site/rental/reserve` 예약 진행
- `/site/me` 내 정보/내 예약

---

## 3. 인증 사용

1. 로그인(`/site/auth/login`)
2. access/refresh 토큰 저장
3. 보호 기능 접근(내 정보, 예약 생성/취소)
4. 만료 시 자동 refresh

---

## 4. 게시판 사용

- 목록 조회 -> 상세 조회 -> 글쓰기/수정/삭제
- 첨부파일 업로드/삭제 가능
- 게시판 권한 설정에 따라 비회원 작성 허용 가능

---

## 5. 대관 사용

1. 장소 선택
2. 공간 선택
3. 월간 달력 확인
4. 슬롯 선택 후 예약
5. 마이페이지에서 예약 내역/취소

---

## 6. 팝업/테마

- 팝업 타입: LAYER/MODAL/WINDOW
- 오늘 하루 숨김: localStorage
- 테마: `dark/light/sky/classic`

---

## 7. 문서 참조

- 구조: `docs/ARCHITECTURE.md`
- API: `docs/API.md`
- 설정: `docs/SETTING.md`
- 컨텍스트: `docs/CONTEXT.md`
