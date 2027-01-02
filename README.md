# Plenjoy FE

<img width="300" alt="plenjoy_logo" src="https://github.com/user-attachments/assets/56db58c4-7f9d-44cf-ac7b-30c393965d57" />

> **행사의 시작부터 즐겁게!** <br />
> PLEN TOGETHER, ENJOY TOGETHER!

UMC 11th Plenjoy 프로젝트 프론트엔드

플렌조이(PLENJOY)는 행사 기획이 처음인 대학생과 소규모 조직을 위한 행사 특화 협업 웹앱입니다. AI 기획 가이드로 준비할 일을 정리하고, 업무 분담부터 참가자 관리와 자료 보관까지 한곳에서 이어갈 수 있습니다.

## 프로젝트 링크

- [GitHub Repository (FE)](https://github.com/PLENJOY-UMC/Plenjoy_FE)
- [GitHub Repository (BE)](https://github.com/PLENJOY-UMC/Plenjoy_BE)

## 주요 기능

- **AI 기획 가이드**: 행사 정보를 바탕으로 준비 업무와 체크리스트 추천
- **업무·일정 관리**: 담당자, 마감일, 진행 상태를 한곳에서 관리
- **조직·운영진 협업**: 개인 또는 조직 단위로 행사를 만들고 운영진 초대
- **참가 신청 관리**: 공개 링크로 신청을 받고 참가 확정 여부 관리
- **출석 관리**: 행사 당일 출석 코드로 참가자 출석 확인
- **행사 자료실**: 기획서, 회의록 등을 보관하고 다음 행사에 재활용

> 현재 개발 중이며, 주요 기능은 기획안 기준입니다.

## 목차

- [기술 스택](#기술-스택)
- [시작하기](#시작하기)
- [환경 변수](#환경-변수)
- [스크립트](#스크립트)
- [폴더 구조](#폴더-구조)
  - [폴더/파일 네이밍 규칙](#폴더파일-네이밍-규칙)
  - [상세 코드 컨벤션](#상세-코드-컨벤션)
- [팀원별 담당 역할](#팀원별-담당-역할)
- [협업 규칙](#협업-규칙)
  - [이슈 규칙](#이슈-규칙)
  - [브랜치 전략](#브랜치-전략)
  - [커밋 컨벤션](#커밋-컨벤션)
  - [PR 규칙](#pr-규칙)
  - [배포 규칙](#배포-규칙)
  - [주의 사항](#주의-사항)

## 기술 스택

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4
- React Router
- TanStack Query
- ESLint + Prettier
- Husky + Commitlint

## 시작하기

### 요구 사항

- Node.js 24 이상
- pnpm

### 설치 및 실행

```bash
git clone https://github.com/PLENJOY-UMC/Plenjoy_FE.git
cd Plenjoy_FE

pnpm install

cp .env.example .env

pnpm dev
```

## 환경 변수

위 "설치 및 실행" 과정에서 생성한 `.env` 파일에 아래 변수를 설정합니다.

| 변수                | 설명                 | 기본 예시               |
| ------------------- | -------------------- | ----------------------- |
| `VITE_API_BASE_URL` | 백엔드 API 기본 주소 | `http://localhost:8080` |

> `VITE_`로 시작하는 변수는 브라우저에 그대로 노출되므로 비밀 키를 넣지 않습니다.

## 스크립트

| 명령어              | 설명                      |
| ------------------- | ------------------------- |
| `pnpm dev`          | 개발 서버 실행            |
| `pnpm build`        | 타입 체크 + 프로덕션 빌드 |
| `pnpm preview`      | 빌드 결과 로컬 미리보기   |
| `pnpm type-check`   | 타입 체크                 |
| `pnpm lint`         | 린트 검사                 |
| `pnpm lint:fix`     | 린트 자동 수정            |
| `pnpm format`       | 포맷팅                    |
| `pnpm format:check` | 포맷 검사                 |

## 폴더 구조

```text
src/
├── api/
│   └── [domain]/    # 도메인별 요청 함수, TanStack Query 훅
├── assets/          # 이미지, 폰트 등 정적 파일
├── components/
│   ├── common/      # 앱 전체 공용 컴포넌트
│   └── [domain]/    # 도메인 전용 컴포넌트
├── constants/       # 여러 도메인에서 공유하는 상수
├── hooks/           # 커스텀 훅
├── lib/             # 외부 라이브러리 설정
├── pages/
│   └── [domain]/    # 라우트 단위 페이지
├── router/          # 라우트 설정
├── types/           # 여러 곳에서 재사용하는 타입
│   └── api/         # API 응답 타입
├── utils/           # 유틸 함수
├── App.tsx
├── index.css        # 전역 스타일
└── main.tsx         # 진입점
```

- 아직 없는 폴더는 필요할 때 만듭니다.
- import는 `@/`(= `src/`)로 시작합니다. (예: `@/pages/home/HomePage`)

### 폴더/파일 네이밍 규칙

| 대상             | 규칙                                                                  | 예시                        |
| ---------------- | --------------------------------------------------------------------- | --------------------------- |
| 도메인 폴더      | kebab-case                                                            | `components/user-profile/`  |
| 컴포넌트 폴더    | PascalCase (컴포넌트명과 동일)                                        | `components/common/Button/` |
| 컴포넌트 파일    | PascalCase                                                            | `UserProfile.tsx`           |
| 페이지 파일      | `pages/[domain]/[Name]Page.tsx`, 페이지가 하나여도 도메인 폴더에 위치 | `pages/home/HomePage.tsx`   |
| API 요청 함수    | `api/[domain]/[domain].api.ts`                                        | `api/auth/auth.api.ts`      |
| `useQuery` 훅    | `api/[domain]/[domain].query.ts`                                      | `api/auth/auth.query.ts`    |
| `useMutation` 훅 | `api/[domain]/[domain].mutation.ts`                                   | `api/auth/auth.mutation.ts` |
| API 응답 타입    | `types/api/`에 도메인별로 분리                                        | `types/api/auth.ts`         |
| 커스텀 훅        | `use`로 시작하는 camelCase                                            | `hooks/useAuth.ts`          |
| 유틸 함수        | camelCase                                                             | `utils/formatDate.ts`       |

### 상세 코드 컨벤션

Props·DTO 네이밍, 컴포넌트 작성, 상태 관리 등 상세 규칙은 노션을 따릅니다.

- [Frontend Code Convention](https://app.notion.com/p/Frontend-Code-Convention-4408f466885d8045a4a3c14595e47f17)
- [API 요청 컨벤션](https://app.notion.com/p/API-4438f466885d80b6a1f5dc89ad1f223f)

## 팀원별 담당 역할

도메인별로 나누어 풀스택으로 개발합니다.

- Tech Lead: 설하
- FE Lead: 길동
- BE Lead: 재이
- 인프라: 설하, 커피

### Domain A · 계정 / 조직 / 참가자

| 팀원 | 담당 기능                                | 화면                                                 |
| ---- | ---------------------------------------- | ---------------------------------------------------- |
| 설하 | 로그인·회원가입, 알림                    | 01 로그인/회원가입, 02 운영진/홈(개인 홈 ~ 알림)     |
| 재이 | 조직 홈, 마이페이지, 초대 링크 만료 관리 | 02 운영진/홈(조직 관련 화면), 05 운영진/마이페이지   |
| 태민 | 참가 신청, 참석, 출석 인증               | 06 참가자/신청, 07 참가자/참석, 08 참가자/마이페이지 |

### Domain B · 행사 기획 / 운영 / 자료실

| 팀원 | 담당 기능                    | 화면                                                              |
| ---- | ---------------------------- | ----------------------------------------------------------------- |
| 여니 | 행사 생성과 승인             | 03 운영진/행사(행사 목록·생성·내 요청)                            |
| 쎄미 | 운영 도구                    | 03 운영진/행사(AI 기획, 체크리스트, 운영진 관리, 운영 일정)       |
| 커피 | 행사 상세, 참가자 모집, 출석 | 03 운영진/행사(상세·종료, 참가 신청·모집, 신청자 관리, 출석·입장) |
| 길동 | 자료실                       | 03 운영진/행사(행사 자료실), 04 운영진/자료실                     |

## 협업 규칙

노션 [Git Convention](https://app.notion.com/p/Git-Convention-4408f466885d8094b97df3a8f7672d3f)을 기준으로 합니다.

### 이슈 규칙

- 작업 전, 작업하는 레포에 이슈를 만들고 담당자와 해당 Project 지정
- 제목 형식: `[FEAT] 기능명` / `[BUG] 버그명` / 그 외 `[타입] 작업명`
- 이슈 템플릿(`.github/ISSUE_TEMPLATE/task.md`) 양식에 맞춰 작성
- Project 상태: Todo → In Progress → Done
- 프론트·백엔드가 함께 필요한 기능도 이슈는 각각 생성

### 브랜치 전략

```text
main                   — 배포 브랜치
dev                    — 개발 통합 브랜치
타입/#이슈번호-작업내용   — 작업 브랜치
```

예시: `feat/#12-login-page` / `fix/#34-button-style`

- 작업 브랜치는 최신 `dev`에서 생성
- 작업내용은 영어 소문자와 하이픈으로 작성
- 브랜치 하나에 이슈 하나
- `main`·`dev`는 직접 push, 강제 push, 삭제 금지

### 커밋 컨벤션

형식: `타입: 제목 (#이슈번호)`

| 타입       | 설명                                 |
| ---------- | ------------------------------------ |
| `feat`     | 새로운 기능                          |
| `fix`      | 버그 수정                            |
| `refactor` | 동작 변경 없는 코드 개선             |
| `style`    | UI 스타일·코드 서식 (기능 변화 없음) |
| `chore`    | 설정·의존성·배포·데이터              |
| `docs`     | 문서                                 |
| `test`     | 테스트                               |
| `revert`   | 커밋 되돌리기                        |

예시: `feat: 로그인 페이지 구현 (#12)` / `fix: 버튼 중복 클릭 오류 수정 (#34)`

- 제목은 한국어로 구체적으로 작성
- 커밋 하나에는 관련 변경만 포함

> 커밋 형식이 맞지 않으면 자동으로 커밋이 막힙니다.

### PR 규칙

- PR 제목은 커밋 컨벤션과 동일한 형식
- 이슈 없이 PR 금지 (`closes #이슈번호` 필수)
- PR 템플릿(`.github/pull_request_template.md`) 양식에 맞춰 작성
- 작업 브랜치 → `dev`로 PR
- 리뷰어 지정 후 팀원에게 공지
- 작성자 외 1명 이상 승인 (새 커밋이 추가되면 재승인)
- 리뷰 댓글을 모두 resolve하고 빌드·테스트 통과 후 병합
- 병합 후 브랜치 삭제
- PR 생성 시 [CI](.github/workflows/ci.yml)가 린트, 포맷, 타입 체크, 빌드를 자동으로 검증

### 배포 규칙

#### 실제 배포 (`dev` → `main`)

- 프론트·백엔드 레포의 `dev`로 연동 테스트 후 `dev` → `main` PR 생성
- PR 제목: `MM.DD 배포 (요약)`, 같은 날 두 번째부터 `MM.DD 2차 배포` (이슈 연결 예외)
- PR 본문: 배포 내용, 검증 결과, 환경 변수·DB 변경, 필요한 작업
- 승인 후 **Create a merge commit**으로 병합·배포하고 주요 기능 확인

#### 배포가 아닌 반영 (`dev` → `main`)

초기 설정, 템플릿, 문서 등을 `main`에 반영할 때 적용합니다.

- 간단한 반영: PR 제목 `chore: 내용`, `docs: 내용` 등
- 개발 내용 반영: PR 제목 `MM.DD main에 반영 (요약)`
- 이슈 연결 예외, **Create a merge commit**으로 병합

### 주의 사항

- API 형식 변경: 명세 수정 후 프론트에 공유
- 공통 설정·예외 처리·의존성 변경: 담당자와 먼저 공유
- 충돌 해결 시 다른 사람의 코드를 임의로 삭제하지 않기
- 업로드 금지: `.env`, 비밀번호·인증키, 개인 IDE·로컬 설정
- 환경 변수는 `.env.example`로 공유
- 업로드 금지: `node_modules/`, `dist/`
- lock 파일은 포함
