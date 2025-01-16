import mongoose from "mongoose";

const addressSchema = new mongoose.Schema({
    streetName: String,
    houseNo: String,
    wardNo: String,
    municipality: String,
    district: String,
    state: String,
});

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            min: 2,
            max: 50,
            required: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
        },
        password: {
            type: String,
            required: true,
        },
        role: {
            type: String,
            enum: ["admin", "customer", "seller"],
            required: true,
        },
        gender: {
            type: String,
            enum: ["male", "female", "other"],
            required: true,
        },

        address: String,
        telephone: {
            type: String,
        },
        image: {
            type: String,
        },
        status: {
            type: String,
            enum: ["active", "inactive"],
            default: "inactive",
        },
        geolocation: {
            lat: String,
            long: String,
        },
        activationToken: String,
        forgotToken: String,
        expiryTime: Date,
        createdBy: {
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

export const userModel = mongoose.model("User", userSchema);
