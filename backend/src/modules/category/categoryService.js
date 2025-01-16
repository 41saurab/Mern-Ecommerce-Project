import httpResponseCode from "../../constants/httpResponseCode.js";
import httpResponseStatus from "../../constants/httpResponseStatus.js";
import fileUploadService from "../../services/cloudinaryService.js";
import { categoryModel } from "./categoryModel.js";
import slugify from "slugify";

class categoryService {
    transformCategoryCreateData = async (req) => {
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

            if (!data.parentId || data.parentId === "") {
                data.parentId = null;
            }

            data.image = await fileUploadService.uploadFile(file.path, "/category");
            data.slug = slugify(data.title, { lower: true });

            data.createdBy = req.loggedInUser._id;
            return data;
        } catch (exception) {
            throw exception;
        }
    };

    transformCategoryUpdateData = async (req, oldValue) => {
        try {
            let data = req.body;
            let file = req.file;

            if (!file) {
                data.image = oldValue.image;
            } else {
                data.image = await fileUploadService.uploadFile(file.path, "/category");
            }

            if (!data.parentId || data.parentId === "") {
                data.parentId = null;
            }

            data.updatedBy = req.loggedInUser._id;
            return data;
        } catch (exception) {
            throw exception;
        }
    };

    createCategory = async (data) => {
        try {
            const categoryObj = new categoryModel(data);
            return await categoryObj.save();
        } catch (exception) {
            throw exception;
        }
    };

    totalCount = async (filter) => {
        try {
            const totalCount = await categoryModel.countDocuments(filter);
            return totalCount;
        } catch (exception) {
            throw exception;
        }
    };

    listAllData = async ({ limit = 10, skip = 0, filter = {} }) => {
        try {
            const data = await categoryModel
                .find(filter)
                .populate("parentId", ["_id", "title", "slug"])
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
            const categoryDetail = await categoryModel.findById(id).populate("createdBy", ["_id", "name", "email", "role"]).populate("updatedBy", ["_id", "name", "email", "role"]);
            if (!categoryDetail) {
                throw {
                    status: httpResponseCode.NOT_FOUND,
                    message: "Category does not exist",
                    statusCode: httpResponseStatus.notFound,
                };
            }

            return categoryDetail;
        } catch (exception) {
            throw exception;
        }
    };

    updateSingleCategoryById = async (id, data) => {
        try {
            const categoryUpdate = await categoryModel.findByIdAndUpdate(id, { $set: data }, { new: true });
            if (!categoryUpdate) {
                throw {
                    status: httpResponseCode.BAD_REQUEST,
                    message: "Category not updated.",
                    statusCode: httpResponseStatus.category.updateError,
                };
            }
            return categoryUpdate;
        } catch (exception) {
            throw exception;
        }
    };

    deleteById = async (id) => {
        try {
            const deleted = await categoryModel.findByIdAndDelete(id);
            if (!deleted) {
                throw {
                    status: httpResponseCode.BAD_REQUEST,
                    message: "Category not deleted.",
                    statusCode: httpResponseStatus.category.deleteError,
                };
            }
            return deleted;
        } catch (exception) {
            throw exception;
        }
    };

    getSingleDataByFilter = async (filter) => {
        try {
            const categoryDetail = await categoryModel
                .findOne(filter)
                .populate("createdBy", ["_id", "name", "email", "role"])
                .populate("updatedBy", ["_id", "name", "email", "role"]);
            if (!categoryDetail) {
                throw {
                    status: httpResponseCode.NOT_FOUND,
                    message: "Category does not exist",
                    statusCode: httpResponseStatus.notFound,
                };
            }

            return categoryDetail;
        } catch (exception) {
            throw exception;
        }
    };
}

export const categorySvc = new categoryService();
