# CMS User React 설정 가이드

---

## 1. 요구사항

- Node.js 18+
- npm 9+
- CMS API 서버 접근 가능

---

## 2. 환경 변수

| 변수 | 설명 | 예시 |
|------|------|------|
| `VITE_API_BASE_URL` | API Base URL(`/api/v1` 포함) | `http://localhost:8082/api/v1` |
| `VITE_SITE_NAME` | 사이트 이름 | `CMS Core User` |

---

## 3. 로컬 개발 설정

1. `.env` 생성
2. `VITE_API_BASE_URL` 설정
3. CMS CORS 허용 확인
4. `npm run dev`

---

## 4. 배포 설정

- 정적 빌드: `npm run build`
- 산출물: `dist/`
- 정적 호스팅 배포(Vercel/Nginx/S3 등)

---

## 5. Vercel 프록시 설정

- 파일: `vercel.json`
- `/api/v1/*`를 CMS 서버로 rewrite
- Mixed Content 회피를 위해 프론트는 HTTPS, API는 프록시 경유 권장

---

## 6. 보안 설정 체크

- 토큰 저장/제거 로직 점검
- 401 refresh 재시도 로직 점검
- XSS 정제(`sanitizeHtml`) 적용 여부 확인

---

## 7. 동기화 체크

- CMS 문서 기준: `../cms_rental/docs/CONTEXT.md`
- API 변경 시: `docs/API.md` 즉시 갱신
