function Header({
    favoriteCount,
    showFavorites,
    onShowList,
    onShowFavorites,
}: {
    favoriteCount: number;
    showFavorites: boolean;
    onShowList: () => void;
    onShowFavorites: () => void;
}) {
    return (
        <header className="border-b border-slate-800">
            <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
                <h1 className="font-bold text-yellow-400 tracking-wide">
                    Movie Pick
                </h1>
                <nav className="flex gap-4 text-sm text-gray-300">
                    <button
                        className={`rounded-full px-3 py-1 cursor-pointer ${!showFavorites ? "bg-yellow-400 text-slate-900" : "text-gray-300"}`}
                        onClick={onShowList}
                    >
                        목록
                    </button>
                    <button
                        className={`rounded-full px-3 py-1 cursor-pointer ${showFavorites ? "bg-yellow-400 text-slate-900" : "text-gray-300"}`}
                        onClick={onShowFavorites}
                    >
                        찜 ({favoriteCount})
                    </button>
                </nav>
            </div>
        </header>
    );
}

export default Header;
