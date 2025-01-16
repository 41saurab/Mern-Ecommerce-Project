import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
    {
        buyerId: {
            type: mongoose.Types.ObjectId,
            ref: "User",
            required: true,
        },
        subtotal: {
            type: Number,
            required: true,
        },
        discount: {
            type: Number,
            required: true,
        },
        tax: {
            type: Number,
        },
        serviceCharge: {
            type: Number,
        },
        total: {
            type: Number,
            required: true,
        },
        orderDate: Date,
        status: {
            type: String,
            enum: ["new", "completed", "cancelled"],
            default: "new",
        },
        createdBy: {
            type: mongoose.Types.ObjectId,
            ref: "User",
            default: null,
        },
        updatedBy: {
            type: mongoose.Types.ObjectId,
            ref: "User",
            default: null,
        },
    },
    {
        timestamps: true,
        autoIndex: true,
        autoCreate: true,
    }
);

export const orderModel = mongoose.model("Order", orderSchema);
