# RN-CHORE-001: Expo 프로젝트 세팅

빈 Expo 앱이 Android 에뮬레이터에서 탭 5개로 뜨는 데까지.

---

## Metadata

| Key | Value |
|-----|-------|
| Type | CHORE |
| Status | Done |
| 우선순위 | P0 |
| Layer | Config |
| Related | 2026-12-15 회의, FEAT-044(mood-app) |

---

## Problem

- **현재 동작**: 앱은 Next.js 화면을 Capacitor로 감싼 구조이고, RN 프로젝트가 없다
- **기대 동작**: 새 레포의 Expo 앱이 홈 · 피드 · 챗봇 · 옷장 · 마이 탭으로 뜬다
- **영향 범위**: 새 레포만. `mood-app`은 바꾸지 않는다

---

## Context

관련 파일 (`mood-app` origin/main):
- `tailwind.config.ts` — 색 토큰 8개
- `capacitor.config.ts` — 앱 식별자

### 지금 옮기는 이유

기획이 바뀌어 화면을 새로 만드는 시점이다. 지금 옮기는 편이 새 화면을 만든 뒤 다시 옮기는 것보다 공수가 덜 든다.

### 탭 구성

2026-12-15 회의에서 정한 5개다. 피드는 현재 `mood-app`의 홈 화면이다. 챗봇은 에린 담당의 후속 작업이라 자리와 빈 화면만 만든다.

화면 기준은 Figma [12/15 회의](https://www.figma.com/design/hA6PRiCUjwwL5d6oHuujH0/?node-id=89-45) 섹션이다. 시안의 하단 메뉴(홈 · 피드 · 업로드 · 나의 공간)는 예전 구성이라 따르지 않는다.

### 웹 레포의 역할

AI 검색 · 사진 태깅 API와 관리자 화면은 `mood-app`에 남는다. Capacitor 앱은 API를 상대 경로로 불러 호출이 실패한다(BUG-013). 새 앱은 서버 주소를 붙여 부르며, 연결은 후속 티켓에서 한다.

---

## Scope

### 포함

1. Expo 프로젝트 생성 (TypeScript, expo-router)
2. `src/app/(tabs)/` — `_layout` · `index`(홈) · `feed` · `chat` · `closet` · `my`. 제목만 있는 빈 화면이고, 기존 `src/app/index.tsx`는 홈으로 옮긴다. 탭 아이콘은 `@expo/vector-icons`를 쓰고, 챗봇은 글자 없이 아이콘만 보인다
3. NativeWind — `tailwind.config.js` · `babel.config.js` · `metro.config.js` · `src/global.css` · 타입 선언. 색은 `mood-app`의 토큰 8개를 이름 · 값 그대로 옮긴다
4. `app.json` — 앱 이름 `무드핏`, `android.package` · `ios.bundleIdentifier` · `scheme`은 `com.moodfit.app`, 밝은 화면 고정
5. `.env.example` — `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_ANON_KEY` (값 없음)
6. `README.md` — Node 버전, 에뮬레이터 · Expo Go 준비, 실행 명령, VS Code 확장(Prettier · ESLint)
7. `.prettierrc` · `eslint.config.js` — 작은따옴표, Expo 기본 규칙

### 제외

- Supabase 연결 · `lib` 복사 — RN-CHORE-002
- 폰트 — RN-FEAT-001
- 챗봇 기능 — 후속 티켓(에린). 출시 때까지 완성되지 않으면 탭에서 숨긴다
- iOS 시뮬레이터 — Xcode 설치 후
- 스토어 빌드 설정 — 출시 준비 때

---

## 결정

- Expo SDK 58을 쓴다. App Store의 Expo Go가 SDK 58만 지원한다. `sairo-rn`(SDK 57)과 같은 구성(expo-router · NativeWind 4.2.7)이 58에서도 동작했다
- NativeWind 4.2.7 + Tailwind 3.4. `mood-app`도 Tailwind 3이라 토큰을 옮기기 쉽다
- Android를 먼저 출시한다. 아이폰은 Expo Go로 화면을 확인한다
- 1단계는 Expo Go로 실행한다. 별도 네이티브 빌드가 필요한 패키지는 넣지 않는다
- 앱 식별자와 `scheme`은 Capacitor 앱과 같게 둔다. FEAT-044의 복귀 주소 `com.moodfit.app://login-callback`을 이어 쓴다. Expo Go에서는 이 주소를 확인할 수 없어 로그인 티켓에서 검증한다

---

## Strategy

1. 프로젝트 생성 · 템플릿 예제 삭제 · 린트 설정 · 에뮬레이터 실행
2. 탭 5개 · 아이콘
3. NativeWind · 색 토큰
4. `app.json` · `.env.example` · README

---

## Acceptance Criteria

- [x] Android 에뮬레이터에서 홈이 먼저 뜨고 탭 5개가 전환된다
- [x] `className`으로 배경 `paper`(#FAFAF8), 글자 `ink`(#1A1A1A)가 적용된다
- [ ] 환경변수 없이 README대로 에린의 환경에서도 실행된다
- [x] 키 값이 커밋에 없다

---

## Verification

1. `npx tsc --noEmit` · `npm run lint` · `npx expo-doctor` — 통과. 새로 받은 폴더에서는 앱을 한 번 실행한 뒤 tsc를 돌린다
2. Android 에뮬레이터(API 35) 탭 전환 · 색 — 통과. 탭 5개 전환, 배경 · 선택 · 비선택 색 일치
3. 커밋 diff에서 키 값 확인 — 키 값 없음
4. 에린 환경 실행 — 에린 확인 대기
5. 아이폰 Expo Go 탭 표시 — 통과
