import httpResponseCode from "../../constants/httpResponseCode.js";
import httpResponseStatus from "../../constants/httpResponseStatus.js";
import fileUploadService from "../../services/cloudinaryService.js";
import { brandModel } from "./brandModel.js";
import slugify from "slugify";

class brandService {
    transformBrandCreateData = async (req) => {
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
            data.image = await fileUploadService.uploadFile(file.path, "/brand");
            data.slug = slugify(data.title, { lower: true });

            data.createdBy = req.loggedInUser._id;
            return data;
        } catch (exception) {
            throw exception;
        }
    };

    transformBrandUpdateData = async (req, oldValue) => {
        try {
            let data = req.body;
            let file = req.file;

            if (!file) {
                data.image = oldValue.image;
            } else {
                data.image = await fileUploadService.uploadFile(file.path, "/brand");
            }

            data.updatedBy = req.loggedInUser._id;
            return data;
        } catch (exception) {
            throw exception;
        }
    };

    createBrand = async (data) => {
        try {
            const brandObj = new brandModel(data);
            return await brandObj.save();
        } catch (exception) {
            throw exception;
        }
    };

    totalCount = async (filter) => {
        try {
            const totalCount = await brandModel.countDocuments(filter);
            return totalCount;
        } catch (exception) {
            throw exception;
        }
    };

    listAllData = async ({ limit = 10, skip = 0, filter = {} }) => {
        try {
            const data = await brandModel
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
            const brandDetail = await brandModel.findById(id).populate("createdBy", ["_id", "name", "email", "role"]).populate("updatedBy", ["_id", "name", "email", "role"]);
            if (!brandDetail) {
                throw {
                    status: httpResponseCode.NOT_FOUND,
                    message: "Brand does not exist",
                    statusCode: httpResponseStatus.notFound,
                };
            }

            return brandDetail;
        } catch (exception) {
            throw exception;
        }
    };

    updateSingleBrandById = async (id, data) => {
        try {
            const brandUpdate = await brandModel.findByIdAndUpdate(id, { $set: data }, { new: true });
            if (!brandUpdate) {
                throw {
                    status: httpResponseCode.BAD_REQUEST,
                    message: "Brand not updated.",
                    statusCode: httpResponseStatus.brand.updateError,
                };
            }
            return brandUpdate;
        } catch (exception) {
            throw exception;
        }
    };

    deleteById = async (id) => {
        try {
            const deleted = await brandModel.findByIdAndDelete(id);
            if (!deleted) {
                throw {
                    status: httpResponseCode.BAD_REQUEST,
                    message: "Brand not deleted.",
                    statusCode: httpResponseStatus.brand.deleteError,
                };
            }
            return deleted;
        } catch (exception) {
            throw exception;
        }
    };

    getSingleBrandByFilter = async (filter) => {
        try {
            const brandDetail = await brandModel.findOne(filter);
            if (!brandDetail) {
                throw {
                    status: httpResponseCode.NOT_FOUND,
                    message: "Brand does not exist",
                    statusCode: httpResponseStatus.notFound,
                };
            }
            return brandDetail;
        } catch (exception) {
            throw exception;
        }
    };
}

export const brandSvc = new brandService();
