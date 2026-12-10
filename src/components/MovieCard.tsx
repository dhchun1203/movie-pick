import type { Movie } from "../types";
import { formatRuntime, getAverageRating } from "../utils/movie";

type MovieCardProps = {
    movie: Movie;
};

function MovieCard({ movie }: MovieCardProps) {
    return (
        <div className="rounded-lg bg-slate-800 overflow-hidden">
            <div
                className={`h-40 flex items-center p-4 justify-center bg-linear-to-br ${movie.posterColor}`}
            >
                <span className="text-xl font-bold text-center">
                    {movie.title}
                </span>
            </div>
            <div className="p-4 space-y-1">
                <p className="font-bold">{movie.title}</p>
                <p className="text-sm text-gray-400">
                    {movie.genre} | {formatRuntime(movie.runtime)}
                </p>
                <p className="text-sm text-yellow-400">
                    {movie.reviews.length === 0
                        ? "리뷰 없음"
                        : `★ ${getAverageRating(movie.reviews)}`}
                </p>
            </div>
        </div>
    );
}

export default MovieCard;
