import httpResponseStatus from "../../constants/httpResponseStatus.js";
import { productSvc } from "./productService.js";

class productController {
    storeProduct = async (req, res, next) => {
        try {
            let data = await productSvc.transformProductCreateData(req);
            let productObj = await productSvc.createProduct(data);

            res.json({
                data: productObj,
                message: "Product created successfully",
                status: httpResponseStatus.product.createSuccess,
                options: null,
            });
        } catch (exception) {
            next(exception);
        }
    };

    listAllData = async (req, res, next) => {
        try {
            let page = +req.query.page || 1;
            let limit = +req.query.limit || 10;
            let skip = (page - 1) * limit;

            let filter = {};
            if (req.query.keyword) {
                filter = {
                    $or: [{ title: new RegExp(req.query.keyword, "i") }, { description: new RegExp(req.query.keyword, "i") }],
                };
            }

            let data = await productSvc.listAllData({
                limit: limit,
                skip: skip,
                filter: filter,
            });

            let totalCount = await productSvc.totalCount(filter);
            res.json({
                data: data,
                message: "Products retrieved successfully",
                status: httpResponseStatus.product.listAllSuccess,
                options: {
                    page: page,
                    limit: limit,
                    totalData: totalCount,
                },
            });
        } catch (exception) {
            next(exception);
        }
    };

    getById = async (req, res, next) => {
        try {
            const id = req.params.id;
            const data = await productSvc.getDataById(id);

            res.json({
                data: data,
                message: "Product detail",
                status: httpResponseStatus.product.getByIdSuccess,
                options: null,
            });
        } catch (exception) {
            next(exception);
        }
    };

    updateProduct = async (req, res, next) => {
        try {
            const productExistance = await productSvc.getDataById(req.params.id);
            const data = await productSvc.transformProductUpdateData(req, productExistance);
            const update = await productSvc.updateSingleProductById(req.params.id, data);
            res.json({
                data: update,
                message: "Product updated successfully",
                status: httpResponseStatus.product.updateSuccess,
                options: null,
            });
        } catch (exception) {
            next(exception);
        }
    };

    deleteProductById = async (req, res, next) => {
        try {
            const productExistance = await productSvc.getDataById(req.params.id);
            let deletedData = await productSvc.deleteById(req.params.id);

            res.json({
                data: deletedData,
                message: "Product deleted successfully",
                status: httpResponseStatus.product.deleteSuccess,
                options: null,
            });
        } catch (exception) {
            next(exception);
        }
    };

    getForHome = async (req, res, next) => {
        try {
            let data = await productSvc.listAllData({
                limit: 16,
                page: 1,
                filter: {
                    status: "active",
                },
            });

            res.json({
                data: data,
                message: "Products retrieved successfully",
                status: httpResponseStatus.product.getForHomeSuccess,
                options: null,
            });
        } catch (exception) {
            next(exception);
        }
    };

    getDetailBySlug = async (req, res, next) => {
        try {
            const slug = req.params.slug;
            const productDetail = await productSvc.getSingleProductByFilter({ slug: slug, status: "active" });

            let related = await productSvc.listAllData({
                skip: 0,
                limit: 8,
                filter: {
                    slug: { $ne: slug },
                    status: "active",
                    category: productDetail?.category?._id,
                },
            });

            res.json({
                data: {
                    detail: productDetail,
                    related: related,
                },
                message: "Product detail",
                status: httpResponseStatus.product.getByIdSuccess,
            });
        } catch (exception) {
            next(exception);
        }
    };

    getProductsBySeller = async (req, res, next) => {
        try {
            const sellerId = req.params.sellerId;

            let page = +req.query.page || 1;
            let limit = +req.query.limit || 10;
            let skip = (page - 1) * limit;

            let filter = {};
            if (req.query.keyword) {
                filter = {
                    $or: [{ title: new RegExp(req.query.keyword, "i") }, { description: new RegExp(req.query.keyword, "i") }],
                };
            }

            const products = await productSvc.getProductsBySeller(sellerId, {
                limit,
                skip,
                filter,
            });

            res.json({
                data: products,
                message: "Products retrieved successfully",
                status: httpResponseStatus.product.listAllSuccess,
                options: {
                    page: page,
                    limit: limit,
                },
            });
        } catch (exception) {
            console.error("Error fetching products by seller:", exception);
            next(exception);
        }
    };
}

export const productCtrl = new productController();
