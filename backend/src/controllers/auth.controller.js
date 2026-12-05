import { loginUserService } from '../services/auth.service.js';

const loginController = async (req, res, next) => {
  try {
    const result = await loginUserService(req.body);

    return res.status(200).json({ data: result });
  } catch (error) {
    return next(error);
  }
};

const logoutController = (_res, res) => {
  return res.status(204).end();
}

export {
  loginController,
  logoutController
};
