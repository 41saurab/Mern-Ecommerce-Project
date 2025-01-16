import express from "express";
import { checkLogin } from "../../middlewares/authMiddleware.js";
import { chatCtrl } from "./chatController.js";
import { bodyValidator } from "../../middlewares/requestValidatorMiddleware.js";
import ChatCreateDTO from "./chatRequest.js";

const chatRouter = express.Router();

chatRouter.get("/chat-with/:userId", checkLogin, chatCtrl.listChatDetails);
chatRouter.post("/create", checkLogin, bodyValidator(ChatCreateDTO), chatCtrl.storeChat);

export default chatRouter;
