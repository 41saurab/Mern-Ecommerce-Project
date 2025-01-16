import express from "express";
import { checkLogin } from "../../middlewares/authMiddleware.js";
import { checkPermission } from "../../middlewares/rbacMiddleware.js";
import uploadFile from "../../middlewares/multipartParserMiddleware.js";
import { bodyValidator } from "../../middlewares/requestValidatorMiddleware.js";
import { categoryCreateDTO, categoryUpdateDTO } from "./categoryRequest.js";
import { categoryCtrl } from "./categoryController.js";

const categoryRouter = express.Router();

categoryRouter.get("/home-category", categoryCtrl.getForHome);

categoryRouter.get("/:slug/by-slug", categoryCtrl.detailBySlug);

categoryRouter
    .route("/")
    .post(checkLogin, checkPermission(["admin"]), uploadFile().single("image"), bodyValidator(categoryCreateDTO), categoryCtrl.storeCategory)
    .get(checkLogin, checkPermission(["admin", "seller"]), categoryCtrl.listAllData);

categoryRouter
    .route("/:id")
    .get(checkLogin, checkPermission(["admin"]), categoryCtrl.getById)
    .put(checkLogin, checkPermission(["admin"]), uploadFile().single("image"), bodyValidator(categoryUpdateDTO), categoryCtrl.updateCategory)
    .delete(checkLogin, checkPermission(["admin"]), categoryCtrl.deleteCategoryById);

export default categoryRouter;
