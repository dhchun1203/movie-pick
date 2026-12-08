import Header from "./components/Header";
import MovieInfo from "./components/MovieInfo";
import { mainMovie } from "./data/movies";

function App() {
    return (
        <div className="min-h-screen bg-slate-900 text-white">
            <Header />
            <main className="max-w-5xl mx-auto px-4 py-10 space-y-12">
                <MovieInfo movie={mainMovie} />
            </main>
        </div>
    );
}

export default App;
