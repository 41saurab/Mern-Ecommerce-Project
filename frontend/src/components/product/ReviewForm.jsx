import React, { useState, useEffect, useContext } from "react";
import { toast } from "react-toastify";
import { FaStar, FaRegStar } from "react-icons/fa";
import { InputLabelComponent } from "../form/InputComponent";
import LoadingBtn from "../LoadingBtn";
import { SubmitButton } from "../buttons/formButtonComponent";
import { reviewSvc } from "../../pages/product/ReviewService";
import { AuthContext } from "../../context/AuthContext";

const ReviewForm = ({ productId }) => {
    const [reviews, setReviews] = useState([]);
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState("");
    const [loading, setLoading] = useState(false);
    const [averageRating, setAverageRating] = useState(0);
    const [totalReviews, setTotalReviews] = useState(0);

    const {
        auth: { loggedInUser },
    } = useContext(AuthContext);

    const loadReviews = async () => {
        try {
            const response = await reviewSvc.getReviewForProductById(productId);
            if (response.data) {
                setReviews(response.data.reviews);
                setAverageRating(response.data.averageRating);
                setTotalReviews(response.data.totalReviews);
            }
        } catch (exception) {}
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (rating === 0) {
            toast.error("Please provide a rating.");
            return;
        }
        try {
            const payload = { productId, rate: rating, review: comment };
            payload["reviewBy"] = loggedInUser._id;
            await reviewSvc.createReview(payload);
            toast.success("Review submitted successfully!");
            setRating(0);
            setComment("");
            loadReviews();
        } catch (exception) {
            toast.error("Failed to submit the review.");
        }
    };
    useEffect(() => {
        loadReviews();
    }, [productId]);

    return (
        <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Add Your Review</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <InputLabelComponent htmlFor={"rating"} label={"Rating"} />
                    <div className="flex items-center space-x-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                type="button"
                                key={star}
                                className={`text-2xl ${star <= rating ? "text-yellow-400" : "text-gray-400"}`}
                                onClick={() => setRating(star)}
                                aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
                            >
                                {star <= rating ? <FaStar /> : <FaRegStar />}
                            </button>
                        ))}
                    </div>
                </div>
                <div>
                    <InputLabelComponent htmlFor={"review"} label={"Review"} />
                    <textarea
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        className="resize-none block w-full px-3 py-2 border rounded-lg dark:bg-gray-800 dark:text-gray-200"
                        rows={4}
                        placeholder="Write your review here..."
                        required
                    />
                </div>
                {loading ? <LoadingBtn /> : <SubmitButton label="Submit Review" disableBtn={loading} />}
            </form>

            <div className="mt-8">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Reviews</h3>
                {reviews.length > 0 ? (
                    <>
                        <div className="mb-4">
                            <span className="text-xl font-semibold text-gray-800 dark:text-gray-200">Average Rating: {Math.round(averageRating)} / 5</span>
                            <span className="ml-4 text-sm text-gray-600 dark:text-gray-400">
                                {totalReviews} review{totalReviews > 1 ? "s" : ""}
                            </span>
                        </div>

                        <ul className="space-y-4">
                            {reviews.map((review, index) => (
                                <li key={index} className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg shadow-md">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="flex items-center">
                                            {[1, 2, 3, 4, 5].map((star) =>
                                                star <= review.rate ? (
                                                    <FaStar key={star} className="text-yellow-400 text-sm" />
                                                ) : (
                                                    <FaRegStar key={star} className="text-gray-400 text-sm" />
                                                )
                                            )}
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-700 dark:text-gray-300">Review: {review.review}</p>
                                </li>
                            ))}
                        </ul>
                    </>
                ) : (
                    <p className="text-sm text-gray-600 dark:text-gray-400">No reviews yet. Be the first to review!</p>
                )}
            </div>
        </div>
    );
};

export default ReviewForm;
