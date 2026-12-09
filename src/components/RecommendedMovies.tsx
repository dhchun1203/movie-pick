import type { Movie } from "../types";
import { formatRuntime } from "../utils/movie";

function RecommendedMovies({ movies }: { movies: Movie[] }) {
    return (
        <section>
            <h2 className="text-lg font-bold mb-3">함께 보면 좋은 영화</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-lg bg-slate-800 overflow-hidden">
                    <div
                        className={`h-32 bg-linear-to-br ${movies[0].posterColor}`}
                    ></div>
                    <div className="p-4">
                        <p className="font-bold">{movies[0].title}</p>
                        <p className="text-sm text-gray-400">
                            {movies[0].genre} |{" "}
                            {formatRuntime(movies[0].runtime)}
                        </p>
                    </div>
                </div>
                <div className="rounded-lg bg-slate-800 overflow-hidden">
                    <div
                        className={`h-32 bg-linear-to-br ${movies[1].posterColor}`}
                    ></div>
                    <div className="p-4">
                        <p className="font-bold">{movies[1].title}</p>
                        <p className="text-sm text-gray-400">
                            {movies[1].genre} |{" "}
                            {formatRuntime(movies[1].runtime)}
                        </p>
                    </div>
                </div>
                <div className="rounded-lg bg-slate-800 overflow-hidden">
                    <div
                        className={`h-32 bg-linear-to-br ${movies[2].posterColor}`}
                    ></div>
                    <div className="p-4">
                        <p className="font-bold">{movies[2].title}</p>
                        <p className="text-sm text-gray-400">
                            {movies[2].genre} |{" "}
                            {formatRuntime(movies[2].runtime)}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default RecommendedMovies;
