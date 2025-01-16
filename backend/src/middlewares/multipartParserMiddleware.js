import multer from "multer";
import httpResponseCode from "../constants/httpResponseCode.js";
import httpResponseStatus from "../constants/httpResponseStatus.js";

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "./public");
    },
    filename: (req, file, cb) => {
        cb(null, file.originalname);
    },
});

const uploadFile = (filetype = "image") => {
    const fileTypeFilter = (req, file, cb) => {
        const extension = file.originalname.split(".").pop();
        if (filetype === "image" && ["jpg", "jpeg", "png", "svg", "bmp", "webp"].includes(extension.toLowerCase())) {
            cb(null, true);
        } else if (filetype === "doc" && ["txt", "pdf", "csv", "xslx", "xls", "json", "ppt"].includes(extension.toLowerCase())) {
            cb(null, true);
        } else {
            cb({
                status: httpResponseCode.BAD_REQUEST,
                message: "File format not supported",
                statusCode: httpResponseStatus.validationFailed,
            });
        }
    };
    return multer({
        storage: storage,
        fileFilter: fileTypeFilter,
        limits: {
            fileSize: 5000000,
        },
    });
};

export default uploadFile;
