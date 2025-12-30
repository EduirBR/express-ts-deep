// src/schemas/user.schema.ts
import Joi from 'joi';

export const userValidation = {
    // Validation for registration
    register: Joi.object({
        name: Joi.string()
            .min(2)
            .max(50)
            .required()
            .messages({
                'string.empty': 'The name is required',
                'string.min': 'The name must be at least 2 characters long',
                'string.max': 'The name cannot exceed 50 characters'
            }),

        email: Joi.string()
            .email()
            .required()
            .messages({
                'string.empty': 'The email is required',
                'string.email': 'Please enter a valid email address'
            }),

        password: Joi.string()
            .min(6)
            .required()
            .messages({
                'string.empty': 'The password is required',
                'string.min': 'The password must be at least 6 characters long'
            }),

        role: Joi.string()
            .valid('user', 'admin')
            .default('user')
    }),

    // Validation for login
    login: Joi.object({
        email: Joi.string()
            .email()
            .required()
            .messages({
                'string.empty': 'The email is required',
                'string.email': 'Please enter a valid email address'
            }),

        password: Joi.string()
            .required()
            .messages({
                'string.empty': 'The password is required'
            })
    }),

    // Validation for update
    update: Joi.object({
        name: Joi.string()
            .min(2)
            .max(50),

        email: Joi.string()
            .email()
    }).min(1) // At least one field is required
};