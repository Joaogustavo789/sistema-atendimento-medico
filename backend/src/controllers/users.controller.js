import {
  createUserService,
  listUsersService,
  getUserByIdService
} from '../services/users.service.js';

const createUserController = async (req, res, next) => {
  try {
    const user = await createUserService(req.body);
    return res.status(201).json({ data: user });
  } catch (error) {
    return next(error);
  }
};

const listUsersController = async (_req, res, next) => {
  try {
    const users = await listUsersService();
    return res.status(200).json({ data: users });
  } catch (error) {
    return next(error);
  }
};

const getUserByIdController = async (req, res, next) => {
  if (req.user.perfil !== 'secretaria' && String(req.user.id) !== String(req.params.id)) {
    return res.status(403).json({ error: 'Você não tem permissão para consultar este usuário' })
  }

  try {
    const user = await getUserByIdService(req.params.id);

    if (!user) {
      return res.status(404).json({ error: 'Usuário não encontrado' });
    };

    return res.status(200).json({ data: user });
  } catch (error) {
    return next(error);
  }
};

export {
  createUserController,
  listUsersController,
  getUserByIdController
};
