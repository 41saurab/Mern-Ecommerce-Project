import express from "express";
import { checkLogin } from "../../middlewares/authMiddleware.js";
import { checkPermission } from "../../middlewares/rbacMiddleware.js";
import uploadFile from "../../middlewares/multipartParserMiddleware.js";
import { bodyValidator } from "../../middlewares/requestValidatorMiddleware.js";
import { bannerCreateDTO, bannerUpdateDTO } from "./bannerRequest.js";
import { bannerCtrl } from "./bannerController.js";

const bannerRouter = express.Router();

bannerRouter.get("/home-banner", bannerCtrl.getForHome);

bannerRouter
    .route("/")
    .post(checkLogin, checkPermission(["admin"]), uploadFile().single("image"), bodyValidator(bannerCreateDTO), bannerCtrl.storeBanner)
    .get(checkLogin, checkPermission(["admin", "seller"]), bannerCtrl.listAllData);

bannerRouter
    .route("/:id")
    .get(checkLogin, checkPermission(["admin"]), bannerCtrl.getById)
    .put(checkLogin, checkPermission(["admin"]), uploadFile().single("image"), bodyValidator(bannerUpdateDTO), bannerCtrl.updateBanner)
    .delete(checkLogin, checkPermission(["admin"]), bannerCtrl.deleteBannerById);

export default bannerRouter;
