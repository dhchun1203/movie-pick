import type { Movie } from "../types";
import MovieCard from "./MovieCard";

function MovieList({
    movies,
    onSelect,
    favoriteIds,
    onToggleFavorite,
}: {
    movies: Movie[];
    onSelect: (id: number) => void;
    favoriteIds: number[];
    onToggleFavorite: (id: number) => void;
}) {
    if (movies.length === 0) {
        return <p className="text-gray-400">검색 결과가 없습니다</p>;
    }
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {movies.map((movie) => {
                return (
                    <MovieCard
                        key={movie.id}
                        movie={movie}
                        onSelect={() => onSelect(movie.id)}
                        isFavorite={favoriteIds.includes(movie.id)}
                        onToggleFavorite={() => onToggleFavorite(movie.id)}
                    />
                );
            })}
        </div>
    );
}

export default MovieList;
