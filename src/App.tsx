import CastList from "./components/CastList";
import Footer from "./components/Footer";
import Header from "./components/Header";
import MovieInfo from "./components/MovieInfo";
import RecommendedMovies from "./components/RecommendedMovies";
import ReviewList from "./components/ReviewList";
import Synopsis from "./components/Synopsis";
import { mainMovie, recommendedMovies } from "./data/movies";

function App() {
    return (
        <div className="min-h-screen bg-slate-900 text-white">
            <Header />
            <main className="max-w-5xl mx-auto px-4 py-10 space-y-12">
                <MovieInfo movie={mainMovie} />
                <Synopsis synopsis={mainMovie.synopsis} />
                <CastList cast={mainMovie.cast} />
                <ReviewList reviews={mainMovie.reviews} />
                <RecommendedMovies movies={recommendedMovies} />
            </main>
            <Footer />
        </div>
    );
}

export default App;
