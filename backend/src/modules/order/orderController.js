import httpResponseCode from "../../constants/httpResponseCode.js";
import httpResponseStatus from "../../constants/httpResponseStatus.js";
import { productSvc } from "../product/productService.js";
import { orderSvc } from "./orderService.js";

class orderController {
    addToCart = async (req, res, next) => {
        try {
            const { productId, quantity } = req.body;

            const productDetail = await productSvc.getSingleProductByFilter({
                _id: productId,
                status: "active",
            });

            const buyer = req.loggedInUser;

            const existingCart = await orderSvc.findSingleCartItemByFilter({
                buyerId: buyer._id,
                productId: productId,
                orderId: null,
            });

            let cart = null;

            if (existingCart) {
                let qty = quantity + existingCart.quantity;
                const updateBody = {
                    amount: productDetail.actualAmt * qty,
                    quantity: qty,
                };
                cart = await orderSvc.updateCartById(existingCart._id, updateBody);
                res.json({
                    data: cart,
                    message: "Product quantity updated in cart successfully",
                    status: httpResponseStatus.cart.updateSuccess,
                    options: null,
                });
            } else {
                const cartItem = {
                    orderId: null,
                    productId: productId,
                    buyerId: buyer._id,
                    quantity: quantity,
                    price: productDetail.actualAmt,
                    amount: productDetail.actualAmt * quantity,
                    status: "new",
                    seller: productDetail?.seller?._id,
                };

                cart = await orderSvc.createCartItem(cartItem);
                res.json({
                    data: cart,
                    message: "Product added to cart successfully",
                    status: httpResponseStatus.cart.addSuccess,
                    options: null,
                });
            }
        } catch (exception) {
            next(exception);
        }
    };

    viewAllCartItems = async (req, res, next) => {
        try {
            const loggedInUser = req.loggedInUser;
            let filter = {
                orderId: null,
            };
            if (loggedInUser === "customer") {
                filter = {
                    ...filter,
                    buyerId: loggedInUser._id,
                };
            }

            const allCartItems = await orderSvc.findCartByFilter(filter);
            res.json({
                details: allCartItems,
                message: "All cart items",
                status: httpResponseStatus.cart.listSuccess,
                options: null,
            });
        } catch (exception) {
            next(exception);
        }
    };

    removeFromCart = async (req, res, next) => {
        try {
            const { cartId, quantity } = req.body;

            const cartItem = await orderSvc.findSingleCartItemByFilter({
                _id: cartId,
            });
            if (!cartItem) {
                throw {
                    status: 404,
                    message: "Cart item not found",
                    code: httpResponseStatus.cart.notFound,
                };
            }
            if (quantity <= 0 || cartItem.quantity === quantity) {
                let removed = await orderSvc.removeCartByFilter({ _id: cartId });
                res.json({
                    detail: removed,
                    message: "Cart item removed successfully",
                    status: httpResponseStatus.cart.removeSuccess,
                    options: null,
                });
            } else {
                if (cartItem.quantity < quantity) {
                    throw {
                        status: 400,
                        message: "Quantity should be greater than or equals to available quantity",
                        code: httpResponseStatus.cart.invalidQuantity,
                    };
                }
                let updateBody = {
                    quantity: cartItem.quantity - quantity,
                    amount: cartItem.productId.actualAmt * (cartItem.quantity - quantity),
                };
                const update = await orderSvc.updateCartById(cartItem._id, updateBody);
                res.json({
                    detail: update,
                    message: "Cart item removed successfully",
                    status: httpResponseStatus.cart.removeSuccess,
                    options: null,
                });
            }
        } catch (exception) {
            next(exception);
        }
    };

    checkout = async (req, res, next) => {
        try {
            const { cartId, discount } = req.body;
            const cartDetails = await orderSvc.findCartByFilter({
                _id: { $in: cartId },
                orderId: null,
            });

            if (!cartDetails || cartId.length !== cartDetails.length) {
                throw {
                    status: httpResponseCode.BAD_REQUEST,
                    message: "Order already placed",
                    code: httpResponseStatus.cart.notFound,
                };
            }

            const loggedInUser = req.loggedInUser;

            let subtotal = 0;

            cartDetails.map((cart) => {
                subtotal += cart.productId.actualAmt * cart.quantity;
            });

            let tax = (subtotal - discount * 100) * 1.13;

            const orderData = {
                buyerId: loggedInUser._id,
                subtotal: subtotal,
                discount: discount * 100,
                tax: tax,
                serviceCharge: 100,
                total: subtotal - discount * 100 + 100 + tax,
                orderDate: new Date(),
                status: "new",
                createdBy: loggedInUser._id,
            };

            const orderObj = await orderSvc.createOrder(orderData);

            const updateCartItems = [];
            for (let cart of cartDetails) {
                cart.orderId = orderObj._id;
                cart.price = cart.productId.actualAmt;
                cart.amount = cart.productId.actualAmt * cart.quantity;
                cart.status = "ordered";
                cart.updatedBy = loggedInUser._id;

                updateCartItems.push(cart.save());
            }

            await Promise.all(updateCartItems);

            res.json({
                detail: orderObj,
                message: "Order placed successfully",
                status: httpResponseStatus.cart.placeSuccess,
                options: null,
            });
        } catch (exception) {
            next(exception);
        }
    };

    getMyOrders = async (req, res, next) => {
        try {
            const loggedInUser = req.loggedInUser;

            if (loggedInUser.role === "admin") {
                const allOrders = await orderSvc.getAllOrders();
                res.json({
                    detail: allOrders,
                    message: "All orders",
                    status: "YOUR_ORDERS",
                    options: null,
                });
            } else if (loggedInUser.role === "customer") {
                const allOrders = await orderSvc.getAllOrders({
                    buyerId: loggedInUser._id,
                });
                res.json({
                    detail: allOrders,
                    message: "All orders",
                    status: "YOUR_ORDERS",
                    options: null,
                });
            } else if (loggedInUser.role === "seller") {
                const allOrders = await orderSvc.findCartByFilter({
                    orderId: { $ne: null },
                    seller: loggedInUser._id,
                });
                res.json({
                    detail: allOrders,
                    message: "All orders",
                    status: "YOUR_ORDERS",
                    options: null,
                });
            }
        } catch (exception) {
            next(exception);
        }
    };

    createTransaction = async (req, res, next) => {
        try {
            const orderId = req.params.id;
            const data = req.body;
            data.createdBy = req.loggedInUser._id;

            const transaction = await orderSvc.createTransactionSvc(orderId, data);

            res.json({
                detail: transaction,
                message: "Your order has been paid",
                status: "ORDER_PAID",
                options: null,
            });
        } catch (exception) {
            next(exception);
        }
    };
}

export const orderCtrl = new orderController();
