import type { Review } from "../types";
import { getAverageRating } from "../utils/movie";

function ReviewList({ reviews }: { reviews: Review[] }) {
    return (
        <section id="review">
            <h2 className="text-lg font-bold mb-3">
                관객 리뷰
                <span className="ml-2 text-yellow-400">
                    평균 {getAverageRating(reviews)}
                </span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-lg bg-slate-800 p-4">
                    <p className="text-yellow-400">
                        {"★".repeat(reviews[0].rating)}
                    </p>
                    <p>{reviews[0].content}</p>
                    <p className="text-sm text-gray-400">{reviews[0].author}</p>
                </div>
                <div className="rounded-lg bg-slate-800 p-4">
                    <p className="text-yellow-400">
                        {"★".repeat(reviews[1].rating)}
                    </p>
                    <p>{reviews[1].content}</p>
                    <p className="text-sm text-gray-400">{reviews[1].author}</p>
                </div>
                <div className="rounded-lg bg-slate-800 p-4">
                    <p className="text-yellow-400">
                        {"★".repeat(reviews[2].rating)}
                    </p>
                    <p>{reviews[2].content}</p>
                    <p className="text-sm text-gray-400">{reviews[2].author}</p>
                </div>
            </div>
        </section>
    );
}

export default ReviewList;
