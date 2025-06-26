# 김창현이 단 주석
# 스포이음 (SPOEUM) 프론트엔드

골프 투어프로와 전문인력을 연결하는 매칭 플랫폼의 프론트엔드 애플리케이션입니다.

## 프로젝트 소개

스포이음은 대한민국 골프시장의 기준을 제시하는 플랫폼으로, KPGA, KLPGA 투어프로에게 필요한 전문인력을 1:1 매칭 서비스를 제공합니다.

### 주요 기능

- 투어프로와 전문인력 매칭 서비스
- 표준 계약서 제공 및 법적 보호
- 에이전시 기능 강화
- 세무처리 자료 제공
- 양자간 계약 조건 협상 기능

## 기술 스택

- **Frontend Framework**: React 18.2.0
- **Routing**: React Router DOM 6.18.0
- **UI Library**: React Bootstrap 2.9.1
- **Styling**: SCSS (node-sass 9.0.0)
- **State Management**:
- **Form Handling**:
- **HTTP Client**:
- **Calendar**: FullCalendar 6.1.9
- **Date Handling**: Day.js 1.11.10
- **PDF Generation**: jsPDF 2.5.1
- **File Upload**: AWS SDK 2.1512.0

## 설치 및 실행

### 필수 요구사항

- Node.js (버전 14 이상)
- npm 또는 yarn

### 설치

```bash
npm install
# 또는
yarn install
```

### 개발 환경 실행

```bash
# 개발 환경 (HTTP)
npm run start:dev

# 개발 환경 (HTTPS)
npm run https:start:dev
```

### 프로덕션 환경 실행

```bash
# 프로덕션 환경
npm run start:prod
```

## 빌드

### 개발용 빌드

```bash
npm run build:dev
```

### 프로덕션용 빌드

```bash
npm run build:prod
```

## 배포

### PM2를 사용한 배포

```bash
# 개발 환경 배포
npm run deploy:dev:pm2

# 프로덕션 환경 배포
npm run deploy:pm2
```

### 정적 파일 서빙

```bash
npm run serve
```

## 환경 설정

프로젝트는 환경별로 다른 설정 파일을 사용합니다:

- `.env`: 개발 환경 설정
- `.env.production`: 프로덕션 환경 설정

## 프로젝트 구조

```
src/
├── components/          # 재사용 가능한 컴포넌트
│   ├── contract/       # 계약 관련 컴포넌트
│   ├── matching/       # 매칭 관련 컴포넌트
│   ├── modal/          # 모달 컴포넌트
│   ├── payment/        # 결제 관련 컴포넌트
│   └── proposal/       # 제안 관련 컴포넌트
├── pages/              # 페이지 컴포넌트
│   ├── auth/           # 인증 관련 페이지
│   ├── landing/        # 랜딩 페이지
│   ├── matching/       # 매칭 페이지
│   ├── mypages/        # 마이페이지
│   ├── payment/        # 결제 페이지
│   ├── recruit/        # 채용 페이지
│   └── register/       # 회원가입 페이지
├── utils/              # 유틸리티 함수
├── layout/             # 레이아웃 컴포넌트
└── style.scss          # 글로벌 스타일
```

## 주요 라이브러리

### UI/UX

- **React Bootstrap**: Bootstrap 기반 UI 컴포넌트
- **FullCalendar**: 캘린더 기능
- **jsPDF**: PDF 생성 및 출력

### 개발 도구

- **React Hook Form**: 폼 상태 관리
- **Axios**: HTTP 요청 처리
- **Day.js**: 날짜 처리
- **Lodash**: 유틸리티 함수

### 보안/인증

- **js-cookie**: 쿠키 관리
- **crypto-js**: 암호화

## 스크립트 명령어

| 명령어                    | 설명                   |
| ------------------------- | ---------------------- |
| `npm run start:dev`       | 개발 환경 실행 (HTTP)  |
| `npm run https:start:dev` | 개발 환경 실행 (HTTPS) |
| `npm run start:prod`      | 프로덕션 환경 실행     |
| `npm run build:dev`       | 개발용 빌드            |
| `npm run build:prod`      | 프로덕션용 빌드        |
| `npm run deploy:pm2`      | PM2 프로덕션 배포      |

## 브라우저 지원

### 프로덕션

- Chrome, Firefox, Safari, Edge (최신 2개 버전)
- IE 지원하지 않음

### 개발

- Chrome, Firefox, Safari (최신 버전)

## 라이선스

이 프로젝트는 비공개 프로젝트입니다.
