import express from "express";
import { checkLogin } from "../../middlewares/authMiddleware.js";
import { reviewCtrl } from "./reviewController.js";
import { bodyValidator } from "../../middlewares/requestValidatorMiddleware.js";
import { reviewCreateDTO } from "./reviewRequest.js";

const reviewRouter = express.Router();

reviewRouter.post("/create", checkLogin, bodyValidator(reviewCreateDTO), reviewCtrl.createReview);
reviewRouter.get("/all-reviews/:productId", checkLogin, reviewCtrl.getReviewsByProductId);
reviewRouter.get("/:slug/:bg-slug", checkLogin, reviewCtrl.getReviewsByProductSlug);

export default reviewRouter;
