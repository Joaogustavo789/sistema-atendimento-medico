import { Router } from 'express';
import {
  createAppointmentController,
  updateAppointmentController,
  cancelAppointmentController
} from '../controllers/appointments.controller.js';
import validate from '../middlewares/validate.middleware.js';
import {
  authenticateToken,
  authorizeRoles
} from '../middlewares/auth.middleware.js';
import {
  createAppointmentSchema,
  updateAppointmentSchema,
  appointmentIdParamsSchema
} from '../validators/appointments.validator.js';

const router = Router();

router.post(
  '/',
  authenticateToken,
  authorizeRoles('secretaria', 'paciente'),
  validate(createAppointmentSchema),
  createAppointmentController
);

router.put(
  '/:id',
  authenticateToken,
  authorizeRoles('secretaria', 'paciente'),
  validate(appointmentIdParamsSchema, 'params'),
  validate(updateAppointmentSchema),
  updateAppointmentController
);

router.patch(
  '/:id/cancelar',
  authenticateToken, 
  authorizeRoles('secretaria', 'paciente'),
  validate(appointmentIdParamsSchema, 'params'),
  cancelAppointmentController
);

export default router;
