import { Router } from 'express';
import {
  createUserController,
  listUsersController,
  getUserByIdController
} from '../controllers/users.controller.js';
import validate from '../middlewares/validate.middleware.js';
import {
  authenticateToken,
  authorizeRoles
} from '../middlewares/auth.middleware.js';
import {
  createPatientSchema,
  createStaffUserSchema,
  userIdParamsSchema
} from '../validators/users.validator.js';

const router = Router();

router.post(
  '/',
  validate(createPatientSchema),
  createUserController
);

router.post(
  '/equipe',
  authenticateToken,
  authorizeRoles('secretaria'),
  validate(createStaffUserSchema),
  createUserController
);

router.get(
  '/',
  authenticateToken,
  authorizeRoles('secretaria'),
  listUsersController
);

router.get(
  '/:id',
  authenticateToken,
  validate(userIdParamsSchema, 'params'),
  getUserByIdController
);

// router.put('', () => {});
// router.patch('', () => {});
// router.delete('', () => {});

export default router;
