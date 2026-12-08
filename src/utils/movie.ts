import type { AgeRating, Review } from "../types";

export function formatRuntime(runtime: number): string {
    const hours = Math.floor(runtime / 60);
    const minutes = runtime % 60;
    return `${hours}시간 ${minutes}분`;
}

export function getAverageRating(reviews: Review[]): number {
    if (reviews.length === 0) {
        return 0;
    }
    let sum = 0;
    for (const review of reviews) {
        sum += review.rating;
    }
    const average = sum / reviews.length;

    return Math.round(average * 10) / 10;
}
export function getRatingBadgeClass(ageRating: AgeRating): string {
    switch (ageRating) {
        case "전체관람가":
            return "bg-green-600";
        case "12세":
            return "bg-blue-500";
        case "15세":
            return "bg-orange-500";
        case "청소년관람불가":
            return "bg-red-600";
    }
}
