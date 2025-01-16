import httpResponseStatus from "../../constants/httpResponseStatus.js";
import { productSvc } from "../product/productService.js";
import { categorySvc } from "./categoryService.js";

class categoryController {
    storeCategory = async (req, res, next) => {
        try {
            let data = await categorySvc.transformCategoryCreateData(req);
            let categoryObj = await categorySvc.createCategory(data);

            res.json({
                data: categoryObj,
                message: "Category created successfully",
                status: httpResponseStatus.category.createSuccess,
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

            let data = await categorySvc.listAllData({
                limit: limit,
                skip: skip,
                filter: filter,
            });

            let totalCount = await categorySvc.totalCount(filter);
            res.json({
                data: data,
                message: "Categorys retrieved successfully",
                status: httpResponseStatus.category.listAllSuccess,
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
            const data = await categorySvc.getDataById(id);

            res.json({
                data: data,
                message: "Category detail",
                status: httpResponseStatus.category.getByIdSuccess,
                options: null,
            });
        } catch (exception) {
            next(exception);
        }
    };

    updateCategory = async (req, res, next) => {
        try {
            const categoryExistance = await categorySvc.getDataById(req.params.id);
            const data = await categorySvc.transformCategoryUpdateData(req, categoryExistance);
            const update = await categorySvc.updateSingleCategoryById(req.params.id, data);
            res.json({
                data: update,
                message: "Category updated successfully",
                status: httpResponseStatus.category.updateSuccess,
                options: null,
            });
        } catch (exception) {
            next(exception);
        }
    };

    deleteCategoryById = async (req, res, next) => {
        try {
            const categoryExistance = await categorySvc.getDataById(req.params.id);
            let deletedData = await categorySvc.deleteById(req.params.id);

            res.json({
                data: deletedData,
                message: "Category deleted successfully",
                status: httpResponseStatus.category.deleteSuccess,
                options: null,
            });
        } catch (exception) {
            next(exception);
        }
    };

    getForHome = async (req, res, next) => {
        try {
            let data = await categorySvc.listAllData({
                limit: 16,
                page: 1,
                filter: {
                    status: "active",
                },
            });

            res.json({
                data: data,
                message: "Categorys retrieved successfully",
                status: httpResponseStatus.category.getForHomeSuccess,
                options: null,
            });
        } catch (exception) {
            next(exception);
        }
    };

    detailBySlug = async (req, res, next) => {
        try {
            const slug = req.params.slug;
            const catDetail = await categorySvc.getSingleDataByFilter({
                slug: slug,
                status: "active",
            });

            let page = +req.query.page || 1;
            let limit = +req.query.limit || 10;
            let skip = (page - 1) * limit;

            let filter = {
                status: "active",
                category: catDetail._id,
            };

            if (req.query.search) {
                filter = {
                    ...filter,
                    $or: [{ title: new RegExp(req.query.search, "i") }, { description: new RegExp(req.query.search, "i") }],
                };
            }

            const totalCount = await productSvc.totalCount(filter);
            const products = await productSvc.listAllData({
                limit: limit,
                skip: skip,
                filter: filter,
            });

            res.json({
                data: {
                    detail: catDetail,
                    products: products,
                },
                message: "Category detail",
                status: httpResponseStatus.category.getForHomeSuccess,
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
}

export const categoryCtrl = new categoryController();
