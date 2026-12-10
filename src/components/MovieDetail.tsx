import type { Movie } from "../types";
import CastList from "./CastList";
import MovieInfo from "./MovieInfo";
import ReviewList from "./ReviewList";
import Synopsis from "./Synopsis";

function MovieDetail({ movie, onBack }: { movie: Movie; onBack: () => void }) {
    return (
        <div className="space-y-12">
            <button
                className="text-sm text-gray-400 hover:text-white cursor-pointer"
                onClick={onBack}
            >
                ⬅️ 목록으로
            </button>
            <MovieInfo movie={movie} />
            <Synopsis synopsis={movie.synopsis} />
            <CastList cast={movie.cast} />
            <ReviewList reviews={movie.reviews} />
        </div>
    );
}

export default MovieDetail;
