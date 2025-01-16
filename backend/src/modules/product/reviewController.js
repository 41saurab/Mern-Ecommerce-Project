import { reviewSvc } from "./reviewService.js";

class ReviewController {
    createReview = async (req, res, next) => {
        try {
            const data = await reviewSvc.transformReviewCreateData(req);
            const review = await reviewSvc.createReview(data);

            res.json({
                data: review,
                message: "Review created successfully",
                status: "SUCCESSFUL",
            });
        } catch (exception) {
            next(exception);
        }
    };

    getReviewsByProductId = async (req, res, next) => {
        try {
            const { productId } = req.params;
            const reviews = await reviewSvc.getReviewsByProductId(productId);

            if (!reviews || reviews.length === 0) {
                return res.status(404).json({
                    data: [],
                    message: "No reviews found for this product",
                    status: "SUCCESSFUL",
                });
            }

            res.json({
                data: reviews,
                message: "Reviews retrieved successfully",
                status: "SUCCESSFUL",
            });
        } catch (exception) {
            next(exception);
        }
    };

    getReviewsByProductSlug = async (req, res, next) => {
        try {
            const { slug } = req.params;
            const reviews = await reviewSvc.getReviewsByProductSlug(slug);

            if (!reviews || reviews.length === 0) {
                return res.status(404).json({
                    data: [],
                    message: "No reviews found for this product",
                    status: "SUCCESSFUL",
                });
            }

            res.json({
                data: reviews,
                message: "Reviews retrieved successfully",
                status: "SUCCESSFUL",
            });
        } catch (exception) {
            next(exception);
        }
    };
}

export const reviewCtrl = new ReviewController();
