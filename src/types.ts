export type Genre = "SF" | "드라마" | "코미디" | "스릴러";
export type AgeRating = "전체관람가" | "12세" | "15세" | "청소년관람불가";
export type ShowStatus = "상영중" | "개봉예정" | "상영종료";

export type LoadStatus = "loading" | "success" | "error";
export type ViewMode = "list" | "detail";

export type CastMember = {
    name: string;
    role: string;
};
export type Review = {
    id: number;
    rating: number;
    content: string;
    author: string;
};

export type ReviewInput = {
    author: string;
    rating: number;
    content: string;
};

export type Movie = {
    id: number;
    title: string;
    year: number;
    genre: Genre;
    runtime: number;
    director: string;
    ageRating: AgeRating;
    status: ShowStatus;
    synopsis: string;
    cast: CastMember[];
    reviews: Review[];
    posterColor: string;
};
