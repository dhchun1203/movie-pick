import type { CastMember } from "../types";

function CastList({ cast }: { cast: CastMember[] }) {
    return (
        <section id="cast">
            <h2 className="text-lg font-bold mb-3">출연진</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-lg bg-slate-800 p-4">
                    <p className="font-bold">{cast[0].name}</p>
                    <p className="text-sm text-gray-400">{cast[0].role}</p>
                </div>
                <div className="rounded-lg bg-slate-800 p-4">
                    <p className="font-bold">{cast[1].name}</p>
                    <p className="text-sm text-gray-400">{cast[1].role}</p>
                </div>
                <div className="rounded-lg bg-slate-800 p-4">
                    <p className="font-bold">{cast[2].name}</p>
                    <p className="text-sm text-gray-400">{cast[2].role}</p>
                </div>
            </div>
        </section>
    );
}

export default CastList;
