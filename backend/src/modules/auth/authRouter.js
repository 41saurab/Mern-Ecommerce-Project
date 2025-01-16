import express from "express";
import { checkLogin, refreshToken } from "../../middlewares/authMiddleware.js";
import { authCtrl } from "./authController.js";
import { bodyValidator } from "../../middlewares/requestValidatorMiddleware.js";
import { activationDTO, loginDTO, resendDTO, userRegistrationDTO, userUpdateDTO } from "./authRequest.js";
import uploadFile from "../../middlewares/multipartParserMiddleware.js";
import { checkPermission } from "../../middlewares/rbacMiddleware.js";

const authRouter = express.Router();

authRouter.post("/register", uploadFile("image").single("image"), bodyValidator(userRegistrationDTO), authCtrl.register);

authRouter.post("/activate", bodyValidator(activationDTO), authCtrl.activateUser);

authRouter.post("/resent-otp", bodyValidator(resendDTO), authCtrl.resendOTP);

authRouter.post("/login", bodyValidator(loginDTO), authCtrl.login);

authRouter.get("/me", checkLogin, authCtrl.getLoggedInUser);

authRouter.get("/refresh", refreshToken, authCtrl.refreshToken);

authRouter.get("/all-admin", checkLogin, checkPermission(["admin"]), authCtrl.getUser);

authRouter.get("/user-by-type", checkLogin, authCtrl.getUserList);

authRouter.get("/:id", checkLogin, authCtrl.getUserById);

authRouter.put("/update/:id", checkLogin, uploadFile().single("image"), bodyValidator(userUpdateDTO), authCtrl.updateUserById);

export default authRouter;
