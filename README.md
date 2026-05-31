# 하루친구 (HaruFriend)

반려동물 지출을 기록하고 관리하는 앱인토스 미니앱.

## 주요 기능

- **온보딩** — 첫 실행 시 반려동물 이름·종류·사진을 등록하는 플로우
- **홈** — 이번 달 지출 현황과 예산 대비 사용량 확인
- **캘린더** — 월별 달력에서 날짜별 지출 내역 조회
- **통계** — 카테고리별·월별 지출을 커스텀 SVG 차트로 분석
- **프로필** — 반려동물 정보 및 월 예산(카테고리별 포함) 설정
- **지출 추가** — 하단 + 버튼으로 열리는 시트에서 카테고리·금액·메모·날짜 입력

지출 카테고리는 6종이에요 — 사료/간식, 동물병원, 미용/목욕, 장난감/용품, 보험/정기지출, 훈련/교육.

## 기술 스택

- **React 19 + TypeScript**
- **AppsInToss Web Framework** (`@apps-in-toss/web-framework`) — Granite 기반 미니앱
- **Zustand** + `persist` 미들웨어 (상태 관리 및 영속화)
- **AIT Storage** (`Storage` API) — `localStorage` 폴백 포함한 데이터 저장
- **차트** — 외부 라이브러리 없이 커스텀 SVG/CSS로 직접 구현
- **스타일** — 인라인 스타일 + 전역 CSS (Noto Sans KR / Jua 폰트), 별도 CSS 프레임워크 미사용

## 시작하기

```bash
# 패키지 설치
npm install

# 개발 서버 실행 (granite dev)
npm run dev

# 빌드 (ait build)
npm run build

# 앱인토스에 배포 (ait deploy)
npm run deploy
```

## 프로젝트 구조

```
src/
├── App.tsx              # 루트 — 탭 라우팅, 온보딩 분기, 상태바
├── main.tsx             # 진입점 — ErrorBoundary로 앱 래핑
├── index.css            # 전역 스타일 / 폰트
├── pages/
│   ├── Onboarding.tsx   # 온보딩 플로우 (반려동물 등록)
│   ├── Home.tsx         # 홈 화면
│   ├── Calendar.tsx     # 캘린더 화면
│   ├── Stats.tsx        # 통계 화면 (SVG 차트)
│   ├── Profile.tsx      # 프로필 화면
│   └── AddExpense.tsx   # 지출 추가 시트
├── store/
│   └── usePetStore.ts   # 전역 상태 (반려동물·지출·예산·온보딩) + 영속화
├── components/
│   ├── ui.tsx           # 공통 UI 컴포넌트 (하단 네비 등)
│   └── ErrorBoundary.tsx# 런타임 에러 폴백 화면
├── utils/
│   └── image.ts         # 업로드 이미지 리사이즈/압축 유틸
└── types/
    └── index.ts         # 타입 정의 + 카테고리 상수 + 금액/날짜 헬퍼
```

## 데이터 영속화

상태는 `harufriend-storage-v1` 키로 저장돼요. AppsInToss의 `Storage` API를 우선 사용하고,
실패하거나 웹 미리보기 환경이면 `localStorage`로 폴백해요. 저장 대상은 반려동물 정보·지출 내역·예산·온보딩 여부이고,
리하이드레이션이 끝나기 전에는(`hydrated` 플래그) 빈 화면을 보여줘 깜빡임을 막아요.

## 안정성

- 최상단을 `ErrorBoundary`로 감싸 런타임 에러 시 "다시 시도하기" 폴백 화면을 노출해요. 개발 모드에서는 에러 메시지도 함께 표시돼요.
- 프로필/온보딩의 사진 업로드는 `utils/image.ts`에서 최대 512px로 리사이즈하고 JPEG(품질 0.82)로 압축해 저장 용량을 줄여요.
