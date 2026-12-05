import { Router } from 'express';
import {
  createAppointmentController,
  updateAppointmentController,
  cancelAppointmentController
} from '../controllers/appointments.controller.js';
import validate from '../middlewares/validate.middleware.js';
import {
  createAppointmentSchema,
  updateAppointmentSchema,
  appointmentIdParamsSchema
} from '../validators/appointments.validator.js';

const router = Router();

router.post('/', validate(createAppointmentSchema), createAppointmentController);
router.put('/:id', validate(appointmentIdParamsSchema, 'params'), validate(updateAppointmentSchema), updateAppointmentController);
router.patch('/:id/cancelar', validate(appointmentIdParamsSchema, 'params'), cancelAppointmentController);

export default router;
