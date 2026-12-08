import type { Movie } from "../types";
export const movies: Movie[] = [
    {
        id: 1,
        title: "달의 뒷면 우체국",
        year: 2026,
        genre: "SF",
        runtime: 124,
        director: "윤서진",
        ageRating: "12세",
        status: "상영중",
        synopsis:
            "달 뒷면 기지의 마지막 우체부 이안은 지구로 가지 못한 편지 3,000통을 맡고 있다. 기지 폐쇄를 일주일 앞두고, 30년 전 부치지 못한 편지 한 통의 주인이 기지를 찾아온다.",
        posterColor: "from-indigo-500 to-purple-700",
        cast: [
            {
                name: "강지후",
                role: "우체부 이안",
            },
            {
                name: "송하린",
                role: "통신기사 미래",
            },
            {
                name: "오태경",
                role: "기지 국장 한도",
            },
        ],
        reviews: [
            {
                rating: 5,
                content: "마지막 편지 장면에서 울었어요.",
                author: "영화광",
            },
            {
                rating: 4,
                content: "달 표면 연출이 정말 멋졌어요.",
                author: "밤산책",
            },
            {
                rating: 4,
                content: "중반이 조금 느리지만 결말이 좋았어요.",
                author: "팝콘러버",
            },
        ],
    },
    {
        id: 2,
        title: "여름 끝의 라디오",
        year: 2025,
        genre: "드라마",
        runtime: 108,
        director: "민가온",
        ageRating: "전체관람가",
        status: "상영종료",
        synopsis: "시골 라디오 DJ의 마지막 방송 일주일",
        posterColor: "from-sky-400 to-emerald-500",
        cast: [],
        reviews: [],
    },
    {
        id: 3,
        title: "골목 탐정 사무소",
        year: 2026,
        genre: "코미디",
        runtime: 96,
        director: "서도윤",
        ageRating: "12세",
        status: "상영중",
        synopsis: "동네 분실물만 찾던 탐정에게 온 첫 큰 사건",
        posterColor: "from-amber-300 to-orange-600",
        cast: [],
        reviews: [],
    },
    {
        id: 4,
        title: "검은 숲의 약속",
        year: 2027,
        genre: "스릴러",
        runtime: 131,
        director: "한유리",
        ageRating: "청소년관람불가",
        status: "개봉예정",
        synopsis: "숲에서 실종된 친구를 10년 만에 다시 찾는 이야기",
        posterColor: "from-slate-600 to-gray-900",
        cast: [],
        reviews: [],
    },
];

export const mainMovie: Movie = movies[0];

export const recommendedMovies: Movie[] = movies.slice(1);
