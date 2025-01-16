import Joi from "joi";

export const categoryCreateDTO = Joi.object({
    title: Joi.string().min(3).max(100).required(),
    status: Joi.string()
        .regex(/^(active|inactive)$/)
        .default("inactive"),
    parentId: Joi.string().allow(null, "").default(null),
    description: Joi.string().min(3).max(250).optional().default(null),
});

export const categoryUpdateDTO = Joi.object({
    title: Joi.string().min(3).max(100).required(),
    status: Joi.string()
        .regex(/^(active|inactive)$/)
        .default("inactive"),
    parentId: Joi.string().allow(null, "").default(null),
    description: Joi.string().min(3).max(250).optional().default(null),
}).unknown();
