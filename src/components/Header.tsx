function Header() {
    return (
        <header className="border-b border-slate-800">
            <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
                <h1 className="font-bold text-yellow-400 tracking-wide">
                    Movie Pick
                </h1>
                <nav className="flex gap-4 text-sm text-gray-300">
                    <a href="#intro">소개</a>
                    <a href="#cast">출연진</a>
                    <a href="#review">리뷰</a>
                </nav>
            </div>
        </header>
    );
}

export default Header;
