import httpResponseCode from "../../constants/httpResponseCode.js";
import httpResponseStatus from "../../constants/httpResponseStatus.js";
import fileUploadService from "../../services/cloudinaryService.js";
import { bannerModel } from "./bannerModel.js";

class bannerService {
    transformBannerCreateData = async (req) => {
        try {
            let data = req.body;
            let file = req.file;

            if (!file) {
                throw {
                    detail: {
                        image: "Image is required.",
                    },
                    status: httpResponseCode.BAD_REQUEST,
                    message: "Image is required",
                    statusCode: httpResponseStatus.validationFailed,
                };
            }

            data.image = await fileUploadService.uploadFile(file.path, "/banner");

            data.createdBy = req.loggedInUser._id;
            return data;
        } catch (exception) {
            throw exception;
        }
    };

    transformBannerUpdateData = async (req, oldValue) => {
        try {
            let data = req.body;
            let file = req.file;

            if (!file) {
                data.image = oldValue.image;
            } else {
                data.image = await fileUploadService.uploadFile(file.path, "/banner");
            }

            data.updatedBy = req.loggedInUser._id;
            return data;
        } catch (exception) {
            throw exception;
        }
    };

    createBanner = async (data) => {
        try {
            const bannerObj = new bannerModel(data);
            return await bannerObj.save();
        } catch (exception) {
            throw exception;
        }
    };

    totalCount = async (filter) => {
        try {
            const totalCount = await bannerModel.countDocuments(filter);
            return totalCount;
        } catch (exception) {
            throw exception;
        }
    };

    listAllData = async ({ limit = 10, skip = 0, filter = {} }) => {
        try {
            const data = await bannerModel
                .find(filter)
                .populate("createdBy", ["_id", "name", "email", "role"])
                .populate("updatedBy", ["_id", "name", "email", "role"])
                .sort({ createdAt: "desc" })
                .skip(skip)
                .limit(limit);
            return data;
        } catch (exception) {
            throw exception;
        }
    };

    getDataById = async (id) => {
        try {
            const bannerDetail = await bannerModel.findById(id).populate("createdBy", ["_id", "name", "email", "role"]).populate("updatedBy", ["_id", "name", "email", "role"]);
            if (!bannerDetail) {
                throw {
                    status: httpResponseCode.NOT_FOUND,
                    message: "Banner does not exist",
                    statusCode: httpResponseStatus.notFound,
                };
            }

            return bannerDetail;
        } catch (exception) {
            throw exception;
        }
    };

    updateSingleBannerById = async (id, data) => {
        try {
            const bannerUpdate = await bannerModel.findByIdAndUpdate(id, { $set: data }, { new: true });
            if (!bannerUpdate) {
                throw {
                    status: httpResponseCode.BAD_REQUEST,
                    message: "Banner not updated.",
                    statusCode: httpResponseStatus.banner.updateError,
                };
            }
            return bannerUpdate;
        } catch (exception) {
            throw exception;
        }
    };

    deleteById = async (id) => {
        try {
            const deleted = await bannerModel.findByIdAndDelete(id);
            if (!deleted) {
                throw {
                    status: httpResponseCode.BAD_REQUEST,
                    message: "Banner not deleted.",
                    statusCode: httpResponseStatus.banner.deleteError,
                };
            }
            return deleted;
        } catch (exception) {
            throw exception;
        }
    };
}

export const bannerSvc = new bannerService();
