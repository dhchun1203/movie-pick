import Footer from "./components/Footer";
import Header from "./components/Header";
import { useState, useEffect } from "react";
import type { LoadStatus, Movie } from "./types";
import MovieList from "./components/MovieList";

function App() {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [status, setStatus] = useState<LoadStatus>("loading");
    const [errorMessage, setErrorMessage] = useState<string>("");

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

    return (
        <div className="min-h-screen bg-slate-900 text-white">
            <Header />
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
                {status === "success" && <MovieList movies={movies} />}
            </main>
            <Footer />
        </div>
    );
}

export default App;
