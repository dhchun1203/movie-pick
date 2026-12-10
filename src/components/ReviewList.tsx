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
            {reviews.length === 0 ? (
                <p className="text-gray-400">아직 리뷰가 없습니다.</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {reviews.map((review) => {
                        return (
                            <div
                                className="rounded-lg bg-slate-800 p-4"
                                key={review.id}
                            >
                                <p className="text-yellow-400">
                                    {"★".repeat(review.rating)}
                                </p>
                                <p>{review.content}</p>
                                <p className="text-sm text-gray-400">
                                    {review.author}
                                </p>
                            </div>
                        );
                    })}
                </div>
            )}
        </section>
    );
}

export default ReviewList;
