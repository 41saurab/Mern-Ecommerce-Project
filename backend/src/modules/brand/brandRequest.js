import Joi from "joi";

export const brandCreateDTO = Joi.object({
    title: Joi.string().min(3).max(100).required(),
    status: Joi.string()
        .regex(/^(active|inactive)$/)
        .default("inactive"),
    description: Joi.string().min(3).max(250).optional().default(null),
});

export const brandUpdateDTO = Joi.object({
    title: Joi.string().min(3).max(100).required(),
    status: Joi.string()
        .regex(/^(active|inactive)$/)
        .default("inactive"),
    description: Joi.string().min(3).max(250).optional().default(null),
}).unknown();
