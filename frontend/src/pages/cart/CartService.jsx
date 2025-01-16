import HttpService from "../../services/http.service";

class CartService extends HttpService {
    addToCart = async (data) => {
        try {
            const response = await this.postRequest("/order/add-to-cart", data, { auth: true });
            return response;
        } catch (exception) {
            throw exception;
        }
    };

    getMyCart = async (data) => {
        try {
            const response = await this.getRequest("/order/my-cart", { auth: true });
            return response;
        } catch (exception) {
            throw exception;
        }
    };

    updateCart = async (data) => {
        try {
            const response = await this.putRequest("/order/remove-from-cart", data, { auth: true });
            return response;
        } catch (exception) {
            throw exception;
        }
    };

    placeOrder = async (payload) => {
        try {
            const response = await this.postRequest("/order/checkout", payload, { auth: true });
            return response;
        } catch (exception) {
            throw exception;
        }
    };

    allOrders = async () => {
        try {
            const response = await this.getRequest("/order/order-list", { auth: true });
            return response;
        } catch (exception) {
            throw exception;
        }
    };
}

export const cartSvc = new CartService();
