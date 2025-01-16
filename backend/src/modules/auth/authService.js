import fileUploadService from "../../services/cloudinaryService.js";
import bcrypt from "bcryptjs";
import { generateDateTime, generateRandomString } from "../../utilities/helper.js";
import { userModel } from "../user/userModel.js";
import { mailSvc } from "../../services/mailService.js";
import httpResponseStatus from "../../constants/httpResponseStatus.js";
import httpResponseCode from "../../constants/httpResponseCode.js";

class AuthService {
    generateActivationOTP = () => {
        return {
            activationToken: generateRandomString(4).toUpperCase(),
            expiryTime: generateDateTime(5),
        };
    };

    transformCreateUser = async (req) => {
        try {
            const data = req.body;
            const file = req.file;
            const uploadedFile = file ? await fileUploadService.uploadFile(file.path, "/users") : null;

            const formattedData = {
                name: data.fullName,
                email: data.email,
                role: data.role,
                gender: data.gender,
                address: data.address,
                telephone: data.telephone,
                status: "inactive",
                password: bcrypt.hashSync(data.password, 10),
                image: uploadedFile,
                activationToken: generateRandomString(4).toUpperCase(),
                expiryTime: generateDateTime(5),
            };
            return formattedData;
        } catch (exception) {
            throw exception;
        }
    };

    transformUpdateUser = async (req, oldValue) => {
        try {
            const data = req.body;
            const file = req.file;

            let uploadedFile;
            if (file) {
                uploadedFile = await fileUploadService.uploadFile(file.path, "/users");
            }

            const updatedData = {
                name: data.fullName || oldValue.name,
                email: data.email || oldValue.email,
                role: data.role || oldValue.role,
                gender: data.gender || oldValue.gender,
                address: data.address || oldValue.address,
                telephone: data.telephone || oldValue.telephone,
                password: data.password ? bcrypt.hashSync(data.password, 10) : oldValue.password,
                image: uploadedFile || oldValue.image,
            };

            return updatedData;
        } catch (exception) {
            throw exception;
        }
    };

    registerUser = async (data) => {
        try {
            const userObj = new userModel(data);
            return await userObj.save();
        } catch (exception) {
            throw exception;
        }
    };

    sendActivationEmail = async (user) => {
        try {
            const msg = `Dear ${user.name}, <br>
        Your account has been successfully created. Please use the following OTP to activate your account. <br>
        Your code is: <br>
        <strong style="color:#ff0000">${user.activationToken}</strong> <br>
        This code is valid only for 5 minutes. <br>
        Regards, <br>
        System Admin <br>
        <small>Please do not reply to this email via mail.</small>`;

            await mailSvc.sendEmail(user.email, "Activate your account", msg);
            return true;
        } catch (exception) {
            throw exception;
        }
    };

    getUserByFilter = async (filter) => {
        try {
            const user = await userModel.findOne(filter);

            if (!user) {
                throw { status: httpResponseCode.BAD_REQUEST, message: "User not found", statusCode: httpResponseStatus.notFound };
            }
            return user;
        } catch (exception) {
            throw exception;
        }
    };

    updateUserById = async (updatedData, userId) => {
        try {
            const updatedUser = await userModel.findByIdAndUpdate(userId, updatedData, { new: true });

            if (!updatedUser) {
                throw {
                    status: httpResponseStatus.notFound,
                    message: "User not found.",
                    statusCode: httpResponseCode.NOT_FOUND,
                };
            }
            return updatedUser;
        } catch (exception) {
            throw exception;
        }
    };

    reSendActivationEmail = async (user) => {
        try {
            const msg = `Dear ${user.name}, <br>
        Your new OTP code is: <br>
        <strong style="color:#ff0000">${user.otp}</strong> <br>
        This code is valid only for 5 minutes. <br>
        Regards, <br>
        System Admin <br>
        <small>Please do not reply to this email via mail.</small>`;

            await mailSvc.sendEmail(user.email, "Re-activation OTP code.", msg);
            return true;
        } catch (exception) {
            throw exception;
        }
    };

    getListOfUsers = async (filter) => {
        try {
            const users = await userModel.find(filter).sort({ name: "asc" });
            return users;
        } catch (exception) {
            throw exception;
        }
    };
}

export const authSvc = new AuthService();
