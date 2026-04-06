// Validation middleware — validate request body using Joi schemas

const AppError = require('../utils/AppError');

const validate = (schema) => {
    return (req, res, next) => {
        const { error, value } = schema.validate(req.body, { abortEarly: false })
        if (error) {
            throw new AppError(error.details[0].message, 400)
        }
        req.body = value
        next()
    }
}

module.exports = { validate }
