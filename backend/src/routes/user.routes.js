import { Router } from 'express';
import {
  createUserController,
  listUsersController,
  getUserByIdController
} from '../controllers/users.controller.js';
import validate from '../middlewares/validate.middleware.js';
import {
  createUserSchema,
  userIdParamsSchema
} from '../validators/users.validator.js';

const router = Router();

router.post('/', validate(createUserSchema), createUserController);
router.get('/', listUsersController);
router.get('/:id', validate(userIdParamsSchema, 'params'), getUserByIdController);
// router.put('', () => {});
// router.patch('', () => {});
// router.delete('', () => {});

export default router;
