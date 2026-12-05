import Joi from 'joi';

const commonUserFields = {
  nome: Joi.string().trim().min(2).max(120).required(),
  email: Joi.string().trim().lowercase().email().max(254).required(),
  cpf: Joi.string().pattern(/^\d{11}$/).required(),
  telefone: Joi.string().trim().max(20).allow('', null),
  senha: Joi.string().min(8).max(72).required(),
}

const profileFields = {
  crm: Joi.when('perfil', {
    is: 'medico',
    then: Joi.string().trim().max(20).required(),
    otherwise: Joi.forbidden()
  }),
  crm_uf: Joi.when('perfil', {
    is: 'medico',
    then: Joi.string().trim().uppercase().length(2).required(),
    otherwise: Joi.forbidden()
  }),
  especialidade: Joi.when('perfil', {
    is: 'medico',
    then: Joi.string().trim().max(120).required(),
    otherwise: Joi.forbidden()
  }),
  data_nascimento: Joi.when('perfil', {
    is: 'paciente',
    then: Joi.date().iso().max('now').allow(null).raw(),
    otherwise: Joi.forbidden()
  })
}

const createUserSchema = Joi.object({
  ...commonUserFields,
  perfil: Joi.string().valid('medico', 'secretaria', 'paciente').required(),
  ...profileFields
}).unknown(false);

const createPatientSchema = Joi.object({
  ...commonUserFields,
  perfil: Joi.string().valid('paciente').required(),
  ...profileFields
}).unknown(false);

const createStaffUserSchema = Joi.object({
  ...commonUserFields,
  perfil: Joi.string().valid('medico', 'secretaria').required(),
  ...profileFields
}).unknown(false);

const userIdParamsSchema = Joi.object({
  id: Joi.number().integer().positive().required()
});

export {
  createUserSchema,
  createPatientSchema,
  createStaffUserSchema,
  userIdParamsSchema
};
