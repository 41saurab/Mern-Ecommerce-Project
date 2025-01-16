import Joi from "joi";

export const userRegistrationDTO = Joi.object({
    fullName: Joi.string()
        .regex(/^([A-Za-z]+(?:\s[A-Za-z]+){1,2})$/)
        .required()
        .messages({
            "string.empty": "Full name is required.",
            "string.pattern.base": "Full name must include first and last name, and optionally a middle name.",
        }),
    email: Joi.string().email().required(),
    password: Joi.string()
        .regex(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[!@#$%&+-^])(?=.*[\d])[A-Za-z\d!@#$%&+-^]{8,25}$/)
        .required()
        .messages({
            "string.empty": "Password is required.",
            "string.pattern.base": "Password must have 8-25 characters, including at least one letter, one number, and one special character.",
        }),
    confirmPassword: Joi.string().equal(Joi.ref("password")).required().messages({
        "any.only": "Passwords do not match.",
        "string.empty": "Confirm password is required.",
    }),
    role: Joi.string().valid("admin", "customer", "seller").required().default("customer").messages({
        "string.empty": "Role is required.",
        "any.only": "Role must be either 'customer' or 'seller'.",
    }),
    gender: Joi.string().valid("male", "female", "other").required().messages({
        "string.empty": "Gender is required.",
        "any.only": "Gender must be either 'male', 'female', or 'other'.",
    }),
    telephone: Joi.string().allow(null, ""),
    address: Joi.string().allow(null, ""),
});

export const activationDTO = Joi.object({
    email: Joi.string().email().required(),
    otp: Joi.string().max(4).min(4),
});

export const resendDTO = Joi.object({
    email: Joi.string().email().required(),
});

export const loginDTO = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
});

export const userUpdateDTO = Joi.object({
    fullName: Joi.string()
        .regex(/^([A-Za-z]+(?:\s[A-Za-z]+){1,2})$/)
        .optional()
        .messages({
            "string.pattern.base": "Full name must include first and last name, and optionally a middle name.",
        }),
    email: Joi.string().email().optional(),
    password: Joi.string()
        .regex(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[!@#$%&+-^])(?=.*[\d])[A-Za-z\d!@#$%&+-^]{8,25}$/)
        .optional()
        .messages({
            "string.pattern.base": "Password must have 8-25 characters, including at least one letter, one number, and one special character.",
        }),
    confirmPassword: Joi.string().valid(Joi.ref("password")).when("password", { is: Joi.exist(), then: Joi.required() }).messages({
        "any.only": "Passwords do not match.",
    }),
    role: Joi.string().valid("admin", "customer", "seller").optional(),
    gender: Joi.string().valid("male", "female", "other").optional(),
    telephone: Joi.string().allow(null, "").optional(),
    address: Joi.string().allow(null, "").optional(),
}).unknown();
