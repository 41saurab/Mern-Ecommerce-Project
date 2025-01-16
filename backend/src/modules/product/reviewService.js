import mongoose from "mongoose";
import { reviewModel } from "./reviewModel.js";

class ReviewService {
    transformReviewCreateData = async (req) => {
        try {
            let data = req.body;
            return data;
        } catch (exception) {
            throw exception;
        }
    };

    createReview = async (data) => {
        try {
            const review = new reviewModel(data);
            return await review.save();
        } catch (exception) {
            throw exception;
        }
    };

    getReviewsByProductId = async (productId) => {
        try {
            const reviews = await reviewModel.aggregate([
                { $match: { productId: new mongoose.Types.ObjectId(productId) } },

                {
                    $group: {
                        _id: "$productId",
                        averageRating: { $avg: "$rate" },
                        totalReviews: { $sum: 1 },
                        reviews: { $push: "$$ROOT" },
                    },
                },
            ]);

            if (reviews.length === 0) {
                return null;
            }

            const result = {
                productId: reviews[0]._id,
                averageRating: reviews[0].averageRating,
                totalReviews: reviews[0].totalReviews,
                reviews: reviews[0].reviews,
            };

            return result;
        } catch (exception) {
            console.error("Error fetching reviews with aggregation:", exception);
            throw exception;
        }
    };

    getReviewsByProductSlug = async (slug) => {
        try {
            const reviews = await reviewModel.aggregate([
                {
                    $lookup: {
                        from: "products",
                        localField: "productId",
                        foreignField: "_id",
                        as: "productDetails",
                    },
                },

                { $unwind: "$productDetails" },

                {
                    $match: {
                        "productDetails.slug": slug,
                    },
                },

                {
                    $project: {
                        _id: 1,
                        productId: 1,
                        rate: 1,
                        review: 1,
                        reviewBy: 1,
                    },
                },

                {
                    $group: {
                        _id: "$productId",
                        averageRating: { $avg: "$rate" },
                        totalReviews: { $sum: 1 },
                        reviews: { $push: "$$ROOT" },
                    },
                },

                {
                    $project: {
                        productId: 1,
                        averageRating: 1,
                        totalReviews: 1,
                        reviews: {
                            _id: 1,
                            productId: 1,
                            rate: 1,
                            review: 1,
                            reviewBy: 1,
                        },
                    },
                },
            ]);

            if (reviews.length === 0) {
                return null;
            }

            const result = {
                productId: reviews[0]._id,
                averageRating: reviews[0].averageRating,
                totalReviews: reviews[0].totalReviews,
                reviews: reviews[0].reviews,
            };

            return result;
        } catch (exception) {
            console.error("Error fetching reviews with aggregation:", exception);
            throw exception;
        }
    };
}

export const reviewSvc = new ReviewService();
