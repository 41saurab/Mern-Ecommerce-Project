import Joi from "joi";

export const productCreateDTO = Joi.object({
    title: Joi.string().min(3).max(100).required(),
    category: Joi.string().required(),
    brand: Joi.string().allow(null, "").optional().default(null),
    price: Joi.number().min(100).required(),
    discount: Joi.number().min(0).max(100).default(0),
    status: Joi.string()
        .regex(/^(active|inactive)$/)
        .default("inactive"),
    description: Joi.string().min(3).max(250).optional().default(null),
    seller: Joi.string().allow(null, "").optional().default(null),
}).unknown();

export const productUpdateDTO = Joi.object({
    title: Joi.string().min(3).max(100).required(),
    category: Joi.string().required(),
    brand: Joi.string().allow(null, "").optional().default(null),
    price: Joi.number().min(100).required(),
    discount: Joi.number().min(0).max(100).default(0),
    status: Joi.string()
        .regex(/^(active|inactive)$/)
        .default("inactive"),
    description: Joi.string().min(3).max(250).optional().default(null),
    seller: Joi.string().allow(null, "").optional().default(null),
}).unknown();
