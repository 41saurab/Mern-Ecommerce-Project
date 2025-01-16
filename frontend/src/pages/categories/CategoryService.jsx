import HttpService from "../../services/http.service.js";

class categoryService extends HttpService {
    createCategory = async (data) => {
        try {
            const response = await this.postRequest("/category", data, {
                auth: true,
                file: true,
            });
            return response;
        } catch (exception) {
            throw exception;
        }
    };

    getCategoryList = async ({ page = 1, limit = 10, search = null }) => {
        try {
            let params = {};

            if (search) {
                params = {
                    ...params,
                    keyword: search,
                };
            }
            const response = await this.getRequest("/category", {
                auth: true,
                params: {
                    ...params,
                    page: page,
                    limit: limit,
                },
            });

            return response;
        } catch (exception) {
            throw exception;
        }
    };

    deleteCategory = async (categoryId) => {
        try {
            const response = await this.deleteRequest("/category/" + categoryId, {
                auth: true,
            });
            return response;
        } catch (exception) {
            throw exception;
        }
    };

    getCategoryDetailById = async (id) => {
        try {
            const response = await this.getRequest("/category/" + id, {
                auth: true,
            });
            return response;
        } catch (exception) {
            throw exception;
        }
    };

    editCategory = async (id, data) => {
        try {
            const response = await this.putRequest("/category/" + id, data, {
                auth: true,
                file: true,
            });
            return response;
        } catch (exception) {
            throw exception;
        }
    };

    getForHomePage = async () => {
        try {
            const response = await this.getRequest("/category/home-category");
            return response;
        } catch (exception) {
            throw exception;
        }
    };

    getCategoryBySlug = async (slug) => {
        try {
            const response = await this.getRequest("/category/" + slug + "/by-slug");
            return response;
        } catch (exception) {
            throw exception;
        }
    };
}

export const categorySvc = new categoryService();
