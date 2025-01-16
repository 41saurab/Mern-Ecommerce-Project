import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
    {
        orderID: {
            type: mongoose.Types.ObjectId,
            ref: "Order",
        },
        amount: {
            type: Number,
            required: true,
        },
        transactionDate: Date,
        transactionCode: String,
        paymentMethods: {
            type: String,
            enum: ["cash", "esewa", "khalti", "bank", "connectips", "other"],
        },
        response: {
            type: String,
        },
        status: {
            type: String,
            enum: ["paid", "refund"],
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

export const transactionModel = mongoose.model("Transaction", transactionSchema);
