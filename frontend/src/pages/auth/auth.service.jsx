import HttpService from "../../services/http.service";

class AuthService extends HttpService {
    registerUser = async (data) => {
        try {
            const response = await this.postRequest("/auth/register", data, { file: true });
            return response;
        } catch (exception) {
            throw exception;
        }
    };

    updateUser = async (userId, data) => {
        try {
            const response = await this.putRequest("/auth/update/" + userId, data, {
                auth: true,
                file: true,
            });
            return response;
        } catch (exception) {
            throw exception;
        }
    };

    activateUserByOtp = async (data) => {
        try {
            const response = await this.postRequest("/auth/activate", data);
            return response;
        } catch (exception) {
            throw exception;
        }
    };
    loginUser = async (credential) => {
        try {
            const response = await this.postRequest("/auth/login", credential);
            return response;
        } catch (exception) {
            throw exception;
        }
    };

    getLoggedInUserDetails = async () => {
        try {
            const response = await this.getRequest("/auth/me", { auth: true });
            return response;
        } catch (exception) {
            if (exception.data.status === "TOKEN_EXPIRED") {
                await this.refreshToken();
                return await this.getLoggedInUserDetails();
            } else {
                throw exception;
            }
        }
    };

    refreshToken = async () => {
        try {
            const response = await this.getRequest("/auth/refresh", { refresh: true });
            localStorage.setItem("token", response.data.token);
            localStorage.setItem("refresh", response.data.refreshToken);
            return response;
        } catch (exception) {
            throw exception;
        }
    };

    getUsersByRole = async (filter = null) => {
        try {
            const response = await this.getRequest("/auth/user-by-type", {
                auth: true,
                params: filter,
            });
            return response;
        } catch (exception) {
            throw exception;
        }
    };

    getUserById = async (id) => {
        try {
            const response = await this.getRequest("/auth/" + id, {
                auth: true,
                params: id,
            });
            return response;
        } catch (exception) {
            throw exception;
        }
    };
}

export const authSvc = new AuthService();
