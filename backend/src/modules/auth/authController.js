import dotenv from "dotenv";
import httpResponseCode from "../../constants/httpResponseCode.js";
import httpResponseStatus from "../../constants/httpResponseStatus.js";
import { authSvc } from "./authService.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

dotenv.config();

class AuthController {
    register = async (req, res, next) => {
        try {
            const formattedData = await authSvc.transformCreateUser(req);

            const user = await authSvc.registerUser(formattedData);

            await authSvc.sendActivationEmail(user);
            res.json({
                data: user,
                message: "Register request",
                status: httpResponseStatus.success,
                options: null,
            });
        } catch (exception) {
            next(exception);
        }
    };

    activateUser = async (req, res, next) => {
        try {
            const { email, otp } = req.body;
            const user = await authSvc.getUserByFilter({
                email: email,
            });

            if (user.status !== "inactive") {
                throw {
                    status: httpResponseCode.BAD_REQUEST,
                    message: "User already activated!",
                    statusCode: httpResponseStatus.validationFailed,
                };
            }

            if (user.activationToken !== otp) {
                throw {
                    status: httpResponseCode.BAD_REQUEST,
                    message: "Incorrect OTP",
                    statusCode: httpResponseStatus.validationFailed,
                };
            }

            let today = new Date();
            today = today.getTime();
            let otpExpiryTime = user.expiryTime;
            otpExpiryTime = otpExpiryTime.getTime();

            if (today - otpExpiryTime > 0) {
                throw {
                    status: httpResponseCode.BAD_REQUEST,
                    message: "OTP expired",
                    statusCode: httpResponseStatus.validationFailed,
                };
            }

            const update = await authSvc.updateUserById(
                {
                    status: "active",
                    expiryTime: null,
                    activationToken: null,
                },
                user._id
            );
            res.json({
                data: null,
                message: "Account activated. Please login to continue.",
                status: httpResponseStatus.success,
                options: null,
            });
        } catch (exception) {
            next(exception);
        }
    };

    resendOTP = async (req, res, next) => {
        try {
            const { email } = req.body;
            const user = await authSvc.getUserByFilter({
                email: email,
            });

            if (user.status !== "inactive") {
                throw {
                    status: httpResponseCode.BAD_REQUEST,
                    message: "User already activated!",
                    statusCode: httpResponseStatus.validationFailed,
                };
            }

            const newOTP = authSvc.generateActivationOTP();
            await authSvc.updateUserById(newOTP, user._id);

            await authSvc.reSendActivationEmail({ email: user.email, otp: newOTP.activationToken, name: user.name });
            res.json({
                data: null,
                message: "New OPT code delivered to your email.",
                status: httpResponseStatus.success,
                options: null,
            });
        } catch (exception) {
            next(exception);
        }
    };

    login = async (req, res, next) => {
        try {
            const { email, password } = req.body;

            const user = await authSvc.getUserByFilter({ email: email });

            if (user.status !== "active") {
                throw { status: httpResponseCode.BAD_REQUEST, message: "User not activated", statusCode: httpResponseStatus.user.notActivate };
            } else {
                if (bcrypt.compareSync(password, user.password)) {
                    const payload = {
                        sub: user._id,
                    };

                    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "10h" });

                    const refreshToken = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "15d" });

                    res.json({
                        data: {
                            token: token,
                            refreshToken: refreshToken,
                            detail: {
                                _id: user._id,
                                name: user.name,
                                email: user.email,
                                role: user.role,
                                image: user.image,
                            },
                        },
                        message: "Loign success.",
                        status: httpResponseStatus.success,
                        options: null,
                    });
                } else {
                    throw { status: httpResponseCode.BAD_REQUEST, message: "Credential not match", statusCode: httpResponseStatus.user.credentialNotMatch };
                }
            }
        } catch (exception) {
            next(exception);
        }
    };

    getLoggedInUser = (req, res, next) => {
        try {
            res.json({
                data: req.loggedInUser,
                message: "User's profile",
                status: httpResponseStatus.success,
                options: null,
            });
        } catch (exception) {
            next(exception);
        }
    };

    getUser = (req, res, next) => {
        res.json({
            data: req.loggedInUser,
            message: "User's profile",
            status: httpResponseStatus.success,
            options: null,
        });
    };

    refreshToken = (req, res, next) => {
        try {
            const loggedInUser = req.loggedInUser;

            const payload = {
                sub: loggedInUser._id,
            };

            const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "10h" });

            const refreshToken = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "15d" });

            res.json({
                data: {
                    token: token,
                    refreshToken: refreshToken,
                },
                message: "Refresh token",
                status: httpResponseStatus.success,
                options: null,
            });
        } catch (exception) {
            next(exception);
        }
    };

    getUserList = async (req, res, next) => {
        try {
            const role = req?.query?.role || null;
            let filter = {
                _id: { $ne: req.loggedInUser._id },
            };
            if (role) {
                filter = {
                    ...filter,
                    role: role,
                };
            }
            const listUser = await authSvc.getListOfUsers(filter);
            res.json({
                data: listUser,
                message: "User's list",
                status: httpResponseStatus.success,
                options: null,
            });
        } catch (exception) {
            next(exception);
        }
    };

    getUserById = async (req, res, next) => {
        try {
            const { id } = req.params;
            const user = await authSvc.getUserByFilter(id);
            res.json({
                data: user,
                message: "User's profile",
                status: httpResponseStatus.success,
                options: null,
            });
        } catch (exception) {
            next(exception);
        }
    };

    updateUserById = async (req, res, next) => {
        try {
            if (req.loggedInUser._id.toString() !== req.params.id) {
                throw {
                    status: httpResponseStatus.unauthorized,
                    message: "You are not authorized to update this user.",
                    statusCode: httpResponseCode.UNAUTHORIZED,
                };
            }
            const existingUser = await authSvc.getUserByFilter({ _id: req.params.id });

            if (!existingUser) {
                throw {
                    status: httpResponseStatus.notFound,
                    message: "User not found.",
                    statusCode: httpResponseCode.NOT_FOUND,
                };
            }

            const updatedData = await authSvc.transformUpdateUser(req, existingUser);

            const updatedUser = await authSvc.updateUserById(updatedData, req.params.id);

            res.json({
                data: updatedUser,
                message: "User updated successfully.",
                status: httpResponseStatus.success,
            });
        } catch (exception) {
            next(exception);
        }
    };
}

export const authCtrl = new AuthController();
