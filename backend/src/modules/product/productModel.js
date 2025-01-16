import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            min: 3,
            max: 100,
        },
        slug: {
            type: String,
            unqiue: true,
            required: true,
        },
        category: {
            type: mongoose.Types.ObjectId,
            ref: "Category",
            required: true,
        },
        brand: {
            type: mongoose.Types.ObjectId,
            ref: "Brand",
            default: null,
        },
        price: {
            type: Number,
            required: true,
            min: 100,
        },
        discount: {
            type: Number,
            min: 0,
            max: 100,
            default: 0,
        },
        actualAmt: {
            type: Number,
            required: true,
        },
        status: {
            type: String,
            enum: ["active", "inactive"],
            default: "inactive",
        },
        seller: {
            type: mongoose.Types.ObjectId,
            ref: "User",
            default: null,
        },
        description: {
            type: String,
            min: 3,
            max: 250,
        },
        images: [
            {
                type: String,
            },
        ],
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
        autoCreate: true,
        autoIndex: true,
    }
);

export const productModel = mongoose.model("Product", productSchema);
