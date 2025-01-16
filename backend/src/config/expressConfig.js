import express from "express";
import router from "./routerConfig.js";
import cors from "cors";
import httpResponseCode from "../constants/httpResponseCode.js";
import httpResponseStatus from "../constants/httpResponseStatus.js";
import "./dbConfig.js";

const application = express();

application.use(cors());

application.use(express.json());
application.use(express.urlencoded({ extended: true }));

application.use("/api/v1", router);

application.use((req, res, next) => {
    next({
        status: httpResponseCode.NOT_FOUND,
        message: "Page not found",
        statusCode: httpResponseStatus.notFound,
    });
});

application.use((error, req, res, next) => {
    console.log("GarbageError:", error);

    let statusCode = error.status || httpResponseCode.INTERNAL_SERVER_ERROR;
    let message = error.message || "Internal Server Error";
    let status = error.statusCode || httpResponseStatus.internalServerError;
    let data = error.detail || null;

    if (+error.code === 11000) {
        statusCode = 400;
        let msg = {};
        Object.keys(error.keyPattern).map((field) => {
            msg[field] = `${field} should be unique`;
        });
        message = msg;
        status = httpResponseStatus.validationFailed;
    }

    res.status(statusCode).json({
        data: data,
        message: message,
        status: status,
        options: null,
    });
});

export default application;
