import type { Movie } from "../types";
import {
    formatRuntime,
    getAverageRating,
    getRatingBadgeClass,
} from "../utils/movie";

function MovieInfo({
    movie,
    isFavorite,
    onToggleFavorite,
}: {
    movie: Movie;
    isFavorite: boolean;
    onToggleFavorite: () => void;
}) {
    return (
        <section className="flex flex-col md:flex-row gap-8 items-center md:items-start">
            <div
                className={`w-48 aspect-[2/3] shrink-0 rounded-xl bg-gradient-to-br ${movie.posterColor} flex items-end p-4 shadow-lg`}
            >
                <p className="text-lg font-bold">{movie.title}</p>
            </div>
            <div className="w-full space-y-3 md:pt-10">
                <div className="flex gap-2">
                    <span
                        className={`rounded px-2 py-0.5 text-xs font-bold text-white ${getRatingBadgeClass(movie.ageRating)}`}
                    >
                        {movie.ageRating}
                    </span>
                    <span
                        className={`rounded px-2 py-0.5 text-xs font-bold ${movie.status === "상영중" ? "bg-yellow-400 text-slate-900" : "bg-gray-600 text-white"}`}
                    >
                        {movie.status}
                    </span>
                </div>
                <h2 className="text-3xl font-bold">{movie.title}</h2>
                <p className="text-gray-300">
                    {movie.year} | {movie.genre} |{" "}
                    {formatRuntime(movie.runtime)}
                </p>
                <p className="text-gray-400">감독 {movie.director}</p>
                <p className="text-xl font-bold text-yellow-400">
                    ★ {getAverageRating(movie.reviews)}
                    <span className="ml-2 text-sm font-normal text-gray-400">
                        / 5 (리뷰 {movie.reviews.length}개)
                    </span>
                </p>
                <button
                    className={`rounded-lg px-4 py-2 text-sm font-bold cursor-pointer ${
                        isFavorite
                            ? "bg-pink-500 text-white"
                            : "bg-slate-800 text-gray-200"
                    }`}
                    onClick={onToggleFavorite}
                >
                    {isFavorite ? "♥ 찜 해제" : "♡ 찜하기"}
                </button>
            </div>
        </section>
    );
}

export default MovieInfo;
