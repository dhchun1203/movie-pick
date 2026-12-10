function SearchBar({
    keyword,
    onKeywordChange,
}: {
    keyword: string;
    onKeywordChange: (value: string) => void;
}) {
    return (
        <div>
            <input
                className="w-full rounded-lg bg-slate-800 px-4 py-3 text-white placeholder-gray-500"
                type="text"
                placeholder="🔍 영화 제목 검색"
                value={keyword}
                onChange={(e) => onKeywordChange(e.target.value)}
            />
        </div>
    );
}

export default SearchBar;
