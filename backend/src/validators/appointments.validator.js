import Joi from 'joi';

const localDateTimeSchema = Joi.string().pattern(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2})?$/).custom((value, helpers) => {
  const [date, time] = value.split('T');
  const [year, month, day] = date.split('-').map(Number);
  const [hour, minute, second = 0] = time.split(':').map(Number);
  const parsedDate = new Date(
    Date.UTC(year, month -1, day, hour, minute, second)
  );

  const isValid = year >= 1000 &&
    parsedDate.getUTCFullYear() === year &&
    parsedDate.getUTCMonth() === month -1 &&
    parsedDate.getUTCDate() === day &&
    parsedDate.getUTCHours() === hour &&
    parsedDate.getUTCMinutes() === minute &&
    parsedDate.getUTCSeconds() === second;

    if (!isValid) {
      return helpers.error('any.invalid');
    }

    return `${date} ${time.length === 5 ? `${time}:00` : time}`;
  }).messages({
    'string.pattern.base': '"data_hora" deve usar YYYY-MM-DDTHH:mm[:ss], sem fuso horário.',
    'any.invalid': '"data_hora" não é uma data e hora válida',
});

const appointmentFields = {
  medico_id: Joi.number().integer().positive().required(),
  paciente_id: Joi.number().integer().positive().required(),
  data_hora: localDateTimeSchema.required(),
  observacoes: Joi.string().trim().max(1000).allow('', null)
}

const createAppointmentSchema = Joi.object(appointmentFields).unknown(false);

const updateAppointmentSchema = Joi.object(appointmentFields).unknown(false);

const appointmentIdParamsSchema = Joi.object({
  id: Joi.number().integer().positive().required(),
});

export {
  createAppointmentSchema,
  updateAppointmentSchema,
  appointmentIdParamsSchema
}
