import Joi from 'joi';

const loginSchema = Joi.object({
  email: Joi.string().trim().lowercase().email().max(254).required(),
  senha: Joi.string().min(1).max(72).required()
}).unknown(false);

export {
  loginSchema
};
