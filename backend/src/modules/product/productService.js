import httpResponseCode from "../../constants/httpResponseCode.js";
import httpResponseStatus from "../../constants/httpResponseStatus.js";
import fileUploadService from "../../services/cloudinaryService.js";
import { productModel } from "./productModel.js";
import slugify from "slugify";

class productService {
    transformProductCreateData = async (req) => {
        try {
            let data = req.body;
            let files = req.files;

            let images = [];
            if (files && files.length > 0) {
                for (let image of files) {
                    let uploadImage = await fileUploadService.uploadFile(image.path, "/product");
                    images.push(uploadImage);
                }
            }
            data.images = images;

            if (!data.category || data.category === "") {
                data.category = null;
            }

            if (!data.brand || data.brand === "") {
                data.brand = null;
            }

            if (req.loggedInUser.role === "seller") {
                data.seller = req.loggedInUser._id;
            } else if ((req.loggedInUser.role === "admin" && !data.seller) || data.seller === "") {
                data.seller = null;
            }

            data.price = data.price * 100;

            data.actualAmt = data.price - (data.price * data.discount) / 100;

            data.slug = slugify(data.title, { lower: true });

            data.createdBy = req.loggedInUser._id;
            return data;
        } catch (exception) {
            throw exception;
        }
    };

    transformProductUpdateData = async (req, oldValue) => {
        try {
            let data = req.body;
            let files = req.files;

            let images = [];
            if (files && files.length > 0) {
                for (let image of files) {
                    let uploadImage = await fileUploadService.uploadFile(image.path, "/product");
                    images.push(uploadImage);
                }
            } else {
                images = oldValue.images;
            }

            data.images = images;

            if (!data.category || data.category === "") {
                data.category = null;
            }

            if (!data.brand || data.brand === "") {
                data.brand = null;
            }

            if (req.loggedInUser.role === "seller") {
                data.seller = req.loggedInUser._id;
            } else if ((req.loggedInUser.role === "admin" && !data.seller) || data.seller === "") {
                data.seller = null;
            }

            data.price = data.price * 100;

            data.actualAmt = data.price - (data.price * data.discount) / 100;

            data.updatedBy = req.loggedInUser._id;
            return data;
        } catch (exception) {
            throw exception;
        }
    };

    createProduct = async (data) => {
        try {
            const productObj = new productModel(data);
            return await productObj.save();
        } catch (exception) {
            throw exception;
        }
    };

    totalCount = async (filter) => {
        try {
            const totalCount = await productModel.countDocuments(filter);
            return totalCount;
        } catch (exception) {
            throw exception;
        }
    };

    listAllData = async ({ limit = 10, skip = 0, filter = {} }) => {
        try {
            const data = await productModel
                .find(filter)
                .populate("category", ["_id", "title", "slug"])
                .populate("brand", ["_id", "title", "slug"])
                .populate("seller", ["_id", "name", "email", "role"])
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
            const productDetail = await productModel
                .findById(id)
                .populate("category", ["_id", "title", "slug"])
                .populate("brand", ["_id", "title", "slug"])
                .populate("seller", ["_id", "name", "email", "role"])
                .populate("createdBy", ["_id", "name", "email", "role"])
                .populate("updatedBy", ["_id", "name", "email", "role"]);
            if (!productDetail) {
                throw {
                    status: httpResponseCode.NOT_FOUND,
                    message: "Product does not exist",
                    statusCode: httpResponseStatus.notFound,
                };
            }

            return productDetail;
        } catch (exception) {
            throw exception;
        }
    };

    getSingleProductByFilter = async (filter) => {
        try {
            const productDetail = await productModel
                .findOne(filter)
                .populate("category", ["_id", "title", "slug"])
                .populate("brand", ["_id", "title", "slug"])
                .populate("seller", ["_id", "name", "email", "role"])
                .populate("createdBy", ["_id", "name", "email", "role"])
                .populate("updatedBy", ["_id", "name", "email", "role"]);
            if (!productDetail) {
                throw {
                    status: httpResponseCode.NOT_FOUND,
                    message: "Product does not exist",
                    statusCode: httpResponseStatus.notFound,
                };
            }

            return productDetail;
        } catch (exception) {
            throw exception;
        }
    };

    updateSingleProductById = async (id, data) => {
        try {
            const productUpdate = await productModel.findByIdAndUpdate(id, { $set: data }, { new: true });
            if (!productUpdate) {
                throw {
                    status: httpResponseCode.BAD_REQUEST,
                    message: "Product not updated.",
                    statusCode: httpResponseStatus.product.updateError,
                };
            }
            return productUpdate;
        } catch (exception) {
            throw exception;
        }
    };

    deleteById = async (id) => {
        try {
            const deleted = await productModel.findByIdAndDelete(id);
            if (!deleted) {
                throw {
                    status: httpResponseCode.BAD_REQUEST,
                    message: "Product not deleted.",
                    statusCode: httpResponseStatus.product.deleteError,
                };
            }
            return deleted;
        } catch (exception) {
            throw exception;
        }
    };

    getProductsBySeller = async (sellerId, options = {}) => {
        try {
            const { limit = 10, skip = 0, filter = {} } = options;

            const query = { sellerId, ...filter };

            const products = await productModel.find(query).skip(skip).limit(limit).exec();

            return products;
        } catch (exception) {
            console.error("Error fetching products by seller:", exception);
            throw exception;
        }
    };
}

export const productSvc = new productService();
