import httpResponseStatus from "../../constants/httpResponseStatus.js";
import { bannerSvc } from "./bannerService.js";

class bannerController {
    storeBanner = async (req, res, next) => {
        try {
            let data = await bannerSvc.transformBannerCreateData(req);
            let bannerObj = await bannerSvc.createBanner(data);

            res.json({
                data: bannerObj,
                message: "Banner created successfully",
                status: httpResponseStatus.banner.createSuccess,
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

            let data = await bannerSvc.listAllData({
                limit: limit,
                skip: skip,
                filter: filter,
            });

            let totalCount = await bannerSvc.totalCount(filter);
            res.json({
                data: data,
                message: "Banners retrieved successfully",
                status: httpResponseStatus.banner.listAllSuccess,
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
            const data = await bannerSvc.getDataById(id);

            res.json({
                data: data,
                message: "Banner detail",
                status: httpResponseStatus.banner.getByIdSuccess,
                options: null,
            });
        } catch (exception) {
            next(exception);
        }
    };

    updateBanner = async (req, res, next) => {
        try {
            const bannerExistance = await bannerSvc.getDataById(req.params.id);
            const data = await bannerSvc.transformBannerUpdateData(req, bannerExistance);
            const update = await bannerSvc.updateSingleBannerById(req.params.id, data);
            res.json({
                data: update,
                message: "Banner updated successfully",
                status: httpResponseStatus.banner.updateSuccess,
                options: null,
            });
        } catch (exception) {
            next(exception);
        }
    };

    deleteBannerById = async (req, res, next) => {
        try {
            const bannerExistance = await bannerSvc.getDataById(req.params.id);
            let deletedData = await bannerSvc.deleteById(req.params.id);

            res.json({
                data: deletedData,
                message: "Banner deleted successfully",
                status: httpResponseStatus.banner.deleteSuccess,
                options: null,
            });
        } catch (exception) {
            next(exception);
        }
    };

    getForHome = async (req, res, next) => {
        try {
            let data = await bannerSvc.listAllData({
                limit: 10,
                page: 1,
                filter: {
                    status: "active",
                    startDate: { $lte: new Date() },
                    endDate: { $gte: new Date() },
                },
            });

            res.json({
                data: data,
                message: "Banners retrieved successfully",
                status: httpResponseStatus.banner.getForHomeSuccess,
                options: null,
            });
        } catch (exception) {
            next(exception);
        }
    };
}

export const bannerCtrl = new bannerController();
