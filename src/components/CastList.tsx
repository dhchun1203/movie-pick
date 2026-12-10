import type { CastMember } from "../types";

function CastList({ cast }: { cast: CastMember[] }) {
    return (
        <section id="cast">
            <h2 className="text-lg font-bold mb-3">출연진</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {cast.map((member) => {
                    return (
                        <div
                            className="rounded-lg bg-slate-800 p-4"
                            key={member.name}
                        >
                            <p className="font-bold">{member.name}</p>
                            <p className="text-sm text-gray-400">
                                {member.role}
                            </p>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}

export default CastList;
