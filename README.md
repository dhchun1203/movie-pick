# MOVIE PICK (CH2 미니 프로젝트 01, 1차 미션)

React, TypeScript, Tailwind CSS로 내가 고른 영화 한 편의 정적 소개 페이지를 만든다.
포스터와 기본 정보, 줄거리, 출연진, 리뷰, 추천 영화가 들어간 페이지.

- 개발 환경: Vite + React + TypeScript
- 스타일링: Tailwind CSS (`@tailwindcss/vite` 플러그인, `src/index.css`의 `@import "tailwindcss";`)
- 제출: GitHub 저장소 링크(`movie-pick`) + 데스크톱 전체 화면 스크린샷 1장
- 마감: 2026-12-08 (화) 21시

## 실행

```bash
npm install
npm run dev
```

## 파일별로 풀 문제

| 단계 | 파일 | 할 일 |
|---|---|---|
| 1. 환경 구성 | 프로젝트 전체 | Vite + React + TS, Tailwind 적용 (준비 완료, `npm run dev`로 확인) |
| 2. 타입 설계 | `src/types.ts` | Union 3개(Genre, AgeRating, ShowStatus), 객체 타입 3개(Movie, CastMember, Review) |
| 3. 데이터 구성 | `src/data/movies.ts` | `Movie[]` 영화 4편(메인 1 + 추천 3), 메인 영화 출연진 3명+, 리뷰 3개+ |
| 4. 함수 구현 | `src/utils/movie.ts` | 상영 시간 변환, 평균 평점, 등급 배지 클래스 함수 3개 (매개변수, 반환 타입 명시) |
| 5. 컴포넌트 분리 | `src/components/*.tsx` | Header, MovieInfo, Synopsis, CastList, ReviewList, RecommendedMovies |
| 5. 조립 | `src/App.tsx` | 컴포넌트를 import 해서 배치만 한다 |
| 6. 화면 완성 | 각 컴포넌트 | 모든 섹션 + 반응형 배치 (데스크톱, 모바일) |

각 파일 맨 위 주석에 문제와 힌트가 적혀 있다.

## 1차 미션 조건

- 컴포넌트를 5개 이상 분리한다.
- 파일 이름은 컴포넌트의 역할을 설명해야 한다.
- `App.tsx`는 컴포넌트를 조립하는 역할만 한다.
- 반복되는 카드는 이번 미션에서는 `map()` 없이 복사해서 직접 작성한다.
- 제한된 값은 Union 타입으로, `any`는 쓰지 않는다, 타입만 가져올 때는 `import type`.

## 과제 체크

- [ ] Vite + React + TypeScript 프로젝트에 Tailwind CSS를 적용했다.
- [ ] `types.ts`에 Union 타입 3개와 객체 타입 3개를 정의했다.
- [ ] `any` 타입을 사용하지 않았다.
- [ ] `data/movies.ts`에 영화 4편을 작성했다.
- [ ] 메인 영화의 출연진과 리뷰를 각각 3개 이상 작성했다.
- [ ] `utils/movie.ts`에 필수 함수 3개를 구현하고 매개변수, 반환 타입을 명시했다.
- [ ] `components/`에 컴포넌트를 5개 이상 분리했다.
- [ ] `App.tsx`는 컴포넌트 조립만 담당한다.
- [ ] 상영 시간, 평균 평점, 등급 배지가 함수 결과로 표시된다.
- [ ] 모든 필수 섹션이 구현되었고 반응형 레이아웃이 동작한다.
- [ ] GitHub 저장소 링크와 데스크톱 전체 화면 스크린샷을 준비했다.

## 평가 기준

| 항목 | 배점 | 세부 기준 |
|---|---|---|
| 컴포넌트 분리 | 30% | 역할별 분리, 적절한 파일명, App의 조립 역할 |
| 타입 설계 | 25% | 필수 타입과 필드 정의, Union 활용, any 미사용 |
| 화면 완성도 | 25% | 모든 섹션 구현, 반응형 동작, 가독성 |

나머지 배점은 추후 안내.

## 제출 전 점검

- `node_modules`는 올리지 않는다 (`.gitignore`에 이미 들어 있음).
- 새 저장소 이름은 `movie-pick`, 커밋하고 push 한 뒤 저장소에서 코드가 보이는지 확인.
- 완성한 데스크톱 전체 화면 스크린샷 1장 준비.
