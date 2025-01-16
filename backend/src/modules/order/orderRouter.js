import express from "express";
import { checkLogin } from "../../middlewares/authMiddleware.js";
import { checkPermission } from "../../middlewares/rbacMiddleware.js";
import { bodyValidator } from "../../middlewares/requestValidatorMiddleware.js";
import { AddToCartDTO, CheckoutDTO, RemoveFromCartDTO, TransasctionDTO } from "./orderRequest.js";
import { orderCtrl } from "./orderController.js";

const orderRouter = express.Router();

orderRouter.post("/add-to-cart", checkLogin, checkPermission(["customer", "admin"]), bodyValidator(AddToCartDTO), orderCtrl.addToCart);
orderRouter.get("/my-cart", checkLogin, checkPermission(["admin", "customer"]), orderCtrl.viewAllCartItems);
orderRouter.put("/remove-from-cart", checkLogin, checkPermission(["customer", "admin"]), bodyValidator(RemoveFromCartDTO), orderCtrl.removeFromCart);

orderRouter.post("/checkout", checkLogin, checkPermission(["customer", "admin"]), bodyValidator(CheckoutDTO), orderCtrl.checkout);
orderRouter.get("/order-list", checkLogin, orderCtrl.getMyOrders);
orderRouter.post("/:id/transaction", checkLogin, checkPermission(["customer", "admin"]), bodyValidator(TransasctionDTO), orderCtrl.createTransaction);

export default orderRouter;
