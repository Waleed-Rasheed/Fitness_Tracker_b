const Joi = require('joi');

const signupValidation = (req, res, next) => {
    const schema = Joi.object({
        name: Joi.string().min(3).max(100).required(),

        email: Joi.string().email().required(),

        password: Joi.string()
            .min(8)
            .max(100)
            .pattern(new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])'))
            .required()
            .messages({
                'string.pattern.base': 'Password must contain at least 1 uppercase, 1 lowercase, 1 number and 1 special character',
                'string.min': 'Password must be at least 8 characters long'
            })
    });

    const { error } = schema.validate(req.body);

    if (error) {
        return res.status(400).json({
            message: "Bad Request",
            error: error.details[0].message
        });
    }

    next();
};


const loginValidation = (req, res, next) => {
    const schema = Joi.object({
        email: Joi.string().email().required(),

        password: Joi.string()
            .min(8)
            .max(100)
            .required()
    });

    const { error } = schema.validate(req.body);

    if (error) {
        return res.status(400).json({
            message: "Bad Request",
            error: error.details[0].message
        });
    }

    next();
};

module.exports = {
    signupValidation,
    loginValidation
};