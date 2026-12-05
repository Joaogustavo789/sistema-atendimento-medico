import { Router } from 'express';
import { loginController, logoutController } from '../controllers/auth.controller.js';
import validate from '../middlewares/validate.middleware.js';
import { authenticateToken } from '../middlewares/auth.middleware.js';
import { loginSchema } from '../validators/auth.validator.js';

const router = Router();

router.post('/login', validate(loginSchema), loginController);
router.post('/logout', authenticateToken, logoutController);

export default router;
