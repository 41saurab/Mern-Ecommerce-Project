import httpResponseCode from "../constants/httpResponseCode.js";
import httpResponseStatus from "../constants/httpResponseStatus.js";

export const checkPermission = (allowedBy) => {
    return (req, res, next) => {
        if (!allowedBy || allowedBy.length === 0) {
            next({
                status: httpResponseCode.ACCESS_DENIED,
                message: "User role required",
                statusCode: httpResponseStatus.emptyRole,
            });
        } else if (!Array.isArray(allowedBy)) {
            next({
                status: httpResponseCode.ACCESS_DENIED,
                message: "Role should be array",
                statusCode: httpResponseStatus.roleShouldBeArray,
            });
        } else {
            const loggedInUserRole = req.loggedInUser.role;
            if (allowedBy.includes(loggedInUserRole)) {
                next();
            } else {
                next({
                    status: httpResponseCode.ACCESS_DENIED,
                    message: "You do not have permission to access this endpoint",
                    statusCode: httpResponseStatus.accessDenied,
                });
            }
        }
    };
};
