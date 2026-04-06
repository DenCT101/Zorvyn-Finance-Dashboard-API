// Financial record input validation schemas
const Joi = require('joi');

const createRecordSchema = Joi.object({
    amount: Joi.number().required().positive(),
    type: Joi.string().valid('INCOME', 'EXPENSE').required(),
    category: Joi.string().required().min(2),
    description: Joi.string().optional().allow(''),
    date: Joi.date().required()
});

const updateRecordSchema = Joi.object({
    amount: Joi.number().positive(),
    type: Joi.string().valid('INCOME', 'EXPENSE'),
    category: Joi.string(),
    date: Joi.date().iso(),
    description: Joi.string().allow('', null)
});

module.exports = {
    createRecordSchema,
    updateRecordSchema
};
