import Footer from "./components/Footer";
import Header from "./components/Header";
import { useState, useEffect } from "react";
import type { Genre, LoadStatus, Movie } from "./types";
import MovieList from "./components/MovieList";
import SearchBar from "./components/SearchBar";
import GenreFilter from "./components/GenreFilter";
import MovieDetail from "./components/MovieDetail";

function App() {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [status, setStatus] = useState<LoadStatus>("loading");
    const [errorMessage, setErrorMessage] = useState<string>("");
    const [keyword, setKeyword] = useState("");
    const [genre, setGenre] = useState<Genre | "전체">("전체");
    const [selectedId, setSelectedId] = useState<number | null>(null);
    const [favoriteIds, setFavoriteIds] = useState<number[]>(() => {
        const saved = localStorage.getItem("movie-pick-favorites");
        return saved ? JSON.parse(saved) : [];
    });
    const [showFavorites, setShowFavorite] = useState<boolean>(false);

    useEffect(() => {
        localStorage.setItem(
            "movie-pick-favorites",
            JSON.stringify(favoriteIds),
        );
    }, [favoriteIds]);

    function toggleFavorite(id: number) {
        setFavoriteIds((prev) => {
            return prev.includes(id)
                ? prev.filter((p) => p !== id)
                : [...prev, id];
        });
    }

    async function loadMovies() {
        setStatus("loading");
        try {
            const res = await fetch("/api/movies.json", { cache: "no-store" });
            if (!res.ok) {
                throw new Error(`요청 실패 (${res.status})`);
            }
            const data: Movie[] = await res.json();
            setMovies(data);
            setStatus("success");
        } catch (error) {
            setStatus("error");
            setErrorMessage(
                error instanceof Error ? error.message : "알 수 없는 오류",
            );
        }
    }

    useEffect(() => {
        loadMovies();
    }, []);

    const visibleMovies = movies.filter((movie) => {
        const titleMatch = movie.title
            .toLowerCase()
            .includes(keyword.toLowerCase());
        const genreMatch =
            genre === "전체" || // 전체면 그냥 true를 반환해부리네
            movie.genre.toLowerCase().includes(genre.toLowerCase());
        const favoriteMatch = !showFavorites || favoriteIds.includes(movie.id);
        return titleMatch && genreMatch && favoriteMatch;
    });

    const selectedMovie = movies.find((movie) => movie.id === selectedId);

    return (
        <div className="min-h-screen bg-slate-900 text-white">
            <Header
                favoriteCount={favoriteIds.length}
                showFavorites={showFavorites}
                onShowList={() => {
                    setShowFavorite(false);
                    setSelectedId(null);
                }}
                onShowFavorites={() => {
                    setShowFavorite(true);
                    setSelectedId(null);
                }}
            />
            <main className="max-w-5xl mx-auto px-4 py-10 space-y-12">
                {status === "loading" && <p>불러오는 중...</p>}
                {status === "error" && (
                    <div>
                        <p>영화를 불러오지 못했습니다. {errorMessage}</p>
                        <button
                            className="cursor-pointer mt-3 px-4 py-2 rounded bg-yellow-400 text-slate-900 font-bold"
                            onClick={loadMovies}
                        >
                            다시 시도
                        </button>
                    </div>
                )}
                {status === "success" &&
                    (selectedMovie ? (
                        <MovieDetail
                            movie={selectedMovie}
                            onBack={() => setSelectedId(null)}
                            isFavorite={favoriteIds.includes(selectedMovie.id)}
                            onToggleFavorite={() =>
                                toggleFavorite(selectedMovie.id)
                            }
                        />
                    ) : (
                        <div className="space-y-6">
                            <SearchBar
                                keyword={keyword}
                                onKeywordChange={setKeyword}
                            />
                            <GenreFilter
                                genre={genre}
                                onGenreChange={setGenre}
                            />
                            <MovieList
                                movies={visibleMovies}
                                onSelect={setSelectedId}
                                favoriteIds={favoriteIds}
                                onToggleFavorite={toggleFavorite}
                            />
                        </div>
                    ))}
            </main>
            <Footer />
        </div>
    );
}

export default App;
