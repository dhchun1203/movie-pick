import type { Genre } from "../types";

const genres: (Genre | "전체")[] = ["전체", "SF", "드라마", "스릴러", "코미디"];

function GenreFilter({
    genre,
    onGenreChange,
}: {
    genre: Genre | "전체";
    onGenreChange: (genre: Genre | "전체") => void;
}) {
    return (
        <div className="flex flex-wrap gap-2">
            {genres.map((item) => {
                return (
                    <button
                        className={`rounded-full px-3 py-1 text-sm ${item === genre ? "bg-yellow-400 text-slate-900" : "bg-slate-800 text-gray-300"}`}
                        key={item}
                        onClick={() => onGenreChange(item)}
                    >
                        {item}
                    </button>
                );
            })}
        </div>
    );
}

export default GenreFilter;
