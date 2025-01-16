import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const dbConnection = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL, {
            dbName: process.env.MONGODB_NAME,
            autoCreate: true,
            autoIndex: true,
        });

        console.log("Connected to DB");
    } catch (error) {
        console.error("Error connecting to DB:", error.message);
        process.exit(1);
    }
};

dbConnection();
