# moodfit-rn

무드핏 앱 (React Native · Expo)

Expo SDK 58 · expo-router · NativeWind 4(Tailwind 3) · TypeScript

## 준비

Node 22.13 이상(22.x)이 필요합니다. VS Code 확장은 Prettier와 ESLint를 권장합니다.

```bash
git clone https://github.com/moodyfit/moodfit-rn.git
cd moodfit-rn
npm ci
```

## 실행

에뮬레이터와 폰 중 하나를 고릅니다. 지금은 `.env` 없이 실행됩니다.

### Android 에뮬레이터

1. [Expo 설정 안내](https://docs.expo.dev/workflow/android-studio-emulator/)대로 Android Studio를 설치하고 `ANDROID_HOME`과 PATH를 설정합니다. `adb --version`이 나오면 됩니다
2. Android Studio의 Device Manager에서 API 35 기기를 만들고 ▶로 켭니다
3. `npm run android`를 실행합니다. Expo Go가 없으면 설치할지 물어봅니다

### Android 폰

1. Play 스토어에서 Expo Go를 설치합니다
2. 폰과 컴퓨터를 같은 와이파이에 연결합니다
3. `npm start`를 실행하고, Expo Go로 터미널의 QR 코드를 찍습니다

### 아이폰

1. App Store에서 Expo Go를 설치합니다
2. Expo 계정으로 Expo Go에 로그인하고, 컴퓨터에서도 `npx expo login`으로 같은 계정에 로그인합니다
3. 폰과 컴퓨터를 같은 와이파이에 연결합니다
4. `npm start`를 실행하고, 아이폰 카메라로 터미널의 QR 코드를 찍습니다

홈 화면과 하단 탭 5개가 뜨면 됩니다. 챗봇은 아이콘만 보이고, 화면에는 아직 제목만 있습니다.

## 검사

앱을 한 번 실행한 뒤에 돌립니다. 타입 검사에 필요한 `expo-env.d.ts`가 첫 실행 때 만들어집니다.

```bash
npx tsc --noEmit
npm run lint
npx expo-doctor
```

## 구조

```
src/app/(tabs)/     하단 탭 화면 (홈 · 피드 · 챗봇 · 옷장 · 마이)
src/global.css      Tailwind 진입 파일
tailwind.config.js  색 토큰 (mood-app과 같은 값)
.env.example        환경변수 이름 (Supabase 연결 때 사용)
docs/tickets/       티켓
```
