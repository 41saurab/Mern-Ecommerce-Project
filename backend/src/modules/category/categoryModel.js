import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            min: 3,
            max: 100,
            unqiue: true,
        },
        slug: {
            type: String,
            unqiue: true,
            required: true,
        },
        parentId: {
            type: mongoose.Types.ObjectId,
            ref: "Category",
            default: null,
        },
        status: {
            type: String,
            enum: ["active", "inactive"],
            default: "inactive",
        },
        description: {
            type: String,
            min: 3,
            max: 250,
        },
        image: {
            type: String,
            required: true,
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
        autoCreate: true,
        autoIndex: true,
    }
);

export const categoryModel = mongoose.model("Category", categorySchema);
