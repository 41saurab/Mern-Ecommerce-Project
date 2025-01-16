import httpResponseStatus from "../../constants/httpResponseStatus.js";
import { cartModel } from "./orderDetailModel.js";
import { orderModel } from "./orderModel.js";
import { transactionModel } from "./transactionModel.js";

class orderService {
    findCartByFilter = async (filter) => {
        try {
            const data = await cartModel
                .find(filter)
                .populate("productId", ["_id", "title", "slug", "images", "price", "actualAmt", "discount"])
                .populate("buyerId", ["_id", "name", "email", "phone", "role", "address"])
                .populate("seller", ["_id", "name", "email", "phone", "role", "address"]);

            return data;
        } catch (exception) {
            throw exception;
        }
    };

    findSingleCartItemByFilter = async (filter) => {
        try {
            const data = await cartModel
                .findOne(filter)
                .populate("productId", ["_id", "title", "slug", "images", "price", "actualAmt", "discount"])
                .populate("buyerId", ["_id", "name", "email", "phone", "role", "address"])
                .populate("seller", ["_id", "name", "email", "phone", "role", "address"]);
            return data;
        } catch (exception) {
            throw exception;
        }
    };

    createCartItem = async (cartItem) => {
        try {
            const cart = new cartModel(cartItem);
            return await cart.save();
        } catch (exception) {
            throw exception;
        }
    };

    updateCartById = async (id, data) => {
        try {
            const update = await cartModel.findByIdAndUpdate(id, { $set: data }, { new: true });
            return update;
        } catch (exception) {
            throw exception;
        }
    };

    removeCartByFilter = async (filter) => {
        try {
            const del = await cartModel.findOneAndDelete(filter);
            if (!del) {
                throw {
                    status: 400,
                    message: "Cart item not found",
                    code: httpResponseStatus.cart.notFound,
                };
            }
            return del;
        } catch (exception) {
            throw exception;
        }
    };

    createOrder = async (orderData) => {
        try {
            const order = new orderModel(orderData);
            return await order.save();
        } catch (exception) {
            throw exception;
        }
    };

    getAllOrders = async (filter) => {
        try {
            const data = await orderModel.aggregate([
                {
                    $match: {
                        filter,
                    },
                },
                {
                    $lookup: {
                        from: "carts",
                        localField: "_id",
                        foreignField: "orderId",
                        as: "detail",
                    },
                },
                {
                    $lookup: {
                        from: "users",
                        localField: "buyerId",
                        foreignField: "_id",
                        as: "buyer",
                    },
                },
                {
                    $unwind: {
                        path: "$buyer",
                        preserveNullAndEmptyArrays: true,
                    },
                },
            ]);

            return data;
        } catch (exception) {
            throw exception;
        }
    };

    createTransactionSvc = async (orderId, transactionData) => {
        try {
            if (transactionData.paymentMethods === "cash" || transactionData.paymentMethods === "other") {
                transactionData.transactionCode = Date.now();
            }
            transactionData.transactionDate = new Date();
            transactionData.status = "paid";

            const transaction = new transactionModel(transactionData);

            return await transaction.save();
        } catch (exception) {
            throw exception;
        }
    };
}

export const orderSvc = new orderService();
