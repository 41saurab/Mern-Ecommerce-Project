import HttpService from "../../services/http.service";

class ReviewService extends HttpService {
    createReview = async (data) => {
        try {
            const response = await this.postRequest("/review/create", data, {
                auth: true,
            });
            return response;
        } catch (exception) {
            throw exception;
        }
    };

    getReviewForProductById = async (id) => {
        try {
            const response = await this.getRequest("/review/all-reviews/" + id, {
                auth: true,
            });
            return response;
        } catch (exception) {
            throw exception;
        }
    };

    getReviewForProductBySlug = async (slug) => {
        try {
            const response = await this.getRequest("/review/" + slug + "/by-slug", {
                auth: true,
            });
            return response;
        } catch (exception) {
            throw exception;
        }
    };
}

export const reviewSvc = new ReviewService();
