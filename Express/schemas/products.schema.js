import Joi from 'joi';

const createProductSchema = Joi.object({
    product_name: Joi.string().required(),
    price: Joi.number().min(100).required(),
    category: Joi.string().required(),
    stock: Joi.string().number().required().min(1).max(1000),
    ratings:Joi.number().min(1).max(5)
})