import httpResponseStatus from "../../constants/httpResponseStatus.js";
import { productSvc } from "../product/productService.js";
import { brandSvc } from "./brandService.js";

class brandController {
    storeBrand = async (req, res, next) => {
        try {
            let data = await brandSvc.transformBrandCreateData(req);
            let brandObj = await brandSvc.createBrand(data);

            res.json({
                data: brandObj,
                message: "Brand created successfully",
                status: httpResponseStatus.brand.createSuccess,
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

            let data = await brandSvc.listAllData({
                limit: limit,
                skip: skip,
                filter: filter,
            });

            let totalCount = await brandSvc.totalCount(filter);
            res.json({
                data: data,
                message: "Brands retrieved successfully",
                status: httpResponseStatus.brand.listAllSuccess,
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
            const data = await brandSvc.getDataById(id);

            res.json({
                data: data,
                message: "Brand detail",
                status: httpResponseStatus.brand.getByIdSuccess,
                options: null,
            });
        } catch (exception) {
            next(exception);
        }
    };

    updateBrand = async (req, res, next) => {
        try {
            const brandExistance = await brandSvc.getDataById(req.params.id);
            const data = await brandSvc.transformBrandUpdateData(req, brandExistance);
            const update = await brandSvc.updateSingleBrandById(req.params.id, data);
            res.json({
                data: update,
                message: "Brand updated successfully",
                status: httpResponseStatus.brand.updateSuccess,
                options: null,
            });
        } catch (exception) {
            next(exception);
        }
    };

    deleteBrandById = async (req, res, next) => {
        try {
            const brandExistance = await brandSvc.getDataById(req.params.id);
            let deletedData = await brandSvc.deleteById(req.params.id);

            res.json({
                data: deletedData,
                message: "Brand deleted successfully",
                status: httpResponseStatus.brand.deleteSuccess,
                options: null,
            });
        } catch (exception) {
            next(exception);
        }
    };

    getForHome = async (req, res, next) => {
        try {
            let data = await brandSvc.listAllData({
                limit: 16,
                page: 1,
                filter: {
                    status: "active",
                },
            });

            res.json({
                data: data,
                message: "Brands retrieved successfully",
                status: httpResponseStatus.brand.getForHomeSuccess,
                options: null,
            });
        } catch (exception) {
            next(exception);
        }
    };

    detailBySlug = async (req, res, next) => {
        try {
            const slug = req.params.slug;

            const brandDetails = await brandSvc.getSingleBrandByFilter({ slug: slug, status: "active" });

            let page = +req.query.page || 1;
            let limit = +req.query.limit || 10;
            let skip = (page - 1) * limit;

            let filter = {
                status: "active",
                brand: brandDetails._id,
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
                    detail: brandDetails,
                    products: products,
                },
                message: "Brand detail",
                status: httpResponseStatus.brand.getForHomeSuccess,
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

export const brandCtrl = new brandController();
