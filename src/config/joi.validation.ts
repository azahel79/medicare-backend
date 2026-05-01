import * as Joi from 'joi';

export const JoiValidationSchema = Joi.object({
    DB_PASSWORD: Joi.required(),
    DB_NAME: Joi.required(),
    DB_HOST: Joi.string().default('localhost'),
    DB_PORT: Joi.number().default(3307),
    PORT: Joi.number().default(3000),
});