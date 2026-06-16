# Todo Backend

Node.js 기반 Todo API 서버입니다.

## 요구 사항

- Node.js 20 이상 (권장: 24)

## 설치

```bash
npm install
```

## 실행

```bash
# 개발 모드 (파일 변경 시 자동 재시작)
npm run dev

# 일반 실행
npm start
```

서버가 시작되면 `http://localhost:3000` 에서 접근할 수 있습니다.

## API

| 메서드 | 경로 | 설명 |
|--------|------|------|
| GET | `/health` | 서버 상태 확인 |
| GET | `/api/todos` | Todo 목록 조회 |

## 환경 변수

`.env.example`을 참고해 `.env` 파일을 생성하세요.

```bash
PORT=3000
```
