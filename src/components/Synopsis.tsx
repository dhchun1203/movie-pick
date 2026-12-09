function Synopsis({ synopsis }: { synopsis: string }) {
    return (
        <section id="intro">
            <h2 className="text-lg font-bold mb-3">줄거리</h2>
            <p className="leading-relaxed text-gray-300">{synopsis}</p>
        </section>
    );
}

export default Synopsis;
