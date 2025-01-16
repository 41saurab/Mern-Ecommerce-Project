import express from "express";
import authRouter from "../modules/auth/authRouter.js";
import bannerRouter from "../modules/banner/bannerRouter.js";
import brandRouter from "../modules/brand/brandRouter.js";
import categoryRouter from "../modules/category/categoryRouter.js";
import productRouter from "../modules/product/productRouter.js";
import orderRouter from "../modules/order/orderRouter.js";
import chatRouter from "../modules/chat/chatRouter.js";
import reviewRouter from "../modules/product/reviewRouter.js";

const router = express.Router();

router.use("/auth", authRouter);
router.use("/banner", bannerRouter);
router.use("/brand", brandRouter);
router.use("/category", categoryRouter);
router.use("/product", productRouter);
router.use("/order", orderRouter);
router.use("/chat", chatRouter);
router.use("/review", reviewRouter);

export default router;
