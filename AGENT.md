# Frontend 코드 컨벤션

React + TypeScript 프로젝트의 코드 작성·리뷰 기준입니다.

## 네이밍

- 페이지 파일: PascalCase + `Page` (`HomePage.tsx`)
- 컴포넌트 파일·폴더: PascalCase (`UserProfile.tsx`, `components/common/Button/`)
- 훅: camelCase + `use` 접두사 (`useDiaryForm.ts`)
- 유틸 함수: camelCase (`formatDate.ts`)
- 상수: UPPER_SNAKE_CASE (`MAX_TAG_COUNT`)
- 타입·인터페이스: PascalCase
- Props 타입: 컴포넌트명 + `Props`
- 커스텀 훅 반환 타입: 훅명 + `Return` (`UseAuthReturn`)
- DTO: [동작][도메인]Dto (`CreateDiaryDto`)
- 객체 필드: camelCase
- API 함수: CRUD 접두사 사용 (`getDiary`, `createDiary`)

## 폴더 구조

- 페이지: `pages/[domain]/[Name]Page.tsx`. 페이지가 하나여도 도메인 폴더에 둡니다.
- 도메인 폴더: kebab-case
- 도메인 전용 컴포넌트: `components/[domain]/`. 다른 도메인에서 재사용하지 않습니다.
- 공용 컴포넌트: `components/common/`에만 둡니다.
- 한 파일에는 컴포넌트 하나만 둡니다.
- 복잡한 컴포넌트는 폴더로 분리합니다 (`Button.tsx`, `Button.types.ts`, `index.ts`).

## 컴포넌트

- 함수형 컴포넌트와 화살표 함수를 사용합니다.
- named export를 사용합니다. default export는 지양합니다.
- Props는 `interface`로 선언하고 파일 최상단에 둡니다.
- 내부 작성 순서: 상태 → 파생 값 → 이벤트 핸들러 → `useEffect` → JSX
- JSX가 3단 이상 중첩되면 하위 컴포넌트 분리를 고려합니다.
- 클래스 컴포넌트는 지양합니다.

## TypeScript

- `any`는 금지합니다. `unknown`을 쓰고 타입을 좁힙니다.
- `enum` 대신 union 타입을 지향합니다.
- 여러 곳에서 재사용하는 타입만 `types/`에 두고, 컴포넌트 전용 Props는 로컬에 둡니다.
- API 응답 타입은 `types/api/`에 도메인별로 둡니다.

## 상태 관리

- 서버 상태: TanStack Query
- 전역 클라이언트 상태: Zustand. `stores/`에 스토어 하나당 파일 하나를 둡니다.
- 지역 상태: `useState`, `useReducer`
- 여러 페이지에서 공유할 때만 전역 상태로 올립니다.

## API

- axios 인스턴스는 `api/client.ts` 하나만 사용합니다.
- `api/[domain]/`에 `[domain].api.ts`, `[domain].query.ts`, `[domain].mutation.ts`로 분리합니다.
- baseURL은 `VITE_API_BASE_URL`로 관리합니다.
- 토큰 첨부와 401·500 같은 공통 에러는 인터셉터에서 처리합니다.
- 페이지마다 다르게 보여줄 에러만 컴포넌트에서 처리합니다.
- API 에러 타입은 `ApiError`로 통일합니다.
- query key는 도메인 → 세부 액션 → 파라미터 순서의 key factory로 만듭니다.
- 조회 훅(`useQuery`): `use + 도메인 + 대상` (예: `useDiaryList`, `useDiaryDetail`)
- 변경 훅(`useMutation`): `use + 동작 + 도메인` (예: `useCreateDiary`, `useDeleteDiary`)
- mutation 성공 시 관련 쿼리를 `invalidateQueries`로 무효화합니다.
- 환경 변수는 `VITE_` 접두사와 UPPER_SNAKE_CASE를 사용합니다.

## 스타일

- 조건부 클래스는 `clsx` 또는 `cn`을 사용합니다.
- 커스텀 CSS 클래스는 BEM 방식과 kebab-case를 사용합니다.
- `data-testid`는 kebab-case의 [페이지]-[요소]-[역할] 형식입니다.

## Import 순서

1. React와 외부 라이브러리
2. 절대경로 내부 모듈
3. 상대경로 모듈
4. 타입 import (`import type`)
5. 스타일·에셋

## 주석

- "왜"를 설명할 때만 작성합니다.
- 미완성 코드는 `// TODO(#12): 내용` 형식을 권장합니다.
