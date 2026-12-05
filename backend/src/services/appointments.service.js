import pool from '../config/db.js';
import {
  insertAppointmentModel,
  getAppointmentByIdModel,
  updateAppointmentModel,
  cancelAppointmentModel
} from '../models/appointments.model.js';

const throwDatabaseError = (error) => {
  if (error.code === 'ER_DUP_ENTRY') {
    error.statusCode = 409;
    error.message = 'Já existe consulta agendada para esse médico ou paciente nesse horário';
  } else if (error.code === 'ER_NO_REFERENCED_ROW_2') {
    error.statusCode = 404;
    error.message = 'Médico ou paciente não encontrado';
  }

  throw error;
};

const createConflictError = (message) => {
  const error = new Error(message);
  error.statusCode = 409;
  return error;
};

const createForbiddenError = (message) => {
  const error = new Error(message);
  error.statusCode = 403;
  return error;
}

const createAppointmentService = async (data, requester) => {
  try {
    if (requester.perfil === 'paciente' && String(data.paciente_id) !== requester.id) {
      throw createForbiddenError('Paciente só pode agendar para si mesmo')
    };

    const appointmentId = await insertAppointmentModel(pool, data);
    const appointment = await getAppointmentByIdModel(pool, appointmentId)

    if (!appointment) {
      throw new Error('Consulta criada, mas não encontrada');
    }

    return appointment
  } catch (error) {
    throwDatabaseError(error);
  }
};

const updateAppointmentService = async (id, data, requester) => {
  const existingAppointment = await getAppointmentByIdModel(pool, id);

  if (!existingAppointment) {
    return null;
  }

  if (requester.perfil === 'paciente' && String(existingAppointment.paciente_id) !== requester.id) {
    return null;
  }

  if (existingAppointment.status !== 'agendada') {
    throw createConflictError('Somente consultas agendadas podem ser alteradas')
  }

  if (requester.perfil === 'paciente' && String(data.paciente_id) !== requester.id) {
    throw createForbiddenError('Paciente não pode transferir uma consulta');
  }

  try {
    await updateAppointmentModel(pool, id, data);

    const appointment = await getAppointmentByIdModel(pool, id);

    if (!appointment) {
      return null;
    }

    if (appointment.status !== 'agendada') {
      throw createConflictError('A consulta não está mais agendada');
    }

    return appointment
  } catch (error) {
    throwDatabaseError(error);
  }
};

const cancelAppointmentService = async (id, requester) => {
  const existingAppointment = await getAppointmentByIdModel(pool, id);

  if (!existingAppointment) {
    return null;
  }

  if (requester.perfil === 'paciente' && String(existingAppointment.paciente_id) !== requester.id) {
    return null;
  }

  if (existingAppointment.status === 'cancelada') {
    return existingAppointment
  }

  if (existingAppointment.status !== 'agendada') {
    throw createConflictError('Somente consultas agendadas podem ser canceladas');
  }

  await cancelAppointmentModel(pool, id);

  const appointment = await getAppointmentByIdModel(pool, id);

  if (!appointment) {
    return null;
  }

  if (appointment.status !== 'cancelada') {
    throw createConflictError('A consulta não pôde ser cancelada');
  }

  return appointment;
};

export {
  createAppointmentService,
  updateAppointmentService,
  cancelAppointmentService
};
