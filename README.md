# MOVIE PICK (CH2 미니 프로젝트 01)

React, TypeScript, Tailwind CSS로 만드는 영화 소개 앱.

- 1차 미션: 영화 한 편의 정적 소개 페이지 (커밋 `2d4e079`, 태그 `mission-1`)
- 2차 미션: 서버에서 영화 데이터 불러오기, 목록과 상세 화면, 검색, 장르 필터, 찜하기, 리뷰 작성
- 마감: 2026-12-11 (금) 21시
- 서버 포트는 8001 (8000은 다른 프로젝트가 사용 중). 안내서의 8000 자리에 8001을 쓴다.

## 실행 방법

터미널 2개가 필요하다.

```bash
cd server && uv run python -m http.server 8001
```

```bash
npm install && npm run dev
```

브라우저에서 `http://localhost:8001/api/movies.json`이 열리면 서버가 켜진 것이다.

## 2차 미션 파일별로 풀 문제

| 단계 | 파일 | 할 일 |
|---|---|---|
| 준비 | `server/api/movies.json`, `vite.config.ts` | 영화 4편을 JSON으로 옮기기, `/api` 프록시 추가 |
| 1. 타입 | `src/types.ts` | `LoadStatus`, `ViewMode`, `ReviewInput` 추가, `Review`에 `id` |
| 2. 불러오기 | `src/App.tsx` | `useEffect` + `fetch`, 로딩, 에러(다시 시도), 성공 화면 분기, `data/movies.ts` 삭제 |
| 3. 목록 | `MovieCard.tsx`, `MovieList.tsx` | 카드(포스터, 제목, 장르, 시간, 평점, "리뷰 없음"), `map` + `key`, 1열/2열/3열 |
| 4. 검색, 필터 | `SearchBar.tsx`, `GenreFilter.tsx`, `App.tsx` | `keyword`, `genre` 상태, `visibleMovies`는 그릴 때 계산, 결과 없음 문구 |
| 5. 상세 | `MovieDetail.tsx`, `CastList.tsx`, `App.tsx` | `selectedId`, `find`, 목록으로 버튼, 돌아와도 검색과 필터 유지 |
| 6. 찜 | `Header.tsx`, `MovieCard.tsx`, `MovieInfo.tsx`, `App.tsx` | `favoriteIds` 토글, `stopPropagation`, `localStorage`, 찜 탭 |
| 7. 리뷰 | `ReviewForm.tsx`, `ReviewList.tsx`, `App.tsx` | 폼 입력, 빈 값 막기, 등록하면 평균과 개수 즉시 갱신, 폼 초기화 |

각 파일 맨 위 주석에 문제와 힌트가 적혀 있다. 서버 준비 힌트는 `server/HINT.md`.

## 2차 체크리스트

- [x] `server/api/movies.json` + Vite 프록시로 영화 목록을 서버에서 불러온다.
- [x] 로딩, 에러, 성공 3가지 상태가 화면에 구분되어 보이고, 다시 시도 버튼이 동작한다.
- [x] 검색과 장르 필터가 함께 동작하고, 결과가 없으면 문구가 나온다.
- [x] 목록과 상세 화면을 오가도 검색어와 필터가 유지된다.
- [x] 찜 토글이 동작하고, 새로고침해도 유지되며, 찜 탭에서는 찜한 영화만 보인다.
- [ ] 리뷰를 등록하면 평균 평점과 개수가 바로 바뀌고, 빈 값은 등록되지 않는다. (7단계, 이번 제출에서 제외)

## 제출

- GitHub 저장소 링크 (`movie-pick`에 이어서 작업)
- 스크린샷 2장: 검색이나 필터를 적용한 목록 화면, 찜한 영화의 상세 화면 (리뷰 등록은 7단계를 제외해서 대신함)
- `node_modules`는 올리지 않는다 (`.gitignore`에 들어 있음).
