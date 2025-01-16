import Joi from "joi";

export const bannerCreateDTO = Joi.object({
    title: Joi.string().min(3).max(100).required(),
    link: Joi.string().uri().default(null),
    startDate: Joi.date().required(),
    endDate: Joi.date().min(Joi.ref("startDate")).required(),
    status: Joi.string()
        .regex(/^(active|inactive)$/)
        .default("inactive"),
    description: Joi.string().min(3).max(250).optional().default(null),
});

export const bannerUpdateDTO = Joi.object({
    title: Joi.string().min(3).max(100).required(),
    link: Joi.string().uri().default(null),
    startDate: Joi.date().required(),
    endDate: Joi.date().min(Joi.ref("startDate")).required(),
    status: Joi.string()
        .regex(/^(active|inactive)$/)
        .default("inactive"),
    description: Joi.string().min(3).max(250).optional().default(null),
}).unknown();
