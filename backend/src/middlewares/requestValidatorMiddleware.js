import httpResponseCode from "../constants/httpResponseCode.js";
import httpResponseStatus from "../constants/httpResponseStatus.js";

export const bodyValidator = (schemaDTO) => {
    return async (req, res, next) => {
        try {
            let data = req.body;

            const validatedData = await schemaDTO.validateAsync(data, {
                abortEarly: false,
            });

            next();
        } catch (exception) {
            let msg = {};

            exception.details.map((error) => {
                msg[error.context.label] = error.message;
            });

            next({
                detail: msg,
                status: httpResponseCode.BAD_REQUEST,
                message: "Validation failed",
                statusCode: httpResponseStatus.validationFailed,
            });
        }
    };
};
