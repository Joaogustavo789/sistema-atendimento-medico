import {
  createAppointmentService,
  updateAppointmentService,
  cancelAppointmentService
} from '../services/appointments.service.js';

const createAppointmentController = async (req, res, next) => {
  try {
    const appointment = await createAppointmentService(req.body);

    return res.status(201).json({ data: appointment });
  } catch (error) {
    return next(error);
  }
};

const updateAppointmentController = async (req, res, next) => {
  try {
    const appointment = await updateAppointmentService(
      req.params.id,
      req.body
    );

    if (!appointment) {
      return res.status(404).json({ error: 'Consulta não encontrada' });
    }

    return res.status(200).json({ data: appointment });
  } catch (error) {
    return next(error);
  }
};

const cancelAppointmentController = async (req, res, next) => {
  try {
    const appointment = await cancelAppointmentService(req.params.id);

    if (!appointment) {
      return res.status(404).json({ error: 'Consulta não encontrada' });
    }

    return res.status(200).json({ data: appointment });
  } catch (error) {
    return next(error);
  }
};

export {
  createAppointmentController,
  updateAppointmentController,
  cancelAppointmentController
}
