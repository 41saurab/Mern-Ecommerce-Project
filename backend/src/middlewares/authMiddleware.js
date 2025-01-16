import httpResponseCode from "../constants/httpResponseCode.js";
import httpResponseStatus from "../constants/httpResponseStatus.js";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import { authSvc } from "../modules/auth/authService.js";

dotenv.config();

export const checkLogin = async (req, res, next) => {
    try {
        let token = req.headers["authorization"] || null;
        if (!token) {
            throw {
                status: httpResponseCode.UNAUTHENTICATED,
                message: "Login first",
                statusCode: httpResponseStatus.unauthenticated,
            };
        }
        token = token.split(" ").pop();

        const data = jwt.verify(token, process.env.JWT_SECRET);

        const user = await authSvc.getUserByFilter({
            _id: data.sub,
        });

        req.loggedInUser = {
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            image: user.image,
            address: user.address,
            telephone: user.telephone,
            gender: user.gender,
        };
        next();
    } catch (exception) {
        if (exception instanceof jwt.TokenExpiredError) {
            next({
                status: httpResponseCode.UNAUTHENTICATED,
                message: exception.message,
                statusCode: httpResponseStatus.tokenExpired,
            });
        } else if (exception instanceof jwt.JsonWebTokenError) {
            next({
                status: httpResponseCode.UNAUTHENTICATED,
                message: exception.message,
                statusCode: httpResponseStatus.unauthenticated,
            });
        } else {
            next(exception);
        }
    }
};

export const refreshToken = async (req, res, next) => {
    try {
        const refreshToken = req.headers["refresh"] || null;
        if (!refreshToken) {
            next({
                status: httpResponseCode.UNAUTHENTICATED,
                message: "Token not found",
                statusCode: httpResponseStatus.unauthenticated,
            });
        }
        const data = jwt.verify(refreshToken, process.env.JWT_SECRET);
        const user = await authSvc.getUserByFilter({
            _id: data.sub,
        });
        req.loggedInUser = {
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            image: user.image,
            address: user.address,
            telephone: user.telephone,
            gender: user.gender,
        };

        next();
    } catch (exception) {
        next(exception);
    }
};
