const Joi = require('joi');

// User validation schema
const userValidationSchema = Joi.object({
    name: Joi.string()
        .min(2)
        .max(50)
        .required()
        .messages({
            'string.base': 'Name must be a string',
            'string.empty': 'Name is required',
            'string.min': 'Name must be at least 2 characters long',
            'string.max': 'Name cannot exceed 50 characters',
            'any.required': 'Name is required'
        }),
    
    email: Joi.string()
        .email()
        .required()
        .messages({
            'string.base': 'Email must be a string',
            'string.empty': 'Email is required',
            'string.email': 'Please enter a valid email address',
            'any.required': 'Email is required'
        }),
    
    phone: Joi.string()
        .pattern(/^[\+]?[1-9][\d]{0,15}$/)
        .required()
        .messages({
            'string.base': 'Phone must be a string',
            'string.empty': 'Phone number is required',
            'string.pattern.base': 'Please enter a valid phone number',
            'any.required': 'Phone number is required'
        }),
    
    company: Joi.string()
        .max(100)
        .required()
        .messages({
            'string.base': 'Company must be a string',
            'string.empty': 'Company is required',
            'string.max': 'Company name cannot exceed 100 characters',
            'any.required': 'Company is required'
        }),
    
    address: Joi.object({
        street: Joi.string()
            .max(200)
            .required()
            .messages({
                'string.base': 'Street must be a string',
                'string.empty': 'Street address is required',
                'string.max': 'Street address cannot exceed 200 characters',
                'any.required': 'Street address is required'
            }),
        
        city: Joi.string()
            .max(50)
            .required()
            .messages({
                'string.base': 'City must be a string',
                'string.empty': 'City is required',
                'string.max': 'City name cannot exceed 50 characters',
                'any.required': 'City is required'
            }),
        
        zipcode: Joi.string()
            .pattern(/^\d{5}(-\d{4})?$/)
            .required()
            .messages({
                'string.base': 'Zipcode must be a string',
                'string.empty': 'Zipcode is required',
                'string.pattern.base': 'Please enter a valid zipcode (e.g., 12345 or 12345-6789)',
                'any.required': 'Zipcode is required'
            }),
        
        geo: Joi.object({
            lat: Joi.number()
                .min(-90)
                .max(90)
                .required()
                .messages({
                    'number.base': 'Latitude must be a number',
                    'number.min': 'Latitude must be between -90 and 90',
                    'number.max': 'Latitude must be between -90 and 90',
                    'any.required': 'Latitude is required'
                }),
            
            lng: Joi.number()
                .min(-180)
                .max(180)
                .required()
                .messages({
                    'number.base': 'Longitude must be a number',
                    'number.min': 'Longitude must be between -180 and 180',
                    'number.max': 'Longitude must be between -180 and 180',
                    'any.required': 'Longitude is required'
                })
        }).required()
    }).required()
});

// Validation middleware for creating users
const validateUser = (req, res, next) => {
    const { error } = userValidationSchema.validate(req.body, { 
        abortEarly: false,
        allowUnknown: false
    });
    
    if (error) {
        const errors = error.details.map(detail => ({
            field: detail.path.join('.'),
            message: detail.message
        }));
        
        return res.status(400).json({
            success: false,
            message: 'Validation error',
            errors: errors
        });
    }
    
    next();
};

// Validation middleware for updating users (partial validation)
const validateUserUpdate = (req, res, next) => {
    const updateSchema = userValidationSchema.fork(
        ['name', 'email', 'phone', 'company', 'address'],
        (schema) => schema.optional()
    );
    
    const { error } = updateSchema.validate(req.body, { 
        abortEarly: false,
        allowUnknown: false
    });
    
    if (error) {
        const errors = error.details.map(detail => ({
            field: detail.path.join('.'),
            message: detail.message
        }));
        
        return res.status(400).json({
            success: false,
            message: 'Validation error',
            errors: errors
        });
    }
    
    next();
};

module.exports = {
    validateUser,
    validateUserUpdate
};
